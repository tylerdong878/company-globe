# figures_semi3 (wave 25): headcounts for semi targets

Started 03:07 UTC, deadline 03:23 UTC. Web searches: 0.

## Method
- `scripts/crawl3.py` (PID 955, launched once under `timeout 400`): threaded (14 hosts at a time) robots-aware crawl
  via tools/t.py of the first 90 targets with a website (skipping vis.com.tw, winfoundry.com, chipmos.com, melexis.com):
  home page plus up to 14 same-site about/company/ESG/CSR/investor/careers links (wave 22-23 followed only 6),
  grepping English/Chinese/Japanese/Korean headcount and founded phrases. Output `crawl3.jsonl` (snippets only).
- `scripts/ch.py`, `scripts/ch2.py`: Companies House filing history for Pragmatic, Paragraf, Dynex, Edwards.

## Results (appended as found)
- Tong Hsing Electronic 3,330 (2025, own CSR page). Nepes 2,300 (own home page, undated).
- Founded (own pages): Cornelis Networks 2020, Cognichip 2024, ICTK 2001, Synic Solution 2005.
- `scripts/crawl3b.py` (PID 2623, `timeout 330`): same crawl for targets 91+ with extra ESG/workplace/talent link
  keywords. `scripts/crawl3c.py` (PID 2857, `timeout 300`): two-level ESG/workplace crawl for 21 large Asian/US
  targets (Tong Hsing's figure sat on a CSR workplace page that the 6-link crawls of waves 22-23 never reached).
- `scripts/founded3.py` (PID 4738 after a first launch, PID 4701, was stopped by PID for a regex fix): history/about
  pages of targets missing `founded`, output `founded3.jsonl`.
- Crawl home-page statuses (crawl3 + crawl3b, 216 firms): 193 x 200, 15 robots denials (7 disallow, 8 robots 0/5xx
  so skipped), 4 x 403, 1 x 429, others 202/406/500.

## Sources and reliability
- Firms' own pages: reliable but mostly undated. Tong Hsing's figure is dated (2025). Nepes' home-page '임직원 2,300'
  is undated and may be a group figure.
- Companies House: the latest accounts of Pragmatic, Paragraf, Dynex and Edwards Limited (all to 31 Dec 2025) are
  scanned image PDFs (tiff2pdf, no text layer) and none has iXBRL, so average headcount can't be read without OCR. This
  closes the wave 22-23 lead. Note: the PDF downloads went through plain curl following the document redirect; the
  document-api host's robots.txt (checked afterwards) is a 404, i.e. no rules; any further storage redirect host was
  not robots-checked. PDFs were deleted after the check.

## For a human
- Nepes 2,300: undated home-page figure next to last year's revenue of about KRW 480bn; check whether it is Nepes Corp
  alone or the group (nepes ark is a separate target).
- ICTK 2001: history line says ICTK was first established in 2001 as a smart-card certification testing body (the
  current name dates from 2023); a human may prefer the incorporation year if it differs.
- Semidynamics ('more than 150 engineers') still open from wave 23.

## Not reached
- Taiwanese sustainability-report PDFs (PANJIT, Sigurd, YoungTek, Episil, XinTec, GUC, CHPT), Japanese yuho, cninfo,
  ASX/SGX/Euronext annual reports, Wikipedia (not used this round).
- `founded3.py` covered 63 targets lacking `founded`: only noise (executives' 'since' years) plus YC Chem's
  'since 2001' (rejected, left for a human).

## Counts
- review.jsonl: 6 records (employees 2: Tong Hsing Electronic, Nepes; founded 4: Cornelis Networks, Cognichip, ICTK,
  Synic Solution). `python ../check.py review.jsonl semi`: 0 issues. rejected.tsv: 16 rows. Web searches: 0.
