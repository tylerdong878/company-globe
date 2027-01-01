# Wave 69 medtech_cov_3 (medtech round 4: leads held or not reached in waves 67-68)

Output: `raw.jsonl`, `rejected.tsv`. Web searches used: 3 (Meril valuation, CMR funding, a headcount search that gave nothing usable).

## Sources
- Firms' own annual reports (PDF, via t.pdf_text): Siemens Healthineers FY2026, Philips 2025, GN 2025, Arjo 2025, Ambu 2025/26,
  Carl Zeiss Meditec FY2025/26, Elekta 2025/26, WS Audiology 2025/26, Steris 2026 fact sheet, Investor AB Q3 2026 (Molnlycke,
  Permobil headcounts), Mindray 2025 ESG report, Cook Medical 2026 report, Sectra 2025/26.
- Firms' own profile, contact and locations pages; GLEIF (ISSUED only); companiesmarketcap.com yearly tables.
- Geocoders: Japan GSI, US Census, postcodes.io, geo.admin.ch. City pins: known_pins.tsv or English Wikipedia.

## Headcounts used (source, date)
- Siemens Healthineers 74,634 headcount (annual report, 30 Sept 2026). GN 8,190 headcount (31 Dec 2025). Arjo 7,000 headcount (2025
  report table: 2,925 women + 4,075 men). Ambu 5,569 average number of employees (FY2025/26; 5,877 "full-time employees" at year end).
  Carl Zeiss Meditec 5,764 (30 Sept 2026). Elekta 4,353 average number of employees (FY2025/26). WS Audiology 12,867 active headcount
  (close of FY2025/26). Steris 17,937 associates (31 March 2026). Medacta 2,165 (annual report 2025 key figures). Mani 4,140 group
  (Aug 2025). JMS 4,887 consolidated (31 March 2026). Nakanishi 2,204 (Dec 2025). Menicon 4,493 consolidated (FY2025 column of its
  ESG data; the parent-only 1,946 in the same column matches its profile page as of end March 2026). Paramount Bed 4,555 consolidated
  (31 March 2026). Fukuda Denshi 3,497 group (page dated 16 June 2026).
- Null: Philips (only average FTE, 67,033), Waystar, Hinge Health ("1,500", undated), CMR, Meril, Science, Sectra.

## Borderline calls
- Siemens Healthineers: HQ Forchheim from its ISSUED GLEIF headquarters address; its annual report says registered office Munich and
  "two central sites" in Forchheim and Erlangen. Erlangen added as an office. PET radiopharmacy sites never pinned.
- Philips: HQ is Amsterdam (annual report 2025: "headquartered at Prinses Irenestraat 59"). GLEIF's Eindhoven address is the registered
  one. device_major as the schema names it.
- GN Store Nord: Hearing is its largest division, but only just (2025: DKK 7,214m, Enterprise 6,899m, Gaming 2,683m). If Enterprise
  overtakes it, GN belongs in tech.
- Steris: HQ Mentor rests on its history page ("U.S. operational headquarters remained in Mentor, Ohio", 2015 entry) plus the Mentor
  address on every page. Dublin is only the registered office. Medium confidence; earlier rounds held it.
- CMR Surgical: bar 3 from tech.eu (22 Sept 2023, "raised over $1.1 billion") and its >$200m financing of April 2025. Founding year and
  founders from Wikipedia. Stryker alliance (Oct 2026): still independent on the pages read, terms not read.
- Meril: bar 3 from BioSpectrum India (July 2025: enterprise value USD 6.6bn; deal then awaited competition approval).
- Science Corporation: "more than $900 million" raised (own Series D post, 17 Nov 2026); HQ Alameda on its company page; Research
  Triangle Park office left out (no single city stated).
- Waystar: its contact page labels Louisville "Waystar headquarters"; its about page says Lehi and Louisville.
- Fukuda Denshi: registered head office is 3-39-4 Hongo, marked as being rebuilt; pinned at the Hongo Office (2-35-8, general reception).
- Menicon (contact lenses): taken as an ophthalmic device maker like CooperCompanies, not consumer eyewear.
- Paramount Bed: delisted 5 Feb 2026; qualifies on staff.
- WS Audiology: bar met by its 2025/26 headcount. Distribution sites (Poznan, Binan, Long Island) left out.
- Mani's Vietnam, Laos and Myanmar plants left out (only a province is given).
- Ambu Xiamen is listed under "Innovation & Manufacturing" although its building is called "Warehouse & Process Complex".
- Hinge Health: HQ San Francisco ("The company is headquartered in San Francisco, California", Nov 2026 release); only Montreal and
  Bangalore besides, no street addresses.
- Sectra: Imaging IT Solutions is its largest segment (annual report 2025/26); "1,400+" is a floor, so employees null.

## Held (see rejected.tsv for what each one lacks)
Mindray and Cook Medical (closest), Molnlycke, Permobil, Hoya, Topcon, Ansell, Synchron, Neuralink, Lyra Health, Spring Health, Maven
Clinic, Alcon, MED-EL, Biotronik, Arthrex, Shandong Weigao.

## Refusals this run (refused_hosts.txt)
HTTP 403: zocdoc.com, headway.co, ivoclar.com, topglove.com, livanova.com (investor site), massdevice.com, omron.co.jp, inovalon.com,
r1rcm.com. HTTP 202: transmedics.com. Bot check: djoglobal.com. Empty page: bvimedical.com.
hkexnews.hk: t.py marked it refused after a 92-character reply from its stock-code lookup. That reply was a JSONP answer with the stock id,
not a block page, so this may be a false positive in t.py; I sent it nothing more. Worth a human's look: it blocks every HK annual report.
No robots.txt answer: en.lepumedical.com, ir.mindray.com, vatech.com, topcon.com, sdmedicalscience.com. robots.txt disallows: ypsomed.com,
vantive.com, polymedicure.com, flo.health, linet.com, zawya.com, bioworld.com, medtechdive.com, therobotreport.com, uktech.news.

## Not reached
- Esaote, Fresenius Kabi (segment check), Neko Health, Angelalign, Osstem Implant (near-blank site), Lohmann & Rauscher, Vygon, Karl Storz
  (dated headcount), Ottobock (investors.ottobock.com/en/publications loads, equity-story page is robots-disallowed), Canon Medical
  Systems (dated headcount), Hogy Medical, Japan Lifeline, Shofu, GC, Morita (profile pages not found by guessing).
- Datavant, Function Health, Virta Health, Komodo Health, Noom, Zelis, Structure Health (formerly Cotiviti): about pages read, no HQ statement.
- More offices for Siemens Healthineers (US, UK plants), Philips, Carl Zeiss Meditec, GN (Malaysia, India), Elekta, Paramount Bed, Sectra.
