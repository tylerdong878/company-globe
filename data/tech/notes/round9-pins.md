# Wave 15, pins_geo: exact pins for offices that already carry a street address

Run 2026-12-18, 10:47-11:12 UTC. No web searches. Scripts: `tools/geo.py <CC>` (one process per country),
`tools/geo_us2.py` (US rows with no state in the address), `tools/assemble.py` (filters and writes the review files).
Per-row geocoder results are kept in `work/geo_*.jsonl` (geocoder JSON answers only, no pages saved).

## Geocoders used (all official, robots.txt fetched and obeyed first)

| Country | Service | robots.txt | Result |
|---|---|---|---|
| US | Census geocoder: one batch POST (`/geocoder/locations/addressbatch`, Public_AR_Current), misses retried with `onelineaddress` (Public_AR_Census2020; ties with both) | 404, no rules | see counts in final reply |
| GB | postcodes.io bulk lookup (full postcode centroid) | 404, no rules | most London rows have no full postcode |
| FR | IGN Géoplateforme `data.geopf.fr/geocodage/search` | 404, no rules | many aerospace/semiconductor sites are named parks or streets with no house number |
| ES | CartoCiudad `findJsonp` | robots.txt redirects to the portal HTML (soft 404, no rules) | almost every row is a postcode only or an industrial-park address; no portal match passed the number check |
| CH | geo.admin.ch SearchServer (origins=address) | 200, allows /rest | 6 of 8 rows are postcode + town only |
| CA | NRCan geolocation: `geogratis.gc.ca/services/geolocation` now 302-redirects to `www.geolocator.api.geo.ca/geolocation/en/locate`; robots of both hosts checked | 200 | NRCan often answers at street level without the house number: those rows were rejected |
| JP | GSI `msearch.gsi.go.jp/address-search/AddressSearch` | 404, no rules | GSI needs Japanese script; 189 of 197 JP rows are romanized and were not sent |
| HK | ALS `www.als.gov.hk/lookup` (JSON) | robots.txt redirects to data.gov.hk HTML (soft 404, no rules) | building-name rows without a number rejected |

## Acceptance rules

- US: Census match must start with the same house number and contain every street-name word of the input
  (suffixes and ordinals normalized: Street=St, Center=Ctr, First=1st...; directionals optional). This rejected
  wrong-street hits such as "4 Embarcadero Center" -> "4 THE EMBARCADERO" and "300 First Stamford Place" ->
  "300 STAMFORD AVE".
- FR: IGN type `housenumber`, same house number, all street-name words present.
- ES: CartoCiudad type `portal` with the same portal number.
- CH: label carries the house number and postcode. CA: title starts with the house number and has the street words.
- HK: ALS building number equals a number in the input and the street name matches.
- JP: GSI answers at block (街区) level; accepted only when the matched title ends in a block number (Japan has no
  street numbers, so block level is the nearest equivalent). A human may prefer to treat these as city precision.
- GB: full postcode centroid counts as street level (per TASK.md). Postcodes that postcodes.io does not know
  (terminated) are rejected.
- Every match must fall within 30 km of the current pin.
- Aerospace/defense rows: only addresses that are plainly offices (Suite, Floor, Level, Tower, Room...) are pinned;
  plants and sites (ArianeGroup, BWXT, Babcock and others) stay at city precision. Any address naming a base,
  range, arsenal, naval site, launch or test site, or military/nuclear/munitions facility is skipped in every dataset.
- Targets where the same firm has two target rows in one city are left out (set_coords is keyed by city).

## For a human to check

- US rows whose address names no state: the state was taken from the Census reverse lookup of the current city
  pin and the city from targets.tsv; query noted in `reason`.
- GB postcode centroids can sit a block or two from the building in large postcodes.
- JP block-level pins (few rows).
- 189 romanized Japanese addresses were not geocoded: GSI does not read romaji. A future round could convert
  ward/town names to kanji first.
- Many targets (US "One World Trade Center", "Hudson Square", city + ZIP only; GB "King's Cross, London") have no
  street number at all; they are in rejected.tsv as "no geocodable street number".

## Final filters added at assembly (US)

- Census matches must have exactly the same street-name words as the input (directionals ignored, suffixes
  normalized). This dropped e.g. "211 North Loop 1604 East" -> "211 W NORTH LOOP RD" and "1 Broadway" ->
  "1 BROADWAY CT".
- If the input carries a ZIP and the Census match has a different ZIP, the row is left out ("different ZIP" in
  rejected.tsv); some of these (e.g. ASML 80 W Tasman Dr, input 95131, match 95134) are probably right and a human
  can accept them.

## Not reached (wrap-up called at 10:59 UTC)

- 189 romanized Japanese addresses (GSI needs Japanese script); 7 Japanese-script rows matched only at town/chome
  level. SkyDrive (aero, 梅田1-3-1, Osaka) did match at block level but was held back by the aero office filter;
  it is a city-centre office building and a human could pin it.
- Spain: no CartoCiudad portal match passed the number check (most rows are postcode-only or industrial parks);
  CartoCiudad's "candidates" endpoint was not tried.
- Canada: NRCan mostly answered at street level only; no retry with a simplified query (street + city only).
- US misses (Census No_Match, e.g. 1001 Page Mill Rd, 5201 Great America Pkwy) were not retried with the
  ACS2026 benchmark.
- Rows where a firm has two targets in one city were left out (set_coords is keyed by city).
