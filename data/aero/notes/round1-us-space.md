# us_space, round 1: notes

62 records in `raw.jsonl`: 9 `launch`, 50 `spacecraft`, 3 `propulsion_systems`; 189 offices, 40 of them at address
precision (US Census geocoder), the rest city pins from English Wikipedia city pages. 55 candidates in `rejected.tsv`.
Web searches used: 2 (York Space Systems, Loft Orbital).

## Sources and how reliable they were

- **Wikipedia `/wiki/` pages** (about 100 fetched): infobox founded, founders, HQ, products, listing. Pages are now
  Parsoid markup (`href="./Title#cite_note-..."`), so citation links needed a second pass. I used an infobox
  employee figure only when its citation was a dated, non-barred source: SpaceX (EU prospectus PDF, 2026), Blue
  Origin (WSJ, 2023), Rocket Lab (investor release, 2025), Stoke (Ars Technica, 2024), Vast (Vast's YouTube update,
  2024-10), K2 (LA Times, 2025), Amazon Leo (SpaceNews, 2023), Astra (City of Alameda file, 2025), AST SpaceMobile
  (FT tearsheet, 2024), Satellogic (SpaceNews, 2024). **Skipped**: figures citing LinkedIn (Planet, Spire),
  TechCrunch (Intuitive Machines), www.sec.gov (Iridium), a data broker (AstroForge, leadiq.com), and uncited
  figures (Sierra Space ~2,000, Axiom 790, Lanteris 2,900, Vantor 1,909, EchoStar 12,100, HawkEye 360 150,
  Momentus ~120, Tomorrow.io ~218, Reflect Orbital 60, Starcloud 35).
- **Firm sites**: staff counts stated by the firm (ULA 2,700; Firefly 1,500+; Relativity 2,000; Astrobotic 130+;
  Astranis 400+; Varda 250; Redwire ~1,400; ORBCOMM 800; Globalstar 350+; Viasat ~7,000; Turion 200+; Zeno 50 in
  2024-07), addresses, and location lists (ULA, Relativity, Redwire, CesiumAstro, Vantor, Planet, Spire, True
  Anomaly, Satellogic, Globalstar, Xona, AST). Many sites are script-rendered and gave nothing (Impulse, Apex,
  Lanteris, Albedo, Reflect, Gravitics, Astrolab, Turion contact, Northwood, York, Aalyria).
- **Job boards** (Greenhouse, Lever, Ashby): offices only where 2+ on-site postings name a city; `itar` where most
  postings mention ITAR, U.S. person status or export control (word-boundary regex; a first pass that matched
  "military" was discarded). Same-name traps seen: Greenhouse `apex` is Apex Eye, Ashby `outpost` is an Austin
  company, Ashby `astra` unclear; none used.
- **FinSMEs** (`../fin_us.tsv`, `../finsmes_posts.jsonl`, excerpts only, no article pages fetched): latest round in
  `funding_note`; no excerpt stated a total. A full-file keyword scan found no further US space firms.
- **Funding totals** used: Relativity $1.335bn (as of its June 2021 round, Wikipedia; stale, ownership changed in
  2025), Astranis $750m (careers page), Varda $598M (website), Albedo ~$140m (Wikipedia), Tomorrow.io ~$508m after
  the Feb 2026 round (Wikipedia), Loft Orbital $326.2M (Contrary Research profile, updated 2025-10-09; a research
  site, a human may prefer a news source).
- **GCAT** (`planet4589.org/space/gcat/tsv/tables/orgs.tsv`): city-level sites for Blue Origin (Huntsville, Van
  Horn, Cape Canaveral), Lanteris San Jose, Virgin Galactic (Long Beach, Spaceport America), Starfish (Tukwila).
- **Other pages**: SatNews and York's news page (York's NYSE listing and founder), Voyager's "our story" page
  (Astrobotic acquired July 2026), Terran Orbital footer ("a Lockheed Martin Company"), Sidus home page (NASDAQ: SIDU).

## Geocoding

US Census geocoder only, with a house-number check. Rejected one match: Stoke's "21009 59th Pl S, Kent" matched
"59th Ave S" (address kept, city pin). Firefly (Leander) and Astra (Alameda) addresses had no match: city pins.
Special pins: Stennis Space Center (NASA test centre page; Rocket Lab and Relativity test there), Wallops Island
(Rocket Lab), Spaceport America page for Virgin Galactic's Upham, NM site. **No military bases pinned**: ULA's and
SpaceX's Vandenberg SFB and Cape Canaveral SFS launch operations were left out; "Cape Canaveral" offices are the
city's pin. Builder bug, fixed in `raw.jsonl` by `finalize.py`: two-letter country codes that are also US state
codes (CA, IN, AR, DE) were read as states for Toronto, Montreal, Hyderabad, New Delhi, Córdoba, Buenos Aires, Berlin
and Munich; coordinates were already right.

## Blocked or avoided

- robots.txt disallows us: rocketlabcorp.com, slingshot.space, lunaroutpost.com, bluecanyontech.com,
  astrodigital.com, ramon.space, spaceperspective.com, elveo.com (lynk.world and omnispace.com redirect there).
- No robots.txt answer (stayed away): investors.blacksky.com, investors.yorkspacesystems.com.
- 403: iridium.com, he360.com, investors.viasat.com. 429: blueorigin.com, honeybeerobotics.com (not retried).
  202 challenge: sierraspace.com. intuitivemachines.com returned 302 without a usable page.

## Borderline calls for a human

- **Tickers not seen on a fetched page**: BlackSky (NYSE: BKSY), Viasat (Nasdaq: VSAT), Voyager (NYSE: VOYG;
  Wikipedia only says "publicly traded"). Please confirm.
- **Overlap with us_air_defense** (listed here, may be duplicated there): True Anomaly (space security), Turion,
  Redwire (now also drones), Ursa Major (solid rocket motors), Venus Aerospace (RDRE, hypersonics), Voyager,
  CesiumAstro, Northwood.
- EchoStar kept as a satellite operator, though DISH pay TV and Boost Mobile are large; its Hughes unit filed for
  bankruptcy in Aug 2026. Tomorrow.io kept: weather software company that flies its own DeepSky satellites.
- HQ choices: Spire (Wikipedia says San Francisco; firm's office page lists Vienna, VA, used), Firefly (Wikipedia
  Cedar Park; firm's HQ address is in Leander, used), Satellogic (Delaware-incorporated; Davidson, NC "Charlotte"
  office used; may belong with Latin America).
- Acquired but distinct brands, listed separately with `parent`: Astrobotic (Voyager), Terran Orbital (Lockheed
  Martin), Lanteris (Intuitive Machines), Capella (IonQ), Sierra Space (Sierra Nevada Corporation). ULA's `parent`
  left null (50/50 Boeing and Lockheed Martin joint venture, stated in the description).
- Thin records from FinSMEs excerpts only: Aalyria, Ramon.Space, Venus Aerospace, Apex (confidence medium).
- SpaceX's Greenhouse board lists Memphis and Palo Alto with many postings; kept as offices.

## Left to other agents

Defense primes and units: Lockheed Martin, Northrop Grumman, Boeing (incl. Millennium Space Systems), L3Harris,
RTX (incl. Blue Canyon), Sierra Nevada Corporation, BAE Systems (Ball), General Atomics, Kratos, Moog, Karman.
Aircraft/defense: Stratolaunch, Hermeus, Hadrian, X-Bow, Firehawk, Long Wall (ex-ABL). europe_rest: E-Space
(Toulouse first in Wikipedia), ICEYE US, SES/Intelsat. apac: ispace U.S., Astroscale U.S.

## Not reached

Umbra, LeoLabs, Slingshot, Lunar Outpost, Kymeta, Honeybee Robotics, the re-formed Rocketdyne (2026, Jupiter FL),
Elveo (Lynk + Omnispace), Ligado, Comtech, ThinKom, ExoAnalytic, Hydrosat, GeoOptics, Ad Astra; no qualifying staff
or funding source in what I fetched. `List_of_private_spaceflight_companies` was fetched but its Parsoid tables
did not parse, so it was not mined. York's and several other firms' offices are HQ-only.
