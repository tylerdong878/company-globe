# bio_cov_services, wave 54 (round 2 of the bio dataset)

Slice: CDMO/CRO, life-science tools and diagnostics firms named in TASK.md. Run 2026-12-29, 09:25-10:00 UTC.
All requests through tools/t.py (get, pdf_text, census, wiki). Two of the three allowed web searches were used (Oxford Nanopore
market cap, MGI Tech market cap), plus a third for Ultima Genomics funding.

## Output
- raw.jsonl: 16 records; ../check_raw_bio.py reports 0 issues.
  cdmo_cro (9): Aragen Life Sciences, Novotech, Worldwide Clinical Trials, Precision for Medicine, Olon, Frontage Laboratories,
  Piramal Pharma, Medicilon, Sai Life Sciences.
  tools_dx (7): Werfen, JEOL, Myriad Genetics, Azenta, Autobio, Oxford Nanopore Technologies, MGI Tech.
- rejected.tsv: 15 firms.
- Not written, as TASK says: WuXi Biologics, Catalent, BGI Genomics, Bio-Techne.

## Sources and how reliable
- Firms' own pages (good, current 2026): Werfen (about: "workforce is 7,000 strong", 2024 sales; locations page with typed sites),
  JEOL (corporate/outline: 3,731 consolidated employees as of end March 2026; HQ Akishima; Musashimurayama Works), Aragen (homepage:
  "4362 Employees", with "Fiscal 2026" figures; global-locations page), Novotech (our-impact: "3,000+ employees"; our-story: founded 1997
  in Australia, HQ moved to Singapore in 2026; contact page office list), Worldwide Clinical Trials ("more than 3,000 employees"; global-reach
  office list), Precision for Medicine (our-passion: "3500 employees"; JSON-LD address Frederick MD, parent Precision Medicine Group),
  Olon (the-company: "supported by 2,800 professionals"; contact: Olon S.p.A., Rodano), Frontage (homepage counter "2,200 Employees";
  older overview says "over 1,700"; HQ 700 Pennsylvania Drive, Exton), Myriad ("~2,700 employees", about page, undated), Piramal Pharma
  (overview: 17 facilities; contact page with sites), Medicilon (about: "Scientists + supporting researchers 2,400+"), Sai Life
  (FY2024-25 annual report PDF: 3,401 permanent employees on rolls at 31 March 2025; corporate office Gachibowli, Hyderabad),
  Autobio (Chinese about page: founded 1998, "2000余人的研发团队", R&D centred on Zhengzhou with Beijing, Shanghai, Suzhou, Shenzhen and
  North America branches; footer address), Oxford Nanopore (about: HQ Oxford Science Park, satellite offices), MGI Tech (JSON-LD
  address and foundingDate 2016-04-13).
- companiesmarketcap.com chart data (weekly points, units of USD 0.1m): Piramal Pharma USD 3.81bn at end 2026 (all 2025-26 points
  above USD 2.5bn); Azenta USD 2.47bn on 25 Jan 2025 and USD 2.10bn at end 2026; SD Biosensor peak USD 1.01bn (31 May 2025, rejected).
- stockanalysis.com market-cap pages (dated, non-SEC): Oxford Nanopore GBP 2.19bn as of 28 Dec 2026 (GBP 1.24bn at end 2025);
  MGI Tech CNY 25.07bn at 31 Dec 2025 and CNY 23.94bn on 28 Dec 2026. Both are above USD 2bn at 2025-26 exchange rates (GBP 2.19bn
  is about USD 2.9bn; CNY 25bn about USD 3.4bn); the conversion is mine, the page states local currency.
- en.wikipedia.org infoboxes (3.2 s spacing, no 429s): founders for JEOL, Myriad, Oxford Nanopore, Sai Life; Azenta HQ/founded.
- Coordinates: US street addresses through the Census geocoder (street-number match); everything else city centres from
  ../known_pins.tsv or the city's English Wikipedia page. Waukesha (20925 Crossroads Circle) and Durham (600 Park Offices Drive) did not
  match in the census geocoder: city precision.

## Headcount calls
- Written: Werfen 7,000 ("7,000 strong", 2024 context), JEOL 3,731 (31 March 2026), Aragen 4,362, Precision for Medicine 3,500,
  Olon 2,800, Frontage 2,200, Myriad 2,700 ("~2,700"), Sai Life 3,401 (31 March 2025).
- Left null as floors (they still prove the 2,000 bar): Novotech "3,000+", Worldwide "more than 3,000", Medicilon researchers "2,400+",
  Autobio R&D team "2000余人" (over 2,000 in R&D alone). Oxford Nanopore "more than 1000" (null; notability from market cap).
- MGI Tech: JSON-LD numberOfEmployees 3000 (undated) and a third-party figure of 2,195 (end 2025) were not used; employees null.

## Borderline calls for a human
- JEOL as tools_dx: its menu lists Scientific Instruments, Semiconductor Equipment and Industrial Equipment (plus clinical analyzers).
  I took scientific instruments (electron microscopes, NMR, mass spectrometers) as the largest line without reading a segment table;
  if semiconductor equipment is larger it belongs in the semi dataset. Not in known_semi.tsv.
- Horiba rejected: already in known_semi.tsv; its largest segment is semiconductor (general knowledge, not re-read this wave).
- Piramal Pharma as cdmo_cro: Pharma Solutions (CDMO) is its largest business by my reading; also critical-care generics and consumer
  health. Its Moscow office (Piramal Enterprises) was not pinned.
- Precision for Medicine: HQ is the JSON-LD organisation address (Frederick, MD), not a page that says "headquarters". Parent set to
  Precision Medicine Group (JSON-LD parentOrganization).
- Frontage: majority owner (Tigermed) not set as parent (no page read states it; tigermedgrp.com gave no robots answer in wave 53).
- Azenta: its own site answered 403 (refused); record is HQ-only from Wikipedia plus companiesmarketcap (confidence medium).
- Myriad's ~2,700 and Werfen's 7,000 are undated on current pages.
- Novotech's Warsaw office is labelled "Poland (HQ)" (a regional HQ); global HQ is Singapore per its own story page.
- Sensitive sites left out on purpose: Aragen Pune (Aragen Biosafety Solutions: preclinical safety) and Morgan Hill (biologics and in
  vivo work); Sai Life's Hyderabad R&D campus lists in vivo pharmacology and toxicology, so only the Gachibowli corporate office is the
  Hyderabad pin (city precision) and the Greater Boston lab was not pinned (no city named); Medicilon pinned at HQ (city precision) and its
  Lexington MA office only, no GLP/animal sites; Frontage HQ only (clinic and preclinical sites not pinned); Olon Ricerca Bioscience
  (Concord OH) not pinned. Werfen's Devens and Roncello logistics centres not pinned.
- Ultima Genomics rejected though its own page says "raised over $700 million": no round dated 2022 or later found (the USD 600m
  disclosed in May-June 2022 was the cumulative sum). A human may decide the 2022 disclosure counts.
- Element Biosciences rejected: rounds listed (USD 276m 2021, 277m 2024, 175m June 2026) but no stated total or valuation.

## Blocked / refused
- azenta.com: HTTP 403 (refused_hosts.txt).
- lottebiologics.com: served a Korean security-block page ("보안정책 차단", 263 chars, HTTP 200) that t.py did not catch; added to
  refused_hosts.txt by hand.
- promega.com: no answer (status 0); not retried.
- myriad.com /about-myriad/inside-myriad/executive-bios/ is robots-disallowed (skipped).
- companiesmarketcap search.do returns [] for every query; slugs guessed instead (sai-life-sciences, autobio-diagnostics, autobio,
  mgi-tech, oxford-nanopore(-technologies), seegene, medicilon: 404).

## Not reached
- More offices: JEOL overseas subsidiaries (27 offices), Precision for Medicine sites, Myriad labs, Frontage's 25 sites (page lists them
  by script), Olon's 14 plants (facilities page is script-rendered), Piramal's North American and UK plants beyond Bethlehem and Morpeth,
  MGI's research/manufacturing sites, Azenta (refused).
- Products: Werfen, JEOL, Autobio and MGI brands not taken (no product list read on their pages).
- Founded year for Aragen, Olon, Worldwide, Precision, Frontage, Medicilon, Piramal Pharma not found on pages read.
- Cytiva, Beckman Coulter, Cepheid, Leica Microsystems: no firm-stated headcount (a Beckman page quotes Danaher's ~60,000 associates).

## Prior-tools check (after the coordinator's warning)
- No prior-tools script was run. Every script in work/ (s1, s2, s3, cmc, build, specs, g, v) sets D to this folder
  (wv54\bio_cov_services) and imports this folder's tools\t.py; none mentions wv53. All writes went to raw.jsonl, rejected.tsv,
  NOTES.md, refused_hosts.txt, work/ and dl/ here.
- Seen, not touched: wv53\bio_us_private\work\geo.tsv was changed at 09:44:46 UTC on 2026-12-29. No script of mine refers to that
  folder or file, so another agent's copied script probably wrote it.
