"""Download one icon per firm into web/public/logos/ and write web/public/logos/index.json.

For each firm with a website it tries, in order:
  1. the site's own <link rel="apple-touch-icon"> / <link rel="icon"> (largest first, SVG accepted)
  2. DuckDuckGo's icon service, when its robots.txt allows it
Google's favicon service is not used: google.com/robots.txt disallows /s2 for every bot. `--recheck-robots` drops
icons that came from it before that rule was applied.
Raster icons are normalised to PNG of at most 128 px. Icons smaller than 32 px are kept but flagged, so the app can
prefer its monogram fallback for them.

Usage: python scripts/fetch_logos.py [--vertical quant|ai|aero|semi|quantum|tech|bio|finance|consulting|auto|energy|medtech|consumer|industrial|media] [--only id1,id2] [--refresh]
"""
import argparse
import gzip
import io
import json
import re
import sys
import threading
import urllib.error
import urllib.parse
import urllib.request
import urllib.robotparser
from concurrent.futures import ThreadPoolExecutor
from html.parser import HTMLParser
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(Path(__file__).resolve().parent))
from verticals import pick  # noqa: E402

VERTICAL, V = pick()
OUT = V["logos_dir"]  # web/public/logos for quant, web/public/logos-ai for ai
UA = {"User-Agent": "company-globe-research/0.1", "Accept": "*/*"}
MAX_BYTES = 2_000_000
# Icons that belong to a platform rather than the firm (site builders, parked-domain hosts, Google's default icon).
GENERIC = {int(h, 16): what for h, what in json.loads((ROOT / "scripts" / "generic_icons.json").read_text(encoding="utf-8")).items()
           if not h.startswith("_")}


def dhash(im, n=12) -> int:
    """12x12 difference hash of the icon on white, as an int (compared bit by bit with GENERIC)."""
    bg = Image.new("RGBA", im.size, (255, 255, 255, 255))
    bg.alpha_composite(im)
    g = bg.convert("L").resize((n + 1, n))
    px = list(g.get_flattened_data() if hasattr(g, "get_flattened_data") else g.getdata())
    return int("".join("1" if px[r * (n + 1) + c] > px[r * (n + 1) + c + 1] else "0" for r in range(n) for c in range(n)), 2)


def generic_icon(im) -> str | None:
    h = dhash(im)
    return next((what for g, what in GENERIC.items() if bin(g ^ h).count("1") <= 10), None)


class IconLinks(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = []
        self.manifest = None
        self.tile = None

    def handle_starttag(self, tag, attrs):
        a = {k.lower(): (v or "") for k, v in attrs}
        if tag == "meta" and a.get("name", "").lower() == "msapplication-tileimage" and a.get("content"):
            self.tile = a["content"]
        if tag != "link":
            return
        rel = a.get("rel", "").lower()
        if rel == "manifest" and a.get("href"):
            self.manifest = a["href"]
        if "icon" in rel and "mask-icon" not in rel and a.get("href"):
            self.links.append((rel, a.get("sizes", ""), a["href"], a.get("type", "")))


# robots.txt: no request goes to a host whose robots.txt bars Anthropic's crawlers or our User-Agent for that URL.
AI_AGENTS = ("ClaudeBot", "anthropic-ai", "Claude-Web", UA["User-Agent"])
_ROBOTS: dict[str, urllib.robotparser.RobotFileParser] = {}
_ROBOTS_LOCK = threading.Lock()


def robots_ok(url: str) -> bool:
    """Whether robots.txt lets every agent in AI_AGENTS fetch url. A 4xx robots.txt means no rules (RFC 9309); an
    unreachable or 5xx one means stay away for now."""
    p = urllib.parse.urlsplit(url)
    base = f"{p.scheme}://{p.netloc}"
    with _ROBOTS_LOCK:
        rp = _ROBOTS.get(base)
    if rp is None:
        rp = urllib.robotparser.RobotFileParser()
        try:
            req = urllib.request.Request(base + "/robots.txt", headers=UA)
            with urllib.request.urlopen(req, timeout=10) as r:
                raw = r.read(1_000_000)
            if raw[:2] == bytes([0x1F, 0x8B]):  # some sites send it gzipped regardless
                raw = gzip.decompress(raw)
            rp.parse(raw.decode("utf-8", "replace").splitlines())
        except urllib.error.HTTPError as e:
            rp.parse([] if 400 <= e.code < 500 else ["User-agent: *", "Disallow: /"])
        except Exception:
            rp.parse(["User-agent: *", "Disallow: /"])
        with _ROBOTS_LOCK:
            _ROBOTS[base] = rp
    return all(rp.can_fetch(a, url) for a in AI_AGENTS)


class Barred(Exception):
    """robots.txt bars this URL."""


def get(url, timeout=12):
    if not robots_ok(url):
        raise Barred(url)
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=timeout) as r:
        # A redirect to another host needs that host's permission too.
        if urllib.parse.urlsplit(r.geturl()).netloc != urllib.parse.urlsplit(url).netloc and not robots_ok(r.geturl()):
            raise Barred(r.geturl())
        return r.status, r.geturl(), r.headers.get("Content-Type", ""), r.read(MAX_BYTES)


def size_of(sizes):
    m = re.findall(r"(\d+)x(\d+)", sizes or "")
    return max((int(w) for w, _ in m), default=0)


def site_candidates(website):
    try:
        _, final, ctype, body = get(website)
    except Exception:
        return []
    if "html" not in ctype:
        return []
    p = IconLinks()
    try:
        p.feed(body.decode("utf-8", "ignore"))
    except Exception:
        return []
    cands = []
    for rel, sizes, href, typ in p.links:
        url = urllib.parse.urljoin(final, href.strip())
        is_svg = url.lower().split("?")[0].endswith(".svg") or "svg" in typ
        score = (3 if "apple-touch-icon" in rel else 0) + (2 if is_svg else 0) + size_of(sizes) / 100
        cands.append((score, url))
    # Web-app manifest icons are usually 192-512 px squares: the best source when a site has one.
    if p.manifest:
        try:
            murl = urllib.parse.urljoin(final, p.manifest.strip())
            _, mfinal, _, mbody = get(murl, timeout=10)
            for ic in json.loads(mbody.decode("utf-8", "ignore")).get("icons", []):
                if ic.get("src") and "maskable" not in (ic.get("purpose") or ""):
                    cands.append((4 + size_of(ic.get("sizes", "")) / 100, urllib.parse.urljoin(mfinal, ic["src"])))
        except Exception:
            pass
    if p.tile:
        cands.append((2.5, urllib.parse.urljoin(final, p.tile.strip())))
    root = "{0.scheme}://{0.netloc}".format(urllib.parse.urlparse(final))
    cands.append((1.5, root + "/apple-touch-icon.png"))
    return [u for _, u in sorted(cands, reverse=True)]


def tone(im) -> str | None:
    """'blank' for an icon with nothing visible, 'light' for a white or near-white icon that would vanish on the app's
    white tiles (the app gives those a dark tile), else None."""
    im = im.convert("RGBA").copy()
    im.thumbnail((64, 64))
    pixels = im.get_flattened_data() if hasattr(im, "get_flattened_data") else im.getdata()
    vis = [(r, g, b) for r, g, b, a in pixels if a > 40]
    if not vis:
        return "blank"
    # A tile of one flat colour (an opaque white or brand-red square) has no mark on it.
    if len(vis) == len(pixels) and all(max(c) - min(c) <= 6 for c in zip(*vis)):
        return "blank"
    dark = sum(1 for r, g, b in vis if 0.299 * r + 0.587 * g + 0.114 * b < 200)
    return "light" if dark / len(vis) < 0.04 else None


def save_raster(data, path):
    """Save as PNG (at most 128 px) and return (original px, tone). Raises ValueError for a blank icon."""
    im = Image.open(io.BytesIO(data))
    if im.format == "ICO":
        im.size = max(im.ico.sizes())  # largest frame of a multi-size .ico
    im = im.convert("RGBA")
    w, h = im.size
    if max(w, h) > 128:
        im.thumbnail((128, 128), Image.LANCZOS)
    t = tone(im)
    if t == "blank":
        raise ValueError("blank icon")
    what = generic_icon(im)
    if what:
        raise ValueError(f"platform icon ({what})")
    im.save(path, "PNG", optimize=True)
    return max(w, h), t


EXISTING: dict[str, int] = {}  # firm id -> px of the icon already on disk (retry mode never shrinks one)
SKIP_HOSTS: set[str] = set()  # hosts from --skip-hosts files; each also covers its subdomains


# A "website" on a shared platform carries the platform's icon, not the firm's.
PLATFORM_HOSTS = ("huggingface.co", "github.com", "github.io", "gitlab.com", "linkedin.com", "medium.com", "substack.com",
                  "notion.site", "notion.so", "x.com", "twitter.com", "wechat.com", "weixin.qq.com", "zhihu.com")


def fetch(firm):
    fid, website = firm["id"], firm.get("website")
    if not website:
        return fid, None
    host = urllib.parse.urlparse(website).netloc.lower().removeprefix("www.")
    if any(host == h or host.endswith("." + h) for h in PLATFORM_HOSTS):
        return fid, None
    # A site that refused us (403, 429, a bot check) or that we never contact is not fetched again, and gets no icon
    # from an icon service either, for the same reason as a robots bar.
    if any(host == h or host.endswith("." + h) for h in SKIP_HOSTS):
        return fid, None
    # A site that bars us gets no icon at all: taking it from an icon service's cache would sidestep that bar.
    if not robots_ok(website):
        return fid, None
    have = EXISTING.get(fid, 0)
    trial = OUT / f"{fid}.try.png"
    for url in site_candidates(website):
        try:
            status, _, ctype, data = get(url, timeout=10)
        except Exception:
            continue
        if status != 200 or len(data) < 100:
            continue
        head = data[:400].lstrip().lower()
        if b"<svg" in head or (head.startswith(b"<?xml") and b"<svg" in data[:2000].lower()):
            trial.unlink(missing_ok=True)
            (OUT / f"{fid}.svg").write_bytes(data)
            return fid, {"file": f"{fid}.svg", "px": 999, "src": "site"}
        if "html" in ctype:
            continue
        try:
            px, t = save_raster(data, trial)
        except Exception:
            continue
        if px >= 48 and px > have:
            trial.replace(OUT / f"{fid}.png")
            return fid, {"file": f"{fid}.png", "px": px, "src": "site", **({"tone": t} if t else {})}
    host = urllib.parse.urlparse(website).netloc.removeprefix("www.")
    # Icon service fallback: DuckDuckGo only (Google's /s2 is barred by its robots.txt).
    best = None
    for src, url in (("duckduckgo", f"https://icons.duckduckgo.com/ip3/{host}.ico"),):
        try:
            status, _, _, data = get(url)
            if status != 200 or len(data) < 100:
                continue
            tmp = OUT / f"{fid}.{src}.png"
            px, t = save_raster(data, tmp)
            if not best or px > best[1]:
                best = (src, px, tmp, t)
        except Exception:
            continue
    rec = None
    if best and best[1] > have:
        src, px, tmp, t = best
        tmp.replace(OUT / f"{fid}.png")
        rec = {"file": f"{fid}.png", "px": px, "src": src, **({"tone": t} if t else {})}
    for leftover in OUT.glob(f"{fid}.*.png"):
        leftover.unlink(missing_ok=True)
    if rec:
        return fid, rec
    trial.unlink(missing_ok=True)
    return fid, None


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--only", default="")
    ap.add_argument("--vertical", default="quant", help="which dataset (see scripts/verticals.py)")
    ap.add_argument("--refresh", action="store_true")
    ap.add_argument("--retry-small", action="store_true", help="also refetch firms whose icon is under 48 px")
    ap.add_argument("--retone", action="store_true", help="re-check saved PNGs: drop blank ones, mark white ones light")
    ap.add_argument("--recheck-robots", action="store_true",
                    help="drop saved logos whose source (the firm's site or an icon service) robots.txt now bars")
    ap.add_argument("--skip-hosts", action="append", default=[],
                    help="file of hosts not to contact, one per line (first field; '#' starts a comment)")
    args = ap.parse_args()
    for p in args.skip_hosts:
        for line in Path(p).read_text(encoding="utf-8").splitlines():
            h = line.split("#", 1)[0].split()
            if h:
                SKIP_HOSTS.add(h[0].lower().removeprefix("www."))
    OUT.mkdir(parents=True, exist_ok=True)
    idx_path = OUT / "index.json"
    index = json.loads(idx_path.read_text(encoding="utf-8")) if idx_path.exists() and not args.refresh else {}
    firms = json.loads(V["firms_path"].read_text(encoding="utf-8"))["firms"]
    only = set(filter(None, args.only.split(",")))
    if args.recheck_robots:
        by_id = {f["id"]: f for f in firms}
        dropped = []
        for fid, rec in list(index.items()):
            f = by_id.get(fid)
            site = (f or {}).get("website")
            if rec.get("src") == "google":
                # google.com/robots.txt disallows /s2 for every bot, so icons fetched from it before are dropped.
                (OUT / rec["file"]).unlink(missing_ok=True)
                del index[fid]
                dropped.append(fid)
                continue
            if rec.get("src") == "site":
                url = site
            else:
                host = urllib.parse.urlparse(site or "").netloc.removeprefix("www.")
                url = f"https://icons.duckduckgo.com/ip3/{host}.ico" if rec.get("src") == "duckduckgo" else None
            if url and not robots_ok(url):
                (OUT / rec["file"]).unlink(missing_ok=True)
                del index[fid]
                dropped.append(fid)
        idx_path.write_text(json.dumps(index, indent=0, sort_keys=True), encoding="utf-8")
        print(f"recheck-robots: dropped {len(dropped)} logos from barred sources: {', '.join(dropped)}")
        return
    if args.retone:
        dropped, light = [], 0
        for fid, rec in list(index.items()):
            path = OUT / rec["file"]
            if not rec["file"].endswith(".png") or not path.exists():
                continue
            t = tone(Image.open(path))
            if t == "blank":
                del index[fid]
                path.unlink()
                dropped.append(fid)
            elif t == "light":
                rec["tone"] = "light"
                light += 1
            else:
                rec.pop("tone", None)
        idx_path.write_text(json.dumps(index, indent=0, sort_keys=True), encoding="utf-8")
        print(f"retone: dropped {len(dropped)} blank icons ({', '.join(dropped)}), {light} marked light")
        return
    EXISTING.update({k: v["px"] for k, v in index.items()})
    if only:
        todo = [f for f in firms if f["id"] in only]
    else:
        todo = [f for f in firms if f["id"] not in index or (args.retry_small and index[f["id"]]["px"] < 48)]
    print(f"{len(todo)} firms to fetch", flush=True)
    done = 0
    with ThreadPoolExecutor(8) as ex:
        for fid, rec in ex.map(fetch, todo):
            done += 1
            # A retry only replaces an icon when it found a bigger one.
            if rec and (fid not in index or rec["px"] >= index[fid]["px"]):
                index[fid] = rec
            if done % 100 == 0:
                print(f"{done}/{len(todo)}, {len(index)} logos", flush=True)
                idx_path.write_text(json.dumps(index, indent=0, sort_keys=True), encoding="utf-8")
    idx_path.write_text(json.dumps(index, indent=0, sort_keys=True), encoding="utf-8")
    small = sum(1 for r in index.values() if r["px"] < 32)
    print(f"done: {len(index)} logos ({small} under 32 px) for {sum(1 for f in firms if f.get('website'))} firms with sites")


if __name__ == "__main__":
    sys.exit(main())
