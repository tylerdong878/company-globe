# figures: semiconductors wave 11 (semi_figures4) notes

All pages read on 2026-12-16/17 (UTC), started 00:35 UTC with a 01:00 deadline, so coverage is short. Web searches: 0.
Every request went through tools/t.py (robots.txt checked per host); PDFs were downloaded with curl only after
t.robots() allowed the URL, read with `pdftotext -raw -enc UTF-8` (NFKC) and deleted straight after.
Scripts: work/wiki.py (en/ja Wikipedia infoboxes, top 130 targets), work/eu.py (link and text scan of a page),
work/pdf.py (PDF grep), work/about.py (home/about/careers scan, 18 firms). Extracts: work/wiki.jsonl, work/about.jsonl.
No background processes left running (the one wiki crawl the harness backgrounded finished on its own).

## Sources and reliability

- **Elmos Semiconductor 1,337 (high):** Geschäftsbericht 2025, ESRS S1-6 table, "Zahl der Beschäftigten ... 1.337",
  persons at 31 Dec 2025. Includes trainees, students and agency workers. The 5-year summary also gives an annual
  average ("Mitarbeiter im Jahresmittel"), 1,150 for 2025 if the columns run 2021-2025; I used the stated year-end total.
- **Ibiden 11,105 (high):** Integrated Report 2026, "No. of employees 11,105 (As of March 31, 2026)", group; regional rows sum to it.
- **ViTrox 959 (high):** Sustainability Report 2025, "total workforce ... progressing from 939 to 959 employees".
  (English Wikipedia's "1,039+ (July 2023)" is older and differs.)
- **Smart Photonics 200 (medium):** careers page, "200+ Employees", undated; recorded as N per the task's N+ rule.
- **Wikipedia infoboxes (low):** the crawl found 9 figures among the top 130 targets, all old, undated or uncited
  (my citation parser returned no refs); none were used. They are listed in rejected.tsv.

## Blocked or unusable

- ASE (403), Vanguard/VIS (403), Melexis (403); WIN Semiconductors' robots.txt disallows us; BrainChip's investors page
  redirects to a staging host that robots.txt disallows.
- listedcompany.com IR hosts (Micro-Mechanics, Silicon Craft) returned 202 or empty bodies; not retried.
- VIGO Photonics' 2025 consolidated report gives only average FTEs (225.41), not headcount.

## For a human

- Elmos 1,337 counts agency workers and trainees; the 2025 annual average (1,150 if the column reading is right) is
  much lower, partly because the group was restructured on 1 January 2025.
- Smart Photonics 200 is a floor from an undated careers page.

## Not reached

- Japanese 有価証券報告書 (Samco, Stella Chemifa: no text before; TESEC: 500 before), cninfo A-shares, HKEX annual
  reports, Korean firms (IR pages point to DART), most US firms (10-K only). No `founded` work was done.

## Result

`review.jsonl`: 4 `update` records, all set `employees` (checker: 0 issues). `rejected.tsv`: 32 firms.
