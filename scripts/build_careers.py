"""Careers links and open-role counts per firm: data/careers/careers.jsonl -> data/careers.json for the app.

Each input line (from the careers research, see data/careers/README.md):
  {"firm", "match", "careers_url", "students_url", "ats", "ats_slug", "jobs_total", "jobs_early", "jobs_by_city",
   "kadoa_jobs", "kadoa_early", "careers_status", "checked", "evidence"}

Open roles come from two places, and the app shows the larger count with where it came from. One is the firm's own
job board (Greenhouse, Lever or Ashby public APIs). The other is Kadoa's open quant jobs dataset (MIT licence), which
scrapes firms' career sites daily. A job-board probe can land on an old or unused board and report 0, so the larger
of the two is the better estimate.

Recruiting details come from data/careers/recruiting.jsonl when it exists (see data/careers/README.md): the month
internship applications opened per cycle, early programs for first- and second-year students, and the interview
stages as the firm describes them.

Run from the repo root: python scripts/build_careers.py [--vertical quant|ai|aero|semi|quantum|tech|bio|finance|consulting|auto|energy|medtech|consumer|industrial|media]. The
AI vertical reads data/ai/careers/*.jsonl and writes data/ai/careers.json; the others likewise under their own folder.
"""

from __future__ import annotations

import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from verticals import pick  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
VERTICAL, V = pick()
DATA = V["data"]
SRC = DATA / "careers" / "careers.jsonl"
RECRUITING = DATA / "careers" / "recruiting.jsonl"


def ok_url(u) -> str | None:
    return u if isinstance(u, str) and u.startswith(("https://", "http://")) else None


def main() -> int:
    firms = json.loads(V["firms_path"].read_text(encoding="utf-8"))["firms"]
    names = {f["name"]: f["id"] for f in firms}
    out: dict[str, dict] = {}
    problems = []
    checked = ""
    for line in SRC.read_text(encoding="utf-8").splitlines():
        if not line.strip():
            continue
        r = json.loads(line)
        fid = names.get(r.get("match") or "")
        if not fid:
            problems.append(f"no firm named {r.get('match')!r} ({r.get('firm')})")
            continue
        # 403 is a bot check on a page that exists (Citadel, HRT); a 404 is a dead link.
        careers = ok_url(r.get("careers_url")) if r.get("careers_status") in (None, 200, 301, 302, 403) else None
        board = (r.get("jobs_total") or 0, r.get("jobs_early") or 0)
        kadoa = (r.get("kadoa_jobs") or 0, r.get("kadoa_early") or 0)
        ats = r.get("ats_name") or r.get("ats")
        jobs, early, via = (board[0], board[1], ats) if board[0] >= kadoa[0] else (kadoa[0], kadoa[1], "kadoa")
        rec = {
            "careers": careers,
            "students": ok_url(r.get("students_url")),
            "jobs": jobs or None,
            "early": early or None,
            "via": via if jobs else None,
        }
        cities = r.get("jobs_by_city") or {}
        if via == ats and cities:
            rec["cities"] = dict(sorted(cities.items(), key=lambda kv: -kv[1])[:8])
        if any(v for v in rec.values()):
            rec["_checked"] = str(r.get("checked") or "")
            out[fid] = rec
        checked = max(checked, str(r.get("checked") or ""))
    # Each firm keeps its own snapshot date when it's older than the newest one (rows come from several crawls).
    for rec in out.values():
        own = rec.pop("_checked", "")
        if own and own != checked:
            rec["checked"] = own
    if RECRUITING.exists():
        for line in RECRUITING.read_text(encoding="utf-8").splitlines():
            if not line.strip():
                continue
            r = json.loads(line)
            fid = names.get(r.get("match") or "")
            if not fid:
                problems.append(f"recruiting: no firm named {r.get('match')!r} ({r.get('firm')})")
                continue
            rec = out.setdefault(fid, {"careers": None, "students": None, "jobs": None, "early": None, "via": None})
            opens = {k: v for k, v in (r.get("intern_opens") or {}).items() if isinstance(v, str) and len(v) >= 7}
            if opens:
                rec["opens"] = dict(sorted(opens.items()))
            if isinstance(r.get("newgrad_first_seen"), str):
                rec["newgrad"] = r["newgrad_first_seen"]
            if r.get("intern_window_stated"):
                rec["stated"] = r["intern_window_stated"].strip()
            programs = [
                {"name": p["name"], "for": p.get("for"), "when": p.get("when"), "url": ok_url(p.get("url"))}
                for p in r.get("programs") or []
                if p.get("name")
            ]
            if programs:
                rec["programs"] = programs
            if r.get("interview"):
                rec["interview"] = r["interview"].strip()
                rec["interviewUrl"] = ok_url(r.get("interview_url"))
    doc = {
        "checked": checked,
        "about": "Careers pages found from each firm's site. Open roles are a snapshot from the firm's job board "
        + ("(Greenhouse, Lever or Ashby) or Kadoa's open quant jobs dataset (MIT licence), whichever lists more."
           if VERTICAL == "quant" else "(Greenhouse, Lever, Ashby or Workday) or the total its own results page prints."),
        "firms": dict(sorted(out.items())),
    }
    (DATA / "careers.json").write_text(json.dumps(doc, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    for p in problems:
        print("problem:", p)
    n_c = sum(1 for v in out.values() if v["careers"])
    n_j = sum(1 for v in out.values() if v["jobs"])
    print(f"wrote {(DATA / 'careers.json').relative_to(ROOT).as_posix()}: {len(out)} firms, {n_c} careers links, {n_j} with open roles")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.exit(main())
