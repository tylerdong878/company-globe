# careers_aero6, wave 34 (2026-12-21)

Started 05:14 UTC, deadline 05:50. All fetches through tools/t.py (robots.txt checked per host). Scripts in work/; raw page downloads deleted at the end. No web searches used.

## review.jsonl (6 records, 24 offices; check.py: 0 issues)
- **Bombardier**: 12 offices from its own SuccessFactors sitemap (https://jobs.bombardier.com/sitemap.xml, 1,043 job URLs, each starting with city and postcode; none marked remote): Wichita 76, Colón (Querétaro) 44, Windsor Locks 28, Red Oak 25, Westerham (TN16 3BN, the Biggin Hill site) 15, Pointe-Claire 14, Tucson 10, Dallas (75235, Love Field area) 9, Fort Wayne 7, Opa-locka 6, Abu Dhabi 6, Singapore 3. That takes it to 15 sites, the prime cap. City-centre pins from known_pins.tsv or the English Wikipedia city page (Red Oak TX, Westerham, Pointe-Claire, Opa-locka).
  - Left out: Paris (10 postings, postcode 75009, several titled for Geneva or Nice airport roles, so the city may be the legal entity, not a site); Dorval (522 postings with the head-office postcode H4S 1Y9).
  - **Human check:** our HQ row says Montreal while every head-office posting says Dorval (H4S 1Y9); Wichita also hosts Bombardier's flight test centre, but the pin is the city centre, not the site.
- **EnduroSat**: Los Angeles 14, Tokyo 6, Denver 5, Luxembourg 2 postings on its own careers page (we had Sofia, Toulouse, Berlin, Naples).
- **Horizon Aircraft**: Ottawa 9 and Montreal 5 roles from its careers page's location filter (we had only Lindsay).

- **Starcloud**: Woodinville WA (all 18 postings on its octbr board; we had only Redmond).
- **AIRO Group**: Phoenix 9 and McLean 3 postings on its Rippling board (we had only Albuquerque).
- **Carpenter Technology**: Washington PA 4, Elyria OH 3, Deer Lake PA 3 from its Workday location facet (Vienna OH, 2 postings, left out: the place name is ambiguous).
- Final check.py run: 6 records, 24 offices, 0 issues.

## New careers lines for firms with no line (built from scratch, same fields)
- constellr 38 (Greenhouse EU board page, embedded list total 38; Munich 31, Berlin 10, Remote 6, Freiburg 2; 11 working-student/intern titles). boards-api.eu.greenhouse.io robots.txt gave no answer, so the board page itself was read.
- Unusual Machines 20 (Greenhouse API: Orlando 15, Torrance 5).
- AIRO Group 13 (Rippling public board feed: Phoenix 9, McLean 3, Remote 1).
- Insitu 23 (Workday, all Bingen WA).
- Carpenter Technology 90 (Workday; Intern/Co-op 18).

## careers.jsonl (18 lines in all; the lines below repeat the firm's current fields and append to evidence)
- Starcloud 18 (octbr board, all Woodinville WA).
- Satlantis 15 (Bilbao 14, Gainesville 1). **Human check:** the filter header reads "20 positions" but 15 role cards are listed.
- Kinéis 4 (Softy board kineis.softy.pro; 3 on page 1, 1 on page 2, no page 3; no cities).
- Skyrora 0 ("all our positions are filled"), Dhruva Space 0 and Raphe mPhibr 0 (site collections read "No items found.").
- EnduroSat 58 (Sofia 23, Los Angeles 14, Tokyo 6, Denver 5, Berlin 3, Luxembourg 2, Toulouse 2, Naples 1; 2 without a location).
- Horizon Aircraft 18 (23 job pages minus 5 French duplicates; Wisk general-application page left out); by city Ottawa 9, Toronto-Kawartha 7 (the site's filter label), Montreal 5, with 3 roles in two cities.
- Paras Defence 28 (the list repeats in category tabs; counted once).
- Orienspace 12 (all Beijing), Deep Blue Aerospace 6 (all Beijing Yizhuang), Galactic Energy 52 (Beijing 48 incl. multi-site rows; Anhui and Sichuan named only as provinces; interns on a separate page, jobs_early null).
- Kacific 5 (locations are countries: Pakistan 3, PNG 1, Fiji 1).

## Sources and reliability
- Own-site lists are what the page showed on 2026-12-21; the Bombardier sitemap is a live snapshot (French and English versions of a Québec posting have separate IDs, as wave 33 noted).
- Dead ends (do not retry): Skyeton robots bars us; Geespace robots gave no answer; Quickstep's ELMO board (asdam.elmotalent.com.au) robots bars us; Robinson Helicopter uses Paycom (barred, as before); X-Bow's ApplicantPro list loads by script (/core/jobs/15073 errors without parameters); Fleet Space HiBob needs a header; Albany ADP MyJobs loads by script; PLD Space, Nara Space (flex.team), Lumir, Merlin Labs, KT SAT, Elixir (Taleez), ArkEdge (Notion) render by script.

- More robots or refusals this wave: Isar Aerospace, Sierra Space, Pixxel (robots bar us); D-Orbit, Stellant's iCIMS board, constellr's boards-api.eu.greenhouse.io (robots no answer); Innospace's GreetingHR board (barred); Synspective and Spacecom (403). Firehawk's AppOne link 404.
- rejected.tsv: 39 rows (plus header).

## Not reached
- LandSpace (Feishu board loads by script), Chang Guang (jl1.cn 人才引进 page not parsed), Liebherr-Aerospace, Smack Technologies (script page), Subaru, Mitsubishi Electric Space, MD Helicopters, Williams International (UltiPro, barred before), TransDigm, HEICO, Gilat (307), and the other "no line" firms in targets.tsv (Space42, H55, Heaviside, Tecnam, Pipistrel, Honda Aircraft, Sierra Space barred, etc.).
- Latitude's 10 cards vs 11 apply links (from wave 33) still open.
