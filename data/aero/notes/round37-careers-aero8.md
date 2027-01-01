# careers_aero8, wave 37 (2026-12-22)

Started 12:03 UTC after the usage reset; told to wrap up about 12:20. All fetches through tools/t.py (robots.txt checked per host).
No web searches, no Wikipedia, no sub-agents. Scripts in work/ (scan.py broad ATS scan, p2.py page extractor, tt.py Teamtailor
parser, cas2.py Castelion cards, w1/w2 writers, wr.py helpers). Page-text extracts (p2_*/p3_*.jsonl) were deleted after parsing.

## Outcome
- careers.jsonl: 13 lines. Counts: Redwire 97 (own job search, 10 pages), Castelion 268 (own page cards), ARQUIMEA 43 and
  Patria 29 (Teamtailor), ELT Group 57 (7 list pages, SuccessFactors links), Heckler & Koch 39, SSC Space 76, Creotech 37,
  Flying Whales 40 (new line), POLARIS 13 (Personio HTML page, new line), Avio 10 (inRecruiting), Pearson Engineering 9 (eploy,
  new line), Etienne Lacroix Group 8 (new line). Existing fields repeated; old evidence kept after " | earlier: ".
- review.jsonl: 3 records, 6 offices (Redwire: Goleta, Littleton, Albuquerque, Centennial; Etienne Lacroix: Mérignac;
  Flying Whales: Montreal). City-centre pins from known_pins.tsv.
- rejected.tsv: 19 rows.

## Human checks
- SSC Space 76 and Flying Whales 40 have no jobs_by_city (parse not finished); H&K 39 and ELT 57 list no place per role.
- ELT 57 = 58 listed entries minus one 'Candidatura Spontanea'; some titles repeat (e.g. ANTENNAS DESIGNER x3), kept as listed.
- Castelion: Rio Rancho (71) and Midland (9) not added as offices (energetics / solid rocket motor work; sensitive-site rule).
- Patria: Hämeenlinna (14 postings) and Halli (4) missing from our offices; no pin read in time; Halli is an airfield site.
- Redwire's careers page also links Edge Autonomy's separate board (not counted). Patria/ARQUIMEA: one posting each whose place
  the parser missed; multi-place postings count in each city. Avio's inRecruiting page showed 10 roles and no pagination.
- Creotech jobs_by_city leaves out 13 multi-city postings.

## Not reached (data seen, not parsed or not fetched)
- Schiebel and Dynamit Nobel Defence (rexx lists at career.schiebel.net/job-offers.html, karriere.dn-defence.com/stellenangebote.html),
  Latitude (page 2 at /jobs/?sf_paged=2 now readable), Weibel (/job-offers/), SSC and Flying Whales per-city counts.
- Data Patterns, Tata Advanced Systems (job-openings, chroma.tcsapps.com), Cohort (vacancies iframe), INVISIO, Terma, Stoke Space,
  Magellan (pcrecruiter iframe), CEA (actionhrm iframe), ideaForge (webbtree), Turkish Aerospace, Navantia, Renk (EU/America
  pages), Israel Shipyards, SASMOS, BRM Aero, FFG, Summa Defence, Secondo Mona (allibo), AeroEdge, Skyrora, Globalstar (UltiPro).
- Everything in wave 35's not-reached list (Chinese state groups, Japanese group recruit sites, Liebherr, LandSpace, etc.).
