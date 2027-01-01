# auto_cov_suppliers, wave 66 (auto dataset, round 2: suppliers, batteries, tyres, trucks)

Run 03:09-03:37 UTC. Output: `raw.jsonl`, 32 records (checker `python ../check_raw_auto.py raw.jsonl`: 0 issues),
`rejected.tsv` (55 candidates checked and left out or held). All fetching through `tools/t.py` get(); scripts in
`scripts/` (s1-s19 fetch, w1-w6 write). No web searches used.

Records: LG Energy Solution, Daimler Truck, Bridgestone, Aisin (HQ + 8 plants), Traton (Munich + Södertälje), Magna,
Pirelli, CNH, Allison Transmission, BorgWarner (HQ + 12 technical centres), Michelin, Minth Group, Komatsu, Kubota,
JTEKT (+ Kashihara), Koito, Yokohama Rubber, Lear, Stanley Electric, Sumitomo Riko (+ Komaki head office), Ashok
Leyland, Sandvik, TS Tech, Toyoda Gosei, Isuzu, Exedy, Uno Minda, Deere & Company, Niterra, Bharat Forge, Bosch
(HQ + Singapore, Istanbul, Ho Chi Minh City), Sumitomo Rubber Industries.

## Sources and reliability
- Firms' own pages (high): company-profile / outline pages giving head office, founding and dated consolidated
  headcounts: Bridgestone (115,716 as of 2025-12-31), Aisin (113,292 as of 2026-03-31), Komatsu (67,279; page
  "as of April 1, 2026"), JTEKT (43,233, March 2026), Koito (21,507, 2026-03-31), Yokohama Rubber (34,471, end of
  December 2025), Minth (27,367 "by the end of 2025"). HQ statements on own pages: Traton ("TRATON SE is
  headquartered in Munich"), Allison ("headquarters ... remain in Indianapolis"), BorgWarner (World Headquarters,
  3850 Hamlin Rd, Auburn Hills), Kubota (Head Office, Grand Green Osaka), Komatsu, JTEKT, Koito, Yokohama Rubber,
  Aisin, Bridgestone.
- GLEIF (api.gleif.org, high): active ISSUED headquarters addresses used as the stated HQ for LG Energy Solution
  (Parc1 Tower 1, Seoul), Daimler Truck (Fasanenweg 10, Leinfelden-Echterdingen), Magna (337 Magna Drive, Aurora),
  Pirelli (Viale Piero e Alberto Pirelli 25, Milan), CNH Industrial N.V. (Cranes Farm Road, Basildon), Michelin
  (23 Place des Carmes-Déchaux, Clermont-Ferrand), Minth Group Limited (No. 1 Yazhong Road, Jiaxing), Lear
  (21557 Telegraph Road, Southfield), Isuzu (1-2-5 Takashima, Yokohama), Exedy (Neyagawa), Uno Minda (Wazirpur, Delhi),
  Deere (1 John Deere Place, Moline), Niterra (Higashi-ku, Nagoya), Bharat Forge (Mundhwa, Pune), Bosch (Robert-Bosch-Platz 1,
  Gerlingen), Sumitomo Rubber (Wakinohama-cho, Kobe). LAPSED records were not used as HQ (Bridgestone's own page was). Source URLs cite each record's /lei-records/<LEI> page; the data was read through
  the same API's fulltext/legalName search. Note: the first GLEIF batch returned status 0 because the URL carried
  unencoded brackets; re-sent with %5B/%5D it answered 200 (not a refusal).
- companiesmarketcap.com (medium-high): each company page's yearly table gives end-of-2025 and end-of-2026 market caps
  (read 2027-01-01); those table values are what meet bar 1 (the page headline itself says "As of January 2027").
  Tickers for funding_note come from the same page titles (Magna's listing from its own facts page).
- English Wikipedia infoboxes: founding years/founders only where the firm's page did not give them (LGES founding is
  from its own page; Daimler Truck 2019, Traton 2013, CNH 2013, Magna 1957/Frank Stronach, Pirelli 1872/G. B. Pirelli,
  Aisin 1949/Kiichiro Toyoda, Michelin 1889/Édouard and André Michelin); and city-centre coordinates (Kariya, Aurora ON,
  Leinfelden-Echterdingen, Södertälje, Auburn Hills, Clermont-Ferrand, Hiratsuka, Southfield). Other pins from
  `../known_pins.tsv`. No geocoder used: every pin is city precision, street addresses kept where a source gives them.
  Wikipedia headcounts (Traton 107,755; CNH 35,850; Daimler Truck 104,416) were not used (cited sources not opened).

## Borderline calls for a human
- LG Energy Solution: parent set to LG Chem (Wikipedia: LG Chem 81%); own page's "Employees 32760" has no date, so
  employees is null.
- Daimler Truck and Traton: both have military-truck business in their groups (Traton via MAN); only HQ/office pins
  were written, no plants. Komatsu and Allison also supply defence customers; HQ only.
- CNH: HQ taken from the active GLEIF record (Basildon, UK), which Wikipedia also gives.
- Kubota: category truck_offhighway (farm and construction machinery) without reading its segment table; employees
  null (not on the overview page read).
- JTEKT: automotive assumed its largest line (steering/driveline vs bearings and machine tools) from its business-unit
  pages; segment table not read. Listing not sourced, so funding_note is null; same for Yokohama Rubber and Minth.
- BorgWarner: founded left null (Wikipedia infobox says 1880, likely a predecessor; the 1928 Borg-Warner merger is
  the usual date).
- Lear: HQ from GLEIF (active, ISSUED); tags kept to "public" (seating not read from a page this run).
- Descriptions are kept to what the pages read say.

## Blocked / refusals (this run)
- HTTP 403, domain now in refused_hosts.txt: panasonic.com, cummins.com, hitachicm.com, epirocgroup.com.
- Near-empty HTML treated as refusals (both added by hand to refused_hosts.txt):
  mobis.com (11 visible characters), ivecogroup.com (72 visible characters).
- No robots.txt answer / no answer (stay away): skon.com, sunwoda.com, evebattery.com.

## More borderline calls
- Bosch: employees 412,800 from its facts page ("412,800 associates worldwide", next to "(as in 2025)"); funding_note null
  (private, foundation-owned). Offices beyond HQ are the ones its company page describes (Bishan regional HQ and
  research centre, Küçükyalı HQ for Türkiye/Middle East, Ho Chi Minh City software centre), all city pins.
- Isuzu: truck_offhighway as the schema lists it; Isuzu also supplies trucks to Japan's defence forces, so HQ only.
- Bharat Forge: has a defence line (Kalyani group); HQ only. Category supplier without reading the segment table.
- Niterra and Uno Minda descriptions are kept minimal (no product page read); Deere's description likewise (GLEIF +
  companiesmarketcap only; founded/founders left empty).
- Sandvik: truck_offhighway (mining equipment) without reading the segment table; employees null (own page: approx.
  42,000).
- Toyoda Gosei: companiesmarketcap shows $3.18bn at end 2025 but $0.73bn at end 2026, which may mean a delisting or
  take-private: funding_note left null and no `public` tag; notability rests on 41,304 employees (2026-03-31).
- Ashok Leyland: HQ from its about page ("Headquartered in Chennai"); has a defence-vehicle line, HQ only.
- BorgWarner's added sites are those its locations page labels "Technical Center" (some also plants); Aisin's are
  the plants on its "Head Office and Plants" page (all manufacturing, no test sites).

## Held for a human
- Sumitomo Electric (segment), Toyota Industries (category + take-private), Knorr-Bremse (rail is larger), Weichai
  (entity/category), Forvia Hella (parent refused), Yazaki (undated headcount), ZF (approximate headcount).

## Not reached
Aptiv and Autoliv HQ pages (both meet bar 1); Fuyao HQ statement; Gotion High-tech's own site (gotion.com.cn);
CALB market cap; Tokai Rika and Exedy-style head-office lines for Toyota Boshoku, NHK Spring, Toyo Tire; Hankook,
Kumho, Hyundai Wia, HL Mando, Hyundai Transys; Scania, MAN Truck & Bus, International Motors (Traton units), Daimler
Truck North America, Mitsubishi Fuso; XCMG, Zoomlion, Liugong, Sinotruk, FAW Jiefang, Dongfeng; Caterpillar (segment
check), Volvo CE; CLAAS, Liebherr, JCB, Kion; Hertz, Avis Budget, Enterprise, Sixt, Lime; Hesai, RoboSense, Ouster,
Innoviz; QuantumScape HQ; Redwood Materials valuation; Envision AESC, SVOLT, REPT, Hithium; Garrett Motion, Visteon,
Adient, Gentex, American Axle (SEC-only figures likely). Extra offices were added only for Aisin, BorgWarner, Bosch,
Traton, JTEKT and Sumitomo Riko; other records carry their HQ only.
