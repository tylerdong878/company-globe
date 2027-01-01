# auto_cov_3, wave 67 (auto dataset, round 3)

Run 03:41-03:59 UTC. Output: `raw.jsonl` (new firms; checker `python ../check_raw_auto.py raw.jsonl`), `rejected.tsv`.
All fetching through `tools/t.py` get() / pdf_text(); scripts in `scripts/` (p* fetch/probe, w* write). No web searches used.

## Records written (raw.jsonl)
12 records, checker 0 issues: Volvo Cars, Autoliv, Zoomlion, Avis Budget Group, Tokai Rika, AGCO (HQ + 3 regional HQs +
ANZ head office + 9 entity sites), Scania, Gentex, Hankook Tire & Technology, Liebherr, Gotion High-tech, MRF.

## Review records (review.jsonl)
1 record, checker 0 issues: Exedy add_offices (12 group sites from its own global network page: Van Buren Township
street pin via US Census; Runcorn, Chonburi, Karawang, Aurangabad, Greater Noida, Chongqing, Shanghai, Singapore,
Melbourne (Keysborough), Auckland, Bangkok city pins). Warehouses (Jebel Ali) and representative offices left out.

## Sources and how reliable they were
- GLEIF (api.gleif.org, brackets URL-encoded): active (ISSUED) HQ addresses used for Volvo Car AB (Göteborg),
  Zoomlion (No. 361 Yinpen South Road, Yuelu District, Changsha), Avis Budget Group, Inc. (379 Interpace Parkway,
  Parsippany), Scania CV AB (Vagnmakarvägen 1, Södertälje; own page also), Gentex (600 N. Centennial St., Zeeland),
  Hankook Tire & Technology (286 Pangyo-ro, Bundang-gu, Seongnam), Liebherr-International AG (Rue Hans-Liebherr 7, Bulle;
  own organisational-structure page also names Bulle as the parent company's seat). High.
- Own pages calling an address the HQ/head office: Autoliv contact page ("Autoliv Head Office ... Klarabergsviadukten 70,
  Section D, Stockholm"); AGCO contact page ("AGCO Global & North America Headquarters ... 4205 River Green Parkway
  Duluth, GA", plus Asia-Pacific and Africa HQ in Beijing, Europe and Middle East HQ in Neuhausen am Rheinfall, Latin America
  HQ in Jundiaí, ANZ & Far East head office in Sunshine West); Scania head-office page (visiting address Vagnmakarvägen 1);
  Tokai Rika domestic-bases page (a subsidiary at "3-260 Toyota, Oguchi-cho ... (inside our Head Office & Plant)").
- Dated exact headcounts from own pages: Tokai Rika 19,381 consolidated as of 2026-03-31 (profile page); Scania 52,883
  total employees at 31 December 2025 (Sustainability Statement 2025 PDF, S1-6 table; 55,739 in 2024); Liebherr 55,963
  at end of 2025 (annual-report facts-and-figures page).
- companiesmarketcap.com yearly tables (read 2026-12-31): Volvo Car $9.60bn end 2025; Zoomlion $10.79bn end 2025; Autoliv
  $9.24bn end 2025; AGCO $7.86bn end 2025; Avis Budget $5.11bn (2026 row); Gentex $5.15bn end 2025; Hankook Tire $5.95bn
  (2026 row). Below the bar: Sixt $3.55bn/$3.95bn, Hertz $1.67bn, Hesai $3.57bn, QuantumScape $6.33bn (meets, but HQ
  held), Tokai Rika $1.69bn (qualifies on headcount), Harley-Davidson $2.28bn/$2.95bn, Polaris $3.72bn/$3.47bn, Ford Otosan
  $7.71bn end 2025 (meets; HQ not reached).
- Geocoders: US Census (AGCO Duluth, Gentex Zeeland: street matches, precision address); geo.admin.ch (AGCO Neuhausen am
  Rheinfall, Victor-von-Bruns-Strasse 17: precision address). Other pins are city centres from ../known_pins.tsv or the
  city's English Wikipedia page (Oguchi, Sunshine West, Marktoberdorf, Beauvais, Suolahti, Breganze, Randers, Kenilworth,
  Fargo).
- English Wikipedia infoboxes: founding years/founders only (Volvo Cars 1927, Autoliv 1953, Zoomlion 1992 / Zhan Chunxin,
  Avis Budget Group 2006, AGCO 1990, Hankook 1941 / Cho Hong-jai, Liebherr 1949 / Hans Liebherr, Hankook's parent Hankook &
  Company, Volvo Cars' parent Geely Holding). No Wikipedia headcounts were used (Volvo Cars 42,600, Zoomlion 35,344, Sixt
  8,941, CLAAS 11,654 and Avis "approx. 25,000" stay unused because their cited sources were not opened or are rounded).

## Borderline calls for a human
- Liebherr: largest product segment in 2025 is mobile and crawler cranes (EUR 3,650m), then earthmoving (EUR 2,586m) and
  aerospace and transportation systems (EUR 1,966m): filed as truck_offhighway (construction machinery). HQ only.
- Scania: Traton unit with a defence-truck line, tagged military_vehicles and division; HQ only (no plants). Founded left
  null (no source read). Notability on its own dated headcount.
- AGCO: the nine added sites come from its own "AGCO Entities" facilities list (operating-entity addresses: Fendt at
  Marktoberdorf, Massey Ferguson at Beauvais, Valtra at Suolahti, Laverda at Breganze, Randers, Changzhou, Abbey Park
  Kenilworth, Fargo (Appareo/IAS), Gurugram office). Its contact page also names the regional HQs. Employees null (own page
  says "24,000+", a floor).
- Avis Budget Group: bar 1 rests on companiesmarketcap's 2026 row ($5.11bn); end 2025 was $4.64bn. Founded 2006 is the
  Avis Budget Group name/entity year (Wikipedia). Products are its rental brands. Confidence medium.
- Gentex: founded left null (Wikipedia infobox not parsed); description from general knowledge of its product lines is kept
  minimal (auto-dimming mirrors, vision systems); confidence medium. A human may want to check the description wording.
- Autoliv: founded 1953 is Autoliv AB's year per Wikipedia (Autoliv, Inc. itself dates from the 1997 merger). Its own page
  mentions 13-14 technical centres with 20 crash-test tracks: none pinned.
- Tokai Rika: HQ from the subsidiary listing "inside our Head Office & Plant" at 3-260 Toyota, Oguchi-cho. No parent set
  (Toyota is a shareholder, not stated as parent on pages read).
- Zoomlion: GLEIF HQ is Yinpen South Road (Yuelu District); its contact page gives Zoomlion Smart Industrial City in
  Wangcheng District. Both in Changsha; the city pin is the same.
- Hankook Tire & Technology: parent Hankook & Company (Wikipedia). Products left empty (brands only on pages read).
- Gotion High-tech: HQ from its own home page ("创立于2006年，总部位于安徽合肥": founded 2006, headquartered in Hefei). The GLEIF
  record is LAPSED, so no street address is used; city pin only. Market cap $10.14bn end 2025. gotion.com (Gotion Inc.,
  Fremont) is the US arm and was not used. After the home page answered, /contact and /about gave no answer (status 0),
  so I added gotion.com.cn to refused_hosts.txt by hand and sent it nothing more.
- MRF: HQ from its own contact page ("headquartered in Chennai, India"); founded 1946 and founder K. M. Mammen Mappillai
  from Wikipedia; market cap $7.09bn end 2025. Wikipedia's 17,850 (2025) not used (no cited source opened).
- Descriptions were trimmed to what the pages read say (Gentex's from companiesmarketcap's profile text: automatic-dimming
  mirrors and HomeLink).

## Refusals this run (in refused_hosts.txt)
- jcb.com (HTTP 403), localiza.com (ri.localiza.com HTTP 403), quantumscape.com (ir.quantumscape.com HTTP 403; its
  www pages had answered before), gotion.com.cn (no answer on inner pages; added by hand).
- Robots: en.xcmg.com disallows us (www.xcmg.com redirects there), so XCMG stays out.
- No Wikipedia 429s. No web searches used.

## Held / rejected (see rejected.tsv, 22 lines)
Held for a page that answers: MAN Truck & Bus (no dated headcount), Caterpillar (segment check; 10-K is SEC-only),
Sumitomo Electric (segment table not found), Aptiv (no HQ statement; floor headcount), Eicher Motors (no HQ wording),
CLAAS (no own dated headcount/HQ page read), Ford Otosan (no HQ source). Out: Sixt, Hertz, Hesai, Balkrishna,
Harley-Davidson, Polaris (market caps below $5bn and no usable dated headcount), OPmobility (undated headcount), Mitsubishi
Fuso (approximate headcount), LiuGong (floor headcount), RoboSense, Yutong (LAPSED GLEIF, no HQ text), XCMG (robots),
QuantumScape, Localiza and JCB (their sites refused us).

## Not reached
- Offices beyond the HQ for the new records (Volvo Cars' Torslanda/Ghent sites, Autoliv's technical centres (never its
  crash-test tracks), Zoomlion's industrial parks, Scania offices (military line: offices only), Liebherr's production
  companies (cap 50), Gotion, MRF plants, Hankook's Daejeon Technodome and plants, Tokai Rika plants).
- Offices for other held single-office firms: Stanley Electric's locations page lists group companies in a layout I did
  not parse in time; Koito's pages list subsidiaries only; TS Tech's domestic-locations page renders client-side;
  Allison and Lear home pages link no locations page.
- Headcounts for Volvo Cars, Zoomlion (annual report on HKEXnews), Autoliv, AGCO, Avis Budget, Gentex, Hankook, MRF.
- Leads not tried: CALB (market cap), Fuyao (HQ wording), Weichai (entity/category), Geely Auto, Changan, GAC, Seres,
  VinFast, JAC, Tata Motors PV, Hyundai Motor India (all still held per prior notes), Hyundai Wia, HL Mando, Kumho,
  International Motors, Daimler Truck North America, Volvo CE, Kion, Enterprise Mobility, Lime, Ouster, Innoviz,
  Luminar (reported bankrupt; not checked), Garrett Motion, Visteon, Adient, Thor Industries, U-Haul (scope).
- Ride-hailing/mobility apps seen: none new.
