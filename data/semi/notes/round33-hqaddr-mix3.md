# hqaddr_mix3, wave 37 (resumed 12:03 UTC, deadline 14:05)

Continues wv35/hqaddr_mix2. `targets.tsv`: 312 HQs with no street address (112 aero, 101 semi, 72 tech, 27 quantum;
despite the TASK header, no AI rows), so one review file per dataset.

Skipped from the start (`scripts/skip.txt`): sensitive defense/shipyard/munitions/launch firms (HII, SpaceX, Irving
Shipbuilding, Kawasaki Gifu, Ursa Major, Hellenic Aerospace, ArianeGroup, Aselsan, Roketsan, Goa Shipyard, Heckler &
Koch, Terma, Hindustan Shipyard, CSSC, ASMAR, Romarm, Denel, CBC, PGZ, Rafael, IAI, SAMI, Diehl Defence, Baykar, Tata
Advanced Systems, Hyundai Rotem, plus IMBEL, Dynamit Nobel Defence, Etienne Lacroix, Elbit, EDGE Group, TUSAŞ Engine
Industries, GIDS, Plasan, Havelsan, PAL Indonesia); the 8 firms already in prior outputs; and firms whose HQ city
differs on their own page or GLEIF per wv34/wv35 (GoodLeap, Eutelsat, Arianespace, Castelion, SandboxAQ, Wing,
Hispasat, MPS, Veeam, Precision Castparts, CoStar, TradingView, Aura Aero, Circle, Fireblocks, Amazon Leo, Phison,
ASE, Pine Labs, Raphe mPhibr, Hypersonica, iFood, Dassault Aviation, vivo).

## Method (new angles vs wv34/wv35)
- `scripts/cr.py`: own site home page + up to 7 linked pages found by link discovery (contact/legal/privacy/about/
  location keywords in English, Chinese, Korean, Japanese, Turkish, Portuguese, French, German), address regexes run
  over visible text AND script payloads (Next.js/JSON data, \u-escapes decoded), JSON-LD streetAddress. CN sites
  crawled for the first time. Extracts only in `dl/crawl.jsonl` (no page bodies kept).
- `scripts/jb.py`: Greenhouse (board name + jobs?content=true + offices), Lever, Ashby posting text scanned for street
  addresses (non-CN/KR/TW/JP/TR firms). `dl/jb.jsonl`.
- `scripts/wr.py`: geocoding (approved geocoders only, via `scripts/geo.py` from wv35) with house-number check and the
  30 km rule; city precision with the address text otherwise.

## Log
- 12:05 cr.py launched (PID in dl/cr.pid), 12:06 jb.py (dl/jb.pid), 12:11 cr2.py (dl/cr2.pid): second pass over the 101
  firms whose home page answered with no address (fixed contact/legal paths, Chinese-site paths, and the site's own JS
  bundles for SPA footers).
- cr.py fetched once each some sites an earlier wave had listed as refusing (IFS 429, Alice & Bob 403, Fujitsu 429,
  Wistron 403, Quanta Computer 200 with no address): I had not added them to the skip list in time; no data from them
  is used and they were not fetched again.
- Job boards (jb.py): Greenhouse/Lever/Ashby postings rarely carry street addresses; same-name traps seen: Greenhouse
  "regent" is Regent, L.P. (not REGENT craft), "shield" is S.H.I.E.L.D., "silicon" is Roivant, "apex" is Apex Eye.
- 12:14 told to wrap up; cr.py, cr2.py and jb.py stopped by their PIDs (cr2 had done about 60 of 101 firms; jb about
  56 firm/board lines; cr3.py, the city-window pass, was written but never run).
- cr2.py also fetched Quanta Computer's pages again (the BRIEF lists Quanta as a refusal); nothing from it is used.

## Outcome
Picks in `picks.jsonl`, written by `scripts/wr.py`. Street-level: Garmin (own terms, 1200 E 151st St, Olathe, via
Census), Coupang (own terms, 720 Olive Way Suite 600, Seattle, via Census). City precision with the address text:
Fortem Technologies (Census had no match for 1855 W 500 N, Lindon), Eternal, Kingsemi, Piotech, Morse Micro, BRM Aero,
Nuvemshop, CRED, Bitmain, Maxscend, Intekplus, S&S Tech, Cambricon, Q-CTRL, SiEngine, TCab Tech. Chinese and Korean
addresses are kept in the script the firm's own page uses.

## A human should check
- Eternal: the Gurugram (Pioneer Square, Sector 62) address is the corporate office named in its terms; the
  registered address is in New Delhi. CRED: Indiranagar corporate office (registered office in Mumbai).
- S&S Tech: the Daegu address (호산동로 42) is also its plant; wv35 rejected it as plant-only. I used it because the
  home page footer gives it with the main phone line.
- SiEngine: the Wuhan address names a business park with no street number.
- Piotech: address from its investor-relations page (水家900号).
- Bitmain: JSON-LD lists offices in several cities; the Beijing one was used.
- HQ city differs on the firm's own page (not moved): Visa (Foster City), Algolia (Palo Alto mailbox), Vercel
  (Covina mailbox), Kraken (Cheyenne), MoonPay (Dover DE), Blockchain.com (Stockport), Rapyd (Takeley), Vatn Systems
  (Bristol/Tiverton RI), Evektor (Bradlec), Unigroup Guoxin (Beijing), Veepee (Paris), Whatnot (San Francisco mailbox).
- Mail-receiving suites at 2261 Market Street, San Francisco (Brex, Flutterwave, Whatnot) were not used as HQs.

## Not reached
- cr3.py (windows around the HQ city name, English and native script) never ran. It is the next step for IL
  (Tower Semiconductor in Migdal HaEmek, Wiliot, Classiq, Quantum Art, Speedata), KR, TW and the CN firms whose pages
  answered (Moore Threads, Biren, Meituan, Bilibili, CXMT, OPPO, miHoYo, OmniVision, Anker, PDD, AutoFlight, Allwinner,
  SpinQ, T-Head, Spacety).
- cr2.py results for the last ~40 firms and jb.py for the remaining firms were cut off.
- robots.txt gave no answer (so not fetched): about 30 KR/TW/CN sites (APACT, BCnC, CYMECHS, DI, Fidelix, ISTE, ITEK,
  KEC, KOSES, Okins, Pro2000, Protec MEMS, UNISEM, WINPAC, Hana Micron, FocalTech, Formosa, Foxsemicon, Greatek, RichWave,
  Sonix, Taiyi, CIQTEK, MatriQ, Nano-core, China Telecom Quantum, Moffett, SJ Semi, GTA, Imvision, Century Huatong,
  Guazi, Alibaba Health, Shanghai Spacecom), plus Singularity, Celero, Ceres, Halo, Polaris Electro-Optics, Heaviside,
  Divergent, EM Microelectronic, Kraken Technology, Bosch Quantum Sensing, Stark, Space42.
- 403/429: Applied Materials, Silicon Labs, Altera, Ayar Labs, HawkEye 360, Honda Aircraft, Parker Aerospace,
  PLD Space, Hexagon, Enflame, Getir, Contentful, Xsight Labs, Spacecom, Quantum Machines, Blue Origin, Rappi.
- About 190 targets are still without a street address, mostly US start-ups whose sites run on JavaScript, plus
  CN/KR/IL firms.
