# ai_figures, wave 12: notes (2026-12-17)

Started 11:08 UTC, hard deadline 11:50. Prior rounds (7, 9-12) already worked Companies House, YC, GLEIF, firm sites
(all then-current targets), TechNode, CJK company pages and Wikipedia (en for the first ~263 targets; zh/ja/ko and
European wikis for all then-current targets). This round did only what those rounds had not:

1. **16 targets new since round 9** (Prometheus, Niantic Spatial, All Purpose, Valkai, Arda Industries, Fragment,
   Astrocade, Brain Co., Casap, DatologyAI, Kalepa, Nevis, Pangram, Runlayer, SUNMMIO, White Circle): firm-site scan
   (`tools/site12.py`, a copy of round 7's site7.py limited to these), YC (`tools/yc12.py`), zh/ja/ko + European
   wiki (`tools/wiki12.py cjk|eu`). Extracts: `work/x_site12.jsonl`, `work/x_yc12.jsonl`, `work/x_wiki12_*.jsonl`.
2. **English Wikipedia for the ~215 targets round 9 did not reach** (`tools/wiki12.py en`, same rules as round 9:
   employee cell must cite a dated allowed source, page must link our domain).
3. **New source: job-posting text on the firm's own ATS board** (`tools/ats12.py`): for the 221 targets with a
   Greenhouse, Ashby or Lever board in `data/ai/careers/careers.jsonl`, the posting descriptions were scanned for
   the firm's own headcount statements ("we're a team of 40", "300+ employees"). Each figure is cited to the
   posting URL with the posting's published/updated date. Hits were read by hand to drop role-team sizes ("lead a
   team of 5"), customer counts and other firms' figures.

All fetches went through `tools/t.py` (robots.txt checked per host in code, 1.1 s per host). No raw pages saved.
No web searches used. Nothing barred was fetched (barred slugs filtered out of the ATS list).

## Sources and reliability

- **ATS posting text (best yield this round): 14 headcounts** from 221 boards (Ashby, Greenhouse, Lever; all
  answered 200 except one Lever 404). The firm's own words in a posting are recorded with the posting date; "about",
  "~", "over" and "N+" figures recorded as N, as in earlier rounds. Most raw hits were false positives (role team
  sizes, customer company sizes, HR client groups, SpaceX shop-floor staff), so every record was picked by hand.
- **YC (16 new targets):** Valkai 17 (domain match, undated, like Firecrawl in round 7). Name-only matches for
  Prometheus (Prometheus Fuels) and Fragment (checkfragment.com, acquired) are different companies.
- **Firm sites (16 new targets):** only Kalepa's founding year (2018, company page and JSON-LD). Valkai's site
  "employee" hits are form dropdown ranges.
- **English Wikipedia (215 remaining targets):** 112 read before I stopped the pass at the coordinator's wrap-up
  call. No employee cell with a dated allowed citation; no Founded row for a target missing `founded` that matched
  our domain. zh/ja/ko and European wikis for the new targets: nothing (White Circle fr 404).

## Decisions for a human
- **Dated but possibly stale:** Pano AI 175 (posting 2025-06-22); Black Forest Labs "~50-person team" (2026-12-03,
  the firm's own words though it has raised large rounds); Alembic ~70 (2026-04-23).
- **ANYbotics 220** ("220-person company", 2026-09-15) chosen over the boilerplate "more than 200" in later postings.
- **Nebius 1,500** ("over 1500 employees", Greenhouse posting 2026-11-23) is the listed company's own careers text,
  not an SEC filing. Wikipedia's uncited 1,371 was not used.
- **Olix** ("talent function built for around 200 people", 2026-10-27) left out as indirect; a human may accept 200.
- **Neural Concept 160** comes from a US HR posting that also says the US team is about 20.

## Blocked or skipped
- Nothing barred fetched; barred ATS slugs filtered in code. No robots.txt denials seen. No web searches.
- Processes (mine, by PID only): wiki en (shell PID 1639) stopped at wrap-up; site12, yc12, wiki cjk/eu and ats12
  finished on their own. The founding-year ATS pass (`tools/fd12.py`) was written but never launched.

## Not reached
- English Wikipedia for the last ~103 targets (smallest firms).
- `tools/fd12.py`: founding years from ATS posting text ("Founded in 2021") for the 192 targets missing `founded`;
  ready to run (`python -I tools/fd12.py`, writes `work/x_fd12.jsonl`; set its STOP time first).
- Workday and other ATS boards (only Greenhouse/Ashby/Lever were scanned); everything in earlier rounds' "Not
  reached" (OCR of image-only UK accounts, Appier's securities report).
