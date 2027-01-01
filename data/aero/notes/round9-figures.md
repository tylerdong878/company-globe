# aero_figures (wave 9): headcount and founding years

Read date for undated pages: 2026-12-15. Web searches used: 0.

## Method (scripts in `lib/`)

- `wl.py`: for the 115 non-US targets, the English Wikipedia page, then the native-language article through its
  interlanguage link (or the native name directly). It reads the infobox employees and founded rows. Rounds 5 and 7 read only English
  infoboxes. Wikipedia returned 429 several times (shared IP); the script waits 10 s and retries once. Output `wl_out.jsonl`, log `wl.log`.
- `refpeek.py`: refetches pages with an employees row and resolves that row's footnotes (citation text + URL) into `refpeek.txt`.
- `ar.py`: annual-report PDF links on Indian investor pages (GRSE, ideaForge, DCX, Hindustan Shipyard) and the cninfo
  full-text search for PIESAT; `pie.py` re-reads the PIESAT 2025 annual report without layout mode. PDFs deleted after parsing.
- Companies House search for Agon and Uforce (`ch_out.json`).

## Records and sources

| Firm | Value | Source | Reliability |
|---|---|---|---|
| PIESAT | 1,488 employees (31 Dec 2025) | 2025年年度报告 on cninfo, 在职员工的数量合计 (parent 811 + main subsidiaries 677) | high |
| ADASpace | 353 full-time employees (30 Jun 2026) | Global Offering prospectus on HKEXnews (2026-11-05), p.180 | high: listed Nov 2026, so no annual report yet |

Both records pass `python ../check.py review.jsonl aero` (0 issues). `rejected.tsv` lists every other candidate figure I checked.

## What didn't work

- **Native-language Wikipedia** (50 of the 115 non-US targets scanned; I stopped the scan, PID 3023, at 07:18 because it found nothing usable).
  Almost every employees row has no footnote, for example KAI ko 5,098 (2023.12), IAI he about 14,767 (end 2024), Rafael he about 10,000 (2025),
  AIDC zh 5,498, Indumil es 1,413, Magellan en 3,723 (2025), Gilat en 1,159 (2025), Nara Space ko 70 (2024), iQPS ja 69 (May 2025).
  Two rows have footnotes, but the sources are old: Astroscale (FY Apr 2024 有報 on contents.xj-storage.jp, whose robots.txt disallows us) and ACSL (2021 有報 on eir-parts.net).
  Vertical Aerospace's footnoted row is from 2022. Wikipedia returned 429 often: the IP is shared, so treat it as rate-limited.
- **Robots or 403:** grse.in (robots disallow), ovzon.com investor pages (robots disallow), synspective.com IR (403),
  contents.xj-storage.jp (robots disallow).
- **No PDF links in static HTML** (pages built with JavaScript): ideaforgetech.com investors, dcxindia.com investors,
  hslvizag.in, i-qps.net/ir/library, scanway.pl/relacje-inwestorskie, invisio.com/investors.
- **Companies House:** Uforce Global Limited (16172901, incorporated 2025-01-09) may be the Uforce holding company, but uforce.com
  names no legal entity, so I didn't use it for `founded`. I found no Agon entity.

## Borderline calls for a human

- **ADASpace:** the figure comes from the HKEX listing prospectus, not an annual report. It counts full-time employees in China at 30 Jun 2026.
- **PIESAT:** the figure is the year-end total in the annual report. The company is now *ST航图 (risk warning). The report gives 成立于2008年1月24日, which matches our founded year (2008).

## Not reached / next steps

- The Wikipedia scan stopped at Quantum Systems (target 50 of 115), and US firms were left out by design (rounds 5 and 7 covered English Wikipedia).
- **Japanese firms (Astroscale, iQPS, Synspective, ACSL):** their 有報 PDFs sit on eir-parts.net or xj-storage. eir-parts.net worked for ACSL's citation link, so
  finding the latest ACSL/iQPS docIDs on eir-parts.net is the likely next step. EDINET needs an API key.
- **HKEXnews worked well** (title search JSON, then prospectus PDF). It fits any target that lists in Hong Kong.
- **cninfo full-text search works for A-shares** (search JSON, then the PDF on static.cninfo.com.cn); PIESAT was the only A-share target.
- **Founded:** not reached beyond the checks above (INVISIO, Scanway, Volatus, H55, Stark, AutoFlight and others remain).

## Files

- `review.jsonl` (2), `rejected.tsv`, `NOTES.md`, `pids.txt` (3023 stopped by PID; 3236, 4860 exited).
- `lib/wl.py`, `lib/refpeek.py`, `lib/ar.py`, `lib/ar2.py`, `lib/pie.py`, `lib/show.py`, `lib/rej.py`; outputs `wl_out.jsonl`, `refpeek.txt`,
  `ar_out.jsonl`, `ar2_out.jsonl`, `ch_out.json`. Raw PDFs were deleted after parsing.
