# bio_pharma_west, wave 53 (big pharma headquartered in the US and Europe)

Outputs: `raw.jsonl` (15 records, `python ../check_raw_bio.py raw.jsonl` reports 0 issues), `rejected.tsv` (11 lines).
Scripts are in `scripts/` (disc.py: sitemap discovery; fetch.py: batch page fetch; wcity.py: Wikipedia city pins and
infobox refs; build.py: writes raw.jsonl). Every request went through `tools/t.py` (get, census, workday). Raw page
downloads were deleted after parsing. No web searches were used.

## Records

Full records, built from the firm's own pages:
- **Merck & Co.**: HQ address from merck.com/contact-us (126 East Lincoln Avenue, Rahway), geocoded by the US Census
  geocoder (street match). R&D sites from merck.com/research/rd-locations (8 sites). Headcount "Approximately 75,000
  (as of Dec. 31, 2025)" from merck.com/media/company-fact-sheet. Products from merck.com/products. Founded 1891 and
  founders from Wikipedia's infobox (1891 is the founding as Merck's US subsidiary; independent from 1917).
- **AbbVie**: HQ, Mettawa and the US addresses from abbvie.com/contact-center/locations/united-states; R&D sites from
  abbvie.com/science/rd-sites (15 sites plus HQ). The Census geocoder found no match for "1 N. Waukegan Road", so the
  HQ is a city pin with the street address kept. Headcount "~57,000 employees" from abbvie.com/who-we-are (a rounded
  figure, not a floor). Products and founded (2012-04-10, the incorporation date; AbbVie began operating in 2013) come
  from Wikipedia's infobox.
- **GSK**: HQ (79 New Oxford Street, London) from gsk.com/en-gb/contact-us; 66,800 people from
  gsk.com/en-gb/company/gsk-at-a-glance; 25 R&D sites from gsk.com/en-gb/innovation/rd-locations. Left out: Harlow
  (the page calls it a warehouse), Addenbrooke's (a clinical-trial unit), the King's Cross site (same city as HQ),
  Zebulon (clinical supply chain), to keep within 25. No founded year (Wikipedia's GSK page returned no infobox).
- **Roche**: R&D sites from roche.com/innovation/structure/rnd-locations; founded 1896 from roche.com/about. No usable
  headcount: Wikipedia's 103,249 (2024) has no citation on the employee line, so employees is null and the office list
  is capped at 15 plus HQ (left out: Berlin/TIB Molbiol, Cape Town, and "Pharma R&D - Munich", which I took to be the
  Penzberg campus already listed). The page says "San Cugat"; the pin is Sant Cugat del Vallès.
- **Genentech** (parent Roche): HQ address 1 DNA Way from gene.com/contact-us, Census-geocoded; sites (South San
  Francisco, Oceanside, Hillsboro) from gene.com/contact-us/visit-us; founded 1976 from gene.com/about-us. Founders and
  products from Wikipedia's infobox. Its 12,100 (2026) headcount has no citation, so employees is null.
- **Novo Nordisk**: HQ address from novonordisk.com/contact-us/contact-overview; 67,900 employees from the counter on
  novonordisk.com/about/who-we-are; Hillerød and Kalundborg from Novo's own manufacturing career-site pages. The
  who-we-are page names R&D centres in five countries but no cities, so no R&D sites were added. The Bagsværd pin is from
  Danish Wikipedia (English Wikipedia's page has no coordinates).

HQ-only records (medium confidence). The firm's website is accessible for Sanofi only. For the others it refused
us, so their HQ, founded year, founders and listing come from Wikipedia's infobox:
- **Sanofi**: sanofi.com loads, but none of its pages that I read states the HQ city or a headcount, and there is
  no global sites page (I checked its full English sitemap). HQ Paris and founded 1973 come from Wikipedia. Nine
  offices come from Sanofi's own careers site, jobs.sanofi.com, which sanofi.com links to:
  - /en/locations: Toronto ("a global hub for vaccine R&D and manufacturing"), Cambridge MA and Morristown NJ (the US
    team), Vernier and Rotkreuz (Switzerland), Amsterdam, Singapore, and the Bogotá Hub;
  - /en/research-and-development: the Budapest Hub.

  Its "13,000+" US staff figure is a floor, so I did not use it.
- **Pfizer, Eli Lilly, AstraZeneca, Novartis, Bayer** (HTTP 403 from their own sites), **Bristol Myers Squibb,
  Boehringer Ingelheim** (Incapsula block page), **Johnson & Johnson** (robots.txt answered a bot-block error page).
  All eight are in `refused_hosts.txt`. Headcounts were kept only where the infobox line cites a dated non-SEC source:
  AstraZeneca 89,900 (AZ "Our people" page), Bayer 87,830 (Half-Year Financial Report Q2 2026, reports.bayer.com),
  Boehringer Ingelheim 54,300 (Annual Report 2025 Highlights). The US firms' infobox figures cite 10-Ks, so they stay
  null.

Notability: market caps for every listed firm (Lilly USD 1.202T down to Bayer USD 58.66B) come from
companiesmarketcap.com's pharmaceutical ranking, read 2026-12-28. Genentech (a Roche subsidiary) and Boehringer
Ingelheim (54,300 staff) qualify on headcount and brand.

## For a human to check

- **Should the HQ-only records stay?** Eight firms refused us on their own sites, so their data is from Wikipedia only.
  The rules bar firms whose robots.txt bars us; these sites refused us instead (403, Incapsula, a bot page). If
  refusals should be treated the same way, drop Pfizer, Lilly, J&J, BMS, AstraZeneca, Novartis, Bayer and
  Boehringer Ingelheim.
- **BMS HQ**: Wikipedia gives Princeton, NJ (registered) and Lawrenceville, NJ (corporate). I used Lawrenceville.
- **Pfizer HQ**: a city pin for New York, with "The Spiral" as the address (from Wikipedia).
- **Genentech category**: I made it `biotech`, since it calls itself "a biotechnology company". It is a division
  record with parent Roche and the `division` tag. Change it to `big_pharma` if the slice should be uniform.
- **Founders left empty** for AstraZeneca and Novartis (formed by mergers in 1999 and 1996). Wikipedia lists a
  predecessor's founder for Novartis (Johann Rudolf Alexander Clavel).
- **Sensitive sites**: none of the pages I used describes a site as animal research or high containment. All pins
  are city-level except the Merck and Genentech HQs. Two sites deserve a look: GSK's Rockville "Center for Vaccines
  Research" and Merck's West Point vaccine site, which are pinned as R&D cities.
- **Approximate headcounts**: AbbVie "~57,000" and Merck "Approximately 75,000". These are rounded figures, not
  floors, so I kept them.
- **Merck KGaA** is left out: merckgroup.com is on the never-contact list.

## Not reached / leads

- **Workday boards** (read once through t.workday, for location facets only; nothing from them is used): J&J
  (jj.wd5, JJ, 1,481 postings; cities include Raritan, Beerse, Spring House, Titusville, Horsham, Leiden,
  Schaffhausen, Geel), AstraZeneca (astrazeneca.wd3, Careers, 1,341; Gaithersburg, Macclesfield, Gothenburg,
  Wilmington DE, Cambridge Kendall Sq, Wuxi, Qingdao, Dublin), Sanofi (sanofi.wd3, SanofiCareers, 1,060; Cambridge MA,
  Morristown NJ, Frankfurt, Gentilly, Chengdu, Hyderabad, Beijing, Barcelona), Pfizer (pfizer.wd1, PfizerCareers;
  country facets only), BMS (bristolmyerssquibb.wd5, BMS; state and region facets), Novartis (novartis.wd3,
  Novartis_Careers; country facets). The firms' own sites refused us, so I could not confirm that they link to these
  boards. The 90% rule would need each posting's text checked. Lilly (lilly.wd5/LLY) and Bayer (bayer.wd3/bayer)
  answered 422: wrong tenant or site name.
- Headcounts for Roche, Sanofi, Novartis and Genentech: their own annual reports and fact sheets are PDFs, and t.py
  decodes bodies as text, so I could not read them. Roche's Finance Report 2024 is at
  assets.roche.com/f/176343/x/38d96ed8ec/fb24e.pdf.
- Novo Nordisk's R&D centres (Denmark, China, India, UK, US) and its other plants: no city list on the pages I read.
- Sanofi's plants and R&D sites in France and China: jobs.sanofi.com's country pages (France, China, Germany,
  Belgium) were not opened.
- Merck's careers site (jobs.merck.com, linked from merck.com) loads, but its home page has no locations links. It
  probably renders them with JavaScript. Merck's plants outside West Point are not listed.
- Novo Nordisk has 67,900 staff, so up to 25 offices are allowed, but only 3 sites are recorded (see above).
