# ai_figures, wave 7: notes (2026-12-14)

Output: `review.jsonl` (37 update records, one per firm: 26 `employees`, 13 `founded`; `python ../check.py review.jsonl ai` reports 0 issues),
`rejected.tsv` (firms checked and left out, with the reason). Evidence extracts are in `work/`: `x_ch7.jsonl` and
`x_ixbrl7.jsonl` (Companies House), `x_yc7.jsonl` (YC), `x_site7.jsonl` (firm sites, all 489 targets with a website),
`x_cjk7.jsonl` (second pass over Chinese, Japanese, Korean and Taiwanese sites with native-language patterns),
`x_tn7.jsonl` (TechNode), `x_sa7.jsonl` (SiliconANGLE, empty: see Blocked). Scripts are in `tools/` (`ch7.py`,
`ixbrl7.py`, `yc7.py`, `site7.py`, `site7_lib.py`, `cjk7.py`, `sa7.py`, `tn7.py`, `probe7.py`, `add7.py`, `show7.py`).
Every fetch goes through `t.py` (robots.txt checked in code for each host and after redirects). PDFs were deleted
right after pdftotext; the yc-oss all.json was parsed in memory, never saved.

## Sources and reliability

- **UK Companies House (done first, as asked).** All 20 UK targets searched. Only three entities had e-filed (xhtml)
  accounts with `AverageNumberEmployeesDuringPeriod`, and each is the **first-period average of a new company**,
  which the brief bars: Olix Computing Ltd 13 (2024-03-22 to 2025-08-31, director James Dacombe), Boltz Ltd 7
  (2024-08-28 to 2025-12-31; the accounts name **Boltz PBC Inc** in the US as parent, so the UK company is a
  subsidiary) and Callosum Ltd 5 (micro accounts, 2024-11-13 to 2025-12-31). Metaview Global Ltd (9) and Runware Ltd
  (6, later 6 for a half-year to 2025-12-31) were re-read and left out again, as in round 10. Isomorphic Labs,
  InstaDeep, PolyAI, Orbital Witness and Ultromics filed new accounts in 2026 but still only as PDFs (no xhtml).
  Ineffable Intelligence, Recursive Superintelligence, SolveAI, Volta Infrastructure (holding company) and Inherent
  (Inherent Laboratories Ltd, 2026-01-16, not matched by director) are too new to have accounts. No UK entity was
  found for Granola, Agon or Xelix.
- **Firm sites (best yield this round).** Homepage plus up to 5 same-host about, company, careers and team links for
  every target with a website (430 loaded). Figures were taken only where the firm states its own headcount
  ("300+ Employees Worldwide", "a team of over 300 people"). Pages carry no date of their own, so each `reason` gives
  the read date (2026-12-14). JSON-LD `numberOfEmployees` ranges (Luma, EvenUp, Eve, Sublime Security) were left out;
  CADDi's JSON-LD gives a single figure (minValue 911, "Global employees") and was used.
- **YC (yc-oss all.json by domain, then the company page):** one new usable team size, Firecrawl 46 (undated, like
  Giga's in round 10). Name-only matches (Modal, Runway, Magic, Pearl, Nimble, Wabi, Instinct and others) were all
  different companies.
- **Listed AI companies:** Saltlux's 2026 company-introduction PDF gives a group total (about 450). Nebius's
  investor hub links no annual report in its HTML and its 20-F is SEC-only; one web search returned only third-party
  aggregators (arincen, tickerleague, Revelio), which were not used. Appier's IR page holds only a FISCO research
  report (2026-03-30) with no headcount. Kodiak, Cerebras and Agility: SEC-only, skipped as before.
- **Preferred Networks** factsheet PDF (linked from its company page): 従業員数 約450名. Its robots.txt returns an HTML
  page (soft 404), so there are no rules; earlier rounds had seen errors there.
- **TechNode WP REST** (52 Chinese non-division targets, 43 with posts): Infinigence AI "Founded in 2023"
  (2026-10-12) and RobotEra "Founded in 2023 by ... Chen Jianyu and Xi Yue" (2026-09-08). HiDream.ai's "roughly 200
  to 300 by May 2026" is a range and was left out.

## Decisions for a human

- **Approximate figures recorded as the round number:** "N+", "over N" and "more than N" as N, as in earlier rounds.
  Also three "about" figures: Deep Genomics ("roughly 100 team members"), Preferred Networks ("約450名"), Zhuiyi
  ("员工约300人") and Saltlux ("450여명", a **group** figure). Neysa's "close to 100" was left out.
- **Buildots 400:** the careers page says "400+ Team members"; the about page says "350+ Talented people".
- **Vitestro 90:** the careers page says "more than 90 individuals"; the about page says "nearly 100 employees".
- **Verda 200:** from the company-page timeline entry just before "H2 2026", so about mid-2026.
- **Doppel 300** and **Pearl 200** ("200 and counting") are careers-page figures.
- **Boltz's HQ:** its UK accounts name Boltz PBC Inc (US) as the parent; our HQ is London. Worth a look.
- **NAVER Cloud founded 2009** is the incorporation date on its own page (2009-05-01); the page's timeline also shows
  NAVER IT operations from 1999.
- **Ema founded 2023** and **Orca AI 2018** and **Weights & Biases 2017** come from the firms' JSON-LD
  `foundingDate`.

## Blocked or skipped

- **SiliconANGLE's REST API now answers 403 Forbidden** (nginx) to our requests, although its robots.txt allows
  everything. I stopped that pass (my own PID 3602) after confirming two 403s and did not retry or work around it.
  `x_sa7.jsonl` holds only empty results.
- robots.txt barred or refused (no answer) at 17 target sites (DP Technology, Telexistence, Galbot, X Square Robot,
  rinna, Infinigence's redirect host and others); barred hosts (reflection.ai, upstage.ai, humansand.ai, boltz.com
  and others) were skipped in code. Nothing was sent to sec.gov.
- Web searches: 1 of 2 used (Nebius headcount; nothing usable).
- Background processes: site7 (PID 3379) finished on its own; sa7 (PID 3602) stopped by PID; the CJK and TechNode
  passes ran as foreground jobs that finished.

## Not reached

- Big US private firms (Perplexity, Sierra, Decagon, Abridge, Together AI, SambaNova, Lightmatter and others) state
  no headcount on their sites; news was the only route, and SiliconANGLE is now closed to us.
- OCR for image-only UK group accounts (Isomorphic Labs, InstaDeep, PolyAI, Orbital, Ultromics): no OCR tool here.
- Appier's annual securities report (EDINET) and Saltlux's DART filing; Nebius's Dutch statutory annual report.
- Founding years for most US firms (no free register); only firm-site statements were used.
