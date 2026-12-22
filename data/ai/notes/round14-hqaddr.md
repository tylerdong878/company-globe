# Wave 11, hqaddr_ai: street addresses for AI company HQs (2026-12-17)

## Method
- `tools/crawl.py` (threads, one firm per worker, t.py robots-aware fetches, 1.1 s per host): for each target firm in a
  country with an official geocoder (US, GB, CA, FR, JP, CH, ES, BE, HK), no address on record and a website, fetched
  home, /contact, /about, /legal, /imprint, /privacy, /privacy-policy, /terms, /contact-us; pulled JSON-LD
  PostalAddress blocks and per-country address regexes. Pages parsed in memory; only short snippets kept in `work/`.
- `tools/crawl3.py`: same for DE, NL, SE, FI, SG, AU, IL, IN, AE, KR, PL, TW (no official geocoder on our list, so
  address text only, city precision).
- Skipped: big-tech divisions (Google, DeepMind, Meta, Microsoft, Amazon, Nvidia, Apple, IBM, Salesforce) and round 5-8
  dead ends (Crusoe, Poolside, Glean, Writer, Inflection, SSI, Databricks, Grammarly, Darktrace, SoundHound, Zoox),
  the TASK's robots-barred list, and the barred firms (Upstage, Reflection, Insilico, Humans&, Simile, Odyssey,
  General Intuition, Hark).
- `tools/geo.py`: US Census (Public_AR_Current, then ACS2026, then Census2020), postcodes.io (unit postcode), NRCan,
  IGN Geoplateforme, GSI, geo.admin.ch. No Photon, Nominatim, OneMap, PDOK, DAWA or api-adresse.
- `tools/build.py` writes `review_ai.jsonl` and applies the 30 km rule against the current pin.
- Mail drops rejected: 2261 Market St, 548 Market St, 169 Madison Ave, 440 N Barranca Ave, PMB/#NNNN mailbox numbers,
  Delaware agent addresses, formation-agent registered offices (Dns House Harrow, 1 Ashley Road Altrincham, 71-75
  Shelton Street).

## Sources and reliability
- Firm contact/privacy/terms pages and JSON-LD: high for the address; privacy/terms addresses can be notice addresses.
- Census: interpolated, not rooftop. postcodes.io: unit postcode centroid. IGN: house-number match score >= 0.96.
  GSI: block (番) level.

## Existing record addresses re-geocoded
- Census found no match on any of three benchmarks for: Tenstorrent (2600 Great America Way), d-Matrix (5201 Great
  America Parkway), BrightAI and Uniphore (1001 Page Mill Road), Mythic (3200 Gracie Kiltz Ln), Agility Robotics
  (4698 Truax Drive SE), Forterra (22521 Gateway Center Drive), MatX (490 E Middlefield Road). Left at city precision.
- NRCan geolocation returned no street match for 777 Bay St / 320 Bay St, Toronto (RBC Borealis, Ideogram) or 99 Airport
  Rd, St. John's (Spellbook); left alone.
- Tutor Intelligence: Census matched "80 COOLIDGE HILL, WATERTOWN, MA" (street name without the Rd suffix). Not pinned:
  the firm's home page no longer shows the address and there was no time to find the page that does.
- Graphcore: BS1 6BP was terminated in January 2026 (postcodes.io terminated_postcodes); the address may be out of date.

## Different HQ city on the firm's own page (not moved; for a human)
- Suno (our Boston): terms give 17 Dunster Street, Floor 4, Cambridge, MA 02138.
- Hub Labs (our San Francisco): JSON-LD gives 1950 University Avenue, Suite 578, East Palo Alto.
- Wordsmith (our Edinburgh): JSON-LD gives 3rd Floor, 86-90 Paul Street, London EC2A 4NE.
- Gleamer (our Paris): privacy policy gives 14 and 5 avenue du General de Gaulle, 94160 Saint-Mande.
- Salience Labs (our Oxford): contact page gives 100 Park Drive, Milton Park, Oxfordshire OX14 4RY.
- Regard (our Los Angeles): privacy policy gives 432 Park Avenue South, 12th Floor, New York.
- Runpod (our Newark): contact JSON-LD gives 329 Bryant St #4D, San Francisco.
- GC AI (our San Francisco): JSON-LD gives 20 N San Mateo Dr, San Mateo (plus a 2261 Market St mail drop).
- UVeye contact page also lists 5835 Oakbrook Parkway, Norcross, GA (second US site).

## Borderline calls
- Resolve AI "350 Rhode Island St #400": read as a suite in an office building and pinned.
- Mindee: terms give "14 rue Charles V - CS 26154 - 75181 PARIS CEDEX"; CS is a business mail code, pinned at 14 rue
  Charles V, 75004.
- LanceDB's JSON-LD address (352 Cumberland Street, SF) is on a residential street; not used.
- Isomorphic Labs and Ineffable Intelligence pages give only registered offices; not used.

## Counts
- `review_ai.jsonl`: 44 records, 44 `set_coords`. `python ../check.py review_ai.jsonl ai`: 0 issues.
  - Pinned at the street address (precision "address"): 22. US 14 (Census), GB 5 (postcodes.io unit postcode),
    FR 2 (IGN), JP 1 (GSI) -- CADDi, UVeye, Hayden AI, Resolve AI, Dust, AttoTude, Giga, Avicena, Plenful, Orca AI,
    Xelix, Latent Labs, Mindee, Aescape, Callosum, Chai AI, Dataminr, Medra, Noma Security, Parallel Systems,
    Remedy Robotics, Ultromics.
  - Address text with the city pin kept: 22 (Norm Ai in the US; DE 3, NL 4, SE 2, FI 2, IL 3, KR 2, SG 2, IN 1, AU 1, AE 1).
- `rejected.tsv`: 44 firms checked and left out (mail drops, registered agents, different city, residential).
- Firms crawled: 260 (206 in geocoder countries, 54 elsewhere); 289 robots files checked.
- Robots.txt denied the crawl for: Town, Unconventional AI, Telexistence, Verge Genomics, LightOn, depthfirst, Laurel, K Health, Reactor, rinna, Wabi, Tabnine.
- Web searches: 0. Tool calls: about 25.

## Not reached
- China (111 rows, 71 without an address): not crawled; no official geocoder for CN on our list, and Chinese pages need
  hand checking.
- Big-tech divisions and earlier dead ends (see Method).
- Firms whose crawled pages showed no street address (most of the 260); no Companies House or annual-report pass this
  round.
