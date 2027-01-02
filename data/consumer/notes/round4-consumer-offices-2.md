# consumer_offices_2, wave 74

Offices for consumer firms held with one pin. Output: `review.jsonl` (add_offices only), built by `scripts/build.py`
from `scripts/adds/*.txt`. Pages read 1-2 Jan 2027, all through tools/t.py. No web searches used.

## Method
- Homepage, its location, contact and group-company links, then sitemap.xml, for about 170 firms.
- Pins: `../known_pins.tsv` or the city's English Wikipedia page (precision city); US and French street addresses
  matched by the Census geocoder and the IGN Geoplateforme (precision address).

## Left out to stay within the cap of 15 (no dated exact headcount of 10,000+ found)
- Bestseller (site says "27,000 colleagues"): Amstelveen, Antwerp, Vienna, Malaga (Churriana), Solna, Glattbrugg,
  Alexandria NSW, Dublin, Castel San Pietro Terme, Montevideo, Lozienica, Skanderborg, Athens (Kifisia), Luxembourg,
  Phnom Penh, Gurugram, Copenhagen, Lisbon, Warsaw, Lahore, Mexico City, Santiago, Ljubljana, Dubai. https://bestseller.com/find-office
- Pernod Ricard (site says 18,500 and 19,480, both undated): Malaga, Vienna, Brussels, Prague, Tallinn, Riga, Yerevan,
  Athens (Pallini), Thessaloniki, Belgrade, Paco de Arcos, Mauritius. https://www.pernod-ricard.com/en/locations
- Bel Group ("11 000 employees", undated): Braine-l'Alleud, Cham, Sevenoaks, Helsingborg, Bellville, Algiers, New Cairo,
  Dakar, Beirut, Kolkata (joint venture).
- Voltas: Ghaziabad, Vijayawada, Coimbatore, Thane, Raipur, Jamshedpur, Bhubaneswar.
- Itoki: Morioka, Koriyama, Utsunomiya, Takasaki, Tsukuba, Nagano, Kofu, Tachikawa, Shizuoka, Fukui, Kumamoto.

## Borderline
- Bestseller Mumbai ("The Lalit Residency, next to the Lalit Mumbai"): dropped, because the page does not show it is an
  office rather than a hotel or flat. Bengaluru took its place.
- Bestseller New York (96 Spring Street) and London (10 Fashion Street) are listed as offices; either may hold a showroom.
- Campbell's Hanover PA is marked "(O)", office, on its contact page; a snacks plant has a separate address on the same street.
- Church & Dwight Folkestone: only Premier House (commercial office) is meant; its plant and warehouse are elsewhere in town.
- SSP Group Gardermoen, Kastrup, Vantaa and Frankfurt (The Squaire) are office addresses at or beside airports.
- Coca-Cola Bottlers Japan Gurugram is the head office of CCBJI Services India; the building is not named.
- Voltas New Delhi and Hyderabad are branch offices in industrial areas.
- Megmilk Snow Brand Kawagoe and Hokuto are research institutes at addresses separate from its factories.
- Creative Yoko (Onward) Nagano is a subsidiary head office and may share its site with a depot.
- Fuji's Matsuyama address is its registered head office (honten); the operating head office is in Hiroshima.

## Held (not in review.jsonl)
- Constellation Brands: San Antonio, Cincinnati, Washington D.C., Maryland and Long Island office pages have titles only.
- Itoham Yonekyu: Nishinomiya and Numazu head offices of its two main units appear to share addresses with plants.
- Create Restaurants Singapore (16 Raffles Quay #33-03) may be a corporate-services address.
- SSP Abu Dhabi, Budapest, Arlanda, Larnaca and Athens: PO box, in-terminal or unclear addresses.

## Dead ends
- Workday boards (Villeroy & Boch, Constellation, Smucker, Smithfield, General Mills, Tyson, Agropur, Tapestry):
  myworkdayjobs.com is on the barred list, so not contacted.
- Locations loaded by script or behind an age gate: AB InBev, Sudzucker, Bell Food Group. Dr. Oetker and Tereos name
  countries but no cities.
- Plants or distribution centres only: Thor, Mueller, Hilton Foods, AWG, S Foods' meat centres.

## Second session, 2 Jan 2027 (scripts/adds/a7.txt and a8.txt)
Most productive route: group companies' own sites, linked from the firm's page, and legal or privacy pages.

### Borderline, kept
- Head offices of group companies that may share a site with a depot or plant: Arcs' regional supermarket firms (Shibata's
  moved in with a distribution centre in 2019), Bidcorp's Kralupy, Nove Mesto nad Vahom, Torokbalint and Flero, Deichmann's
  vanHaren in Waalwijk, Lantmannen's Nyborg.
- Autobacs regional head offices may share store sites. Kohnan Vietnam and Cambodia are rooms in a mall or on a ground floor.
- McCormick (Lodz, Mississauga) comes from its own job list. Kering addresses come from a legal page.
- Circle K (Couche-Tard) Charlotte and Tempe, and 7-Eleven (Seven & i) Irving and Melbourne, are addresses given for legal or privacy mail.
- M&S Chester is customer services. Next London is a press office. Royal Caribbean and Emmi offices are as named on their pages.
- Vion's are sales support and representative offices; some may be an agent's or a small suite (Chiasso, Plzen, Maribor).
- Tata Consumer: Mombasa, Guwahati and Siliguri are tea buying offices; Pune is its innovation centre; New Delhi is in an industrial estate.
- JTB Mumbai, Bengaluru and Chennai are named as staffed sites without an address. JTB Hanoi/HCMC unit, Las Vegas, Guam, Saipan and
  Hayes left out (joint venture, bus depots, or over the cap of 25).
- H.I.S. Toronto and Vancouver are offices of Merit Travel. Yum Plano and Irvine, Bidcorp Auckland and Itoham Yonekyu Shanghai: city only.
- Nippon Travel Agency Secaucus and JTB Rutherford: geocoder found no match, so city precision.
- V-Guard addresses come from the JSON its contact page loads, entries dated 2015-2025. Over the cap: Hyderabad, Coimbatore, Jammu,
  Hubli, Madurai, Bhopal, Guwahati, Jodhpur, Kanpur, Ghaziabad, Aurangabad, Kochi branch.

### Held
- Joint ventures: Ahold's Super Indo (Jakarta), HL Cruises (Hamburg), LOTTE JTB (Seoul), Panorama JTB (Jakarta).
- Possible serviced offices: Vion Singapore, ANZCO Brentwood, Tata Consumer Melbourne, Campbell's Mexico City.
- PO boxes: Stop & Shop, Etos, Celsius Stockholm, Tata Consumer Blantyre.
- Use unclear, or plant, depot or store: Emmi Nueziders and Gattico-Veruno; Gucci, Bottega Veneta, Ginori; Grupo Bimbo country addresses;
  Loblaw Calgary; Tapestry Paris; Tomy Dandenong, Dyersville, Dongguan; Skylark Nishinomiya; Valora Mainz, Emmenbruecke, Cincinnati;
  Bandai Technica Yokohama; Godrej Lagos, Santiago, Savannah; Moy Park Craigavon; Asahi brewery sites and Kompania Piwowarska Warsaw
  (address truncated); Orkla Wommelgem, Bromsgrove, Bankeryd; Aspen (Lantmannen) Hindas; Biedronka Kostrzyn; Al-Khobar (Bidfood).
- Gelson's (PPIH): its pages give two head offices, Encino and Santa Fe Springs.

### Rule slips
- Some hosts were typed by hand, not taken from targets.tsv or a page: www.accor.com, www.campbells.com, www.canadiantire.ca,
  www.metro.ca, www.avenuesupermarts.com, www.walmart.com, www.prada.com, www.skylark.co.jp, www.ntainbound.com, www.nta.co.jp,
  www.elior.com, www.deichmann.com, www.dino.pl, www.trentlimited.com; also a few page paths (two on nta-corporate.jp, a privacy page on 7eleven.com.au).
  Three of them refused (canadiantire.ca, metro.ca, avenuesupermarts.com). Used in records: the 7eleven.com.au privacy page (Seven & i
  Melbourne), and www.deichmann.com only as the way to vanharen.nl (Waalwijk).

### Refused: see refused_hosts.txt. Denied by robots.txt among others: eliorgroup.com job pages, maxima.lv, hebe.pl, miki.co.uk,
  lantmannenunibake.com, bidfood.com.au, bidfood.com.my, takashimaya-vn.com.
