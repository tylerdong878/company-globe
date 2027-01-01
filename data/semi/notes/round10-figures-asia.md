# figures_asia (wave 14): headcount and founding year for Asian semi, aero, tech and AI targets

Started 10:27 UTC; deadline moved to 10:46 UTC by the coordinator. Web searches: 0.

## Method
- `lib/wk.py` (background PID recorded in `work/wk.pid`): for targets in `targets.tsv` order (biggest first), fetch the
  English Wikipedia page by our name and, for Korean, Japanese, Chinese/Taiwanese firms, the native-language page by
  `native_name`, through `tools/t.py` (robots-aware, 1.1 s per host plus 0.15 s). Extract the infobox employee and
  founded rows with their cited references (text and URL). Hits accepted only when the citation is dated and on an
  allowed host (firm's own site/report, not SEC, not barred hosts). Raw extracts: `work/wiki.jsonl`; no pages saved.
- `lib/cite.py`: re-reads a Wikipedia page and resolves the infobox employee row's footnote to its reference text
  (the scan's own footnote lookup failed, so hits were resolved by hand with this).
- `lib/ir.py`, `lib/ar.py`, `lib/ar2.py`: find investor / annual-report links on firm sites; `lib/pdf.py`: checks
  robots, downloads a report PDF to `dl/pdf/`, runs `pdftotext -enc UTF-8`, normalises NFKC, greps headcount
  phrases, then deletes the PDF and text (no raw files kept).

## Results
- `review_semi.jsonl`: 2 records (checker: 0 issues). No aero, tech or AI records (files not written).
  - Inari Amertron 6,000: own FY2026 Annual Report (year to 30 June 2026), "more than 6,000 employees".
  - Yangtze Memory Technologies 8,000: English Wikipedia infobox "~8,000 (2023)" citing YMTC's own Company Profile
    page (retrieved 24 May 2023). **Human check:** ymtc.com gave no answer to our fetch, so the firm page itself was
    not re-read; drop it if a Wikipedia-relayed figure from 2023 is too stale.
- `rejected.tsv`: 38 firms with reasons.

## Sources and reliability
- Wikipedia (200 targets, en plus native wiki; 361 page reads): many infobox figures, but almost all uncited or
  citing SEC 20-F filings (PDD, Futu, ASE) or stale sources (LG 75,000+ cites a 2019 brochure). Low yield.
- Firm annual reports on own sites: Inari's worked well. GUC's IR PDFs read were Q1 financials (annual report not
  reached); Sigurd's and AIDC's report pages list quarterly statements only; KAI's English annual-report page holds
  only articles of incorporation; Micro-Mechanics' home page has no investor links.

## Blocked
- winfoundry.com (WIN Semiconductors): robots.txt bars us. grse.in (GRSE): robots.txt no answer, stayed away.
  vis.com.tw (VIS) and chipmos.com: 403, not retried. ymtc.com: no answer. Nothing barred fetched; no web searches.
- Background process: `lib/wk.py` PID 1420 (shell), launched once, finished on its own ("done" in `work/wk.log`).

## Not reached
- Targets 201-343 on Wikipedia; Taiwanese 年報 PDFs (Sigurd, GUC, PANJIT, Tong Hsing, XinTec); KAI's Korean
  company-overview page; Japanese 有報 for Astroscale, Synspective, Stella Chemifa, TESEC; Indian annual reports
  (Hindustan Shipyard, Paytm); cninfo for Chinese A-shares. Founded years: none checked (no founded field in the
  known_*.tsv to compare against, and no time).
