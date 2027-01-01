# offices_semi_d (wave 50) notes

Tools: tools/g.py, rec.py, geo.py copied from wave 49 (no auto-redirects, per-hop robots/refusal check, domain refusal memory); added wave 49/50 refusals to BARRED, whole-host/dot-suffix matching, near-empty rule limited to HTML. Started 11:36 UTC.

## Progress (append as I go)
- scan.py (wave 49 scanner) on list1.tsv (23 firms: the non-barred untouched targets plus Realtek, MPI, GlobalWafers retries), bash PID 2310, 11:36-11:38 UTC, exited on its own.
- GlobalWafers +9 from its own Business Group page (affiliated companies' plants with full addresses). Good source.
- Park Systems +14 (cap 15) and hq_city -> Gwacheon from its own Locations page data (the page's own POST to /bin/parksystems/LocationCFList; robots allow /bin/). Good source.
- QuickLogic +2 (Taipei, Tokyo) from its Sales Locations page; Regus Walton-on-Thames address left out.
- Park Systems, XCENA (Sunnyvale), ChipAgents (Goleta R&D), Haechitech (Seoul, Shenzhen), Riber (Riber Inc., Hillsborough NJ, via the riberusa.com site Riber's Contacts page links), Cognichip (Toronto: ~10 on-site roles on its own careers page), Espressif (+8 from its careers page 'Global Offices' list, city names only), MPI (+San Jose, Suzhou, Burnsville/Celadon from its own contact pages).
- Sitemaps (sm.py) used to find contact pages the scanner missed (Realtek and Montage: no sitemap found).
- Actron (+Qingdao plant of Actron Technology (QingDao) Corp., from its own Affiliated Company page), Aehr (+Shanghai, Utting, Clark Freeport Zone from the office-map data embedded in its own Contact Us page), Brite Semiconductor (+Milpitas 'US and Europe sales region' from its own contact_us.htm, found through its sitemap).

## Sources and reliability
- Good (firm's own pages with full addresses): GlobalWafers Business Group page; Park Systems Locations data; QuickLogic Sales Locations; XCENA about page; ChipAgents about page; Haechitech about page; MPI contact pages; Aehr contact map data; Brite contact page; Actron Affiliated Company page; Riber Inc. site (linked from Riber's Contacts page).
- City names only (no street): Espressif's careers 'Global Offices' list; Cognichip Toronto from ~10 on-site roles on its own careers page.
- Pins: US Census geocoder (Public_AR_Current) street-and-number matches for St. Peters MO, Santa Clara, Hillsboro OR, Burlington MA (Park), Sunnyvale (XCENA), Goleta (ChipAgents), Hillsborough NJ (Riber, "216 US Hwy 206" for "216 Route 206"), San Jose and Burnsville MN (MPI), Milpitas (Brite). Everything else city centres from known_pins.tsv or English Wikipedia (fetched: Frederikssund, St. Peters, Seirō, Novara, Merano, Gwacheon, Orsay, Göttingen, Hillsborough Township NJ, Burnsville, Utting am Ammersee). No Wikipedia 429s.

## For a human to check
- Park Systems: hq_city set to Gwacheon. Its own location data calls Gwacheon (150 Gwacheon-daero 12-gil) 'Park Systems Global Headquarters' and the held Suwon KANC site its 'Global Manufacturing Center'. The Gwacheon office is written with is_hq true. Capped at 15 sites: Nottingham (MediCity), Guangzhou and Lausanne (Lyncée Tec division, EPFL Innovation Park) were left out. 'Park Systems France' is listed as "Paris" but its address is in Orsay, so it is pinned at Orsay.
- GlobalWafers: the Business Group page shows company names only as logos, so the sites were written by address (Topsil Frederikssund, MEMC St. Peters, GlobiTech/GlobalWafers Texas in Sherman, Chunan, Kunshan, GWJ Niigata (Seirō), MEMC Novara/Merano, MEMC Korea Cheonan). Chunan (Zhunan) could be a sister SAS-group site rather than a GWC one. Left out a Schiphol business-centre unit (unit 732). Sherman is at city precision because Census matched other streets (N FM 1417 / N Haven).
- Subsidiary sites listed on the parent's own page (allowed by the TASK rule): GlobalWafers (all 9), MPI's Celadon Systems (Burnsville), Riber Inc. (address from riberusa.com, which Riber's own Contacts page links as "Riber USA"), Actron Technology (QingDao) Corp. (makes automotive EBS/ABS/valves, not chips), Aehr's China/Germany/Philippines units, Park Systems' overseas companies and its Accurion division.
- QuickLogic Tokyo: room 1214 at 2-2-15 Minami-Aoyama with a mobile phone number. Could be a small serviced office. Left out QuickLogic Europe (a Regus centre in Walton-on-Thames).
- Aehr Taiwan (No. 273 Liujia 8th St., Zhubei, mobile phone): left out as a possible home office. Aehr Japan has no address.
- Haechitech's head office is "Room 307, Star Business Center" in Ochang (Cheongju, held). The Shenzhen sales office is a room in Excellence Times Plaza.

## Refusals / blocks met
- None new this wave (refused_log.tsv empty). No robots denials met. The wave-46 refusal memory carried in the copied g.py (Wingtech, Inficon, Navitas, ABOV, EO Technics, etc.) was respected: those domains were not contacted.

## Not reached / no usable data
See rejected.tsv (85 rows: 19 checked with nothing new, 41 barred, 25 carried wave-46 refusals). Not reached: Telechips/Gudeng/Dongwoon map data (Dongwoon contact page has only the Seoul HQ), Montage, Anji, Dosilicon, Biren (no sitemap), Bitmain (script site), and job-board guessing for Navitas/Inficon (their own sites refuse us, so no link to verify a board).

Finished about 11:55 UTC. review.jsonl: 13 records, 47 add_offices, 1 hq_city; checker 0 issues. Background scan PID 2310 exited on its own; no process left running. Raw JSON/HTML dumps deleted (scan/*.txt text extracts kept).
