# addr_intl4, wave 33: notes

Run 09:25-09:27 UTC, stopped by the usage limit, then resumed 13:12-13:43 UTC. NOTES.md was finished at 13:43, after the 13:36 deadline.
Reused wave 31's tools: work/probe.py, work/geo.py, work/run.py (with a new path list) and work/build.py (it now writes work/auto_review_* and does not delete the review files).

## Output
- review_tech.jsonl: 5 firms, 10 set_coords. Datadog (Paris address; London city), Adyen (London, Toronto),
  Plaid (London), Anaplan (Ottawa, London, York, Paris) and Broadridge Financial Solutions (Toronto). 9 have precision
  "address" and 1 has precision "city". check.py: 0 issues.
- review_semi.jsonl: 2 firms, 2 set_coords. Astera Labs Toronto has precision "address" (the office is in Markham). SiPearl
  Barcelona has precision "city" with the Castelldefels address recorded. 0 issues.
- review_aero.jsonl: 2 firms, 3 set_coords. Vast Paris, and constellr Brussels and Toulouse. All 3 have precision "address". 0 issues.
- rejected.tsv: 699 rows. These are the crawler's no-address rows, robots bans and HTTP 403/429 stops (37), plus the hand-checked firms.
- No raw downloads are kept. dl/robots holds only robots.txt copies.

## Sources
The firms' own contact, offices and legal pages were good: datadoghq.com/about/contact/, adyen.com/offices, plaid.com/legal/,
anaplan.com/contact/, broadridge.com/contact-us, asteralabs.com/contact-us/, sipearl.com/fr/contact-sipearl,
vastspace.com/contact and constellr.com/company. The geocoders used were postcodes.io, NRCan, IGN Géoplateforme, UrbIS and CartoCiudad.
The crawl of 504 firm-city targets with 22 new paths (/legal, /imprint, /impressum, /mentions-legales, /en-gb/contact
and others) gave almost nothing. Its only clean hits were Vast and constellr. The constellr page text is in columns, so
I re-read the page in order by hand.

## For a human to check
- Astera Labs "Toronto": the site files this office under Toronto, but the address is 1380 Rodick Rd, Markham. It is pinned
  at the address, about 23 km from the city pin.
- Anaplan Ottawa: the office is at 1000 Innovation Drive in Kanata, about 19 km from the city pin.
- Anaplan Paris: the address is "16/18 rue du 4 Septembre". It is geocoded to no. 16 (IGN score 0.69).
- Datadog London: postcodes.io does not know EC1M 3HP, so the city pin is kept.
- SiPearl Barcelona: the office is in Castelldefels. CartoCiudad gave no match, so the city pin is kept.
- Plaid London: the address comes from the legal page, so it may be the registered address rather than the office.

## Not reached / left out
- Snowflake: snowflake.com/en/company/locations answered HTTP 403. Under the bot-check rule I did not retry it.
- Procore: none of its contact, legal or privacy pages show an address.
- Dynatrace Barcelona: the text on the contact page was jumbled, and a second read had no Barcelona block.
- Prometheus and Volta Infrastructure: no website is known.
- I used no web searches.
- Most of targets.tsv still has no address after the crawl, for lack of a contact page holding the address.
