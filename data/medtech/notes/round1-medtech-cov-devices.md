# Wave 67 medtech_cov_devices: notes

Medtech round 1 (large device makers, cardio, surgical, orthopaedic, ophthalmic, dental). Output: `raw.jsonl`, `rejected.tsv`.

## Sources and reliability
- Firms' own contact, locations and about pages (fetched with tools/t.py): HQ statements and office lists. Good.
- GLEIF API (api.gleif.org): ISSUED headquarters addresses, used as the HQ source where the firm's own page does not
  call an address the HQ (CooperCompanies, Teleflex, Smith & Nephew, Asahi Intecc; also checked for the others).
  Registered-agent addresses (1209 Orange St / 251 Little Falls Dr, Wilmington DE) were never used.
- companiesmarketcap.com yearly tables (end-2025 and end-2026 values) for every listed firm's notability. Good.
- US Census geocoder for US street addresses; postcodes.io for UK postcodes; otherwise city centres from known_pins.tsv
  or the city's English Wikipedia page. Census matches on the wrong street (Zimmer Biomet "1800 E Center St" for
  W Center St; B+L Lancaster, St. Louis and Clearwater) were replaced with city pins.

## Borderline calls
- Headcounts left null everywhere: Stryker "56K ... approximate" (as of 31 Dec 2025), Boston Scientific "59K",
  Abbott 122,000 (undated), Zimmer Biomet "~17,000", Penumbra "More than 4,700", Smith & Nephew "17,000" (undated).
  So every firm keeps the 15-office cap.
- Categories: Abbott, Stryker and Boston Scientific as device_major (as the schema names them); Teleflex, Coloplast,
  Getinge and Haemonetics as hospital_supplies; the rest cardio_surgical. Smith & Nephew: Orthopaedics taken as its
  largest line (not checked against the latest segment table). Haemonetics (plasma collection, blood management,
  vascular closure) as hospital_supplies: a human may prefer cardio_surgical.
- Bausch + Lomb: HQ Vaughan, Ontario (ISSUED GLEIF HQ and its own "International Headquarters"); its own page also
  calls Bridgewater NJ the "U.S. Headquarters" (added as an office). Parent set to Bausch Health (majority owner,
  in known_bio). Its Tampa pharmaceuticals and Greenville consumer plants were left out.
- Globus Medical: Methuen, Memphis, Seven Hills, Brunssum and the Hong Kong workshop were left out (site type not
  stated; could be warehouses). Penumbra: Livermore, Salt Lake City and Roseville left out for the same reason;
  Toronto is a registered address; Rivoli is a distributor.
- Boston Scientific: distribution centres (Brampton, Kerkrade, Quincy, etc.) left out; Maple Grove pinned at city
  centre (census missed 1 Boston Scientific Way).
- Haemonetics: Moscow left out (Russia); Clinton PA, Guaymas, Sydney and Beijing left out for the cap.
- Stryker: Moscow left out; Gurugram is its "Global Technology Center".
- Edwards Lifesciences: its own page gives Irvine (Global Headquarters) and Draper without street addresses, so city pins.

## Refused or barred (recorded in refused_hosts.txt)
- bd.com (403), intuitive.com (bot check), dentsplysirona.com (403), terumo.com (403), straumann.com (403),
  medtronic.com (browser block page "Incorrect Browser ... Reference ID", added by hand), baxter.com (robots.txt denies).

- Olympus: HQ Hachioji from its own "Worldwide Office Locations" page (Global Headquarters, 2951 Ishikawa-machi),
  pinned with Japan GSI; its Technology Development Center Utsuki (also Hachioji, about 2.4 km away) is a second
  labelled site with its own GSI pin. Distribution centres (Sagamihara, Higashi-Osaka) and the repair-only service
  centres were left out; the Americas group page answered 404, so no Americas office. Headcount and founding year
  were not read (null).
- Asahi Intecc: HQ from its ISSUED GLEIF record (Seto, Aichi); headcount 10,177 consolidated (as of end of June
  2026, excluding part-timers) and founding date 8 July 1976 from its own company overview page (Japanese).
  The street address was translated from the Japanese GLEIF text; city pin.
- Solventum: HQ from its ISSUED GLEIF record (3M Center Building 275, Maplewood, MN); its own contact page names a
  "Global headquarters" but shows only phone numbers. Category hospital_supplies (MedSurg taken as its largest
  line; not checked against the segment table); health information software is a smaller line.
- CooperCompanies, Teleflex, Smith & Nephew: HQ from ISSUED GLEIF records (confidence medium).

## Not reached
- MicroPort Scientific (own contact page names Group HQ 1601 Zhangdong Road, Shanghai, plus regional HQs in Irvine
  and Clamart; needs a notability source: cmc slug not found, annual-report headcount on HKEXnews not read).
- CMR Surgical (own page: global HQ Cambridge UK, European HQ Hamburg; needs a firm or news source stating a
  USD 1bn+ valuation since 2021 and a check that it is still independent; cmrsurgical.com/news redirects to
  us.cmrsurgical.com).
- More offices for the HQ-only records (Abbott, Zimmer Biomet, Coloplast, Getinge, Smith & Nephew, Teleflex, Merit,
  CooperCompanies, Solventum, Asahi Intecc): their locations pages were not read.
- Other leads not checked: Medline (hospital supplies; may fit the other medtech agent's slice), Ottobock, Karl
  Storz, Arthrex, Shandong Weigao, Lepu Medical, APT Medical, Topcon, Nihon Kohden, ConMed, Medacta, Ivoclar.
- Alcon, Steris, B. Braun and Hologic are held (see rejected.tsv).

## Web searches used: 0
