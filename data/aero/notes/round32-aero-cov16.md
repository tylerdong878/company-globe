# aero_cov16 (wave 32) notes

Started 08:58 UTC, finished 09:11, deadline 09:22. About 40 tool calls. All pages fetched through tools/t.py (robots-aware) on 2026-12-20; scripts in work/.
Web searches used: 3 of 3 (Tiberius Aerospace Series A, Roark Aerospace Series B, Volant Aerotech Series C). Search results
only pointed to pages; every fact comes from a page read through t.py. No raw downloads saved (t.get keeps bodies in
memory); dl/robots is t.py's robots cache.

## Records (raw.jsonl; check_raw_aero.py: 0 issues)
- Tiberius Aerospace (Newport Beach, CA): real domain is www.tiberius.com (JSON-LD Organization "Tiberius Aerospace, Inc.",
  addressLocality Newport Beach; footer "Headquartered in Newport Beach, CA"). Own release (tiberius.com/blog, 17 Nov 2026):
  $85m Series A co-led by Lakestar and Rochefort, valuation over $1bn; "Chad Steelberg, Founder and Chief Executive Officer"
  (join-us page also lists him as Founder). Products from the home page: SCEPTRE, INVICTUS, GRAIL, TVLS-35/45. Lever board
  jobs.lever.co/tiberius (linked from tiberius.com/join-us), 31 postings: Orange County 17 (folded into Newport Beach HQ),
  Tucson AZ 11 (10 on-site/hybrid) -> Tucson pinned (city), Newport Beach 2. Defense WarRoom (17 Nov 2026) for UK MoD
  first customer (2025) and the debt facility. Qualifies on criterion 3.
- Volant Aerotech / 沃兰特航空 (Shanghai): real domain www.volantaerotech.com (CN and /en/ about pages). "Headquartered in
  Shanghai, we operate a manufacturing and flight test base in Zigong ... 300 aircraft" a year; founder & CEO Dong Ming
  founded VOLANT "In 2021"; VE25-100 specs from the home page. AIN (2 Jun 2026): Series C of nearly RMB 1bn ($150m) led by
  China Life Investment, "over RMB 5 billion over the last five years" (RMB total, not converted, so funding_usd_bn null).
  Zigong pin from en.wikipedia Zigong (29.339, 104.779). Qualifies on criterion 3.

- Aerofugia / 沃飞长空 (Chengdu): www.aerofugia.com (CN and /en/; Nuxt page, facts read from its embedded page data):
  "AEROFUGIA, a Geely Technology Group company"; history: "Official Incorporation of AEROFUGIA" 2020.09, AE200 demonstrator
  maiden flight 2023.12, "Global Headquarters established in Chengdu High-Tech Industrial Development Zone" 2024.05,
  AE200-100 conforming aircraft roll-out in Chengdu 2025.09, "New Financing Round of Nearly 1 Billion yuan" 2026.02.
  Qualifies on criterion 4 (named aerospace unit of the Geely group, which is outside aerospace). Chengdu pin from known_pins.
- Nilesat (6th of October City, Egypt): nilesat.org home "Facts" counters (700+ channels, 200M+ audience, 99M+ revenues,
  400+ employees; read from the counters' data attributes), about page "an Egyptian joint stock company, was founded in
  1996 in Cairo", contact page "Headquarter P.o. Box: 72, 6th of October City". 400+ is a lower bound, so employees null;
  meets criterion 2. Pin from en.wikipedia 6th_of_October_City (29.98333, 30.96667). en.wikipedia infobox says founded
  July 1998; the firm's 1996 was used.

## For a human to check
- Tiberius: founded year not on its own pages (search snippets conflict, 2021 vs 2022) -> null. Janes reportedly says ~$15m
  of the $85m is debt (not read; Defense WarRoom says the facility size was undisclosed). The Tucson site may be an
  engineering/test location: pinned at city level only from job posts (Chief Engineer, Mechanical Engineer on-site).
- Volant: Zigong is a "manufacturing and flight test base" (civil eVTOL factory), pinned at city level; drop if judged a
  test site. The site also claims 13 funding rounds and orders for over 2,000 aircraft (not put in displayed fields).
  EN site lists the leadership as COMAC/Airbus/GE alumni; CN site says COMAC/Boeing/GE (wording differs).

- Aerofugia: the home page's "Global Markets" map also names Xi'an, Hangzhou, Shanghai, Shenzhen and several countries;
  not pinned (unclear whether these are offices or markets). No founders listed (Geely unit). Funding: only the RMB ~1bn
  2026 round, no stated total.
- Nilesat: scope as a satellite operator (spacecraft category covers operators); founded 1996 (own site) vs 1998
  (Wikipedia). Ownership/listing not checked.

## Rejected
- Roark Aerospace: claimed $210m Series B with an unnamed SPV investor; Resilience Media investigation "the British defence
  unicorn no one can verify"; no real domain. Not solid news -> rejected.

- Universal Hydrogen (wound down 2024), Chess Dynamics and EM Solutions (owned by Cohort plc, held), STM Turkey (stm.com.tr
  read again: founded 1991, "more than ten facilities", no headcount; en/tr Wikipedia 404; not on the Defense News Top 100).

## Bulk checks (no new names)
- Defense News Top 100 (people.defensenews.com/top-100/, 2025 revenue table): every aero-relevant firm is held or in
  rejected_before (unheld ones are services firms already rejected: Amentum, Booz Allen, CACI, Bechtel, KBR, V2X, Eaton,
  Peraton, SAIC, Parsons, ManTech, MITRE, Serco, Amphenol, TTM, StandardAero, M1 Support Services).
- SIPRI Top 100 2025 (sipri.org xlsx, downloaded to dl/sipri, parsed, deleted): all held except Rostec (Russian, out).
- en.wikipedia List_of_private_spaceflight_companies: unheld rows are mostly vehicle names or small/inactive firms
  (bluShift, Starless Rogue, Borneo SubOrbitals, Generation Orbit, Independence-X, Interorbital, OneSpace, OrbitX,
  Zero2infinity, LinkSpace); none checked further.
- A local check of ~250 well-known aero names against known_*.tsv left these unheld and unchecked: Scout Space, Blue Bear,
  Sirius Aviation, Max Space, Rivada, Isotropic/All.Space, Bye Aerospace, Doroni, Tetra Aviation, Crisalion, Hill
  Helicopters (rejected: no headcount on site; Companies House not read), Rotor Technologies, Sabrewing, Fixar, Atlas Dynamics, Spear UAV; Heven AeroTech rejected (no headcount/total found).

## Blocked / dead ends
- robots.txt bars us: www.siliconreport.com, www.eqs-news.com, tiberiusaerospace.co.uk and www.volant-aero.com (no answer =
  stayed away). www.volant.aero still 522. securities.io answered 403.
- newmarketpitch trackers re-parsed (defense-tech, military-drones, evtol, defense-ai): no unheld USD 50m+ names left
  (space/hypersonics/counter-drone list slugs are 404).

## Not reached
- Vulcanair and Condor Non-Lethal (still need a dated 50+ headcount or a readable site; see wave-31 notes); Extra Aircraft
  stays barred by robots.txt. VMZ Sopot already output in wave 17.
- The unheld names listed under "Bulk checks" above (Rivada, All.Space, Bye Aerospace, Crisalion, Rotor Technologies are
  the likeliest to qualify); Hill Helicopters needs a Companies House average headcount.
