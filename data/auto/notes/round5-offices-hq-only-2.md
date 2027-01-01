# Wave 69, offices_hq_only_2: notes

Only review records (adds to firms we hold); no new firms, so `raw.jsonl` was not written and `rejected.tsv` is a header only.
Sources for each firm are in its record's `sources`. Pins: US street pins from the Census geocoder; all others are city
centres (`../known_pins.tsv`, else the city's English Wikipedia page), with the street address kept in `address`. No web searches used.

## Borderline calls, kept
- Sonova: cities come from the list of significant companies (note 7.6), which gives each company's seat and activity. The
  PDF's columns came out scrambled; each pair was matched by list order. Holding companies and clinic chains left out. 18,447 staff is an FTE figure, so
  `employees` isn't set.
- Teleflex: 7 sites that the report's text names or that are on its map of sites with 25+ staff. Kamunting, Kulim, Tecate, Hradec Kralove and others
  may go with the Acute Care, Interventional Urology and OEM sales (due to close in the second half of 2026). Recheck who owns them.
- Coloplast: Minneapolis, Amersfoort, Coral Springs and Sarlat-la-Caneda rest on two or more office-type postings each on
  the firm's careers board, which doesn't say "on site". Coral Springs may be Comfort Medical. Cartago is a 2021 press release.
- Demant: Rosowek (Diagnostics offices and production) is pinned at Szczecin. Ballerup rests on a board member's stated workplace.
- Cochlear Brisbane: the report also calls the site flood-affected in the past; it is still listed as manufacturing.
- Pirelli: plants only, from the certified-sites table and the energy section. Russian plants and Elias Fausto (Brazil) left out.
- Mazda wasn't HQ-only (9 offices on file); 17 added from its updated facilities page. Mostly national sales companies.
- Koito Paris (Illinois) and San Luis Potosi pins were fixed by hand after the pin lookup picked a same-name place.

## Held, nothing added
- Michelin: the registration document lists companies' registered offices, not sites; it also has defence tyres, so plants are out.
  Ladoux is a test centre with tracks.
- Solventum HQ: its 2025 report gives headquarters at 1750 Yankee Doodle Road, Eagan, MN; we hold Maplewood. Not changed; needs a check.
- Teleflex: about 35 more map cities with no site type; Olive Branch looks like a distribution centre.
- Coloplast Felgueiras, Nyirbator, San Jose and Beijing: one posting each. Cochlear Chengdu, Sweden and Malaysia plants: no city stated for the plant.
- Daimler Truck: about 35 cities with no site type, and a military line, so offices only. Volvo Group and GM: same rule.
- No pin found: Kubota Bierne (FR), Tokai Rika Dabaspete (IN), TS Tech Narayanganj (BD).
- Left out as proving grounds or beside one: Honda Haga (Tochigi), Mazda Miyoshi, Sumitomo Rubber's three.

## Dead ends
- Hyundai (distributors only), Kia (no location page found), Lear (contact form only), Autoliv (HQ only; its report is a 10-K), Magna (counts by
  country), Yamaha Motor (company names, no cities), Minth (counts by country), Deere (no links in the served page), Dexcom (San Diego only),
  Fresenius (HQ only), Nipro (404), Uno Minda, Bajaj, CATL and Liebherr (nothing usable). Solventum and Cochlear recruit on a barred host.
- Suzuki and Rivian already have 7 and 9 offices on file; Suzuki's outline page adds no new city.

## Refusals
- volvocars.com: HTTP 403.
- coloplast.com: the annual report PDF came back 200 with an empty body, twice, so I stopped there. The fetcher has a 40 MB size cap, which may be the real
  cause (not checked). The line in `refused_hosts.txt` was added by hand.

## Not reached
- Demant's and Cochlear's own country sites for sales offices; Suzuki's overseas plants; Sumitomo Rubber's overseas plants.
