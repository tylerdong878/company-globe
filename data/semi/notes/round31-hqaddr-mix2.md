# hqaddr_mix2, wave 35 (started 05:48 UTC, deadline 06:18)

Continues wv34/hqaddr_mix. Targets: `targets.tsv` (371 tech/semi/aero/quantum HQs with no street address; the
TASK header says "AI firms" but every target row is tech/semi/aero/quantum, so the review files are per dataset).

Scripts in `scripts/` (all fetches through the robots-aware `tools/t.py`, UA company-globe-research/0.1; no web
searches):
- `gl.py` (background PID 1477): GLEIF LEI API. Pass 1 = the 177 targets wv34 never queried (unfiltered fulltext,
  page size 50, then `filter[entity.legalAddress.country]` if no HQ-city match); pass 2 = the 169 wv34 queried, again
  with the legal-country filter (wv34 used page size 15 with no filter). `filter[entity.headquartersAddress.country]`
  is not an allowed GLEIF filter (HTTP 400). Results in `dl/gleif.jsonl`.
- `ev.py`: lists ACTIVE GLEIF entities whose HQ city equals our HQ city, dropping registered-agent addresses
  (C/O, CSC 251 Little Falls, CT Corporation, 1209 Orange St, etc.).
- `wr.py`: geocodes chosen entries (US Census, geo.admin.ch, IGN, GSI, NRCan, CartoCiudad, postcodes.io via
  `scripts/geo.py`, copied from wv34) and writes `set_coords` with a house-number check and the <30 km rule.
- `ir.py` (background PID 2126): US investor-relations hosts (investor./investors./ir.), annual-report PDF links,
  `pdftotext -l 20`, "principal executive offices" windows; PDFs deleted after parsing. Results in `dl/ir.jsonl`.

Sensitive firms not queried at all: HII, SpaceX, Irving Shipbuilding, Kawasaki Gifu, Ursa Major, Hellenic Aerospace,
ArianeGroup, Aselsan, Roketsan, Goa Shipyard, Heckler & Koch, Terma, Hindustan Shipyard, CSSC, ASMAR, Romarm, Denel,
CBC (munitions), PGZ, Rafael, IAI, SAMI. GoDaddy, Notion, Kepler skipped per TASK.

## Log
- 05:48-05:53 UTC first session: gl.py, ir.py launched; first records (Cadence, MACOM, u-blox, Rokt, Stripe, Impinj,
  Pixelworks, Temenos, Lanteris, Prosus, Klarna, Camtek). Session paused by the usage limit; resumed 09:21 UTC
  (deadline moved to 09:55). Both background scripts had finished (gleif.jsonl 492 lines, ir.jsonl 45 firms).
- 09:21-09:26: GLEIF pass 1+2 candidates written (US via Census, ES via CartoCiudad, CH via geo.admin.ch, GB via
  postcodes.io, JP via GSI; others city precision with the address text). `ev2.py` re-scans all GLEIF results
  (this wave's and wv34's) with city aliases (Bangalore/Bengaluru, Gurgaon, München, Chinese city names), which
  found DiDi, UNISOC, Huawei, JD Health, Meesho, MPL, Iridium, HAL, Flix, Moon Active.
- IR crawl (ir.py) gave street addresses for KLA (2026 annual report on the IR CDN), AppLovin (FY24 10-K on
  q4cdn; newest linked), Arista (2026 proxy + 2025 annual report on q4cdn), HP Inc. (IR contact page). Garmin's
  annual report gives only Schaffhausen; Visa only PO boxes. Most other US IR hosts: no robots answer (status 0,
  so not fetched) or 403 (Applied Materials, Silicon Labs, D-Wave, CoStar, FICO).
- `gl2.py` (09:25): GLEIF full-text queries by Chinese legal-name stems for 71 CN/TW targets
  (`dl/gleif_cn.jsonl`). The query strings are only search terms; every address used comes from the returned
  GLEIF record, kept only when its HQ is in our HQ city.
- GSI returns full-width digits (４７番１号): match house numbers in full width.
- 09:27-09:29: `gl3.py` (Korean legal-name stems, 25 KR targets; only Kakao matched) and `gl4.py` (Lapis in
  katakana and 11 Israeli firms in Hebrew; no results). `kr.py`: KR/TW firms' own homepages plus up to 3
  location/contact pages, Korean road-name and Taiwanese 號 address regexes (`dl/kr.jsonl`).

## A human should check
- Group-company or subsidiary GLEIF records used for the HQ address: Temenos (Temenos Cloud Switzerland SA),
  Zepz (Zepz Technology Services Ltd), Nykaa (Nykaa Fashion Ltd), Tabby (Tabby Finance Company, Riyadh), Experian
  (Experian Ireland Ltd, Dublin), Allegro (Allegro sp. z o.o.), Swiggy (Swiggy Instamart Pvt Ltd), Meesho (Meesho
  Technologies Pvt Ltd), Pleo (Pleo Technologies A/S), Kingdee (Kingdee Software (China) Co.), Stripe (Stripe
  Global Holdings Inc.), Faire (Faire Wholesale, Inc.), Mobile Premier League (Galactus Funware Technology Pvt Ltd,
  found by a GLEIF full-text search for "Mobile Premier League").
- LAPSED LEI registrations (address may be dated): MACOM (its record also carries a Delaware ZIP 19801; geocoded
  without it), Pixelworks, Lanteris, Faire, Inficon, Grob, Gilat, ST Engineering, Advantech, DiDi, UNISOC,
  Transsion, Tongfu, Unisplendour, Kingdee, YMTC, Hithink RoyalFlush, PIESAT, Rockchip, Inspur, CanSemi, Fujian
  Jinhua, COMAC.
- AppLovin: the newest annual report linked from its IR home page was the FY2024 10-K (1100 Page Mill Road).
- Lanteris Space Systems: 3825 Fabian Way, Palo Alto is its commercial satellite plant/HQ campus (not a military or
  government site); pinned at street level. Embraer (Faria Lima 2170, São José dos Campos plant beside the airport)
  and CEA Technologies (Fyshwick) kept at city precision only (no geocoder), but a human may prefer to drop them.
- Meta (1 Meta Way) and Arista (5453 Great America Pkwy): Census had no match, so city precision.
- Unisplendour and Huawei addresses name a building with no street number (city precision).
- Canva: GLEIF gives Surry Hills (inner Sydney); Colt CZ Group: the Prague corporate office (náměstí Republiky),
  not the Uherský Brod arms plant.

## HQ city differs in GLEIF (not moved)
Phison (Zhubei, 復興一街251號 vs Zhunan), ASE Technology Holding (Taipei, 333 Keelung Rd Sec. 1 vs Kaohsiung), Pine
Labs (Gurgaon vs Noida), Raphe mPhibr (Noida vs New Delhi), Hypersonica (Feldkirchen vs Munich), iFood (iFood Pago,
Osasco vs São Paulo), Hyundai Rotem (Changwon plant vs Uiwang; also a defence production site), Dassault Aviation
(78 Quai Marcel Dassault, Saint-Cloud vs Paris), vivo (only a Shenzhen subsidiary vs Dongguan).

## Sensitive (not recorded)
Diehl Defence (Überlingen missile plant), Baykar (Esenyurt UAV plant), Tata Advanced Systems (Hardware Park plant),
Hyundai Rotem (Changwon), plus the firms never queried (list above).

## Results (checker: 0 issues in all three files; no quantum records this wave)
- `review_tech.jsonl` 38 records (10 street-level: Rokt, Stripe, Temenos, AppLovin, HP Inc., Deel, Faire, NetApp,
  Zepz, Amadeus; 28 city precision with the address text).
- `review_semi.jsonl` 21 records (8 street-level: Cadence, MACOM, u-blox, Impinj, Pixelworks, KLA, Inficon,
  RS Technologies; 13 city precision).
- `review_aero.jsonl` 14 records (2 street-level: Lanteris, Iridium; 12 city precision).
- `rejected.tsv` 54 rows.
- Sources: GLEIF LEI records (most records; reliable for the legal/HQ address but often a subsidiary's, and many
  CN/TW registrations LAPSED), firms' IR hosts (KLA, AppLovin, Arista, HP), firms' own home pages (Dongwoon Anatech,
  LOT Vacuum). Geocoders used: US Census, geo.admin.ch, CartoCiudad, postcodes.io, Japan GSI. All raw PDFs deleted
  after parsing (`dl/pdf` is empty); no page bodies kept.

## Blocked / no answer this wave
- robots.txt with no answer (status 0, so not fetched): IR hosts of most private US firms and Coupang/Meta/Deel
  investor subdomains; KR sites APACT, BCnC, CYMECHS, DI Corporation, Fidelix, ISTE, ITEK, KEC, KOSES, Okins,
  Pro2000, Protec MEMS; TW sites FocalTech, Formosa Advanced Technologies, Foxsemicon, Greatek, RichWave, Sonix;
  Lapis Semiconductor.
- 403: Applied Materials, Silicon Labs, D-Wave, CoStar, FICO IR hosts, ASE Technology Holding.
- GLEIF `filter[entity.headquartersAddress.country]` answers 400; use `filter[entity.legalAddress.country]`.

## Not reached / no result
- ~210 targets still without a street address. US: mostly private start-ups whose GLEIF records give only a
  Delaware/registered agent and whose sites are JS-only (Brex, Mercury, Vercel, Groq, Shield AI, Saronic, Epirus,
  Castelion, etc.), plus Applied Materials, Coupang, Visa (PO boxes), Garmin (annual report gives Schaffhausen
  only), Silicon Labs, FICO, Altera, Blue Origin, Cirrus.
- CN: 40+ targets with no GLEIF record found by Chinese-name stems (OPPO, Kuaishou, CXMT, Bilibili, miHoYo, AMEC,
  Moore Threads, Cambricon, Biren, Enflame, PDD, Bitmain, etc.); their own sites were not crawled (wv34 did not
  either). KR: 20 small KOSDAQ firms have no GLEIF record; most sites gave no robots answer or JS-only pages.
- IL firms (Wix, Classiq, Quantum Machines, Xsight, Speedata, Wiliot, Spacecom, etc.): no GLEIF match in English
  or Hebrew guesses; wv34's crawl found no address text.
- FR/JP/CA/GB/HK/CH/ES leftovers (Thales, Veepee, Alice & Bob, Lapis, Photonic, Taalas, Lalamove, EM
  Microelectronic, PLD Space, Agon, Kraken Technology, Blockchain.com, Rapyd, Olix, Uforce): no GLEIF entity in
  the HQ city and no address text on served pages (or a city that differs: see wv34 notes).
