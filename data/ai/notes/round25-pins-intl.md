# pins_intl, wave 22: notes

The deadline moved to 11:35 UTC, so this run was short. I worked on the 198 non-Japan targets (197 processed). I did not reach any of the 208 Japan targets.

## Geocoders used (all through tools/t.py, which checks robots.txt)
- UK postcodes.io (api.postcodes.io): a full postcode's centroid. Terminated postcodes return their last centroid; I kept those and said so in `reason`. They are Graphcore Bristol, Parloa London, Babcock Warrington, Rheinmetall Telford, Quantinuum London and Kaseya Reading, and a human should check them.
- France IGN Geoplateforme (data.geopf.fr/geocodage): kept only type=housenumber, with the same house number and postcode and a score of at least 0.6. Reliable.
- Spain CartoCiudad candidates: kept only type=portal with the same portal number and postcode. Its top result can carry the wrong number, so I check the number in code. No Spanish target matched.
- Switzerland geo.admin.ch SearchServer (origins=address): kept only results with the same `num` and postcode.
- Brussels UrbIS: geoservices.urbis.brussels gave no robots.txt answer, so I stayed away. geoservices.irisnet.be (the UrbIS localisation REST service) worked. I kept only policeNumber=Found. Belgian targets outside the Brussels Region were rejected because no Belgian geocoder there is allowed.
- Canada NRCan geolocation (geogratis.gc.ca): kept only titles that start with the house number and have qualifier INTERPOLATED_POSITION, not street centroids or intersections. Most Canadian queries came back as a street centroid or junk. Synopsys Ottawa and TSMC Ottawa match at about 20 km from the old pin (Kanata). They are inside the 30 km limit but worth a look.
- Hong Kong ALS: kept only a building-name match (Sanken Electric, Ocean Centre).

## For a human to check
- Paris-listed offices that matched in Neuilly-sur-Seine (Proofpoint) and Puteaux (Sage). Two Brussels offices (ELT Group, Cegid) matched in Auderghem. These pins are right, but the office's city label stays as it is.
- Rakuten Toronto matched 12 km from the old Toronto pin (150 John Street). The old pin may be off.
- Xero Vancouver failed with a parse error (NRCan returned a non-list), so it is listed in rejected.tsv as an error.

## Not reached
- Japan, all 208 targets. The plan for next time: download Japan Post KEN_ALL_ROME.zip and jigyosyo.zip (robots allows both) to turn romanised postcode, town and ward names into kanji. Then query GSI msearch AddressSearch with chome-ban-go, and keep only titles that end in the block number (番). GSI returns block-level titles such as 東京都港区愛宕二丁目５番.
