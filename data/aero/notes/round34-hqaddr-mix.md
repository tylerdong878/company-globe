# hqaddr_mix, wave 34 (started 05:14 UTC, deadline 05:50)

Targets: `targets.tsv` (435 tech/semi/aero/quantum HQs with no street address). Worked the countries with an
allowed geocoder first (US, GB, FR, ES, CH, JP, CA, HK, BE: 184 targets), then the rest.

Scripts in `scripts/` (all fetches through the robots-aware `tools/t.py`, UA company-globe-research/0.1):
- `cr.py`: home + 15 common contact/legal/privacy/terms/locations paths per firm; JSON-LD PostalAddress and a
  per-country address regex (US street + state + ZIP, UK postcode, FR number + voie + 5-digit postcode, ES via
  + postcode, CH/BE postcode + city, JP 〒, CA postal code). Extracts in `dl/crawl.jsonl` (no raw pages kept).
- `cr2.py`: firms with no hit, through each site's sitemap.xml (up to 10 contact/legal/locations pages).
- `cr3.py`: broader US regex (full state names, "One ... Drive") plus "headquarters / siège / registered office"
  windows over 18 paths.
- `cr4.py`: countries without an allowed geocoder (address text only, city precision).
- `geo.py`: US Census one-line (Public_AR_Current, then ACS2026/Census2020), IGN Géoplateforme, CartoCiudad,
  NRCan, GSI, geo.admin.ch, postcodes.io. No Photon/Nominatim/OneMap/PDOK/DAWA/api-adresse. No web searches.
- `w1.py` (and later `w*.py`) write the records with a <30 km check against the current pin.

Sensitive sites skipped (never pinned): HII (Newport News shipyard), SpaceX (Starbase launch site), Irving
Shipbuilding (Halifax naval yard), Kawasaki Heavy Industries Aerospace Systems Company (Gifu Works beside JASDF Gifu
Air Base). ArianeGroup / Arianespace registered office at Les Mureaux (launcher/missile plant) not used.

## Results
Also `cr5.py` (US investor-relations hosts, little yield), `cr6.py` (guessed FR/CH/CA legal paths plus UK Companies
House search), `cr7.py` / `cr8.py` (GLEIF LEI API `api.gleif.org/api/v1/lei-records?filter[fulltext]=`, brackets
URL-encoded; headquartersAddress kept only when its city equals our HQ city and the entity is ACTIVE). GLEIF was the
best bulk source this wave: firms' own sites are mostly JS-rendered and gave no address text.

72 records, checker 0 issues in all four files:
- `review_tech.jsonl` 40 (25 street-level, 15 city precision)
- `review_semi.jsonl` 18 (8 street-level, 10 city)
- `review_aero.jsonl` 11 (7 street-level, 4 city)
- `review_quantum.jsonl` 3 (2 street-level, 1 city)
- `rejected.tsv` 102 rows.

Street-level sources: firm's own page + Census/IGN (Ellucian, Relativity Space, Alchemy, Rippling, Cockroach Labs,
Skyryse, ActiveCampaign, Consensys, Kalray, PayFit, Exotrail, Qubit Pharmaceuticals, Pennylane); Wise (own terms +
Companies House) and Companies House registered offices for Pragmatic Semiconductor, Edwards Vacuum (Edwards
Limited), Quantum Motion, all via postcodes.io full-postcode centroids; GLEIF + Census for Qualcomm, Broadcom,
Microchip, Vantor, Adobe, ADP, Akamai, Carvana, Chewy, Cisco, Cohesity, CrowdStrike, GoDaddy, JumpCloud, Notion,
Roper, Rubrik, Wellhub, Aehr, Eliyan, AIRO Group; GLEIF + IGN for Doctolib, Ubisoft; GLEIF + GSI for Synspective;
GLEIF + NRCan for Kepler Communications.

## A human should check
- GLEIF addresses taken from a subsidiary's record (same HQ street as the parent): Qualcomm (Qualcomm Asia Pacific
  Pte. Ltd., 5775 Morehouse Drive), Broadcom (Broadcom Corporation, 3421 Hillview Ave), ADP (Celergo LLC, One ADP
  Blvd), Cisco (Cisco Dutch Holdings B.V., 170 West Tasman Drive), Ubisoft (Ubisoft EMEA, 2 avenue Pasteur;
  Ubisoft Entertainment SA's registered seat is Carentoir), Tekscend Photomask (Singapore subsidiary listing the
  Shiodome City Center Tokyo address; kept city precision, GSI matched only block 1-5).
- GLEIF HQ may lag a move: GoDaddy (100 S Mill Ave, Tempe), Notion (685 Market St, SF).
- Qualcomm's Census point is 20.5 km from the downtown San Diego pin (Sorrento Valley, inside San Diego).
- Kepler Communications: NRCan returned a "Street" class result titled "196 Spadina Avenue"; used as address match.
- ActiveCampaign: the firm's page prints ZIP 60302; Census matched 1 N Dearborn St at 60602.
- Wiz: GLEIF "One Manhattan West, Fl 52"; Census mis-matched to 1 Manhattan Ave, so kept city precision.
- Intuitive Machines: GLEIF HQ 13467 Columbia Shuttle Street, Houston (Houston Spaceport at Ellington, beside a
  joint reserve base): kept at city precision on purpose. Saildrone (1050 W Tower Ave, Alameda Point): Census no
  match, city precision. Anduril (1400 Anduril, Costa Mesa) and Guidewire (970 Park Pl): Census no match, city.
- Multiverse Computing: CartoCiudad matched only portal 172 on Paseo de Miramón (page says 170): city precision.
- Wise: address is the registered office named in the firm's own terms (also Companies House); used as HQ.
- City-precision address-only records from GLEIF for countries without an approved geocoder: JD.com, NXP,
  Entain, Evolution AB, Wolt, Nexperia, Flink, Hua Hong, Playtech, Coolblue, Adyen, Mobileye, Relex, Nordic
  Semiconductor; from firms' own pages: Delivery Hero, Weebit Nano, ADTechnology, Oura, Booking.com, Meteksan
  Savunma (Bilkent Cyberpark office), ASICLAND, KCTech (Korean-script JSON-LD), Clio (NRCan HTTP 500).

## HQ city differs on the firm's own page or GLEIF (not moved)
GoodLeap (Roseville CA), Eutelsat (Issy-les-Moulineaux), Arianespace (Les Mureaux registered / Paris office vs
Évry), Castelion (El Segundo vs Torrance), SandboxAQ (Tarrytown NY), Wing (Palo Alto), Hispasat (Alcobendas),
Monolithic Power Systems (San Jose per GLEIF vs West Palm Beach), Veeam (Kirkland WA vs Columbus), Precision
Castparts (Lake Oswego vs Portland), CoStar (Washington DC vs Arlington), TradingView (Westerville OH vs New York),
Aura Aero (Cugnaux vs Toulouse), Circle and Fireblocks (Boston vs New York), Amazon Leo (Seattle vs Redmond).

## Sensitive (not pinned)
HII, SpaceX, Irving Shipbuilding, Kawasaki Gifu, Ursa Major (Berthoud campus with engine test stands), Hellenic
Aerospace Industry (Tanagra), ArianeGroup (Les Mureaux), Aselsan, Roketsan, Goa Shipyard, Heckler & Koch, Terma.

## Blocked
robots.txt: Cadence, Diodes, MACOM, OpenSea, Impinj, Pixelworks, Unconventional AI, Project Eleven, plus ~20
non-geocodable firms (Mercado Libre, Canva, PGZ, Korean Air Aerospace, Diehl, Prosus, Klarna, Grob, NeuReality,
Bosch Semiconductors, SilTerra, Pixxel, Plasan, PAL Indonesia, ...); no answer: EM Microelectronic, Lanteris,
Hana Micron, D-Orbit, Havelsan, SAMI, Romarm (503), Mahindra Aerospace (522). 403 on every path: Microchip,
Applied Materials, Silicon Labs, Adobe, Akamai, ADP, Cisco, Cohesity, CoStar, GoDaddy, NetApp, Roper, Rubrik,
Altera, Iridium, Honda Aircraft, Parker Aerospace, Melexis. 429/202 bot-checks (not retried): Blue Origin,
Guidewire, Chewy, IFS, Pragmatic, Alice & Bob, Quantum Motion, Sierra Space, Fujitsu, Synspective (403).

## Not reached
- About 80 US targets still lack a street address: JS-only sites and GLEIF giving only a Delaware agent
  (Applied Materials, KLA, AppLovin, Arista, Fivetran, HawkEye 360) or no match (Visa, Coupang, Meta, Garmin, HP
  Inc., FICO, Faire, Mercury, Deel, Iridium, NetApp, Silicon Labs, Altera, Blue Origin, Cirrus, many defense
  startups). Next idea: annual-report PDFs on IR hosts (q4cdn/gcs-web) for the listed ones.
- GLEIF was run only for the first 110 non-geocodable targets (biggest first); the rest (~140, mostly CN/KR/IL/IN
  smaller firms) not queried. CN targets otherwise not attempted.
- Thales, Dassault Aviation, Amadeus, Inficon, u-blox, Temenos, Bombardier, Photonic, Taalas, Veepee, Lalamove,
  D-Robotics, RS Technologies: no address on served pages, no usable GLEIF match.
