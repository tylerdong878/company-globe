# aero_cov43 (wave 59) notes

Run from 15:11 UTC (31 Dec). Every web request went through tools/t.py. Scripts in scripts/ (g.py, links.py, coord.py, pdf.py copied from prior-tools/wave58-scripts with paths changed to wv59\aero_cov43, checked with grep; new chk.py, raw.py, txt.py, pdfs.py, w_*.py).

## Records written
- Montana Aerospace (raw.jsonl). Sources read 2026-12-31:
  - montana-aerospace.com/en/contact/: "Headquarter Montana Aerospace GmbH, Mariahilferstraße 1 / Getreidemarkt 17, 1060 Vienna / Austria"; also Montana Aerospace AG, Alzbachstrasse 27, 5734 Reinach AG (the listed company's registered office).
  - Interim Financial Report 9M 2026 (PDF on investors.montana-aerospace.com, the firm's own IR host): employees 6,739 at 30 Sep 2026 (6,346 at 31 Dec 2025, change 393; the table's columns are scrambled by pdftotext, the arithmetic confirms which figure is which); listed on SIX Swiss Exchange since 12 May 2021, ticker AERO; "The controlling parent company of Montana Aerospace is Montana Tech Components AG" (43.01% holder).
  - IR page news titles (2026): "a focused pure-play aerospace company" after the energy business was sold (discontinued operation in the 9M report).
  - Reinach street pin from geo.admin.ch SearchServer (address match). Vienna city pin from ../known_pins.tsv (no allowed Austrian geocoder), street address kept.
  - For a human: (a) the HQ is Vienna on the firm's own contact page, while the listed AG's registered office is Reinach AG, Switzerland; (b) founded and founders left empty (not stated on pages read); (c) the business-units page gives 16 aerostructures sites in 8 countries but names none, so only two offices are written.
- Consolidated Precision Products (raw.jsonl). Sources read 2026-12-31, all cppcorp.com:
  - /about and /locations: "CPP is headquartered in Cleveland, Ohio", "5.5k+" / "5,500+" people (a floor, so employees is null; criterion 2 met by the firm's own statement), 20+ locations in the US, Mexico, Poland, Belgium and Slovakia; castings for commercial aerospace, defense and industrial gas turbines.
  - /history: "Originally founded in 1991"; Warburg Pincus acquired it in 2011; Berkshire Partners became co-majority owner with Warburg Pincus in 2019 (so parent left null: two co-owners).
  - One page per site under /locations/: street addresses for the 15 sites written (12 US through the Census geocoder, street matches; Euclid OH missed, so a city pin from en Wikipedia; Guaymas, Rzeszów and Považská Bystrica city pins from en Wikipedia / known_pins). Left out for the 15-site cap: CPP Belgium (no address shown), Ensenada and Mazatlán (back-end service sites), the second Albany OR (Selmet) and Chittenango (Superior Metals) plants, Poly6 Burlington MA.
  - For a human: category propulsion_systems (castings for engines and airframes); the Minneapolis site's own page says "South Minneapolis, MN 55420", which the Census geocoder matched to Bloomington, so the office city is Bloomington.

## Counts (stopped about 15:23 UTC, told to wrap up)
- raw.jsonl: 2 records (Montana Aerospace, Consolidated Precision Products). check_raw_aero.py: 0 issues.
- rejected.tsv: 13 rows.
- Web searches used: 1 of 2. It looked for December 2026 space Series B rounds and found only firms we already hold (Starfish Space, Northwood Space, Aalyria, True Anomaly).

## Method and sources
- First the wave 58 "Not reached" leads from the americadefensetech list, checked on each firm's own site. None qualified, or the site could not be read (see rejected.tsv). ShinMaywa, Showa Aircraft and Phantom Space were already screened in earlier waves. World View sits under Ondas, per the wave 34 DZYNE row.
- Then I screened about 400 brainstormed A&D names against every known_*.tsv, prior-rejected*.tsv and prior output file with scripts/chk.py. Nearly all are held already. The few unheld names that look notable were checked on their own sites.
- Raw downloads deleted (dl/pdf, dl/cpp_loc.txt). I started no background processes.

## Blocked or refused (this run)
- These deny us in robots.txt: seamachines.com, doncasters.com, pbs.cz.
- www.tesat.de shows only a maintenance page, so retry it in a later wave.

## Not reached (leads for the next wave)
- Tesat-Spacecom (Backnang; an Airbus subsidiary with its own brand): retry when its site is back.
- Bell Textron and Lycoming: Textron units with their own brands. Textron is held as a whole group, but Pipistrel is held separately, so a human should decide whether these units get their own records.
- Unchecked unheld names from the batch screen: SIFCO Industries (NYSE American; forgings), CubCrafters, Electric Power Systems, Turbotech, Krishna Defence, Tokyo Keiki (is defence its largest segment?), Plath, Autoflug, Stemme, Carbonix, Skyborne, TAF Drones / Vyriy / Athlon Avia / Frontline (Ukrainian drone makers: HQ city only).
- The fourth screening batch (Cubic, BWX Technologies, General Atomics, Otto Fuchs, Aubert & Duval, Ontic, Sintavia, space startups such as Gravitics, Inversion, Outpost, Turion, Portal, Starpath, Interlune, Lunar Outpost, Astrolab, Radian, Dawn Aerospace, EarthDaily, Satellite Vu) was not run.
- Not written: more CPP sites (Belgium, Ensenada, Mazatlán, Selmet Albany, Superior Metals Chittenango, Poly6 Burlington). The site list for Montana Aerospace was not found: it has 16 aerostructures sites in 8 countries, but none are named on the pages read.
