# cov2: semiconductor companies round 1 didn't reach (round 2 notes)

39 new records in `raw.jsonl` (`check_raw.py`: 0 issues); 89 candidates in `rejected.tsv`. No `review.jsonl` (no corrections
found). One web search used (Credo), of 2. Pages read 2026-12-13. All pins are city centres (`precision: "city"`);
street addresses are kept in `address` and not geocoded.

## What's in raw.jsonl
- **Taiwan, 25** (VIA Technologies, ChipMOS, Sunplus, Sigurd, PANJIT, VisEra, ESMT, Tong Hsing, Phoenix Silicon, Airoha,
  Fitipower, iCatch, Generalplus, uPI, Jih Lin, AP Memory, GMT, Scientech, Raydium, VIA Labs, Weltrend, Sitronix, MOSPEC,
  LeRain, NEMStek). Notability: listed in the Taiwan Stock Exchange's semiconductor sector (產業別 24).
- **China, 6**: GalaxyCore, SmartSens, Shanghai Belling, Shanghai Fudan Microelectronics, ASR Microelectronics, Awinic.
- **Korea, 2**: KCTech, Hansol IONES (Anseong pinned at 37.0, 127.2667 from ko Wikipedia 안성시, `wgCoordinates`).
- **US / Israel, 6**: Amlogic, Credo, Eliyan, Efficient Computer, HyperLight, Wiliot (Caesarea, Israel).

## Sources and reliability
- **TWSE open data** `openapi.twse.com.tw/v1/opendata/t187ap03_L` (robots.txt 404 = no rules): one JSON of all listed
  firms: sector code, founding date (成立日期, used as `founded`), listing date, English mailing address (copied into
  `address`), website. Reliable register data; no headcount. `founded` is the registration date of today's company.
- **Firms' homepages** (robots checked by `tools/t.py`): meta descriptions and nav menus give the product lines used in
  descriptions. Several Taiwanese sites are script-rendered or block us (see rejected.tsv).
- **Wikipedia**: en (Amlogic, Wiliot, VIA, Annapurna Labs), zh (格科微, 思特威, 上海贝岭, 威盛電子), ko (케이씨텍,
  한솔아이원스, 코미코, 피델릭스). Most zh/ja titles tried for the not-reached firms return 404 (listed in rejected.tsv).
- **FinSMEs WordPress REST** (excerpts only, 10 s crawl delay obeyed): Eliyan, Efficient Computer, HyperLight funding.
  Records cite the REST query URL, not article pages.
- **Credo**: its own IR site (investors.credosemi.com, Q4 platform) Dec 1, 2026 results release: SAN JOSE dateline,
  Nasdaq: CRDO, "About Credo" text. The web search pointed to a 10-K headcount (807 FTE, FY2026), but that figure's
  only sources are SEC filings and third-party copies, so `employees` is null.
- **City centres**: the repo's existing city pins (semi/ai/aero offices CSVs) and, for Zhudong, Changhua, Douliu,
  Caesarea (modern town) and Novi Sad, their en Wikipedia pages.

## Blocked / failed
- TPEx (www.tpex.org.tw) robots.txt gave no answer, so OTC-listed firms (WIN Semiconductors, SAS, Parade, eMemory, MPI,
  Gudeng, Etron, Genesys, Wafer Works) weren't reached.
- robots disallow or no answer: fatc.com.tw, focaltech-electronics.com, a-power.com.tw, richwave.com.tw,
  goldkey.com.tw, jmct.com.tw, skytech.com.tw, m3tekic.com, foxsemicon.com.tw, elaser.com.tw, msec.com.tw,
  ilitekholding.com, powersemi.cc (StarPower).
- sonix.com.tw hung twice (curl never returned); I stopped my own process by PID.

## Borderline calls for a human
- **Names not in fetched text** (written from general knowledge; please check): "ESMT" (alias Elite Semiconductor
  Microelectronics Technology), "Global Mixed-mode Technology" (TWSE short name GMT), "Phoenix Silicon International"
  (TWSE short name PSI), "Weltrend Semiconductor", "Raydium Semiconductor", "uPI Semiconductor". TWSE gives only short
  English names.
- **Categories**: Shanghai Belling as `idm` (zh lead: produces large-scale ICs; round 1's fab list showed a 150 mm
  Shanghai fab; it may now be fabless; confidence low). GalaxyCore as `fabless` (zh: designs and sells), though zh
  Wikipedia cites a 2021 report that it was building its own wafer fab. Hansol IONES as `equipment` (ko infobox:
  "semiconductor and LCD parts"; confidence low). Phoenix Silicon as `materials`/wafers (site: wafer processing).
  MOSPEC and PANJIT as `idm` (discrete makers; MOSPEC's own fab not confirmed). NEMStek as `equipment` (plasma
  equipment; chip use not stated; low). Eliyan as `eda_ip` (site: NuLink interconnect IP; FinSMEs also mentions
  connectivity products). VisEra as `foundry_osat` (CIS color-filter and wafer-level services; its site mentions
  TSMC, but no parent stated, so `parent` is null).
- **Awinic**: own site says founded 2008, IC design, Shanghai HQ address, and names it on a listed-company ranking, but
  the exchange and code aren't in the fetched text, so `funding_note` is null (confidence low). It is STAR-listed
  (688798) by general knowledge.
- **Wiliot HQ**: en Wikipedia gives Caesarea, Israel, with customer operations in San Diego; round 1 saw FinSMEs give a
  San Diego HQ. I used Caesarea and added San Diego as an office. Headcount 130 is Wikipedia's 2022 figure.
- **VIA Technologies**: en infobox says 2,000 employees (undated), zh infobox 108 (2022); left null. zh infobox gives
  parent 台塑企業 (Formosa Plastics Group): not used.
- **SmartSens `founded` 2017** copies the zh infobox (the joint-stock company's founding date); the firm may be older.
- **KCTech `founded` 2017** is the ko infobox date (a subsidiary spun off in 2017); its parent isn't named.
- **Amlogic**: parent "Amlogic Holdings Ltd." in the infobox is its own holding company, so `parent` is null.
- **Funding notes for startups** give the stated rounds only (no stated totals): Eliyan USD 145m Series C (Jul 2026)
  and USD 50m (Jan 2026); Efficient Computer USD 97m+ Series B (Sep 2026); HyperLight USD 80m Series C (Jun 2026).

## Not reached
- TPEx-listed Taiwanese firms (above), Elan and Holtek (script-rendered sites), FocalTech (robots).
- China: StarPower, SICC, Novosense, Anlogic, Gowin, Sophgo, BYD Semiconductor, Yangjie, TCL Zhonghuan, Phytium,
  Primarius: own sites confirm some products but not listings or HQs. cninfo/HKEXnews weren't tried.
- Japan: Ablic, AKM, Tekscend, Gigaphoton, Axell, Phenitec, Sansha (ja/en titles 404; their own sites weren't tried).
- Korea: TCK, TSE, Silicon Mitus, BOS, Mobilint, HyperAccel.
- US: Annapurna Labs (no HQ source), NVE, Ideal Power, Peraso (no listing or HQ in their homepages), Substrate.
- Offices: most records have only their HQ.
