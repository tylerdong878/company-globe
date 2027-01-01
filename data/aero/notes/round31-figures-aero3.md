# figures_aero3, wave 31: notes

Started 08:28 UTC, deadline 08:46.

## Records (review.jsonl)
- AIDC 6,372: own 2025 sustainability report PDF (Chinese), company basic data block, data date 31 Dec 2025.
- INVISIO 336: own Q3 2026 interim report; figure is full-time equivalents at 30 Sep 2026 (the report calls it group employees as FTE).
- KAI 5,235: own 2026 ESG Data Book, total employees for 2025 incl. employees on leave (male 4,761 + female 474).
- INVISIO founded 1999: own company-history page (our row had founded null).
- Figeac Aéro 3,807: own FY25-26 consolidated accounts, Note 30, headcount at 31 Mar 2026 excluding temps and Mexico shelter-programme staff (note also says >4,000 economically).

## What ran (all on firms' own sites through tools/t.py; no web searches, no Wikipedia)
- `work/ir.py`: home page plus up to 9 investor/about/report links for 12 listed firms (Volatus, Draganfly, INVISIO, Figeac,
  Astroscale, iQPS, ACSL, KAI, Innospace, Lumir, APSI, AIDC); lists report PDFs and greps headcount phrases. Output `work/ir.jsonl`.
- `work/lk.py`: lists report/AIF/PDF links on given pages; `work/pdfg.py`: robots check, curl a PDF, pdftotext (NFKC), grep, delete.
- PDFs read: AIDC 2025 永續報告書 (Chinese), INVISIO Q3 2026 interim report, KAI 2026 ESG Data Book, Figeac FY25-26 consolidated
  accounts and Dec 2026 investor presentation, Draganfly Aug 2026 investor deck. All deleted after parsing (dl/ holds only robots files).
- `work/cn2.py` (wave-30 tool, 2 links per site): 集团简介/公司简介 pages of CSGC, Galactic Energy, i-Space, LandSpace, TCab, Geespace,
  AutoFlight, CASC, COMAC, EHang. No staff figure found.
- `work/ir2.py`: same scan on uncovered rows 1-20 (GRSE, IAI, EDGE, CEA, Firstec, Victek, Zastava, Indumil, Instalaza, Voyager,
  Kratos, AeroVironment). Nothing usable.
- `work/fd.py`: founding-year scan (JSON-LD + 'founded/established YYYY') of the 26 targets whose `founded` is null in
  data/aero/aero_firms.json (home + 2 about links). No usable year; INVISIO's year came from its history page.

## Borderline for a human
- INVISIO 336 is full-time equivalents (the report's own measure), not a head count; previous-year comparator 318.
- Figeac Aéro 3,807 excludes temps and Mexico shelter-programme workers; the same note says the group 'employs a workforce of
  more than 4,000 people' economically. Chose the stated headcount.
- KAI 5,235 includes employees on leave (the Data Book's own remark); scope looks like KAI standalone (no subsidiaries named).
- AIDC 6,372: the report's company basic data block; report printed August 2026, staff tables dated 31 Dec 2025.
- Figeac's own JSON-LD gives foundingDate 1989 and founder Jean-Claude Maillard: matches our row already, no change.

## Blocked / dead ends (new this wave)
- volatusaerospace.com/investors/ HTTP 403 (Volatus AIF not reachable on own site); ir.ehang.com 403; edgegroup.ae 403;
  iai.co.il block page; innospc.com/page/sub01_01 403. robots/no answer: grse.in, csgc.com.cn, i-space.com.cn, tcabtech.com.
- Draganfly's own investor site links no AIF (its filings page points elsewhere); the deck has no headcount.
- Japanese IR libraries (Astroscale, ACSL, iQPS) load report lists by JavaScript: no PDF links in HTML.

## Not reached
- Korean KOSDAQ annual reports (Lumir, Innospace, APSI): DART filings not tried (not on the allowed list in the TASK).
- Japanese 有価証券報告書 PDFs for Astroscale, ACSL, iQPS (need the PDF URL; JS-only lists).
- Draganfly and Volatus AIFs (own sites don't serve them to us).
- Wikipedia pass for the last 12 targets named in wave-30 notes (skipped: no cited employee rows found in two prior passes).
- Web searches: 2 of 4 used (08:36). Astroscale (only found the JS-driven legal-disclosure list) and Volatus (found its own
  investor host investor.volatusaerospace.com with a FYE 2024 AIF PDF, but that host answers HTTP 403 to us: not used).
