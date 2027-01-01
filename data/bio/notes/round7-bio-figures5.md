# wave 59, bio_figures5: headcounts and founding years (bio dataset)

Told to wrap up at 15:23 UTC. Every request went through tools/t.py (get() and pdf_text()). Scripts are in scripts/
(paths point at this folder only; checked with grep): hk1.py/hk2.py (HKEXnews stock search, interim/annual report
grep), probe.py (copied from wave 57 and repointed), pdfgrep.py (copied and repointed), seqgrep.py (one-at-a-time PDF grep),
ctx.py, links.py, pagegrep.py, add.py (appends a review line and refuses a firm that already has employees in
../known_bio.tsv). dl/ holds only robots files: no raw downloads remain.

## Important: targets.tsv is stale
About 20 of the first targets (CSPC, United Labs, Grand Pharma, Asymchem, Simcere, Sunshine Lake, Luye, WuXi XDC, Consun,
Shineway, Hepalink, Viva, Livzon, Tiantan, Maccura, Kedrion, Olon, Rovi, LSI Medience, Opella, Euroapi, Sobi) already have
employees in known_bio.tsv. I stopped the HKEX run once I saw this; add.py now checks known_bio before writing.
(Seen and not written: CSPC 18,626 at 30 Jun 2026, Grand 12,326 at 30 Jun 2026, Simcere 7,064, Sunshine Lake 6,299, all from
2026 interim reports on HKEXnews. They are newer than the figures we hold, if a human wants to update.)

## t.py bug (threads)
pdf_text() names its temp file 'pdf_<pid>_<ms>.pdf'. Two threads in one process that finish in the same millisecond share
the file. In pdfgrep.py, Menarini's result was Insud's text (same length and same hits). I threw that result away and
re-read Menarini by itself (seqgrep.py). Threaded pdf_text calls in one process need a unique file name (add the thread id
or a counter).

## Sources and reliability
- Annual, sustainability and ESG reports on the firms' own sites, the most reliable source: Square Pharma AR 2024-25
  (five-year employee table that adds up), Fagron AR 2025, Galapagos/Lakefront AR 2025 (HTML), Insud 2024 Sustainability Report,
  China Resources Sanjiu 2025 annual report (Chinese; total checked against two breakdowns).
- HKEXnews search (prefix.do + titleSearchServlet.do) works well for HK-listed firms' interim and annual reports.
- About and history pages for founding years.

## Output
- review.jsonl: 19 records (6 employees, 14 founded; Snibe has both). `python ../check.py review.jsonl bio`: 0 issues.
  employees: Insud 8,833 (2024), Square 15,937 (FY to Jun 2025), Snibe 2,785 (2025, HUMAN CHECK), Fagron 4,297 (2025),
  Lakefront 416 (31 Dec 2025, HUMAN CHECK), China Resources Sanjiu 30,304 (31 Dec 2025).
  founded: ElevateBio 2017, Aurobindo 1986, Square 1958, Menarini 1886, Novotech 1997, Genentech 1976, Samsung Bioepis 2012,
  ICON 1990, Insud 1977, MSN 2003, Caliway 2012, Dr Lal PathLabs 1949, Snibe 1995, Oxford Nanopore 2005.
- rejected.tsv: 23 lines plus the header.

## Calls for a human
- Snibe 2,785: on its ESG web page next to 2025 training figures, but the figure has no date of its own.
- Lakefront 416 at 31 Dec 2025: the cell-therapy wind-down affects about 365 staff, so the current headcount is probably lower.
- Menarini: profile chart probably shows 17,800 for 2025, but the extracted labels are jumbled. Not written.
- Synlab: ESG Report 2025 gives 20,804 FTE (not headcount). Not written.
- Founded years for Menarini (1886, as Farmacia Internazionale) and Genentech (1976) are the firms' own statements. known_bio
  has no founded column, so the merge must skip conflicts.

## Blocked
- supernus.com (403 from ir.supernus.com), skbioscience.com (403), aliyuncs.com (403, Snibe's report host): all marked refused
  by t.py. investors.nanoporetech.com is robots-denied.
- PDFs that returned no text (probably over the 40 MB cap): Square AR 2025-26, Ceva 2025 extra-financial report, Cohance ESG
  2024-25, Apotex Q2 FY27 MD&A.

## Not reached
- Aspen integrated report (IR page lists /download/ links; not followed), PharmaEssentia 2024 CS report, Hypera annual report,
  Natco/Eris/Ajanta/Piramal annual reports (JS pages or 404s), Sichuan Biokin (no reports on HKEX search or its site),
  Korean firms, the US firms (headcounts in 10-Ks only), the private US biotechs' founding years.
