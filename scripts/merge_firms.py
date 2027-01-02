"""Merge a vertical's raw/*.jsonl into its firm file (+ CSV of offices), deduplicating firms. The quant vertical is
data/raw -> data/quant_firms.json; `--vertical ai` is data/ai/raw -> data/ai/ai_firms.json (see scripts/verticals.py).

Dedup key: website domain when present, else normalized name. Records that collide are merged:
offices are unioned (by city+country, keeping the higher-precision entry; two labelled `site`s in one city with street
pins over 150 m apart both stay, see may_share_city), aliases/tags/sources unioned,
scalar fields taken from the higher-confidence record.

A vertical with a <key>_count.json (a new one starts with it, see scripts/verticals.py) gets its firm count rewritten
there, which the web app reads to leave out a dataset with no firms yet.

Usage: python scripts/merge_firms.py [--vertical quant|ai|aero|semi|quantum|tech|bio|finance|consulting|auto|energy|medtech|consumer|industrial|media] [--report]
"""
from __future__ import annotations

import csv
import json
import math
import re
import sys
import unicodedata
from pathlib import Path
from urllib.parse import urlparse

sys.path.insert(0, str(Path(__file__).resolve().parent))
from verticals import VERTICALS, pick  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
VERTICAL, V = pick()
RAW = V["raw"]
OUT_JSON = V["firms_path"]
OUT_CSV = V["offices_path"]

CATEGORIES = set(V["categories"])
# One name per city, so the map doesn't show two clusters for the same place (applied after all corrections).
CITY_NAMES = {"Bangalore": "Bengaluru", "Kraków": "Krakow", "Gurgaon": "Gurugram", "Bombay": "Mumbai",
              "New York City": "New York", "NYC": "New York", "Washington, D.C.": "Washington", "Washington DC": "Washington",
              "Montréal": "Montreal", "Zürich": "Zurich", "Frankfurt am Main": "Frankfurt", "Tel Aviv-Yafo": "Tel Aviv",
              "Taipei City": "Taipei", "Hong Kong SAR": "Hong Kong", "Kiev": "Kyiv", "Sao Paulo": "São Paulo"}
CONF_RANK = {"high": 3, "medium": 2, "low": 1, None: 0}
PREC_RANK = {"address": 2, "city": 1, None: 0}
NAME_SUFFIXES = re.compile(
    r"\b(llc|l\.l\.c|lp|l\.p|llp|ltd|limited|inc|incorporated|corp|corporation|co|company|plc|ag|sa|bv|b\.v|gmbh|"
    r"group|holdings|holding|management|mgmt|capital|partners|investments|investment|advisors|advisers|"
    r"asset|trading|technologies|technology|fund|funds|pte|pty|the)\b"
)
# Domains that host many unrelated firms' pages: key on the full path instead of the host.
GENERIC_HOSTS = {"linkedin.com", "facebook.com", "twitter.com", "x.com", "crunchbase.com", "bloomberg.com",
                 "github.com", "medium.com", "substack.com", "google.com", "sites.google.com", "wixsite.com"}
IGNORED_SEGMENTS = {"", "en", "en-us", "en-gb", "us", "global", "home", "index.html", "about", "about-us", "zh", "cn"}


def site_key(url: str | None) -> str | None:
    """Host (minus www/careers) plus first path segment, so divisions like man.com/ahl stay distinct."""
    if not url:
        return None
    if "://" not in url:
        url = "https://" + url
    p = urlparse(url)
    host = re.sub(r"^(www\d?|careers|jobs)\.", "", p.netloc.lower().split(":")[0])
    if not host:
        return None
    segs = [s for s in p.path.lower().split("/") if s]
    if host in GENERIC_HOSTS or any(host.endswith("." + g) for g in GENERIC_HOSTS):
        return host + "/" + "/".join(segs) if segs else None
    first = segs[0] if segs else ""
    return host if first in IGNORED_SEGMENTS else f"{host}/{first}"


def norm_name(name: str) -> str:
    s = unicodedata.normalize("NFKD", name).encode("ascii", "ignore").decode().lower()
    s = s.replace("&", " and ")
    s = NAME_SUFFIXES.sub(" ", s)
    s = re.sub(r"[^a-z0-9]+", "", s)
    return s or name.strip().lower()


def host(url: str | None) -> str | None:
    sk = site_key(url)
    return sk.split("/")[0] if sk else None


def hosts_conflict(a: str | None, b: str | None) -> bool:
    ha, hb = host(a), host(b)
    return bool(ha and hb and ha != hb)


def name_keys_for(rec: dict) -> list[str]:
    """Normalized name keys. Short all-caps acronym aliases ("RCM", "WAM") are skipped: they collide across firms."""
    names = [rec["name"]] + [a for a in (rec.get("aliases") or [])
                             if not (a.replace(".", "").isupper() and len(a.replace(".", "")) <= 5)]
    return ["name:" + norm_name(n) for n in names]


def office_key(o: dict) -> tuple:
    # Spelling variants of one city (Bangalore / Bengaluru) are the same office.
    city = CITY_NAMES.get(o.get("city"), o.get("city")) or ""
    city = unicodedata.normalize("NFKD", city).encode("ascii", "ignore").decode().lower()
    city = re.sub(r"[^a-z]", "", city)
    return (city, (o.get("country_code") or o.get("country") or "").upper())


# Several sites in one city: an office may carry a `site` label (a neighbourhood, campus or building, "Kendall Square").
# Two offices of one firm in one city stay apart only when both are labelled sites (different labels) with street-level
# pins more than SITE_MIN_KM apart; any other same-city pair collapses into one office, as before sites existed.
SITE_MIN_KM = 0.15
STREET_PRECISION = ("address", "street")


def site_of(o: dict) -> str:
    return " ".join(str(o.get("site") or "").split()).lower()


def km(lat1: float, lng1: float, lat2: float, lng2: float) -> float:
    p = math.pi / 180
    x = math.sin((lat2 - lat1) * p / 2) ** 2 + math.cos(lat1 * p) * math.cos(lat2 * p) * math.sin((lng2 - lng1) * p / 2) ** 2
    return 12742 * math.asin(math.sqrt(x))


def may_share_city(a: dict, b: dict) -> bool:
    """True when offices a and b (same firm, same city) are two distinct sites that both stay on the map."""
    pins = all(isinstance(o.get(k), (int, float)) for o in (a, b) for k in ("lat", "lng"))
    return bool(pins and site_of(a) and site_of(b) and site_of(a) != site_of(b)
                and a.get("precision") in STREET_PRECISION and b.get("precision") in STREET_PRECISION
                and km(a["lat"], a["lng"], b["lat"], b["lng"]) > SITE_MIN_KM)


def office_for(offices: list[dict], fix: dict) -> dict | None:
    """The office a set_coords entry means: same city; with a site, the office with that site, else the city's first
    unlabelled office (which the entry then labels); without one, the city's first office."""
    same = [o for o in offices if office_key(o) == office_key(fix)]
    if not same or not site_of(fix):
        return same[0] if same else None
    return next((o for o in same if site_of(o) == site_of(fix)), None) or next((o for o in same if not site_of(o)), None)


def load_raw() -> tuple[list[dict], list[str]]:
    records, problems = [], []
    for path in sorted(RAW.glob("*.jsonl")):
        segment = path.stem
        for i, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
            line = line.strip()
            if not line:
                continue
            try:
                rec = json.loads(line)
            except json.JSONDecodeError as e:
                problems.append(f"{path.name}:{i} invalid JSON ({e.msg})")
                continue
            if not isinstance(rec, dict) or not rec.get("name"):
                problems.append(f"{path.name}:{i} missing name")
                continue
            rec["_segments"] = [segment]
            records.append(rec)
    return records, problems


def validate(rec: dict, problems: list[str]) -> None:
    n = rec["name"]
    if rec.get("category") not in CATEGORIES:
        problems.append(f"{n}: unknown category {rec.get('category')!r}")
    for o in rec.get("offices") or []:
        lat, lng = o.get("lat"), o.get("lng")
        if not isinstance(lat, (int, float)) or not isinstance(lng, (int, float)) or not (-90 <= lat <= 90) or not (-180 <= lng <= 180):
            problems.append(f"{n}: bad coords for office {o.get('city')}")
    if not rec.get("offices"):
        problems.append(f"{n}: no offices")


def merge_into(a: dict, b: dict) -> dict:
    """Merge b into a. A `patch_only` record (office enrichment) never becomes primary."""
    if b.get("patch_only"):
        primary, secondary = a, b
    elif CONF_RANK.get(a.get("confidence"), 0) >= CONF_RANK.get(b.get("confidence"), 0):
        primary, secondary = a, b
    else:
        primary, secondary = b, a
    out = dict(primary)
    for k, v in secondary.items():
        if k != "patch_only" and out.get(k) in (None, "", []) and v not in (None, "", []):
            out[k] = v
    for k in ("aliases", "tags", "sources", "_segments"):
        seen, merged = set(), []
        for v in (primary.get(k) or []) + (secondary.get(k) or []):
            if v not in seen:
                seen.add(v)
                merged.append(v)
        out[k] = merged
    if secondary["name"] != primary["name"] and secondary["name"] not in out["aliases"]:
        out["aliases"].append(secondary["name"])
    # One office per city, except distinct labelled sites (may_share_city), which keep a slot each in their city.
    offices: dict[tuple, list[dict]] = {}
    for o in (primary.get("offices") or []) + (secondary.get("offices") or []):
        same = offices.setdefault(office_key(o), [])
        i = next((j for j, c in enumerate(same) if not may_share_city(c, o)), None)
        cur = same[i] if i is not None else None
        if cur is None or PREC_RANK.get(o.get("precision"), 0) > PREC_RANK.get(cur.get("precision"), 0):
            keep_hq = bool(cur and cur.get("is_hq"))
            new = dict(o)
            new["is_hq"] = bool(o.get("is_hq")) or keep_hq
            if cur is None:
                same.append(new)
            else:
                same[i] = new
        elif o.get("is_hq"):
            cur["is_hq"] = True
    out["offices"] = [o for same in offices.values() for o in same]
    return out


def fix_hq(rec: dict) -> None:
    offices = rec.get("offices") or []
    hqs = [o for o in offices if o.get("is_hq")]
    if len(hqs) == 1:
        return
    target = None
    hq_city = office_key({"city": rec.get("hq_city"), "country_code": ""})[0]
    for o in offices:
        if office_key(o)[0] == hq_city:
            target = o
            break
    target = target or (hqs[0] if hqs else (offices[0] if offices else None))
    for o in offices:
        o["is_hq"] = o is target


def fill_hq_city(rec: dict, problems: list[str]) -> None:
    """A record that names no HQ city takes its HQ office's city (and says so in the report)."""
    hq = next((o for o in rec.get("offices") or [] if o.get("is_hq")), None)
    if not rec.get("hq_city") and hq:
        rec["hq_city"] = hq["city"]
        rec["hq_country"] = rec.get("hq_country") or hq.get("country")
        problems.append(f"{rec['name']}: no hq_city in the record; took its first-listed office ({hq['city']})")


def apply_overrides(firms: list[dict], problems: list[str]) -> list[dict]:
    """Apply data/review/*.jsonl and data/overrides.json: rewrite text, patch fields/offices, drop firms.
    Targets match by exact name or alias, falling back to website (site key, so divisions stay distinct)."""
    path = V["overrides"]
    ov = json.loads(path.read_text(encoding="utf-8")) if path.exists() else {}

    def find(name: str, website: str | None = None) -> dict | None:
        exact = [f for f in firms if f["name"] == name]
        if len(exact) == 1:
            return exact[0]
        if len(exact) > 1:  # same name, different HQ countries: disambiguate by website
            hit = [f for f in exact if website and site_key(f.get("website")) == site_key(website)]
            if len(hit) == 1:
                return hit[0]
            problems.append(f"correction target ambiguous: {name!r} ({len(exact)} firms)")
            return None
        for f in firms:
            if name in (f.get("aliases") or []):
                return f
        sk = site_key(website)
        if sk:
            hits = [f for f in firms if site_key(f.get("website")) == sk]
            if len(hits) == 1:
                return hits[0]
        problems.append(f"correction target not found: {name!r} ({website})")
        return None

    for rw in ov.get("rewrite", []):
        n = 0
        for f in firms:
            if rw["segment"] in f.get("_segments", []) and f.get("confidence") == rw.get("confidence", f.get("confidence")):
                val = f.get(rw["field"])
                if isinstance(val, str) and rw["old"] in val:
                    f[rw["field"]] = val.replace(rw["old"], rw["new"])
                    n += 1
        if n == 0:
            problems.append(f"rewrite matched nothing: {rw['old']!r}")
    # Duplicates the automatic dedup kept apart (same firm under two website variants).
    for mg in ov.get("merge", []):
        a = find(mg["into"]["name"], mg["into"].get("website"))
        b = find(mg["from"]["name"], mg["from"].get("website"))
        if a is None or b is None or a is b:
            continue
        firms.remove(b)
        merged = merge_into(a, b)
        merged.update(mg.get("set", {}))
        firms[firms.index(a)] = merged
    # Agent review records (data/review/*.jsonl) first, then hand-written overrides.json, so manual fixes win.
    review_patches, review_drops = load_review(problems)
    for p in review_patches + ov.get("patch", []):
        f = find(p["name"], p.get("website"))
        if f is None:
            continue
        f.update(p.get("set", {}))
        for s in p.get("sources", []):
            if s not in f.setdefault("sources", []):
                f["sources"].append(s)
        for a in p.get("add_aliases", []):
            if a not in f.setdefault("aliases", []):
                f["aliases"].append(a)
        # A firm that now trades under another name keeps the old one as an alias, so search still finds it.
        if p.get("rename") and p["rename"] != f["name"]:
            old = f["name"]
            f["name"] = p["rename"]
            f["aliases"] = [a for a in f.get("aliases") or [] if a != p["rename"]]
            if old not in f["aliases"]:
                f["aliases"].append(old)
        if "hq" in p:
            hq = next((o for o in f.get("offices") or [] if o.get("is_hq")), None)
            if hq is None:
                problems.append(f"override hq patch: {f['name']} has no HQ office")
            else:
                hq.update(p["hq"])
        drop_cities = {office_key({"city": c})[0] for c in p.get("remove_offices", [])}
        if drop_cities:
            f["offices"] = [o for o in f.get("offices") or [] if o.get("is_hq") or office_key(o)[0] not in drop_cities]
        # A set_coords entry with a site label applies before the adds too, so one record can label a city's existing
        # office ("Seaport") and add a second site there ("Kendall Square") without the add collapsing into it.
        for fix in p.get("set_coords", []):
            cur = office_for(f.get("offices") or [], fix) if site_of(fix) else None
            for k in ("lat", "lng", "address", "precision", "site"):
                if cur is not None and k in fix:
                    cur[k] = fix[k]
        have: dict[tuple, list[dict]] = {}
        for o in f.get("offices") or []:
            have.setdefault(office_key(o), []).append(o)
        for o in p.get("add_offices", []):
            same = have.setdefault(office_key(o), [])
            cur = next((c for c in reversed(same) if not may_share_city(c, o)), None)
            if cur is None:
                new = dict(o, is_hq=False)
                f.setdefault("offices", []).append(new)
                same.append(new)
            elif PREC_RANK.get(o.get("precision"), 0) > PREC_RANK.get(cur.get("precision"), 0):
                for k in ("address", "lat", "lng", "precision", "region", "site"):
                    if o.get(k) is not None:
                        cur[k] = o[k]
        # Corrected pins for existing offices (from scripts/check_addresses.py), HQ included. Matched by city + country
        # (and by site, where the entry names one: see office_for).
        for fix in p.get("set_coords", []):
            cur = office_for(f.get("offices") or [], fix)
            if cur is None:
                problems.append(f"override set_coords: {f['name']} has no office in {fix.get('city')}")
            else:
                for k in ("lat", "lng", "address", "precision", "site"):
                    if k in fix:
                        cur[k] = fix[k]
        if "hq_city" in p:
            target = office_key({"city": p["hq_city"]})[0]
            if not any(office_key(o)[0] == target for o in f.get("offices") or []):
                problems.append(f"override hq_city: {f['name']} has no office in {p['hq_city']}")
            else:
                prev_hq = next((o for o in f["offices"] if o.get("is_hq")), None)
                for o in f["offices"]:
                    o["is_hq"] = office_key(o)[0] == target
                # Several labelled sites in the HQ city: one of them is the HQ (the old HQ if it is there, else the first).
                in_city = [o for o in f["offices"] if o["is_hq"]]
                if len(in_city) > 1 and any(site_of(o) for o in in_city):
                    keep = next((o for o in in_city if o is prev_hq), in_city[0])
                    for o in in_city:
                        o["is_hq"] = o is keep
                f["hq_city"] = p["hq_city"]
                # The HQ country follows the new HQ office (Insilico Medicine moved from Cambridge MA to Hong Kong).
                new_hq = next(o for o in f["offices"] if o["is_hq"])
                if new_hq.get("country"):
                    f["hq_country"] = new_hq["country"]
                # The removal above skips the HQ; now the HQ has moved, drop the old HQ city if the patch asked to
                # (but not a city this patch re-added, the remove-then-add way of replacing an office).
                re_added = {office_key(o)[0] for o in p.get("add_offices", [])}
                still = drop_cities - re_added
                if still:
                    f["offices"] = [o for o in f["offices"] if o.get("is_hq") or office_key(o)[0] not in still]
    for d in review_drops + ov.get("drop", []):
        f = find(d["name"], d.get("website"))
        if f is not None:
            firms.remove(f)
    return firms


REVIEW_SET_KEYS = {"website", "aum_usd_bn", "aum_note", "employees", "founded", "confidence", "description",
                   "category", "tags", "native_name",
                   # AI vertical
                   "funding_usd_bn", "funding_note", "parent", "notable_models",
                   # profiles (both verticals)
                   "founders", "products"}


def load_review(problems: list[str]) -> tuple[list[dict], list[dict]]:
    """Read data/review/*.jsonl: {"name","website","action":"update"|"drop","set","add_offices","remove_offices",
    "set_coords","add_aliases","hq_city","reason","sources"}. Returns (patches, drops) in the shape apply_overrides uses."""
    patches, drops = [], []
    # Natural order (w3 before w10), so a later round's records can refer to offices an earlier round added.
    natural = lambda p: [int(t) if t.isdigit() else t for t in re.split(r"(\d+)", p.name)]
    for path in sorted(V["review"].glob("*.jsonl"), key=natural):
        for i, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
            if not line.strip():
                continue
            try:
                r = json.loads(line)
            except json.JSONDecodeError as e:
                problems.append(f"review {path.name}:{i} invalid JSON ({e.msg})")
                continue
            if not r.get("name") or r.get("action") not in ("update", "drop"):
                problems.append(f"review {path.name}:{i} needs name and action update|drop")
                continue
            if r["action"] == "drop":
                drops.append(r)
                continue
            bad = set(r.get("set", {})) - REVIEW_SET_KEYS
            if bad:
                problems.append(f"review {path.name}:{i} ignoring unsupported set keys {sorted(bad)}")
            keys = ("name", "website", "add_offices", "remove_offices", "set_coords", "add_aliases", "hq_city", "rename",
                    "sources")
            p = {k: r[k] for k in keys if k in r}
            p["set"] = {k: v for k, v in r.get("set", {}).items() if k in REVIEW_SET_KEYS}
            patches.append(p)
    return patches, drops


def aum_basis(rec: dict) -> str | None:
    """How aum_usd_bn was measured, read from aum_note: "regulatory" (SEC Form ADV regulatory AUM, which is gross and
    inflated by leverage), "band_floor" (bottom of a China AMAC size band) or "reported" (a firm or press figure)."""
    if rec.get("aum_usd_bn") is None:
        return None
    n = (rec.get("aum_note") or "").lower()
    if "amac" in n or "band" in n:
        return "band_floor"
    if "regulatory" in n or "5f" in n or "raum" in n or ("adv" in n and "gross" in n):
        return "regulatory"
    return "reported"


# Sites whose robots.txt bars AI crawlers: their pages aren't kept as sources.
EXCLUDED_SOURCES = ("tradermath.org", "teamblind.com")


def slug(name: str) -> str:
    s = unicodedata.normalize("NFKD", name).encode("ascii", "ignore").decode().lower()
    return re.sub(r"[^a-z0-9]+", "-", s).strip("-") or "firm"


def main() -> None:
    records, problems = load_raw()
    by_key: dict[str, dict] = {}
    alias_to_key: dict[str, str] = {}  # site keys and "name:<normalized>" -> canonical key
    for rec in records:
        sk = site_key(rec.get("website"))
        key = alias_to_key.get(sk) if sk else None
        if key is None:
            # Name match only when websites don't contradict it (e.g. Simplex Trading vs Simplex Asset Management)
            # and HQ countries agree (Ace Capital, Brazil vs Ace Trading, Turkey both normalize to "ace").
            for k in name_keys_for(rec):
                cand = alias_to_key.get(k)
                if cand and not hosts_conflict(by_key[cand].get("website"), rec.get("website")) and (
                        rec.get("patch_only") or by_key[cand].get("hq_country") == rec.get("hq_country")):
                    key = cand
                    break
        if key is None and rec.get("patch_only"):
            problems.append(f"patch_only record matched no firm: {rec['name']!r} ({rec.get('website')})")
            continue
        if key is None:
            key = sk if sk and sk not in by_key else (sk or name_keys_for(rec)[0]) + f"#{len(by_key)}"
            by_key[key] = rec
        else:
            by_key[key] = merge_into(by_key[key], rec)
        merged = by_key[key]
        for k in [site_key(merged.get("website")), sk, *name_keys_for(merged)]:
            if k:
                alias_to_key.setdefault(k, key)

    firms = apply_overrides(list(by_key.values()), problems)
    firms.sort(key=lambda r: r["name"].lower())
    # Sites whose robots.txt bars AI crawlers aren't cited, even where an early round used them alongside others.
    for rec in firms:
        kept = [u for u in rec.get("sources", []) if not any(h in u for h in EXCLUDED_SOURCES)]
        if len(kept) < len(rec.get("sources", [])) and not kept:
            problems.append(f"{rec['name']}: its only sources are excluded sites; add another source")
        rec["sources"] = kept
    sn_path = V["short_names"]
    short_names = {k: v for k, v in json.loads(sn_path.read_text(encoding="utf-8")).items()
                   if not k.startswith("_")} if sn_path.exists() else {}
    for name in sorted(set(short_names) - {r["name"] for r in firms}):
        problems.append(f"short_names.json: no firm named {name!r}")
    used_ids: set[str] = set()
    # The app's combined view loads every dataset at once, so ids must be unique across them. Datasets earlier in
    # VERTICALS keep their ids (quant, then AI, aerospace, semiconductors, quantum, tech, bio, finance, consulting, auto, energy, medtech, consumer, industrial, media): a firm whose slug an earlier dataset has taken gets a
    # suffix, and a new firm that collides with a later dataset's id is reported.
    order = list(VERTICALS)
    later: dict[str, set[str]] = {}
    for key, v in VERTICALS.items():
        path = ROOT / v["dir"] / v["firms"]
        if key != VERTICAL and path.exists():
            ids = {f["id"] for f in json.loads(path.read_text(encoding="utf-8"))["firms"]}
            if order.index(key) < order.index(VERTICAL):
                used_ids |= ids
            else:
                later[key] = ids
    for rec in firms:
        for o in rec.get("offices") or []:
            o["city"] = CITY_NAMES.get(o.get("city"), o.get("city"))
        rec["hq_city"] = CITY_NAMES.get(rec.get("hq_city"), rec.get("hq_city"))
        fix_hq(rec)
        fill_hq_city(rec, problems)
        validate(rec, problems)
        if VERTICAL == "quant":
            rec["aum_basis"] = aum_basis(rec)
        if rec["name"] in short_names:
            rec["short_name"] = short_names[rec["name"]]
        base = slug(rec["name"])
        fid, i = base, 2
        while fid in used_ids:
            fid, i = f"{base}-{i}", i + 1
        used_ids.add(fid)
        rec["id"] = fid
        for key, ids in later.items():
            if fid in ids:
                problems.append(f"{rec['name']}: id {fid!r} is also an id in the {key} dataset; rename one of them")
        rec["segments"] = rec.pop("_segments")
        rec.pop("patch_only", None)

    OUT_JSON.write_text(json.dumps({"firms": firms}, ensure_ascii=False, indent=1), encoding="utf-8")
    with OUT_CSV.open("w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["firm_id", "firm", "category", "website", "city", "region", "country", "country_code",
                    "address", "lat", "lng", "precision", "is_hq", "confidence", "site"])
        for rec in firms:
            for o in rec.get("offices") or []:
                w.writerow([rec["id"], rec["name"], rec.get("category"), rec.get("website"), o.get("city"),
                            o.get("region"), o.get("country"), o.get("country_code"), o.get("address"),
                            o.get("lat"), o.get("lng"), o.get("precision"), o.get("is_hq"), rec.get("confidence"),
                            o.get("site")])

    n_off = sum(len(r.get("offices") or []) for r in firms)
    # Only a vertical that has a count file (or has no firms at all) gets one, so the older datasets' folders don't change.
    if V["count_path"].exists() or not firms:
        V["count_path"].write_text(json.dumps({"firms": len(firms), "offices": n_off}) + "\n", encoding="utf-8")
    print(f"raw records: {len(records)}  ->  unique firms: {len(firms)}  offices: {n_off}")
    if "--report" in sys.argv:
        from collections import Counter
        print("by category:", dict(Counter(r.get("category") for r in firms)))
        print("by HQ country:", Counter(r.get("hq_country") for r in firms).most_common(25))
        print("top office cities:", Counter((o.get("city"), o.get("country_code")) for r in firms for o in r.get("offices") or []).most_common(25))
        print(f"problems ({len(problems)}):")
        for p in problems[:200]:
            print("  ", p)


if __name__ == "__main__":
    main()
