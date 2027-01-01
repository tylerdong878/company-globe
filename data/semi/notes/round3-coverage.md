# cov3: semiconductor companies still missing (round 3 notes)

136 new records in `raw.jsonl` (`check_raw.py`: 0 issues), 53 candidates in `rejected.tsv`. No `review.jsonl`.
One web search used (WIN Semiconductors), of 2. Pages read 2026-12-14. Every pin is a city centre (`precision: "city"`);
street addresses are kept in `address` and not geocoded.

## What's in raw.jsonl
- **Korea 50** (KOSDAQ/KOSPI, Korea Exchange KIND list): equipment 17, fabless 13, materials 12, foundry_osat 6, idm 2; e.g. KEC,
  Tokai Carbon Korea (TCK), Fidelix, Wavice, ICTK, Iron Device, ASICLAND, DNF, MK Electron, LOT Vacuum, KOSES, CYMECHS, WINPAC.
- **China 42** (SSE/STAR/SZSE/ChiNext via cninfo): SICC, StarPower, Novosense, Anlogic, Primarius, Yangjie, United Nova
  Technology, Beijing E-Town Semiconductor Technology, Anji Microelectronics, Huafeng Test & Control, Changchuan, Semitronix,
  China Wafer Level CSP, Forehope, Chipmore, KFMI, Nata, Lion Electronics, GRINM, Bestechnic, Vanchip, Maxio and others.
- **Taiwan 37** (TPEx sector 24 and TWSE): WIN Semiconductors, eMemory, Parade, MPI, Gudeng, Etron, Genesys Logic, Wafer Works,
  XinTec, AWSC, Holtek, ELAN, FocalTech, RichWave, Greatek, FATC, Foxsemicon, Sonix, Egis, Sinopower and others.
- **Japan 4**: Tekscend Photomask, AXELL, Japan Electronic Materials, RS Technologies.
- **US 3**: Global Communication Semiconductors (TPEx-listed, Torrance HQ), Nuvacore, Polaris Electro-Optics.
- Notability: listed on an exchange in a semiconductor sector (criterion 1) for all but the two startups (criterion 3).

## Sources and reliability
- **KIND listed-company download** (`kind.krx.co.kr/corpgeneral/corpList.do?method=download&searchType=13`): every KRX firm
  with market, code, industry (업종), main products (주요제품), homepage and province. Reliable register data; no HQ city
  (province only, except metropolitan cities such as Seoul, Daejeon, Daegu, Incheon, which are used as the HQ city).
  Its robots.txt request returned a web-firewall page (HTTP 200, no rules); the list itself downloaded normally. KIND's
  company-summary pages load their fields by script, so they were not used.
- **TPEx open data** `www.tpex.org.tw/openapi/v1/mopsfin_t187ap03_O` (TPEx robots.txt redirects to an error page = no
  rules): sector code, incorporation date (used as `founded`), English address, website. `founded` is the registration
  date of today's listed company (for -KY firms, the Cayman holding: IntelliEPI 2011, GCS 2010, Parade 2005).
- **cninfo** `getCompanyIntroduction?scode=` (robots.txt 404): English name, office address, founding and listing dates,
  website and main business (主营业务). Descriptions are translations of the main-business line. Only short extracts printed.
- **stockanalysis.com company pages** (robots allowed): descriptions, founding year and "based in" city for KOSDAQ, TWSE and
  TSE firms whose own sites were blocked, empty or script-rendered. A third-party profile (S&P-style text): medium
  reliability. Its headcounts carry no date, so `employees` stays null everywhere.
- **Firms' homepages** (robots checked by `tools/t.py`): Korean footers gave HQ street addresses; meta descriptions gave
  product lines for Taiwanese firms.
- **FinSMEs WordPress REST** excerpts (10 s crawl delay): Nuvacore (over USD 200m Series A, Dec 2026) and Polaris
  Electro-Optics (USD 50m, Sep 2026). Records cite the REST query URL.
- **City centres**: the repo's existing city pins (semi/ai/aero/quant office CSVs), else the city's English Wikipedia page
  (`geo` span or `wgCoordinates`), cached in `dl/cities_extra.json`: Shaoxing, Yangzhou, Qidong, Yuyao, Foshan, Boeun,
  Gunsan, Seongju, Paju, Goesan, Osan, Gunpo, Amagasaki, Miaoli, Douliu, Zhunan.

## Blocked / failed
- robots.txt with no answer (stayed away): kec.co.kr, iste.co.kr, pro-2000.co.kr, pmt23.com, okdit.co.kr, cymechs.com,
  koses.co.kr, unisem.co.kr, apact.co.kr, winpac.co.kr, iteksemi.com. winfoundry.com and ableprint.com.tw disallow us.
  ememory.com.tw served a Cloudflare 403. szse.cn robots gave no answer (not used).
- Homepages with no readable text (frames or script): fidelix, bcnc, knj, justem, okins, ajinextek, sawnics, xintec, tck.
- en Wikipedia has no page for most of these firms (WIN, SAS, Parade, eMemory, Gudeng, Wafer Works, XinTec, Egis, GCS, KEC,
  AKM, Gigaphoton, Tekscend, Axell, Beneq, Freiberger, SiCrystal, Riber, NVE, Acconeer: all 404).

## Borderline calls for a human
- **English names not in fetched text** (general knowledge, please check): Grand Plastic Technology (TPEx symbol GPTC),
  Gallant Micro Machining (site says GMM), Chunghwa Precision Test Tech (CHPT), Sapien Semiconductors (site: SAPIEN Co.),
  Ram Technology (Ramtech), Fine Semitech (KIND 에프에스티, site "FST"; renamed because FST is Formosa SUMCO's alias),
  Electro Static Technology (EST; site copyright gives this). Chinese short names drop the place prefix of cninfo's English
  name (e.g. "Jiangsu Jiejie Microelectronics" -> Jiejie Microelectronics); the full name is kept in `aliases`.
- **Name clash**: the Korean scrubber maker is "UNISEM Co., Ltd.", distinct from Unisem (Malaysia) already held.
- **Categories**: APACT (KIND: memory test; stockanalysis: test equipment) as `foundry_osat`, low; Taiwan Semiconductor as
  `idm` (own fab not confirmed), low; Excelliance MOS as `fabless` although the profile says "manufacture", low; Hermes
  Testing as `equipment`, low; AblePrint as `equipment`, low; AEMC as `materials` (display chemicals also large), low;
  Intekplus (inspection for semiconductors, LEDs and solar), YEST (also hydrogen), Fine Semitech (pellicles plus chillers
  and distribution), Tokai Carbon Korea (also LED and solar parts) kept; Gudeng (wafer carriers, reticle pods) as `materials`
  like Entegris; Micro2Nano, Pro2000, PMT, Okins, JEM (probe cards/sockets) as `equipment`; Brite Semiconductor, ASICLAND,
  Synic, Alcor Micro (design services) as `fabless`; eMemory as `eda_ip`; C*Core as `fabless`.
- **Parents left null though likely**: Tokai Carbon Korea (Tokai Carbon), nepes ark (Nepes), XinTec (TSMC), Foxsemicon
  (Foxconn group), RS Technologies' and Wafer Works' subsidiaries not listed. CHPT's description names Chunghwa Telecom as
  investor, per its own site.
- **HQ calls**: Global Communication Semiconductors' HQ is Torrance, California (TPEx address); IntelliEPI's HQ is the
  Taipei address on its homepage (TPEx gives a Cayman PO box); Yuanjie's address is in Xixian New Area, pinned at Xi'an;
  GRINM at its Beijing (Xicheng) registered office; RS Technologies at Tokyo (Shinagawa).
- **Defence-linked chips**: Chengdu Sino-Microelectronics (special-purpose ICs; no website in cninfo) and ICTK (security
  chips, also for defence). Kept as chip designers; nothing was pinned at a military site.
- **Startups**: Nuvacore and Polaris rest on FinSMEs excerpts only (no website, low confidence). Polaris's USD 50m sits at the
  threshold and no total is stated.
- Earlier rejections now filled: SICC, StarPower, Novosense, Anlogic, Primarius, Yangjie, WIN, Parade, eMemory, MPI, Gudeng,
  Etron, Genesys, Wafer Works, Elan, Holtek, FocalTech, RichWave, Greatek, FATC, Foxsemicon, Sonix, TCK, Fidelix, AXELL,
  Tekscend.

## Not reached
- Korea: Justem, AUK, QSI, Sigetronics, CMTX, YKMC, Kostecsys, Ranix, Alphachips, LDT, KRM, NC&, MDevice, Global Technology,
  Purit, Nano New Materials, Mirae Corp, DI Corp, Unitrontech.
- Taiwan TPEx (small caps): Megawin, UltraChip, RDC, Macroblock, EETI, Force-MOS, Fintek, Amiccom, Princeton, Prolific,
  C-Media, Padauk, Rafael Micro, Artery, Zilltek, Algoltek, IC Plus, Feedback, Unifosa and others in `dl/tpex_semi.json`.
  TWSE: Ilitek, Walton, Sitronix peers, APEC.
- China: Newway (cninfo failed), 路维光电, 华海诚科, 和林微纳, 芯碁微装, 微导纳米, 京仪装备, 中船特气, 东芯's peers; unlisted
  Gowin, Phytium, Sophgo, BYD Semiconductor.
- Japan: JPX list (xls, no parser available); Ablic, AKM, Gigaphoton (unlisted units). Euronext/Xetra/SIX lists not tried.
- Offices: every record has only its HQ. No headcounts.
