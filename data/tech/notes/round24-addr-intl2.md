# addr_intl2, wave 30: notes

Short run (deadline 08:22 UTC). Reused wave 25's crawler (work/run.py, now 20 threads, robots-aware tools/t.py) and
build (work/build.py), with three changes:
- Firms already tried in wave 25 (names in prior-rejected-wave25.tsv) went last; the 183 untried firms went first.
  Office pairs already in prior-output-* files were skipped.
- Each firm's /sitemap.xml (and up to two sub-sitemaps of an index) was read for same-host URLs whose path names
  contact, location, office, impressum, imprint, legal or about (blog, news, careers and dated paths dropped), up to 6.
  Retried firms got those URLs plus /impressum, /imprint, /legal, /legal-notice, /fr/contact, /about-us, /about,
  /contact/offices (not the wave-25 paths again).
- JSON-LD PostalAddress blocks (streetAddress + postalCode + addressLocality) were turned into address lines before
  the text search.
- build.py now also drops hits with no postcode of the country, or with dates, e-mail, URLs or words such as
  "Careers", "Founded" or "Mainland" (wave 30 caught junk like "Inside Isomorphic Labs' Lausanne office, November 13").

No web searches were used. Geocoders and their match rules are the same as wave 25 (postcodes.io full-postcode
centroid, IGN Geoplateforme housenumber, geo.admin.ch, CartoCiudad portal, Brussels UrbIS policeNumber Found, NRCan
INTERPOLATED_POSITION). HK ALS was not wired, so HK hits stay at city precision.

## Output
- review_tech.jsonl 11 set_coords (8 firms), review_aero.jsonl 7 (3 firms), review_semi.jsonl 2 (2 firms).
  11 are precision "address" (postcodes.io full-postcode centroid, NRCan interpolated, IGN housenumber) and 9 are
  precision "city" (address recorded, old pin kept). check.py: 0 issues on all three files. No quant, ai or quantum hits.
- rejected.tsv: 755 rows: firm/city pairs with no address on the pages tried, 12 firms whose robots.txt bars us
  (Wintermute, planqc, Odyssey, OSTC, Cohen Capital, Dexterity Capital, STMicroelectronics, Analog Devices,
  Diodes Incorporated, Fortinet, EM Microelectronic, Jump Trading), and text hits that were not clean addresses.
- Raw pages were never saved (parsed in memory); dl/robots/ holds only the robots.txt copies t.py keeps.

## For a human to check
- SiPearl Barcelona: the site gives "Parc Mediterrani de la Tecnologia, Esteve Terradas 1, 08860 Castelldefels"
  (Castelldefels, not Barcelona city). The city pin was kept.
- MDA Space Brampton (7500 Financial Drive) and Richmond BC (13800 Commerce Parkway): NRCan gave no interpolated
  street-number match, so the city pins were kept. MDA Didcot (Harwell Campus, OX11 0GD) was added by hand after the junk filter dropped it (phone number in the text).
- SES Transinne: "Allee de la Comete 80 - boite 3, 6890 Transinne" is SES's Belgian teleport site; only the address
  text was recorded (city precision, pin unchanged). Belgium outside Brussels has no allowed geocoder.
- Nokia Antwerp: "Copernicuslaan 50, 2018 Antwerp" recorded at city precision (no allowed geocoder outside Brussels).
- F5 London (EC2M 4PL) and MongoDB Toronto (333 Bay Street): no street-level match, so the city pins were kept.
- Konami Hong Kong: Tsim Sha Tsui Centre, 66 Mody Road address recorded at city precision (HK ALS not wired).
- Left out: Visma Barcelona (several Barcelona addresses in one block) and Carta London/Toronto/Waterloo (blocks mixed
  several cities). Contentsquare London (6 St Andrew Street, EC4A 3AE) was added by hand after the e-mail filter dropped it.

## Not reached
158 of the 178 firms not tried in wave 25 were reached, and 259 retried firms got their sitemap and legal pages read
before the 450-second stop. The rest (for example Adyen, Broadridge, Cambridge Aerospace, Escribano, H55, Kraken
Technology, Procore, Snowflake) were not reached. Sites that render addresses with JavaScript still show up as
"no street address ... found"; that is not proof of absence. HK ALS is still not wired.
