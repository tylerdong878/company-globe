# wave 55, bio_figures2: headcounts and founding years from exchange filings (bio dataset)

All requests went through `tools/t.py` (get() and pdf_text()). Scripts are in `scripts/` (written fresh for this
folder; nothing from prior-tools was run or copied). Raw downloads: none kept (pdf_text deletes its temp files).

## Sources and how reliable each was
- HKEXnews (www1.hkexnews.hk): `search/prefix.do` gives the stockId, `search/titleSearchServlet.do` (t1code 40000,
  t2code 40100 = annual reports, 2026 filings) lists the 2025 annual report PDF, read with t.pdf_text. Very good:
  the "Employees and remuneration" paragraph gives an exact year-end headcount. Used for CSPC, Sino Biopharm,
  HUTCHMED, Pharmaron, Henlius, DualityBio (Fosun and Frontage already had figures).
- cninfo (www.cninfo.com.cn `new/fulltextSearch/full` GET search, PDFs on static.cninfo.com.cn): 2025 年年度报告,
  section 员工情况. pdftotext -layout scrambles that table (numbers print out of line with their labels), so each total
  was accepted only when parent + subsidiaries = total held among the printed numbers, or when the staff-function and
  education tables both summed to the same figure (Medicilon, Allist). Used for Autobio, Tiantan, Porton, MGI Tech,
  Medicilon, Allist, Hebei Changshan, Zhifei.
- Firms' own reports: Rovi's 2025 non-financial / sustainability statement (ESRS S1-6 table, persons at period end),
  Orion's interim report 1-9/2026 (average headcount for Jan-Sep 2026), Genentech's April 2026 fact sheet
  ("~12,100 (U.S.)").
- UK Companies House: document downloads (`/document?format=xhtml&download=1`) are robots-denied for our agents, and
  the PDF link redirected to www.gov.uk/guidance, so no accounts were read (Almac Group NI041551, Apollo
  Therapeutics Group 13393274, Oxford Nanopore 05386273 were identified).
- English Wikipedia: mostly unhelpful this round: several titles are same-name traps (Alvotech -> Alvogen,
  Travere_Therapeutics -> Martin Shkreli, Telix -> DOS software, Piramal_Pharma -> Piramal Group), and the infobox
  extract stops at nested tables (no founding row for Fosun, CSPC, Orion). No 429s.

## Output
- review.jsonl: 23 records (18 employees, 5 founded); `python ../check.py review.jsonl bio` reports 0 issues.
  - Employees, HKEX 2025 annual reports (all at 31 Dec 2025): CSPC 19,693; Sino Biopharm 21,435; HUTCHMED 1,796;
    Pharmaron 25,088; Henlius 3,762; DualityBio 231.
  - Employees, cninfo 2025 annual reports (31 Dec 2025): Zhifei 6,292; Autobio 5,700; Tiantan 5,205; Porton 4,359;
    Medicilon 2,504; MGI Tech 2,195; Allist 1,989; Hebei Changshan 1,194.
  - Employees, own reports: Rovi 2,232 (end 2025); Idorsia 487 (2025, GRI table); Orion 4,174 (average Jan-Sep 2026);
    Genentech ~12,100 (U.S., fact sheet April 2026).
  - Founded: DualityBio 2019 (HKEX AR "Incorporated in 2019"), Medicilon 2004 (cninfo AR), Henlius 2010, Fosun Pharma
    1994, Alfasigma 1948 (own pages).
- rejected.tsv: floors, unreadable or unreachable sources, same-name Wikipedia traps.
- targets.tsv is partly stale: Fosun Pharma, Kedrion, Aragen, Sobi, Insmed, Frontage, Olon, Travere and Precision for
  Medicine already have employees in ../known_bio.tsv (skipped for employees; Fosun got `founded`).

## Calls for a human
- HUTCHMED 1,796: its HKEX annual report repeats its 20-F text ("D. Employees"). It is an HKEX filing, so the figure
  is not SEC-only, but check that this is acceptable.
- Henlius: the annual report's table totals 3,762 at 31 Dec 2025, while henlius.com says "over 4,000 people"
  (floor, undated). The AR figure was written.
- Orion 4,174 is an average for Jan-Sep 2026 (the period-end figure in the same report's table could not be read
  unambiguously from the text); Genentech 12,100 is "~12,100 (U.S.)", approximate and U.S. only.
- cninfo tables come out of pdftotext with numbers out of line; totals were accepted only on an arithmetic check
  (parent + subsidiaries = total, or the function and education tables summing to the same total). Medicilon's
  parent and subsidiary counts print as 1,252 each, which is odd, but both breakdown tables sum to 2,504.
- Alfasigma founded 1948: the firm's own page says "Since Alfasigma was founded in 1948"; the present company came
  from the 2015 Alfa Wassermann / Sigma-Tau merger, so a human may prefer 2015.

## Blocked / refused
- e-cspc.com answered a near-empty page (t.py marked it refused). Companies House document downloads are
  robots-denied. revmed.com is barred; pahc.com robots-denies us. No 403/429 from HKEXnews, cninfo or Wikipedia.

## Not reached
- Sichuan Biokin: cninfo full-text search found no 2025 annual report for 百利天恒 (688506).
- Korean firms (DART and KRX barred), Indian firms (Lupin and Torrent reports over the 40 MB cap; Piramal, Natco, Eris,
  Aurobindo, Mankind pages link no report PDF), Bachem, Evotec, Tecan, Lakefront, Hypera, Jamjoom, Square, Novotech,
  ASX-listed firms (CSL, Telix, Mesoblast: the ASX announcements page needs a scripted token, not used).
- US biotechs: nothing new (own sites give floors; 10-Ks not allowed). Founded is still missing for most small US
  biotechs; Wikipedia titles for them answered 404 in wave 54 and this round.
