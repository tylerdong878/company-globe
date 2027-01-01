# Wave 11, aero_figures2: headcount for aero firms missing `employees`

## Method
- `lib/ab.py`: for every target in `targets.tsv` (minus hosts earlier rounds found refusing or robots-barred), fetch the home page
  through `tools/t.py` (robots-aware), then up to 4 same-host about/company/career pages, and grep for stated headcount
  sentences (English, French, German, Spanish, Italian, Portuguese, Korean, Japanese patterns). Hits reviewed by hand.
- Started 00:37 UTC (PID 1307, recorded in `pids.txt`). Raw hits in `ab_out.jsonl`.
- `ab.py` finished in about 2 minutes: 162 firms fetched (others skipped as known refusals). Usable own-page figures:
  Air Industries Group 200 (about page), EnduroSat 430 ("430+ engineers and developers", about page), Raphe mPhibr 800
  ("800 + team members", careers page). All undated, so `reason` carries the read date (2026-12-17). Other hits went to
  `rejected.tsv` (regional-only, cumulative hires, group-wide or growth targets).
- `lib/ar3.py` (PID 1799): follows investor/report links two levels from the home page and greps annual-report PDFs, for 24
  non-US listed or state firms. Almost no PDFs are linked in static HTML (JavaScript sites). Robots bars or refusals:
  plasan.com (robots disallow), havelsan.com (robots unreachable), pal.co.id (robots disallow), sami.com.sa (robots
  unreachable), spacecom 403, tecnam.com 202. Magellan's site links only quarterly reports to 2020 and the 2022 annual report.
- `lib/mg.py`: Companies House search and accounts filing history for Vertical Aerospace, Martin-Baker, Agon and Uforce: no
  iXBRL (xhtml) accounts for any of them, only PDFs (Martin-Baker's and Vertical's had no text layer in round 7). "Agon
  Limited" (NI607133) is a Northern Ireland company with no visible tie to Agon, so not used. Jetty Technologies Limited
  (08330792) appears in the search for Vertical Aerospace Ltd (probably a former name), not checked further.
- `lib/ab2.py` (PID 2431): fixed paths (/about, /about-us, /company, /careers, /en/...) for the 74 firms whose crawl found
  two pages or fewer and no hits.
- `lib/ab2.py` found only one irrelevant hit (PLD Space, an executive's former employers).
- `lib/ab3.py` (PID 2985): label-first stat blocks ("Employees 1,200+", "12,100 global team members") across all targets.
  New usable figure: EchoStar 12,100 ("12,100 global team members", echostar.com/company, undated stat block, read
  2026-12-17; not an SEC filing).
- `lib/nse.py`, `lib/nsepdf.py`, `lib/grse.py`: **NSE's annual-report API works** (`www.nseindia.com/api/annual-reports?index=equities&symbol=X`,
  robots allows; PDFs on `nsearchives.nseindia.in`). FY2025-26 annual reports gave ideaForge 536 (employees on rolls at
  31 Mar 2026), DCX Systems 141 (permanent employees on rolls at 31 Mar 2026, standalone) and GRSE 1,595 (manpower on
  payroll at 31 Mar 2026). PDFs deleted after parsing. All PIDs (1307, 1799, 2431, 2985) exited on their own.

## Results
7 records in `review.jsonl`, all `employees`; `python ../check.py review.jsonl aero` gives 0 issues.

| Firm | Value | Source | Reliability |
|---|---|---|---|
| EchoStar | 12,100 | own Company page stat block, undated (read 2026-12-17) | medium: undated |
| GRSE | 1,595 (31 Mar 2026) | Annual Report 2025-26 on NSE, Directors' Report | high |
| Raphe mPhibr | 800 | own Careers page "800 + team members", undated | medium |
| ideaForge | 536 (31 Mar 2026) | Annual Report 2025-26 on NSE | high |
| EnduroSat | 430 | own About page "Built by 430+ engineers and developers", undated | medium: may count only technical staff |
| Air Industries Group | 200 | own About page "employ approximately 200 highly skilled workers", undated | medium |
| DCX Systems | 141 (31 Mar 2026) | Annual Report 2025-26 on NSE (standalone company) | high |

## Borderline calls for a human
- **GRSE:** grse.in's robots.txt bars us (round 9), so the figure comes from the annual report as filed with the National Stock
  Exchange (an exchange register, like HKEXnews), not from grse.in. If you count that as working around the site's block, drop it.
  1,595 is the payroll total (permanent); the BRSR table adds 127 non-permanent staff (682 employees + 908 workers = 1,590 counted differently).
- **ideaForge:** 536 counts employees only; the BRSR adds 300 other-than-permanent workers (same convention question as round 7's Cochin Shipyard).
- **DCX Systems:** 141 is the standalone company; its subsidiaries (e.g. the Israeli one) aren't included.
- **EnduroSat:** "430+ engineers and developers" may leave out non-technical staff.
- **EchoStar, Air Industries, Raphe, EnduroSat:** undated own-page figures carry the read date.

## Not reached / next steps
- `founded`: not reached (no time).
- NSE works for any other Indian listed target; BSE wasn't tried. Korean DART and Taiwan doc.twse stay off (robots).
- Most European/Israeli/Turkish/Indonesian sites list reports only through JavaScript, so static crawling finds no PDFs.

## Files
`review.jsonl` (7), `rejected.tsv` (26 rows), `NOTES.md`, `pids.txt`; scripts in `lib/` (ab.py, ab2.py, ab3.py, ar3.py, mg.py,
nse.py, nsepdf.py, grse.py); raw outputs `ab_out.jsonl`, `ab2_out.jsonl`, `ab3_out.jsonl`, `ar3_out.jsonl`, `mg_out.jsonl`.
