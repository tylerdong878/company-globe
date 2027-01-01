# figures_semi, wave 54: notes

Task: stated headcounts (and missing `founded`) for the 270 semi firms in `targets.tsv`. All requests went through
`tools/t.py` (get / pdf_text). No web searches.

## Method
1. `prep.py`: 51 of 270 targets have a barred website (`../barred_hosts.txt`); their sites were not contacted.
2. `crawl.py`: for the other 219, homepage plus up to 6 about/company/profile/investor/sustainability pages, grepped for
   headcount and founding patterns (English, Chinese, Korean, Japanese). `pass2.py` re-read those pages for counter
   widgets (data-* attributes) and looser keyword windows.
3. `wk.py`: English Wikipedia infobox for all 270 targets (3.2 s spacing, no 429s). 14 infobox headcounts found, all
   without a citation in the infobox (SilTerra 1500, Veeco 1,091 (2021), Axcelis 1,004 (2020), Etron 450, VIA 2,000,
   ASIX 75 (2025), Faraday 950, Impinj 241 (2024), Telechips 500+, Unimicron 32,644, Vayyar 340, Volantis 150, Altera
   3,091 (2014), Siemens EDA 5,968 (2017)). None used: the task needs a dated citation to an allowed source.
4. `rep.py` / `rep2.py` / `rep3.py`: from each firm's homepage and investor/ESG pages, newest annual, sustainability or
   securities-report PDFs, read with `t.pdf_text`, grepped for headcount tables.
5. UK Companies House (`ch.py`, `ch2.py`): Paragraf (09889431), EnSilica (04220106), CML Microsystems (00944010),
   Dynex Semiconductor (03824626). The latest accounts are image-only PDFs (xhtml download answers 500/502; pdftotext
   gets 40-90 characters). Dead end for these four; Olix's company (16689837, incorporated 2025) has no accounts yet.

## Sources and reliability
- Sustainability / ESG reports on firms' own sites (K&S, Soulbrain, MOSPEC, Gudeng): reliable; tables come out of
  pdftotext -layout jumbled, so I checked each total against its sub-rows (K&S male+female = total; Soulbrain total -
  male = female share; GCS direct + indirect = total).
- Taiwan annual reports (Fintek, Leadtrend, GCS), Japanese 有価証券報告書 (TESEC), MEMSCAP's half-year report,
  Obducat's årsredovisning: reliable, dated.
- Firm pages: Power Integrations' company page gives a dated figure; Thinkon's About page is undated (dated by access).

## Borderline calls for a human
- **POET Technologies 80**: from POET's combined "2025 Annual Information Form & Form 20-F" (linked from its own site,
  hosted on an r2.dev file host). The AIF is its Canadian filing, so I treated the figure as not SEC-only. Drop it if
  the combined document counts as an SEC filing.
- **Soulbrain 1,133**: the group report's table is split across columns; the Soulbrain row (1,195 / 1,192 / 1,133) is
  consistent with its male row (1,092 / 1,086 / 1,029). Our record is Soulbrain Co. (parent Soulbrain Holdings, 75).
- **MOSPEC 33** and **Obducat 43**: both under the schema's 50-employee bar. MOSPEC's figure is the report's own
  "23 at end-2024, up 10 by end-2025" statement (no single "33" line was found).
- **Trio-Tech International**: its "Annual Report 2026" on its own site is the 10-K text (943 full-time employees at
  2026-06-30); left out as an SEC filing served on the firm's site. Its careers page says "over 400" (floor).
- **Floor figures left null** (the brief's wave 52 rule overrides TASK's "N+ recorded as N" line, which the same TASK
  contradicts): LFoundry "1300+ employees", CML "150+ employees", GCT "more than 200 employees", Shanghai Sinyang
  "800+ 公司员工(人)" (homepage counter), Semidynamics "more than 150 engineers". SiPearl "almost 200 people" was also
  left out (approximate upper bound, not a stated figure). If a human prefers TASK's N+ rule, these are the values.
- **PSK Holdings**: homepage says "726 PSK Group Employees" next to "CY2025 Revenue"; unclear whether "PSK Group" is
  PSK Holdings' consolidated group or also PSK Inc. Not written.
- Codasip ("reaches 100 employees" milestone) and Black Semiconductor ("about 20 people" at founding) are historical.
- Gudeng Precision 697 is at 2024-12-31 (the newest ESG report found); a 2025 report may exist.

## Blocked / refused
- Refused this wave (t.py's refused_hosts.txt; no further contact): HTTP 403 from mks.com, blaize.com, altera.com,
  magnachip.com, silvaco.com, axcelis.com (Axcelis refused partway through, so its 2026 sustainability report was not
  read); near-empty HTML from ji-tech.co.kr, aspeedtech.com, point2tech.com.
- Taiwan Speciality Chemicals' annual-report PDF path (/wp-content/uploads/) is robots-denied.
- Shanghai Sinyang's 2025 sustainability-report PDF came back empty (HTTP 200, 0 bytes); its cninfo links were not
  followed further.
- Axcelis's 2026 sustainability report, Davicom's and iCatch's 2025 ESG PDFs, Gallant's 2025 ESG PDF: pdf_text returned
  nothing (timeout or not a PDF reply); not retried.

## Not reached
- Korean firms (DART is barred; their own pages gave no headcount), most Taiwanese firms whose annual reports sit on
  MOPS (refuses us) rather than their own sites, and the startups (no stated headcounts on their pages).
- cninfo annual reports for Southchip, Sinyang, Chipown, Halo, MEMSensing, Zbit (no report URL found on their sites,
  and no cninfo search was attempted).
- `founded`: only SiPearl filled (2019). The other 41 firms missing it gave no founding year on the pages crawled.
