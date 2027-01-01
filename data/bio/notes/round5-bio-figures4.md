# wave 57, bio_figures4: headcounts for biotech and pharma firms (bio dataset)

Every request went through tools/t.py (get() and pdf_text()). Scripts in scripts/ (all paths point at this folder;
checked with grep): pdfgrep.py (threaded pdf_text + headcount grep over chosen report PDFs), probe.py (copied from
wave 56 and repointed: crawls a firm's investor/about pages through t.get, lists report PDFs, greps one),
ctx.py (wider context around a phrase in one PDF), links.py / pagegrep.py (list links / grep one page),
rpdf.py (t.get(binary=True) with each redirect hop checked by t.get, then pdftotext; file deleted at once).
Raw results: scripts/probe.jsonl, scripts/pdfgrep.jsonl. No downloads kept (dl/ holds robots files only).

## Sources and reliability
- Annual, integrated and sustainability reports on the firms' own sites were the useful source, as in wave 56:
  Servier, LEO Pharma, Tecan (HTML annual report on tecanannualreport.com), Recordati, Bachem, Siegfried, DiaSorin,
  Neuland, Lupin, Zydus, Bora. Year-end headcounts with explicit dates; reliable.
- Indian annual reports: BRSR tables split employees and workers and are often standalone. I used a group figure the
  report states (Neuland's "global workforce of 2,188 employees"; Lupin's ESG supplementary report total; Zydus's
  tax-reporting workforce). Mankind's only exact figure is standalone, so it was not used.
- Homepages and about pages give floors ("over N", "more than N") or undated round figures; not used.

## Blocked / unreadable
- assets.roche.com is robots-denied for us: Roche's Annual and Finance Reports 2025 cannot be read.
- investor.hawpar.com answered HTTP 202; t.py marked hawpar.com refused. Not contacted again.
- Over the 40 MB pdf_text cap (empty body): Torrent AR-2025-26 and its 2026 integrated report, Jubilant AR 2024-25.
- Companies House: Oxford Nanopore's group accounts to 31 Dec 2025 (AA, filed 25 Jun 2026) exist, but both the
  xhtml and pdf document links answered 301 to a gov.uk "about our services" page. Not read.
- No raw downloads remain: pdf_text and rpdf.py delete each file once it has been read.

## Output
- review.jsonl: 12 records, all `employees`. `python ../check.py review.jsonl bio` reports 0 issues.
  Servier 22,035 (FY to 30 Sep 2025), Neuland 2,188 (31 Mar 2026), Zydus 29,980 (FY2025-26), LEO Pharma 4,253
  (31 Dec 2025), Tecan 3,305 (2025), Lupin 20,933 (FY2025-26), Recordati 4,693, Bachem 2,595, Siegfried 4,294,
  DiaSorin 3,272, Evotec 4,553 (all 31 Dec 2025), Bora 2,255 (end of 2024).
- rejected.tsv: 20 lines plus the header (floors, approximate or undated figures, standalone-only figures, unreadable PDFs).
- No `founded` values written: known_bio.tsv has no founded column, so I could not tell which are missing.
  Seen on the firms' own pages: Neuland 1984, Aurobindo 1986 (JSON-LD and about page), Mankind 1991 (registered;
  "commenced operation in 1995"), Bora 2007, PharmaEssentia 2003, Bachem 1971, Siegfried 1873.

## Calls for a human
- Zydus 29,980: the ESG Report FY2025-26's tax-reporting section says the table covers "a workforce of 29,980
  full-time permanent employees"; the HR table in the same report lists "Total Employees 22,797 25,230 26,671"
  (probably the India entity over three years). I took the group figure.
- Lupin 20,933: the table is headed FY 2022-23 to FY 2025-26, but only one headcount value was extracted. It was
  taken as FY 2025-26 because the report covers that year.
- Siegfried 4,294 is the permanent plus temporary headcount at 31 Dec 2025. The same annual report gives 3,891 FTEs.
- Bora 2,255 is at the end of 2024, from the 2024 ESG Report. No 2025 report was linked.
- Mankind Pharma: 20,428 is the standalone figure at 31 Mar 2026, and the group figure is the floor "27,000+".
  Neither was written.

## Not reached
- Indian firms with no report found or too large: Torrent, Jubilant (over 40 MB), Ajanta, Aurobindo, Piramal
  (annual-report pages 404 or JS-only), Wockhardt (floor only), Dr Lal PathLabs (PDF list loads by script).
- Korean (Celltrion, SK Biopharm, LigaChem, ABL Bio, OliX, Voronoi): no report links on the pages read.
  Sichuan Biokin (cninfo) and Jamjoom were not tried beyond the homepage.
- argenx (report over the cap), Roche (robots), Oxford Nanopore (Companies House redirect), Haw Par (202).
- US firms: their own sites give floors or "approximately" figures, and headcounts with dates sit in 10-Ks
  (SEC-only). Amgen's annual report is bound with its 10-K. Not used.

## Follow-up (coordinator, 05:49 UTC): founding years and Korean headcounts
- founded_targets.tsv: 90 firms. 27 were skipped because their own site is barred or refused us (ADMA, Belite,
  Biohaven, Celcuity, Celldex, CG Oncology, Cogent, Enliven, Kailera, Kardigan, Kodiak, Lycia, MBX, Ocular,
  Parabilis, PolyPeptide, Relay, Revolution Medicines, Spyre, Syneos, Tango, Tarsus, Telix, TG Therapeutics,
  Vaxcyte, Veracyte, Xencor). Phibro's site is robots-denied for us.
- Own sites: scripts/fprobe.py (about pages and JSON-LD), scripts/fgrep.py (chosen history pages) and
  scripts/fcrawl.py (homepage plus up to 5 about/history links, English and Chinese founding phrases).
  Most US biotech about pages give no year.
- English Wikipedia (scripts/wikif.py; 62 titles, 3 s apart, no 429s): most titles have no article. None was
  usable. "Alvotech" shows the Alvogen infobox (2009 is Alvogen's year), "Piramal Pharma" shows the Piramal Group
  infobox (1984), and the "Travere Therapeutics" page's first infobox is Martin Shkreli's. CSPC, Sobi, Phibro and
  Zentiva have infoboxes with no Founded row.
- Pharvaris: still conflicting (the about page says 2016, the JSON-LD says 2015-09-30). Not written.
- founded written (13): Mirador 2024 ("since the company launched in March 2024", own press release), ITM 2004 (press-release boilerplate on its own site), Tigermed 2004 (homepage JSON-LD), Almac 2002, Precision for Medicine 2012 ("the company
  began in 2012"), Alfasigma 1948 (HUMAN CHECK: "our story began in 1948 with our founder"; the company was
  formed by a 2015 merger), Janux 2017, Mineralys 2019, Tyra 2018 (from its founders' bios), Lantheus 1956
  (HUMAN CHECK: the page calls New England Nuclear's 1956 start "our founding"), Recordati 1926, Orion 1917,
  SK Biopharmaceuticals 2011 ("Establishment of SK Biopharmaceuticals").
- Held for a human (in rejected.tsv): Sobi (2010 is called a "formation" by merger), Delpharm (layout makes the
  year uncertain, possibly 1988), China Resources Sanjiu (1985 predecessor vs the 1999 joint-stock company),
  Jubilant (only the CIN's 1978), Pharvaris (conflict).
- Korean headcounts: no figure found. Celltrion's ESG report list and SK Biopharm's pages load by script, and
  LigaChem, ABL Bio and OliX ESG pages give no headcount. DART and KRX stay barred. Voronoi's site lists only
  posters.
- Not reached: the remaining ~45 founded targets, mostly US private or recently listed biotechs whose about pages
  give no year and have no English Wikipedia article (the 404s were genuine missing-article pages).
- Last passes: scripts/fcrawl2.py (careers, team, news and investor pages) and scripts/fcrawl3.py (up to 3 press
  releases per firm, looking for "Founded in YYYY" boilerplate). They found ITM 2004 and Mirador 2024. 18 firms had
  no press-release links in their HTML.
