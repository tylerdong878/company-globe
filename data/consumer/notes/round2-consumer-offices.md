# consumer_offices, wave 72

Regional and country offices for consumer firms already held with one or two offices. Output: `review.jsonl`
(action `update`, `add_offices`, sources and reason per firm). All pages read 1 Jan 2027.

## Method
- Homepage and sitemap links for each target, parallel across domains, one request at a time per domain, all through
  tools/t.py get(); redirects followed by hand only within the same registrable domain.
- Offices only from the firm's own contact, location, country, imprint or group-company pages, or its careers site.
- Pins: `../known_pins.tsv`, else the city's English Wikipedia page (precision city). US and French addresses
  matched on street and number by the US Census geocoder and the IGN Geoplateforme (precision address).
- No web searches were used.
- Headcounts set from the firms' own annual reports to lift the office cap to 25: Beiersdorf 22,399 (31 Dec 2025,
  annual report and factsheet), FrieslandCampina 20,044 (end 2025, annual report page 99, headcount not FTE).

## Wrong pin found in ../known_pins.tsv
- `Portland / Oregon / US` carries 41.5725, -72.64056, which is Portland, Connecticut. Any record using that row is
  wrong. Here Portland, Oregon is pinned from Wikipedia (45.52, -122.68).

## Offices read but trimmed by the cap (no dated exact headcount found)
- Philip Morris International (site says "more than 80,000"): Puteaux, Singapore, Santiago, Lima, Beijing, Tel Aviv,
  Prague, Budapest, Bucharest, Stockholm, Oslo, Helsinki, Vilnius, Riga, Tallinn, Belgrade, Zagreb, Ljubljana,
  Bratislava, Sofia, Algiers, Beirut, Guatemala City, Nicosia. Addresses are in scripts/adds/a9.txt.
- Reckitt (site says 36,000; the report rounds to thousands): Bangkok, Mississauga, Kuala Lumpur, Seoul, Lagos, Dhaka,
  Karachi, Bogota, Santiago, Hong Kong. Addresses in scripts/adds/a1.txt.
- Ferrero ("more than 50,000"): Istanbul, Chicago, Tokyo, Bogota, Cornella de Llobregat, Seoul, Hong Kong,
  Johannesburg, Malmo, Breda. Addresses in scripts/adds/a2.txt.
- Kroger: Tolleson, Hutchinson and Seymour left out to stay at 15.

## Borderline
- Mondelez: Toronto (Canadian head office) and Dublin (Coolock) sit in factories, so not pinned. Oslo (Johan Throne
  Holsts plass 1) is the Freia site, which also has a plant: drop if judged a factory.
- Nippon Access: the page calls all five "offices", but Komaki, Ibaraki and Kasuya may share sites with depots.
- Kroger Compton (Ralphs) and Denver (King Soopers) are listed as division offices; both areas also hold warehouses.
- Kewpie Itami is the Kansai branch; Seiko Group and Starzen's Japanese sales offices are named by city only.
- Dabur's branch list looks old; branches care of a forwarding agent or warehouse were left out.
- Danish Crown Lund is the address of its Swedish business KLS; Copenhagen is the address of DAT-Schaub and ESS-FOOD.
- Heineken Hyderabad is its global capability centre (business services), stated without a street address.
- Wesfarmers' Melbourne, Sydney and Auckland pins are divisional head offices (Bunnings, Blackwoods and others).

## Left out on purpose
- Almarai: Bahrain corporate office at Ras Zuwayyed (no city pin); the other two corporate offices are already held.
- Sodexo Surabaya and Starzen Shanghai and Bangkok (shared or serviced offices); Starzen Singapore (food-factory street).
- Philip Morris sales offices in Pakistan that are kept in houses; Panama and Jordan offices inside factories.
- Kao Cincinnati and Darmstadt (marked manufacturing), Mowi Medley, Boulogne, Bruges and Puerto Montt (plants).

## Read, no usable office list
PepsiCo, Coca-Cola, Mars, McCormick, JBS, LVMH, Kering, Lululemon, Couche-Tard, Restaurant Brands, Yum, Altria, Lowe's,
Home Depot, Walmart, Emmi, Fonterra, Woolworths, Norgesgruppen, Orkla, Tata Consumer, Godrej, Marico, Varun, Radico,
Kikkoman, Kirin, Asahi, Sapporo, Nichirei, Kameda, 7&i, Skylark, Nisshin OilliO, CP Axtra, Trent, Gruma, FEMSA, Arca.

## Refused or unreachable
- morinaga.co.jp: HTTP 403 (in refused_hosts.txt).
- wilmar-international.com: robots.txt answered 503 late in the run, so nothing more was asked of it.
- Sonae returned an odd status (247) on its homepage.

## Not reached
Accor, Nike, Fast Retailing, Shiseido, Pernod Ricard, Whitbread, Calbee, House Foods, Kesko, Rossmann, Prada, Tapestry,
Smithfield, MBRF, Thai Beverage: no office links on the homepage or sitemap; they need their careers sites or reports.

## Heineken, from its job list (615 open jobs, read 1 Jan 2027)
Cities with two or more finance, people, marketing, procurement, digital or corporate affairs jobs: Monterrey 16,
Krakow 16 (HEINEKEN Business Services), Petaling Jaya 6 (labelled "office", separate from "brewery"), Linz 5, Ho Chi
Minh City 4, Mechelen 3, Lucerne 3, Warsaw 3, Cairo 3, Sesto San Giovanni 2, Rueil-Malmaison 2, White Plains 2.
Individual postings were not opened, so on-site status rests on the city shown. Monterrey, Linz and Lucerne also have
Heineken breweries in or near the city: borderline. Itu, Villach (brewery) and Bordeaux, Miami were left out.
