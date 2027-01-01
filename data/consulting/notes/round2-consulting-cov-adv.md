# consulting_cov_adv, wave 66 (consulting round 2: audit networks, strategy, economic, engineering, HR)

Run 03:09-03:58 UTC. Records in raw.jsonl; checker `python ../check_raw_consulting.py raw.jsonl` run as I went.

## Records and borderline calls
- Tetra Tech: HQ "Corporate headquarters 3475 East Foothill Boulevard Pasadena, California 91107" (tetratech.com/contact/, read 2027-01-01), US Census street match. Bar 1: market cap $8.81bn on Dec 31, 2026 (companiesmarketcap). Employees null: "25,000+" / "more than 25,000" is a floor. Founded not read on a page.
- WSP Global: HQ from the active GLEIF record (Groupe WSP Global Inc., LEI 549300IQ87LU6X6ERQ78, ACTIVE/ISSUED, HQ 1600 René-Lévesque Blvd. West 11th Floor, Montréal), NRCan street match. Bar 1: $19.11bn Dec 31, 2026 / Jan 2027 (companiesmarketcap, WSP.TO). "Employees worldwide 85,000" on who-we-are is undated: null.
- Booz Allen Hamilton: not in known_aero (checked). HQ from active GLEIF record (529900JPV47PIUWMA015, 8283 Greensboro Drive, McLean), Census street match. Bar 1: $13.03bn on Dec 31, 2026 (companiesmarketcap). Category tech_consulting as the schema lists it. No dated exact headcount read.
- Analysis Group: HQ from active GLEIF record (549300NZ46OY4YL0LN14, 111 Huntington Avenue 14th Floor, Boston), Census street match. Bar 4: "more than 1,500 professionals across 15 offices" (analysisgroup.com/about/, read 2027-01-01; a floor counts at its value for economic_litigation). "Since 1981" gives founded 1981. Employees null (floor). Other 14 offices not added (locations URL 404).
- Grant Thornton (confidence medium, borderline for a human): bar 3 "8.5B global revenue in 2025 (USD)" and "80,000 people in 2025" (grantthornton.global/en/who-we-are/). HQ: the contact page gives "Grant Thornton International ... 8 Finsbury Circus London EC2M 7EA" and the same as "Registered office address"; the GLEIF record for GRANT THORNTON INTERNATIONAL LIMITED (213800PDC7J86FPLAL87) is ACTIVE but LAPSED with HQ 20 Fenchurch Street, London. So HQ city London only (city pin), address kept from the contact page. A human may prefer to hold it until a page says "headquarters".
- AtkinsRéalis (confidence medium): HQ from the active GLEIF record (ATKINSRÉALIS GROUP INC., UL01OYG5OMLM5G6CFM03, 455 Boulevard René-Lévesque West, Montreal), NRCan street match. Bar 1: $10.41bn as of Jan 2027 (companiesmarketcap, ATRL.TO). Largest segment not read from a report this run (the schema names it as an engineering_design example); atkinsrealis.com/en/about-us was a 404, so no own-site facts.
- Sweco: HQ: swecogroup.com/contact-us/ "Learn more about our headquarters in Stockholm ... Gjörwellsgatan 22, 112 60 Stockholm"; "listed on Nasdaq Stockholm"; sales "approximately SEK 32 billion (EUR 2.9 billion) in 2025". Bar 1: $5.04bn as of Jan 2027 (companiesmarketcap, SWEC-A.ST) - just above the bar. City pin (no allowed Swedish geocoder) from en.wikipedia.org/wiki/Stockholm.
- KPMG (confidence medium, borderline for a human): bar 3: "globally aggregated revenues on a continued operations basis for KPMG firms of US$42.1 billion" for FY ended 30 Sep 2026 (press release, London, 10 December 2026). HQ: no page calling an address HQ; the active GLEIF record found is KPMG INTERNATIONAL SERVICES LIMITED (2138004I4N23QMRBXE10, ACTIVE/ISSUED, 15 Canada Square, London), not KPMG International Limited itself. City pin London with that address kept. No headcount in the release.
- Kroll (confidence medium, borderline for a human): HQ "Kroll Is Headquartered in New York with Offices Around the World" (kroll.com/en/about-us, read 2027-01-01), city pin. Bar 4: "6,500 experts" across 30+ countries on the same page; undated but current, so employees null. Category economic_litigation (valuation, investigations, restructuring, as the schema lists Kroll there).
- The Brattle Group (confidence medium): bar 4 "more than 550 professionals" (brattle.com/about/, read 2027-01-01; floor counts at its value). HQ: GLEIF THE BRATTLE GROUP, INC. (549300GLL5LDF64LT002) is ACTIVE but LAPSED, HQ 1 Beacon Street Suite 2600, Boston: lapsed records give city precision only, so a Boston city pin with the address kept. Founders left empty: the page names Stewart Myers among co-founders without the full list.
- RSM: HQ: rsm.global/office/global-executive-office gives "Address RSM International, 200 Aldersgate Street, London, EC1A 4HD" and "Our office is responsible for administering the global RSM network"; the GLEIF record for RSM INTERNATIONAL LIMITED (213800RNXPUKSPZ2MA41) is ACTIVE/ISSUED with the same HQ address. City pin (postcodes.io is not a street-number match). Bar 2: "our Network of 56,000 people" in the Global Annual Review 2025 (rsm.global/global-annual-review-2025), taken as a 2025 figure; a human may judge the round number. No network revenue found on the pages read.
- BDO: HQ: bdo.global/en-gb/about/governance: "coordinated by Brussels Worldwide Services BV, a limited liability company incorporated in Belgium with its statutory seat in Zaventem, where the BDO Global Office [is]" - taken as the network's coordinating office (city pin, Wikipedia coordinates; no street address on the page). Bar 3: "global revenues of US$12bn (€10bn) for the financial year ending 30 September 2026"; employees "In 2026, global headcount increased to 100,958" (bdo.global/en-gb/about, read 2027-01-01).
- Roland Berger: HQ "Headquarters Roland Berger GmbH Sederanger 1 80538 Munich Germany" (rolandberger.com/en/about footer) and "Founded in 1967 and headquartered in Munich" (press-release boilerplate, rolandberger.com/en/media/2026/real-estate-compass-2027); GLEIF Roland Berger GmbH ACTIVE/ISSUED at the same address. Bar 3: "In 2025, Roland Berger generated revenues of over EUR 1 billion" (same boilerplate; EUR 1bn exceeds USD 1bn). City pin (no allowed German geocoder). Founders not stated on a page read, left empty.
- Guidehouse (confidence medium): HQ from the active GLEIF record (GUIDEHOUSE INC., 54930060E7FNHT5KFZ32, 1676 International Drive Suite 800, McLean), Census street match. Bar 4: press release boilerplate (guidehouse.com/news/corporate-news/2026/box-federal-partner-awards, 2026) "brings together approximately 18,000 professionals" - approximate, so employees null; a human may judge whether an approximate dated figure clears the 500 bar (it is far above it). Ownership not read on a page: funding_note "Private company".
- Simon-Kucher: HQ "Simon Kucher & Partner Strategy & Marketing Consultants GmbH is headquartered in Bonn, Germany" (simon-kucher.com/en/legal-notice), city pin from known_pins. Bar 4: "over 2,200 employees in 30+ countries" (who-we-are/about-us and newsroom boilerplate, 2026; floor counts at its value). Founded 1985; founders "Prof Dr Hermann Simon, Dr Eckhard Kucher, and Dr Karl-Heinz Sebastian" (about-us page). Tag "pricing" is not in the schema's example list; a human may drop it.
- Ankura: HQ from the active GLEIF record (ANKURA CONSULTING GROUP, LLC, 549300VJ5EU1KWD54I45, 28 Liberty St., New York), Census street match. Bar 4: "2,000+ professionals with projects in 115+ countries" (ankura.com homepage, read 2027-01-01; floor counts at its value). Employees null.
- Gensler (confidence medium, borderline for a human): bar 2 "Founded in 1965, Gensler has built a team of 7,000 professionals" (press release dated December 3, 2026, datelined SAN FRANCISCO: gensler.com/press-releases/design-forecast-2027-cities-trends-shaping-design). HQ: no own page says "headquarters"; the GLEIF record (M. Arthur Gensler Jr. & Associates, Inc., 549300NG1W9AFL4QP237) is ACTIVE but LAPSED with HQ 220 Montgomery Street Suite 200, San Francisco, so a city pin with that address. 15 other offices picked from the office list in the same page's navigation (city pins from known_pins): the largest metro offices, leaving out ~40 smaller ones to stay within the cap of 15.

- Bain & Company: written late (03:33). Bar 4 and employees: "Bain & Company was founded in 1973 and today has 19,000 employees across 67 cities in 40 countries" (Notes to Editors of a 2026 press release, bain.com/about/media-center/press-releases/2026/refiners-could-raise-profit-margins-...). HQ from the active GLEIF record (BAIN & COMPANY, INC., 5493001J35BUFVBYEB57, 131 Dartmouth Street, Boston), Census street match. 25 other offices as city pins, picked from the office list on bain.com/about/ (Americas and Europe; its Asia-Pacific and Middle East list was cut off in my extract, so none of those were added).

## Checker
`python ../check_raw_consulting.py raw.jsonl`: 18 records, no errors. The remaining "no bar shown" hints are expected:
listed firms carry "Publicly listed (ticker X)" because no page I read named the exchange (companiesmarketcap gives the
ticker and market cap only); strategy/economic firms clear bar 4 on a stated floor, which `employees` cannot carry (the
quote for each is above). Sweco's funding_note says "Listed on Nasdaq Stockholm" from its own page.

## Sources and reliability
- Firms' own about, contact, legal-notice, locations and press-release pages (press boilerplates were the best source of
  "headquartered in" and headcount lines: Roland Berger, AlixPartners, Gensler, Simon-Kucher, Guidehouse). Reliable.
- GLEIF (api.gleif.org lei-records, fulltext and legalName filters): used for HQ addresses only where the record is
  ACTIVE/ISSUED (WSP, Booz Allen, Analysis Group, AtkinsRéalis, Guidehouse, Ankura; KPMG via a related entity). LAPSED
  records (Grant Thornton, Brattle, Gensler) gave city pins only.
- companiesmarketcap.com: dated market caps (Dec 31, 2026 / Jan 2027) for bar 1. Its "based in" lines not used.
- Geocoders: US Census (Tetra Tech, Booz Allen, Analysis Group, Guidehouse, Ankura, Bain), NRCan (WSP, AtkinsRéalis; the Montréal match was the third hit each time, checked by city). City pins from
  known_pins.tsv, or from en.wikipedia.org (Stockholm, Zaventem) when missing there.
- Web searches: 3 of 3 used, each limited to the firm's own domain (Deloitte, EY, KPMG global revenue releases). The
  pages were then fetched with t.get and the figures read there.

## Refused or barred this run (in refused_hosts.txt)
stantec.com (HTTP 403), wtwco.com (HTTP 429), alvarezandmarsal.com (HTTP 403), milliman.com (block page),
lek.com (HTTP 403); egonzehnder.com robots.txt denies us. vault.com answered but showed "Ranking data is not available",
so no Vault ranking could be used for bar 4.

## Held for a human (details in rejected.tsv)
- Deloitte and EY: notability clear from their own global revenue releases (US$74.5bn FY May 2026; US$57b FY June 2026,
  415,182 people), but no page or GLEIF record names a headquarters address for DTTL or EYGL. Records are ready to write
  if a human accepts London (both coordinating entities are UK companies) from another allowed source.
- FTI Consulting: bar 1 met; the only HQ source (active GLEIF record) says Bowie, MD, which may be stale. Compass
  Lexecon (its subsidiary, bar 4 met, founded 1977) has no HQ statement.
- Grant Thornton, KPMG, Brattle, Gensler, Kroll, Guidehouse are written with confidence medium for the reasons above.

## Not reached
- Offices beyond the HQ for most records (only Analysis Group, Brattle, Gensler and Bain have office lists). Leads:
  Cornerstone Research's office page has street addresses; Roland Berger's /en/locations is by country; Korn Ferry's
  /about-us/global-offices lists cities; Huron's /en/locations has street addresses; AlixPartners lists 28 offices.
- Mercer, Oliver Wyman, Kearney, Cornerstone Research, NERA, AlixPartners, Huron: HQ or notability missing (see rejected.tsv).
- Forvis Mazars (no revenue or HQ read), Arcadis (needs a dated exact headcount from its annual report), Arup and Mott
  MacDonald (need figures from own reports), Ramboll, Heidrick & Struggles, Russell Reynolds, Spencer Stuart, Segal,
  ICF, Exponent, PA Consulting, Protiviti: not finished.
