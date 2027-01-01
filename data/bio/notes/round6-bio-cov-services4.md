# bio_cov_services4, wave 58 (continuation of wv57/bio_cov_services3)

Run 2026-12-30, 06:41-06:50 UTC (I was told to wrap up early because the usage limit was reached). Every request went through tools/t.py (get, pdf_text). Scripts are in scripts/ (fg.py, pg.py, geo.py, w.py, plus cmc.py and f.py copied from prior-tools/wave57-scripts with paths changed to this folder; grep confirmed no other wave's folder is named). Web searches used: 0.

## Records (raw.jsonl)
- Euroapi (cdmo_cro): the 2025 column of its own non-financial key-figures page gives 3,133 employees (2024: 3,428),
  which passes the 2,000-staff bar. The 2025 Universal Registration Document (own site, March 2026) says the company
  was incorporated 10 Nov 2020, is listed on Euronext Paris, and has "headquarters ... located in Paris"
  ("headquarter relocation in the 11th district in Paris"). The registered office is 32 rue Alexandre Dumas, 75011
  Paris; IGN Géoplateforme matched it to the house number (score 0.98). The industrial-footprint page lists the five
  sites: Vertolaye and Saint-Aubin-lès-Elbeuf (France), Budapest, Frankfurt and Brindisi. All are city pins, from
  known_pins.tsv or Wikipedia coordinates. I dropped the Hungarian subsidiary's registered-office address for
  Budapest, because the URD gives it only as a registered office. Products are left empty: its catalogue APIs are
  generic molecule names, not brands.

## Rejected this run (rejected.tsv)
- Mindray: ir.mindray.com's robots.txt disallows us, so I could not read the IVD and patient-monitoring segment split
  from an allowed source. Its own site calls it a medical technology supplier.
- Axplora (">2,000 employees"), Inovie ("+ 7 000 collaborateurs"), Unilabs ("+ 11.500 employees", taken from the
  aria-label of a script counter): floors only, and none states funding.
- Amedes: no page calls any address a headquarters (contact page Hamburg, imprint Göttingen). Its only headcount is an
  undated "rund 4.500 Mitarbeitende", and it mixes lab medicine with outpatient care.
- Veranova: the about page gives no headcount, HQ or funding.

## Borderline calls for a human
- Euroapi category: its largest line is selling its own catalogue APIs, with CDMO second. I chose cdmo_cro, as earlier
  waves did for API makers such as Hikal and Cohance. A human may prefer generics_specialty.
- Brindisi is still listed on Euroapi's industrial-footprint page. I did not check whether a sale is under way.

## Blocked
- ir.mindray.com (robots deny). No new refusals were recorded in refused_hosts.txt this run.

## Not reached
- A-share firms through cninfo PDFs linked from their own investor pages: Sansure, Daan Gene, Getein, PharmaBlock (also
  Hitgen, Sino Biological, Haier Biomedical, MGI Tech, Yhlo, Dirui, Kehua, Hotgen).
- ST Pharm (market cap), Seqens (dated headcount), Biogroup (homepage: "Plus de 900 laboratoires en France", no
  headcount read).
- Leads not yet in known_bio.tsv or any rejected list (local grep, not checked against sources): Medicover (healthcare
  services may be its largest segment), Kindstar, Blue Jet Healthcare, Acutaas/Ami Organics, Dishman Carbogen Amcis,
  Celerion, Abzena, Clario, WCG, Advarra.

## Output
- raw.jsonl: 1 record (cdmo_cro 1). rejected.tsv: 6 rows. Raw downloads (dl/p) deleted; dl/robots kept (t.py cache).
