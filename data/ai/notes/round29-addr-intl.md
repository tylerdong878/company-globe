# addr_intl, wave 25: notes

Short run (about 13 minutes). One script (work/run.py, 16 threads, robots-aware tools/t.py) went through targets.tsv firm by
firm, biggest first, for 9 minutes. For each firm it fetched the home page and up to 13 common paths (/contact,
/contact-us, /locations, /offices, /about/locations, /company/locations, ...). It kept a line only if it held the
country's postcode pattern, and the 3-line block ending there named the target city and held a street number.
work/build.py then cleaned the text, dropped junk, geocoded and wrote the review files.

## Output
- review_tech.jsonl 20 set_coords (8 firms), review_ai.jsonl 5 (3), review_semi.jsonl 1 (1), review_aero.jsonl 1 (1).
  17 are precision "address" and 10 are precision "city" (the address was recorded and the old pin kept). check.py: 0 issues on all four files.
- rejected.tsv: 649 rows. 632 firm/city pairs had no address on the pages tried, 9 firms' robots.txt bars us, and 8 text hits were not clean addresses.

## Geocoders (same rules as wave 22)
postcodes.io (full postcode centroid), IGN Geoplateforme (type housenumber, same number and postcode, score of at least 0.6; on
a miss, build.py retried once with a cleaned "number street, postcode city" query), geo.admin.ch (same num and
postcode), CartoCiudad (portal with the same number and postcode), Brussels UrbIS via geoservices.irisnet.be
(policeNumber Found), NRCan (INTERPOLATED_POSITION only). HK ALS was not wired in this run, so HK hits stay at city
precision (all HK hits so far were junk and were rejected).

## For a human to check
- Safran Gennevilliers: the site gives "171, boulevard de Valmy, BP 31, 92702 Colombes Cedex" for the Gennevilliers
  industrial site (the address is in Colombes). The city pin was kept. It is an aero-engine plant, not a munitions site.
- Palo Alto Networks Paris: the address is in Boulogne-Billancourt (62 Avenue Emile Zola). The city pin was kept.
- Astera Labs Toronto: the address is in Markham (1380 Rodick Rd). The city pin was kept.
- Anaplan Ottawa: 1000 Innovation Drive is in Kanata, which NRCan matched within 30 km.
- Datadog London: postcodes.io does not know postcode EC1M 3HP, so the city pin was kept.
- Addresses keep floor or suite text as the site gives it, for example "Floor 2, 10 Eboracum Wy".

## Not reached
332 of the 492 target firms were tried before the 9-minute stop; the rest were not reached. Firms whose pages render addresses with
JavaScript, or keep them on paths not in the list, show up as "no street address ... found" in rejected.tsv. These are
not proven absent. Next time: read sitemap.xml for contact or location URLs, and use JSON-LD PostalAddress blocks.
