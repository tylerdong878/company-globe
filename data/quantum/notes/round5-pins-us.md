# pins_us (wave 11): street-level pins for US offices

## Method
- Input: `targets.tsv` (283 US offices across six datasets that carry a street `address` but sit at a city-centre pin).
- Geocoder: US Census only (`geocoding.geo.census.gov`; robots.txt returns 404, so no rules). No other geocoder was used,
  and never Photon/Nominatim/OneMap/PDOK/DAWA/api-adresse.
- Pass 1: Census batch endpoint (`/geocoder/locations/addressbatch`), addresses split into street/city/state/ZIP with
  suite, floor, unit and building parts dropped. Benchmarks tried in order: Public_AR_Current, then Public_AR_ACS2026,
  then Public_AR_Census2020 for misses (benchmark list read from `/geocoder/benchmarks`).
- Pass 2: addresses the splitter could not parse, plus pass-1 misses, sent to `/geocoder/locations/onelineaddress`
  after normalising (parentheticals and "USA" dropped, suite/floor/#/building parts removed, leading building names
  dropped, "One" -> "1", state names -> postal codes), benchmarks Current then ACS2026.
- Accepted only when: Census returned a single match, the matched house number equals the input house number, and the
  match is within 30 km of the current pin. Ties, number mismatches and far matches went to `rejected.tsv`.
- Census interpolates along TIGER address ranges, so an "address" pin is the interpolated point on the street segment,
  not a rooftop. Non_Exact batch matches (Census's own flag, e.g. a ZIP or suffix it corrected) were kept when the
  house number agreed; their reason line says "Non_Exact".
- `address` in each set_coords entry is our existing address string; the Census matched address is in `reason`.
- Street-name check (added after a spot check): Census's batch "Non_Exact" matches sometimes landed on a different
  street with the same house number (e.g. "4 Embarcadero Center" -> "4 THE EMBARCADERO", "Two Stamford Plaza" ->
  "2 STAMFORD AVE"). Every match is now kept only if the input street's name words are all in the matched street
  (after expanding number words, ordinals, suffix abbreviations, MoPac/Mo-Pac and Avenida), street types agree when
  both are given, and directionals do not conflict (W vs E).

## Results (2026-12-17, ~00:45 UTC)
- 144 street-level pins accepted out of 283 targets: semi 83 (58 firms), tech 39 (31 firms), aero 15 (6 firms),
  ai 5 (5 firms), quantum 2 (2 firms), quant 0 (both quant matches failed the street-name check, so no quant file).
- Checker: `check.py` reports 0 issues for review_ai, review_aero, review_semi, review_quantum and review_tech.
- 139 rejected (`rejected.tsv`): 90 no Census match on any benchmark, 28 with no house number in our address
  (city/ZIP only, a site description, or a building name with no number), 5 Census ties, 2 matches more than 30 km
  from the current pin (a Troy, MI match 1,225 km away and an Amityville, NY match 50 km away; the targets' city or
  address probably needs a human look), 14 different-street matches.

## Borderline calls for a human
- Rejected but probably right (left out on the strict street-name rule): semi Ipswich "33 Turnpike Rd Ipswich" (missing
  comma in our address) -> 33 TURNPIKE RD, IPSWICH; semi Fairfield "373 US Highway 46W" -> 373 US HWY 46; semi
  Bridgewater "1200 Route 22 East" -> 1200 US HWY 22; tech Newberry "284 Mawsons Way" -> 284 MAWSON WAY.
- Rejected and likely wrong matches: Chattanooga "10 W M.L.K. Blvd" -> 10 E M L KING BLVD (other side of the
  divide); Buffalo "40 Fountain Plaza" -> 40 FOUNTAIN PARK (different ZIP); Boston "4 Copley Place" -> 4 COPLEY ST
  (02119, Roxbury); SF "One Market Plaza" -> 1 MARKET ST 94108.
- Accepted matches 15-28 km from the old city pin are suburban office parks named for the big city (Austin Four
  Points/Amberglen/Parmer, San Diego Sorrento Valley/Rancho Bernardo, Atlanta Perimeter/Cumberland, Dallas Cypress
  Waters (Census places it in Coppell, same ZIP), Phoenix Deer Valley, Houston N Sam Houston Pkwy, Knoxville Lexington
  Dr). The ZIP agrees in each; the old city-centre pin was the outlier.
- Several large campuses missed entirely (5201 Great America Pkwy, 1001 Page Mill Rd, One World Trade Center,
  200/250 Vesey St, 66 Hudson Blvd E, 1 Pennsylvania Plaza). Census address ranges often skip these; a city pin stays.

## Not reached / not done
- No other geocoder was needed (all targets are US). No web searches used. Raw HTTP responses were not saved; the
  work/ folder holds my scripts (geo.py, geo2.py, write.py), the batch input CSVs and result JSONs.
