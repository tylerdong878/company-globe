"""Pool public tier lists, rankings and pay data into one tier list per board: data/tiers.json.

Inputs (data/tiers/, see README.md there):
  lists.jsonl  one public tier list, ranking or grouping per line
  pay.jsonl    pay figures: posted graduate base pay, a graduate pay index, US H-1B filings
  size.jsonl   size and results (trading revenue, net gains, AUM, returns): shown beside the tiers, not scored
  ratings.jsonl employee ratings from review sites (Blind, Indeed...): shown on firm cards, not scored

Method, per board:
  1. Every list says "firms in a higher tier beat firms in a lower tier" (only within one section of the list).
     Each list's pairs share its weight, so a 25-firm ranking doesn't outweigh a short, better list.
  2. Pay becomes two more lists: posted graduate base pay, banded so small differences don't count as wins,
     and a graduate pay index's ranges.
  3. A Bradley-Terry model turns the weighted wins into one score per firm. A weak prior (a tie against an
     average firm) keeps firms that appear in only one list from jumping to the top. Lists that only name the
     top of the whole field (an employer survey's top 3, China's RMB 10bn club) give each firm they name a win
     over that average firm instead, since they say nothing about order among themselves.
  4. Tiers are natural breaks in the scores (Jenks: each tier's scores as close together as possible), with every
     tier kept between half and 1.6 times a target size so none is a lone firm or half the board.
  5. Stability: the sources are resampled with replacement (BOOT times) and the model refitted; a firm's stability
     is how often it lands in the same tier. Borderline firms are marked in the app.

Regional boards (India, Australia...) use the global lists plus that region's lists, restricted to firms with an
office in the region, so a local firm is compared with the global firms that local lists name beside it.

Needs numpy. Run from the repo root: python scripts/build_tiers.py
"""

from __future__ import annotations

import json
import math
import re
import sys
from collections import defaultdict
from datetime import date
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
TIERS = DATA / "tiers"

GLOBAL_SCOPES = {"all", "prop", "hedge_funds", "asset_managers", "cta", "crypto", "us", "europe"}
EUROPE = set(
    "GB IE NL BE LU FR DE CH AT IT ES PT DK SE NO FI PL CZ HU RO BG GR CY MT EE LV LT IS LI MC SK SI HR RS UA GI JE GG IM".split()
)
BOARDS = {
    "global": {
        "label": "Global",
        "note": "Prop shops, hedge funds and asset managers as employers for quant research, trading and engineering. "
        "Pooled from career-site and community tier lists, employer surveys and graduate pay. Crypto firms aren't "
        "tiered yet: public sources only name them, without ranking them as employers.",
        "scopes": GLOBAL_SCOPES,
        "region": None,
    },
    "europe": {
        "label": "Europe",
        "note": "Firms with an office in Europe, ranked from the global sources plus European lists.",
        "scopes": GLOBAL_SCOPES,
        "region": EUROPE,
        "local": {"europe"},
    },
    "india": {
        "label": "India",
        "note": "Firms with an office in India, ranked from the global sources plus Indian lists and campus placement pay.",
        "scopes": GLOBAL_SCOPES | {"india"},
        "region": {"IN"},
        "local": {"india"},
    },
    "australia": {
        "label": "Australia",
        "note": "Firms with an office in Australia or New Zealand, ranked from the global sources plus local lists.",
        "scopes": GLOBAL_SCOPES | {"australia"},
        "region": {"AU", "NZ"},
        "local": {"australia"},
    },
    "asia": {
        "label": "Singapore & HK",
        "note": "Firms with an office in Singapore or Hong Kong, ranked from the global sources plus regional lists.",
        "scopes": GLOBAL_SCOPES | {"apac"},
        "region": {"SG", "HK"},
        "local": {"apac"},
    },
    "china": {
        "label": "China",
        "note": "Chinese quant private funds (量化私募). Chinese industry media rank them by size (the 梯队 bands of "
        "managers running RMB 10bn or more) and by returns, not as employers, so this board shows standing in the "
        "industry rather than workplace prestige.",
        "scopes": {"china"},
        "region": None,
    },
}
# A regional board is published only when local lists place enough firms; otherwise it would just be the global
# board filtered, which says nothing new.
MIN_LOCAL_FIRMS = 6
MIN_BOARD_FIRMS = 10
BOOT = 300

TIER_KEYS = ["S", "A", "B", "C", "D"]
# Every tiered firm is on public lists of top employers, so D is the lower end of those lists, not of the industry.
TIER_NOTES = {
    "S": "Top of nearly every list",
    "A": "Near the top of most lists",
    "B": "Upper middle of the lists",
    "C": "Middle of the lists",
    "D": "Lower end of the lists",
}
# Each tier's target share of a board (S to D). Tiers are natural breaks in the scores, each held between half and
# 1.6 times its target size, so tiers are both real groupings and a usable size.
TIER_SHARES = [0.08, 0.15, 0.22, 0.25, 0.30]
SIZE_RANGE = (0.5, 1.6)

PRIOR = 1.0  # weight of the tie against an average firm
FIELD = 0.5  # a top-of-field mention, as a share of the list's weight
MIN_SOURCES = 2  # sources a firm needs to be tiered


def recency(d: str) -> float:
    y = int(str(d)[:4]) if str(d)[:4].isdigit() else 2020
    return 1.0 if y >= 2025 else 0.85 if y >= 2023 else 0.6 if y >= 2021 else 0.4


def read_jsonl(p: Path) -> list[dict]:
    if not p.exists():
        return []
    return [json.loads(l) for l in p.read_text(encoding="utf-8").splitlines() if l.strip()]


def section_of(label: str) -> str:
    """Lists that tier each category separately ("HFT - Big Names", "HFT - Other Players") compare only within it."""
    m = re.match(r"^(.*?)\s+[-–—]\s+", label)
    return m.group(1).strip().lower() if m else ""


def placements(rec: dict, names: dict[str, str]) -> tuple[dict[str, list[tuple[int, str]]], list[str]]:
    """section -> [(tier rank, firm id)], plus matched names that aren't in the dataset."""
    out: dict[str, list[tuple[int, str]]] = defaultdict(list)
    missing = []
    seen = set()
    # Tiers without a rank ("Unknown") place nobody.
    for t in sorted((t for t in rec["tiers"] if isinstance(t.get("rank"), int)), key=lambda t: t["rank"]):
        sec = section_of(t["label"]) if rec.get("sectioned") else ""
        for f in t["firms"]:
            m = f.get("match")
            fid = names.get(m) if m else None
            if not fid:
                if m:
                    missing.append(m)
                continue
            if (sec, fid) in seen:
                continue  # a firm placed twice in one section (under two names): keep the better tier
            seen.add((sec, fid))
            out[sec].append((int(t["rank"]), fid))
    return out, missing


def k(n: float) -> str:
    return f"${round(n / 1000)}k"


def pay_lists(pay: list[dict], names: dict[str, str]) -> tuple[list[dict], dict[str, list[dict]]]:
    """Two pay lists for the Global board, plus pay lines to show per firm.

    US H-1B medians are kept in pay.jsonl for reference only: they pool every role a firm files for, so a firm
    that sponsors many junior or support staff (SIG's median is $91k against a posted $300k graduate base)
    looks badly underpaid.
    """
    recs: list[dict] = []
    shown: dict[str, list[dict]] = defaultdict(list)

    # Posted graduate base pay (job ads), banded. A firm's best-paid graduate research, trading or engineering role
    # counts, from Quant Blueprint's collection or the firm's own job board (US pay-transparency ranges, top of range).
    QUANT_ROLE = re.compile(r"quant|research|trad(er|ing) |trader|software|engineer|developer|machine learning|algorithm", re.I)
    NOT_QUANT = re.compile(r"operations|assistant|analyst|floor|business|production|portfolio finance|recruit", re.I)
    posted: dict[str, dict] = {}
    for r in pay:
        fid = names.get(r.get("match") or "")
        if not fid or r.get("level") not in ("new_grad", "entry"):
            continue
        if r.get("source") == "quant_blueprint" and r.get("base_usd"):
            rec = {**r, "base_usd": r["base_usd"], "_from": "quantblueprint.com"}
        elif r.get("source") == "job_board" and r.get("base_high_usd") and QUANT_ROLE.search(r.get("title") or "") and not NOT_QUANT.search(r.get("title") or ""):
            rec = {**r, "base_usd": r["base_high_usd"], "_from": "firm job board"}
        else:
            continue
        if fid not in posted or rec["base_usd"] > posted[fid]["base_usd"]:
            posted[fid] = rec
    bands = [(300_000, "$300k"), (250_000, "$250–299k"), (200_000, "$200–249k"), (150_000, "$150–199k"), (0, "under $150k")]
    tiers = []
    for i, (floor, label) in enumerate(bands):
        ceil = bands[i - 1][0] if i else math.inf
        firms = [{"firm": r["match"], "match": r["match"]} for r in posted.values() if floor <= r["base_usd"] < ceil]
        if firms:
            tiers.append({"label": label, "rank": i + 1, "firms": firms})
    if len(posted) >= 6:
        any_r = next(iter(posted.values()))
        recs.append(
            {
                "source_id": "quantblueprint-posted-graduate-base",
                "w_note": "Posted pay from job ads is exact but covers base only (bonus extra) and only firms that post ranges.",
                "title": "Posted base pay in graduate job ads (best-paid graduate quant role per firm; Quant Blueprint and firms' own job boards)",
                "publisher": "Quant Blueprint and job boards",
                "url": any_r["url"],
                "date": str(any_r.get("date") or any_r["year"]),
                "kind": "tiers",
                "measures": "pay",
                "scope": "all",
                "w": 0.6,
                "tiers": tiers,
            }
        )
    for fid, r in posted.items():
        shown[fid].append({"label": f"Posted graduate base, {r['year']}", "text": f"up to {k(r['base_usd'])}", "note": "job ads; bonus extra", "source": r["_from"], "url": r["url"], "usd": r["base_usd"]})

    # A graduate pay index of total-pay ranges: each distinct range is a tier, best midpoint first.
    idx = [r for r in pay if "quantt.co.uk" in r.get("url", "") and r.get("total_low_usd") and names.get(r.get("match") or "")]
    if idx:
        ranges = sorted({(r["total_low_usd"], r["total_high_usd"]) for r in idx}, key=lambda b: (-(b[0] + b[1]), -b[1]))
        tiers = [
            {
                "label": f"{k(lo)}–{k(hi)}",
                "rank": i + 1,
                "firms": [{"firm": r["match"], "match": r["match"]} for r in idx if (r["total_low_usd"], r["total_high_usd"]) == (lo, hi)],
            }
            for i, (lo, hi) in enumerate(ranges)
        ]
        recs.append(
            {
                "source_id": "quantt-2026-graduate-pay-index",
                "w_note": "Mostly Glassdoor ranges, and Quantt's own guides contradict firms' posted pay: a small weight.",
                "title": "Quant Graduate Pay Index 2026 (entry-level total pay ranges)",
                "publisher": "Quantt",
                "url": idx[0]["url"],
                "date": str(idx[0].get("date") or idx[0]["year"]),
                "kind": "tiers",
                "measures": "pay",
                "scope": "all",
                # Mostly Glassdoor ranges, and its own guides contradict firms' posted pay: a small weight.
                "w": 0.4,
                "tiers": tiers,
            }
        )
        for r in idx:
            shown[names[r["match"]]].append(
                {"label": f"Graduate total pay, {r['year']}", "text": f"{k(r['total_low_usd'])}–{k(r['total_high_usd'])}", "note": "Quantt index, mostly Glassdoor", "source": "quantt.co.uk", "url": r["url"],
                 "usd": round((r["total_low_usd"] + r["total_high_usd"]) / 2)}
            )
    # Intern pay posted in firms' own US job ads (Greenhouse, Lever, Ashby), shown but not scored: only a few dozen
    # firms post it. Quant and trading internships first, else software; annual figures are converted at 2,080 hours.
    # (levels.fyi's internship data is no longer used: its robots.txt bars Anthropic's crawlers from those pages.)
    US = (", NY", ", IL", ", MA", ", TX", ", PA", ", FL", ", CT", ", CA", ", NJ", ", WA", ", CO", ", GA", ", NC", ", MD", ", DC",
          "New York", "Chicago", "United States")
    QUANT = {"quant_researcher", "quant_trader", "trader"}
    posted: dict[str, list[tuple[float, float, dict]]] = defaultdict(list)
    for r in pay:
        fid = names.get(r.get("match") or "")
        if not fid or r.get("source") != "job_board" or r.get("level") != "intern" or (r.get("year") or 0) < 2026:
            continue
        if r.get("role") not in QUANT | {"software_engineer"} or not any(k in (r.get("location") or "") for k in US):
            continue
        if r.get("hourly_low_usd"):
            lo, hi = r["hourly_low_usd"], r.get("hourly_high_usd") or r["hourly_low_usd"]
        elif r.get("base_low_usd") and r.get("period") == "year":
            lo, hi = r["base_low_usd"] / 2080, (r.get("base_high_usd") or r["base_low_usd"]) / 2080
        else:
            continue
        posted[fid].append((lo, hi, r))
    for fid, xs in posted.items():
        quant = [x for x in xs if x[2]["role"] in QUANT]
        xs = quant or xs
        year = max(x[2]["year"] for x in xs)
        xs = [x for x in xs if x[2]["year"] == year]
        lo, hi = min(x[0] for x in xs), max(x[1] for x in xs)
        text = f"${lo:.0f}/h" if round(lo) == round(hi) else f"${lo:.0f}–{hi:.0f}/h"
        n = len(xs)
        shown[fid].append(
            {
                "label": f"Intern pay, {year}",
                "text": text,
                "note": f"{'quant and trading' if quant else 'software'} interns, posted in {n} US job ad{'s' if n > 1 else ''}",
                "source": "job board",
                "url": xs[0][2]["url"],
                "usd": round((lo + hi) / 2),
            }
        )
    # Elsewhere, intern pay that eFinancialCareers reported from job listings and offers (2026 cohorts on).
    efc: dict[str, list[dict]] = defaultdict(list)
    for r in pay:
        fid = names.get(r.get("match") or "")
        if fid and fid not in posted and r.get("source") == "efinancialcareers" and r.get("level") == "intern" and r.get("hourly_usd") and (r.get("year") or 0) >= 2026:
            efc[fid].append(r)
    for fid, xs in efc.items():
        year = max(r["year"] for r in xs)
        xs = [r for r in xs if r["year"] == year]
        lo, hi = min(r["hourly_usd"] for r in xs), max(r["hourly_usd"] for r in xs)
        text = f"${lo:.0f}/h" if round(lo) == round(hi) else f"${lo:.0f}–{hi:.0f}/h"
        where = next((r["location"] for r in xs if r.get("location")), None)
        shown[fid].append(
            {
                "label": f"Intern pay, {year}",
                "text": text,
                "note": f"reported by eFinancialCareers{f' ({where})' if where else ''}",
                "source": "efinancialcareers.com",
                "url": xs[0]["url"],
                "usd": round((lo + hi) / 2),
            }
        )
    for r in pay:
        fid = names.get(r.get("match") or "")
        if not fid or r.get("currency") != "INR" or r.get("level") != "new_grad" or not r.get("total_local"):
            continue
        if "NewsX" not in r.get("source", "") and "Careers360" not in r.get("source", ""):
            continue
        crore = r["total_local"] / 1e7
        line = {
            "label": f"IIT campus offer, {r['year']}",
            "text": f"₹{crore:.2g} crore" if crore >= 1 else f"₹{r['total_local'] / 1e5:.0f} lakh",
            "note": "reported package (CTC), not official",
            "source": host(r["url"]),
            "url": r["url"],
        }
        if not any(x["label"] == line["label"] for x in shown[fid]):
            shown[fid].append(line)

    # China campus and intern pay as reported (self-reported offer cards, firms' recruiting posters): display only.
    cny: dict[tuple[str, str, str], list[dict]] = defaultdict(list)
    for r in pay:
        fid = names.get(r.get("match") or "")
        if not fid or r.get("currency") != "CNY" or (r.get("year") or 0) < 2023 or r.get("level") not in ("new_grad", "intern"):
            continue
        v = r.get("base_local") or r.get("total_local")
        if v and r.get("period") in ("year", "month", "day"):
            cny[(fid, r["level"], r["period"])].append({**r, "_v": v})
    for (fid, level, period), rows in sorted(cny.items()):
        if any(x["label"].startswith("China " + ("campus" if level == "new_grad" else "intern")) for x in shown[fid]):
            continue  # one line per kind: the first period found
        vals = sorted(x["_v"] for x in rows)
        fmt = (lambda v: f"¥{v / 1e6:.2g}M" if v >= 1e6 else f"¥{round(v / 1000)}k") if period == "year" else (lambda v: f"¥{v:,.0f}")
        text = fmt(vals[0]) if vals[0] == vals[-1] else f"{fmt(vals[0])}–{fmt(vals[-1])}"
        year = max(x["year"] for x in rows)
        shown[fid].append(
            {
                "label": f"China {'campus' if level == 'new_grad' else 'intern'} pay, {year}",
                "text": f"{text} a {period}",
                "note": f"reported ({len(rows)} figure{'s' if len(rows) > 1 else ''}; offer cards or recruiting posters)",
                "source": host(rows[0]["url"]),
                "url": rows[0]["url"],
            }
        )
    return recs, shown


def fit(W: np.ndarray, F: np.ndarray) -> np.ndarray:
    """Bradley-Terry by the MM algorithm. W[i, j] is the weight of i placed above j; F[i] extra wins over an average
    firm. The prior is a tie against that average firm (strength 1), which also fixes the scale."""
    N = W + W.T
    wins = W.sum(axis=1) + PRIOR / 2 + F
    p = np.ones(len(F))
    for _ in range(5000):
        den = (N / (p[:, None] + p[None, :])).sum(axis=1) + (PRIOR + F) / (p + 1.0)
        nxt = wins / den
        done = np.max(np.abs(np.log(nxt) - np.log(p))) < 1e-10
        p = nxt
        if done:
            break
    return np.log(p)


def cut(scores: list[tuple[str, float]]) -> dict[str, int]:
    """Tier index per firm: natural breaks (Jenks), i.e. the split that keeps each tier's scores as close together
    as possible, found by dynamic programming with each tier held within SIZE_RANGE of its target size."""
    n = len(scores)
    k = len(TIER_SHARES)
    pre, pre2 = [0.0], [0.0]
    for _, x in scores:
        pre.append(pre[-1] + x)
        pre2.append(pre2[-1] + x * x)

    def cost(a: int, b: int) -> float:  # squared deviation of scores[a:b] from their mean
        return (pre2[b] - pre2[a]) - (pre[b] - pre[a]) ** 2 / (b - a)

    lo = [max(1, math.floor(n * sh * SIZE_RANGE[0])) for sh in TIER_SHARES]
    hi = [max(lo[t], math.ceil(n * sh * SIZE_RANGE[1])) for t, sh in enumerate(TIER_SHARES)]
    INF = math.inf
    best = [[INF] * (n + 1) for _ in range(k)]
    back = [[0] * (n + 1) for _ in range(k)]
    for e in range(lo[0], min(hi[0], n) + 1):
        best[0][e] = cost(0, e)
    for t in range(1, k):
        for e in range(1, n + 1):
            for size in range(lo[t], hi[t] + 1):
                a = e - size
                if a < 1 or best[t - 1][a] == INF:
                    continue
                c = best[t - 1][a] + cost(a, e)
                if c < best[t][e]:
                    best[t][e], back[t][e] = c, a
    if best[k - 1][n] == INF:
        # Too few firms for every tier at its minimum size: split evenly instead.
        return {fid: min(k - 1, i * k // n) for i, (fid, _) in enumerate(scores)}
    bounds, e = [], n
    for t in range(k - 1, 0, -1):
        e = back[t][e]
        bounds.append(e)
    bounds.reverse()
    tier = {}
    for t, (a, b) in enumerate(zip([0] + bounds, bounds + [n])):
        for fid, _ in scores[a:b]:
            tier[fid] = t
    return tier


def source_tiers(rec: dict, names: dict[str, str]) -> list[dict]:
    """A source's tiers with our firm ids, plus the names it ranks that aren't in the dataset."""
    out = []
    for t in sorted((t for t in rec["tiers"] if isinstance(t.get("rank"), int)), key=lambda t: t["rank"]):
        ids, other = [], []
        for f in t["firms"]:
            fid = names.get(f.get("match") or "")
            (ids if fid else other).append(fid or f["firm"])
        out.append({"label": t["label"], "rank": t["rank"], "ids": list(dict.fromkeys(ids)), "other": other})
    return out


def describe(rec: dict, rank: int) -> str:
    if rec["kind"] == "grouping":
        return re.sub(r"\s*\(.*?\)\s*", " ", rec["tiers"][0]["label"]).strip()[:48] or "named"
    if rec["kind"] == "ranking":
        return f"#{rank} of {sum(len(t['firms']) for t in rec['tiers'])}"
    labels = [t["label"] for t in rec["tiers"] if t["rank"] == rank]
    lab = re.sub(r"\s*\(.*?\)\s*", " ", labels[0] if labels else str(rank)).strip()
    lab = re.split(r":\s", lab)[0].strip()[:40]
    n_t = len({t["rank"] for t in rec["tiers"] if isinstance(t.get("rank"), int)})
    nth = {1: "top", 2: "2nd", 3: "3rd"}.get(rank, f"{rank}th")
    # A label that is only the tier's number ("4") says nothing the position doesn't.
    return f"{nth} of {n_t} tiers" if lab == str(rank) else f"{lab} · {nth} of {n_t} tiers"


FACT_LABELS = {
    "net_trading_revenue_usd_bn": "Net trading revenue",
    "net_income_usd_bn": "Net profit",
    "ebitda_usd_bn": "EBITDA",
    "net_gains_since_inception_usd_bn": "Net gains for investors since launch",
    "aum_usd_bn": "Hedge fund AUM",
    "return_pct": "Return",
    "aum_band": "AUM band",
}


def fmt_value(v, unit: str) -> str:
    if unit == "pct":
        return f"{float(v):.1f}%"
    if unit == "cny_band":
        m = re.match(r"^(\d+)(?:-(\d+))?亿(\+?)", str(v))
        if m:
            lo = int(m.group(1)) / 10
            hi = int(m.group(2)) / 10 if m.group(2) else None
            return f"RMB {lo:g}–{hi:g}bn" if hi else f"RMB {lo:g}bn{'+' if m.group(3) else ''}"
        return str(v)
    sym = {"usd_bn": "$", "eur_bn": "€", "gbp_bn": "£"}.get(unit, "")
    v = float(v)
    return f"{sym}{v:.1f}bn" if v >= 1 else f"{sym}{round(v * 1000)}m"


def host(url: str) -> str:
    m = re.match(r"https?://(?:www\.|m\.)?([^/]+)", url)
    return m.group(1) if m else url


SITES = {"blind": "Blind", "indeed": "Indeed", "comparably": "Comparably", "kununu": "Kununu", "glassdoor": "Glassdoor"}


def rating_facts(ratings: list[dict], names: dict[str, str]) -> dict[str, list[dict]]:
    """One "Employee rating" line per firm: the site with the most reviews (at least 10), plus its work-life score."""
    best: dict[str, dict] = {}
    for r in ratings:
        fid = names.get(r.get("match") or "")
        if not fid or not r.get("rating") or (r.get("reviews") or 0) < 10:
            continue
        if fid not in best or (r.get("reviews") or 0) > (best[fid].get("reviews") or 0):
            best[fid] = r
    out: dict[str, list[dict]] = {}
    for fid, r in best.items():
        scale = r.get("scale") or 5
        extra = f", work-life {r['wlb']:g}" if r.get("wlb") else ""
        out[fid] = [
            {
                "label": f"Employee rating, {str(r.get('date') or '')[:4]}".rstrip(", "),
                "text": f"{r['rating']:g}/{scale:g}",
                "note": f"{SITES.get(r.get('site'), r.get('site'))}, {r['reviews']:,} reviews{extra}",
                "source": host(r["url"]),
                "url": r["url"],
            }
        ]
    return out


def list_facts(lists: list[dict], names: dict[str, str]) -> dict[str, list[dict]]:
    """Unscored lists marked `as_fact` (awards, index membership, crypto mentions) as one line per firm and kind,
    with the years and the tier labels (e.g. city and size of a Built In award) joined up."""
    got: dict[tuple[str, str], dict] = {}
    for r in lists:
        text = r.get("as_fact")
        if not text:
            continue
        year = str(r["date"])[:4]
        for t in r["tiers"]:
            for f in t["firms"]:
                fid = names.get(f.get("match") or "")
                if not fid:
                    continue
                g = got.setdefault((fid, text), {"years": set(), "url": r["url"], "latest": ""})
                g["years"].add(year)
                if year >= g["latest"]:
                    g["latest"], g["url"] = year, r["url"]
    out: dict[str, list[dict]] = defaultdict(list)
    for (fid, text), g in sorted(got.items()):
        years = sorted(g["years"])
        out[fid].append({"label": text, "text": ", ".join(years), "note": None, "source": host(g["url"]), "url": g["url"]})
    return out


def short_list(name: str) -> str:
    for key, short in (("LCH", "LCH Investments' ranking"), ("With Intelligence", "With Intelligence's list"), ("Pensions & Investments", "P&I's list")):
        if key in name:
            return short
    return name.split(":")[0].split("(")[0].strip()[:40]


def size_facts(size: list[dict], names: dict[str, str]) -> dict[str, list[dict]]:
    """Firm id -> short display facts (the latest year of each measure), with their sources."""
    raw: dict[str, list[dict]] = defaultdict(list)
    for r in size:
        if r.get("explicit") is False:
            continue
        if r["kind"] == "fact":
            fid = names.get(r.get("match") or "")
            if fid and r["metric"] in FACT_LABELS:
                raw[fid].append({"metric": r["metric"], "year": r.get("year"), "text": fmt_value(r["value"], r["unit"]), "url": r["url"], "fund": None, "rank": None, "list": None})
            continue
        n = len(r["entries"])
        for e in r["entries"]:
            fid = names.get(e.get("match") or "")
            if not fid or r["metric"] not in FACT_LABELS or e.get("value") in (None, ""):
                continue
            # Name the fund when a list has several per firm (Bloomberg's tally), but not a firm's own name.
            is_fund = r["metric"] == "return_pct" and e["firm"] != e.get("match") and not re.search(r"[一-鿿]", e["firm"])
            raw[fid].append(
                {
                    "metric": r["metric"],
                    "year": e.get("year"),
                    "text": fmt_value(e["value"], e.get("unit", "")),
                    "url": r["url"],
                    "fund": e["firm"] if is_fund else None,
                    "rank": f"#{e['rank']} of {n}" if e.get("rank") and r["metric"] != "return_pct" else None,
                    "list": r["list"],
                }
            )
    out: dict[str, list[dict]] = {}
    for fid, items in raw.items():
        facts = []
        for metric, label in FACT_LABELS.items():
            ms = [i for i in items if i["metric"] == metric]
            if not ms:
                continue
            year = max(i["year"] or 0 for i in ms)
            latest = [i for i in ms if (i["year"] or 0) == year]
            if metric == "return_pct" and any(i["fund"] for i in latest):
                text = ", ".join(f"{i['fund']} {i['text']}" for i in latest[:3])
            else:
                text = latest[0]["text"]
            src = latest[0]
            facts.append(
                {
                    "label": f"{label}, {year}" if year else label,
                    "text": text,
                    "note": f"{src['rank']} in {short_list(src['list'])}" if src["rank"] else None,
                    "source": host(src["url"]),
                    "url": src["url"],
                }
            )
        out[fid] = facts
    return out


def main() -> int:
    firms = json.loads((DATA / "quant_firms.json").read_text(encoding="utf-8"))["firms"]
    names = {f["name"]: f["id"] for f in firms}
    by_id = {f["id"]: f for f in firms}

    lists = read_jsonl(TIERS / "lists.jsonl")
    pay_recs, pay_shown = pay_lists(read_jsonl(TIERS / "pay.jsonl"), names)
    lists += pay_recs
    facts = size_facts(read_jsonl(TIERS / "size.jsonl"), names)
    for fid, lines in pay_shown.items():
        facts[fid] = lines + facts.get(fid, [])
    for fid, lines in list_facts(lists, names).items():
        facts[fid] = facts.get(fid, []) + lines
    for fid, lines in rating_facts(read_jsonl(TIERS / "ratings.jsonl"), names).items():
        facts[fid] = facts.get(fid, []) + lines
    problems = []

    out_boards = []
    used_sources: dict[str, dict] = {}
    rng = np.random.default_rng(7)
    for bkey, b in BOARDS.items():
        region = b.get("region")
        in_region = (lambda fid: True) if not region else (lambda fid: any(o["country_code"] in region for o in by_id[fid]["offices"]))
        recs = [
            r
            for r in lists
            if r.get("scope") in b["scopes"] | b.get("local", set())
            and r.get("w", 1) > 0
            and (r["kind"] in ("tiers", "ranking") or r.get("top_of_field"))
        ]
        # Each source as (weight, pairs, field wins, placements) over firms in this board's region.
        per_source = []
        evidence: dict[str, list[dict]] = defaultdict(list)
        local_firms: set[str] = set()
        for r in recs:
            secs, missing = placements(r, names)
            problems += [f"{r['source_id']}: no firm named {m!r}" for m in missing]
            secs = {k: [(rk, fid) for rk, fid in v if in_region(fid)] for k, v in secs.items()}
            n_firms = sum(len(v) for v in secs.values())
            if not n_firms:
                continue
            w = r.get("w", 1.0) * recency(r["date"])
            pairs: list[tuple[str, str, float]] = []
            field: dict[str, float] = defaultdict(float)
            if r.get("top_of_field"):
                for items in secs.values():
                    for _, fid in items:
                        field[fid] += w * FIELD
            if r["kind"] != "grouping":
                # Each firm's comparisons in this list sum to about w, however long the list is.
                per = w / max(1, n_firms - 1)
                for items in secs.values():
                    for i, (ra, a) in enumerate(items):
                        for rb, c in items[i + 1 :]:
                            if ra < rb:
                                pairs.append((a, c, per))
                            elif rb < ra:
                                pairs.append((c, a, per))
            per_source.append((r, pairs, field))
            for items in secs.values():
                for rank, fid in items:
                    evidence[fid].append({"source": r["source_id"], "placed": describe(r, rank), "_w": w, "_top": rank == 1 and r["kind"] != "grouping"})
                    if r.get("scope") in b.get("local", set()):
                        local_firms.add(fid)
        players = sorted(evidence)
        if not players:
            continue
        if region and len(local_firms) < MIN_LOCAL_FIRMS:
            print(f"{bkey}: skipped, local lists place only {len(local_firms)} firms")
            continue
        idx = {fid: i for i, fid in enumerate(players)}
        n = len(players)
        Ws, Fs = [], []
        for _, pairs, field in per_source:
            W = np.zeros((n, n))
            for a, c, g in pairs:
                W[idx[a], idx[c]] += g
            F = np.zeros(n)
            for fid, g in field.items():
                F[idx[fid]] += g
            Ws.append(W)
            Fs.append(F)
        Ws_a, Fs_a = np.array(Ws), np.array(Fs)
        scores = fit(Ws_a.sum(axis=0), Fs_a.sum(axis=0))

        # One mention isn't enough to place anyone.
        eligible = [fid for fid in players if len({e["source"] for e in evidence[fid]}) >= MIN_SOURCES]
        if len(eligible) < MIN_BOARD_FIRMS:
            print(f"{bkey}: skipped, only {len(eligible)} firms with two sources")
            continue
        ranked = sorted(((fid, float(scores[idx[fid]])) for fid in eligible), key=lambda x: (-x[1], by_id[x[0]]["name"]))
        tiers = cut(ranked)
        sizes = [sum(1 for t in tiers.values() if t == k) for k in range(len(TIER_KEYS))]

        # Stability: refit on sources resampled with replacement, cutting at the same tier sizes.
        seen = defaultdict(lambda: np.zeros(len(TIER_KEYS)))
        elig_idx = np.array([idx[fid] for fid in eligible])
        for _ in range(BOOT):
            c = rng.multinomial(len(per_source), [1 / len(per_source)] * len(per_source)).astype(float)
            sc = fit(np.tensordot(c, Ws_a, axes=1), c @ Fs_a)[elig_idx]
            order = np.argsort(-sc, kind="stable")
            pos = 0
            for t, size in enumerate(sizes):
                for k in order[pos : pos + size]:
                    seen[eligible[k]][t] += 1
                pos += size

        lo, hi = ranked[-1][1], ranked[0][1]
        bfirms = []
        for fid, sc in ranked:
            ev = sorted(evidence[fid], key=lambda e: -e["_w"])
            n_src = len({e["source"] for e in ev})
            tops = sum(1 for e in ev if e["_top"])
            why = f"Placed by {n_src} sources; top tier or #1 in {tops}." if tops else f"Placed by {n_src} sources."
            dist = seen[fid] / BOOT
            bfirms.append(
                {
                    "id": fid,
                    "tier": TIER_KEYS[tiers[fid]],
                    "score": round((sc - lo) / (hi - lo), 3) if hi > lo else 1.0,
                    "lists": n_src,
                    "stability": round(float(dist[tiers[fid]]), 2),
                    # Other tiers it lands in at least 10% of the time.
                    "also": {TIER_KEYS[t]: round(float(v), 2) for t, v in enumerate(dist) if t != tiers[fid] and v >= 0.1},
                    "why": why,
                    "evidence": [{"source": e["source"], "placed": e["placed"]} for e in ev],
                }
            )
        out_boards.append({"key": bkey, "label": b["label"], "note": b["note"], "firms": bfirms})
        for r, _, _ in per_source:
            secs, _ = placements(r, names)
            src = used_sources.setdefault(
                r["source_id"],
                {
                    "id": r["source_id"],
                    "title": r["title"],
                    "publisher": r["publisher"],
                    "url": r["url"],
                    "date": str(r["date"]),
                    "measures": r["measures"].split(":", 1)[1].strip() if r["measures"].startswith("other") else r["measures"],
                    "firms": sum(len(v) for v in secs.values()),
                    "weight": round(r.get("w", 1.0) * recency(r["date"]), 2),
                    "why": r.get("w_note"),
                    "kind": r["kind"],
                    "boards": [],
                    # The source's own tiers, for viewing it on its own.
                    "tiers": source_tiers(r, names),
                },
            )
            src["boards"].append(b["label"])
        stable = sum(1 for f in bfirms if f["stability"] >= 0.6)
        print(f"{bkey}: {len(per_source)} sources, {n} firms placed, {len(eligible)} tiered, {stable} stable (>=60%)")
        for t in TIER_KEYS:
            row = [f"{by_id[f['id']]['name']}{'' if f['stability'] >= 0.6 else '~'}" for f in bfirms if f["tier"] == t]
            if row:
                print(f"  {t} ({len(row)}): {', '.join(row)}")

    tiered = {f["id"] for b in out_boards for f in b["firms"]}
    out = {
        "updated": date.today().isoformat(),
        "about": [
            "Each source ranks firms its own way: career-site and community tier lists, employer surveys, graduate pay "
            "and, for China, size and returns. Every source says which firms it puts above which. A Bradley-Terry model "
            "pools those comparisons into one score per firm, and tiers are the natural breaks in those scores.",
            "Sources count for more when they are recent and when they state a method or a sample (a survey of "
            "thousands counts for more than one blog post). A firm needs at least two sources to be tiered, so firms "
            "with little public discussion are left off. Being left off says nothing about a firm.",
            "Pay counts through posted graduate base pay and a graduate pay index. US H-1B filings are not used for "
            "ranking, because they pool every role a firm sponsors.",
            "Every placement is tested by refitting the model 300 times on resampled sources. A firm marked borderline "
            "lands in its tier less than 60% of the time; the card shows where else it lands.",
            "This is reputation among candidates, mostly from a US and European new-graduate point of view. It is "
            "not investment advice or a judgement of any firm's quality.",
        ],
        "tiers": [{"key": t, "note": TIER_NOTES[t]} for t in TIER_KEYS],
        "boards": out_boards,
        "sources": sorted(used_sources.values(), key=lambda s: ("Global" not in s["boards"], -s["weight"], s["id"])),
        # Pay, size, results and awards for any firm that has them, shown beside the tiers and on firm cards.
        "facts": dict(sorted(facts.items())),
    }
    (DATA / "tiers.json").write_text(json.dumps(out, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    for p in sorted(set(problems)):
        print("problem:", p)
    print(f"wrote data/tiers.json: {sum(len(b['firms']) for b in out_boards)} firms tiered, {len(used_sources)} sources")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.exit(main())
