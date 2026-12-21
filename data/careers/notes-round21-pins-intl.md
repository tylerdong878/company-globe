# pins_intl (wave 11) — street-level pins for JP, GB, CA, FR, ES, CH, HK offices

Run 2026-12-17 00:35–00:50 UTC. 356 targets from targets.tsv; 126 offices given address-precision coordinates,
230 rejected (rejected.tsv). Every pin was within 30 km of the current city-centre pin (checked in code).

## Outputs
- review_quant.jsonl (1 office), review_ai.jsonl (10), review_aero.jsonl (25 offices / 13 firms),
  review_semi.jsonl (57 / 39), review_quantum.jsonl (9), review_tech.jsonl (24 / 18). check.py: 0 issues on each.
- By country: JP 54, GB 23, FR 17, CA 11, HK 10, ES 8, CH 3.
- rejected.tsv: one line per target not pinned, with the reason and the address.
- work/geo.py (geocoder script), work/build.py (writes the review files), work/results*.jsonl (per-target results:
  results.jsonl for GB/CA/CH/HK, results2 for FR, results3 for JP, results4 for ES).

## Geocoders and match rules (all official; robots.txt fetched first by tools/t.py)
- Japan GSI msearch.gsi.go.jp/address-search: query in Japanese. Addresses already in Japanese were used as given
  (postcode stripped); English addresses of the form "N-N-N Town, Ward-ku, City" were converted to Japanese with a
  small hand-written table of Tokyo/Yokohama/Osaka/Nagoya wards and towns (work/geo.py WARD/TOWN). Accepted only if
  GSI's title contains the town and its chome + banchi numbers equal the address's first two numbers, or (rural
  addresses with no chome) GSI returns the exact lot number as "N番地". Chome-only answers were rejected.
  Reliable; GSI titles go to 番/号 level. A wrong romaji conversion can only fail validation, not mis-pin.
- postcodes.io (UK): full postcode centroid. Terminated postcodes (404) were rejected, not looked up elsewhere.
- NRCan geolocation (geogratis.gc.ca, redirects to www.geolocator.api.geo.ca; both robots-checked): accepted only
  when the returned title starts with the same civic number and street word. Vancouver/Toronto downtown and many
  Montreal civic numbers are not in NRCan (only street centroids came back), so those were rejected.
- IGN Géoplateforme (data.geopf.fr/geocodage): query = number + street + postcode/city; accepted only for
  type=housenumber, same number, street word in label, score >= 0.6.
- CartoCiudad: findJsonp ignored the house number (returned other portals), so the candidatesJsonp endpoint was
  used; accepted only for type=portal with the same portal number, no letter extension, the street's key word in
  the matched address and the same postcode.
- geo.admin.ch SearchServer (origins=address): number and street word must appear in the label.
- Hong Kong ALS (www.als.gov.hk/lookup, XML): accepted only when ALS's street building number is in the address and
  the street name matches. Building-name-only addresses (Science Park, Cyberport, Admiralty) were rejected.

## Borderline calls for a human
- HK "19-25 Jervois Street" pinned to ALS's 25 Jervois Street (same building, Wing Cheong Commercial Building).
- FR "107/109 Boulevard Vivier Merle, 69003 Lyon" pinned to IGN's 109 Boulevard Marius Vivier-Merle (score 0.75).
- JP English->Japanese conversion covers only the towns in the table; ~130 JP targets (plants, "X Plant",
  district-only, non-Tokyo "-shi" addresses) had no street-number query formed. A Japanese-language address from
  the firm's own page would let GSI pin most of them.
- UK: 4 targets had terminated postcodes (BS1 6BP, W2 1AY, WA3 6YD, TF1 6QW); many London addresses lack a postcode.

## Not reached
- Japanese conversion for non-Tokyo "-shi" addresses; finding postcodes for UK addresses without one; ES
  addresses with "s/n" (no number) or only a postcode.

## Rejection reasons (country: reason — count)
- CA: NRCan no civic-number match — 23
- CA: match N km from current pin — 2
- CA: no civic number in address — 6
- CH: no street and number in address — 5
- ES: CartoCiudad no portal match — 3
- ES: no street name in address — 8
- ES: no street number in address — 6
- FR: IGN no housenumber match — 9
- FR: no street number in address — 2
- GB: no full UK postcode in address — 19
- GB: postcodes.io no result — 5
- HK: ALS no street-number match — 6
- JP: GSI no street-number match — 5
- JP: could not form a Japanese street-number query from the address — 131
