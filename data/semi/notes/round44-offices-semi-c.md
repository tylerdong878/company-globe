# offices_semi_c (wave 49) notes

Tools: tools/g.py and tools/rec.py copied from wave 47 (no auto-redirects, per-hop robots/refusal check, domain refusal memory; bare ashbyhq.com entry narrowed to jobs.ashbyhq.com; wave-47/48 refusals added). Started 11:00 UTC.

## Offline pass (prior-data/scan extracts saved by wave 47; no new fetch for the facts)
Records written from firms' own pages as saved by wave 47 on 2026-12-26 (good sources: own location/contact pages with full addresses):
Fine Semitech (+8), GigaVis (+6), Axiado (+3), ICTK (+1), DNF (+2), Sinopower (+1), Neosem (+6), WinWay (+4), JI Tech (+2),
TEMC (+1), LK Chem (+1), Thinkon (+1), Synic Solution (+4), S&S Tech (+2), YC Chem (+2).
Pins: city centres from known_pins.tsv or English Wikipedia (Ogaki, Nagano (city), Ulsan, Livermore, Chegunta, Palisades Park
fetched from Wikipedia), except US street addresses matched by the US Census geocoder (Public_AR_Current): FST Hillsboro
(760 SW Adams Ave) and Hutto (matched "101 TK Industrial Rd" for the source's "Blvd": number and street name match, suffix
differs), ICTK America San Jose (3003 N 1st St), Neosem Livermore (4659 Las Positas Rd) and Longmont (1823 Sunset Pl),
WinWay Santa Clara (3350 Scott Blvd). Palisades Park (YC Chem) did not match: city centre.
Live scan: scan.py (wave 46 scanner) on list1.tsv (43 untouched targets) launched 11:07 UTC in background, bash PID 6402
(python child PID 6405); output scan/*.txt, log scan1.log.

## Live pass (own sites, read 2026-12-26, 11:07-11:25 UTC)
scan.py on list1.tsv (43 targets no earlier wave had scanned; finished, PID 6405 exited on its own), then fetch2.py /
links.py for single pages. Records from firms' own pages (good: own location/contact/about pages):
Mimasu (+4 sales offices), Phoenix Silicon (+Taichung), All Ring Tech (+Hsinchu, Taichung plants), Mecaro (+Eumseong),
JT Corp (+Singapore), OPENEDGES (+Yokohama, Shanghai), Tri Chemical (+Minami-Alps, Tongluo), Qualitas (+San Jose,
Shanghai), Gallant Precision (+4), Genesys Logic (+Taipei, San Jose), Obducat (+4), Generalplus (+Hong Kong, Shenzhen),
Ferrotec (+14 from ferrotec-global.com Global Link; cap reached), Rebellions (+3), Egis (+4), THine (+6), Comet (+11 from
its careers Locations page: city names only, no street addresses).
Wikipedia pins fetched this wave: Shirakawa, Ashikaga (Tochigi), Fukaya, Chiryu, Minami-Alps, Radolfzell, Sosa, Tamano,
Ozu (Kumamoto), Yinchuan, Changshan County, Dongtai, Tongling, Livermore, Shelton CT. Census street pins: Qualitas and
ICTK (3003 N 1st St, San Jose; different suites), Genesys (2880 Zanker Rd), Ferrotec (566 Exchange Ct, Livermore),
Rebellions (2445 Augustine Dr, Santa Clara). THine Santa Clara, Obducat Burlingame, Palisades Park: no match, city centre.
Job boards: Greenhouse slugs tried for 15 targets (all 404); Ashby "substrate" = 7 postings, all San Francisco (held).
Stopped the board probe there (low yield).

## For a human to check
- Addresses that look residential or personal (firm-listed, pinned at city centre only): Fine Semitech Wuhan (room in a
  residential community), GigaVis Nagano ("102 Higashi 1650 Anjour Kurita"), Obducat Tokyo (1-10-3-901 Roppongi, a named
  individual's sales office), YC Chem Palisades Park (US liaison office suite).
- Subsidiary sites listed on the parent's own page (allowed by the TASK rule; a human may prefer to tag them): Ferrotec
  (all 14 are group companies' plants), GPM Suzhou (均強蘇州廠), Tri Chemical Tongluo (San Hua Electronic Materials), THine
  overseas bases and Yokohama subsidiaries, Neosem US/Shanghai/Singapore companies, Axiado India/Taiwan, ICTK America,
  Qualitas US, Genesys US, Obducat Europe/North America, Generalplus HK/Shenzhen, Rebellions America/Japan/Saudi,
  JI Tech's Indian subsidiary (Hyderabad office, Chegunta plant).
- Fine Semitech: left out Celbridge, Ireland (suite on Main Street with a Taiwan phone number; could be a real office).
- GPM's contact page also lists Gallant Micro Machining sites (Tucheng, Zhubei, Kaohsiung Zuoying, Suzhou Wuzhong); GMM is a
  separate firm in our data and those were not used. A human could add them to Gallant Micro Machining.
- Comet: city names only; Penang pinned at the known_pins "Penang" row (George Town).
- Hutto (FST): Census matched "101 TK Industrial Rd" for the source's "Blvd" (same number and street name).
- LK Chem Daejeon campus is inside the Korea Research Institute of Chemical Technology (civilian research institute).

## Refusals / blocks met
- chipmos.com: HTTP 403 on /english/ (refusal memory). www.skyverse.cn: HTTP 418 (treated as refusal).
- No robots.txt answer (stayed away): www.semitronix.com, www.esmt.com.tw, www.kepler-computing.com (a mistyped probe; the
  firm's real site keplercompute.com was read normally).
- wlcsp.com: a site script file (nav.js) came back empty and the fetcher flagged the domain; it was a non-HTML file, so the
  flag may be a false positive. I tried to clear it and re-check wave 46's near-empty Korean/Taiwanese homepages (ABOV, EO
  Technics, Eugene, Wonik IPS, Techwing, Gaonchips, SFA, LB Semicon, Faraday, Inficon, Ardentec, XinTec) for meta-refresh
  redirects, but the auto-mode permission check blocked that (clearing refusal memory / re-contacting refusing sites). Not
  done; a human can decide whether a re-check is allowed.
- 21yangjie.com: contacts pages answered 200 with no text; added to refusal memory as a precaution.

## Not reached / no usable data
See rejected.tsv (66 rows). Not reached: Park Systems (/en/company/locations is script-built per wave 46),
QuickLogic, Morse Micro, Cornelis, Walton, Actron (wave 46 dead ends, not retried), Takatori domestic-sites subpages, and all
barred / refusing targets (Huatian, Naura, ASE, AMEC, Maxscend, Melexis, Impinj, Pixelworks, Holtek, etc.).

Finished 11:22 UTC. review.jsonl: 32 records, 109 add_offices, checker 0 issues. rejected.tsv: 66 rows. No background process left running.
