# Industrial offices, Asia-Pacific / Middle East / Africa / Turkey (wave 72)

Result: 58 firms, 711 offices added, 5 headcounts set; check.py 0 issues. Read 2027-01-01, until 20:37 UTC. No web searches used.

Method: each firm's own locations/contact pages (and country sites linked from them) fetched with tools/t.py; offices listed by hand in recs/*.txt; scripts/build.py checks that each city is on the saved page, applies caps and writes review.jsonl. Pins are city centres from ../known_pins.tsv or English Wikipedia (mypins.tsv). The downloads are deleted, so build.py cannot be rerun without refetching; edit review.jsonl directly.

Headcounts set: Daikin 104,095 (2026-03-31), AGC 52,896 (2025-12-31), Nidec 104,285 (2025-03-31), Itochu 114,570 (2026-03-31), West Japan Railway 47,225 (2026-03-31).

## Borderline calls
- Subsidiary offices used as the group's offices: Korea Zinc, Nippon Sanso, Sanwa, LIXIL, Yamato, SG Holdings, Koc (Ram, KocSistem, Opet, Otokoc only; Beko and Yapi Kredi left out), Coal India, NX Group, Mitsui O.S.K. Lines, Amada, Techtronic (Milwaukee Tool, TTI UK). Samsung C&T offices are its engineering & construction group's.
- May share a site with a factory or warehouse: Logisnext Jarvenpaa, Sanwa's Novoferm head offices, TOTO Morrow, Amada Haan / Buena Park / Barueri / Granby / Awara / Atsugi and its Asian technical centres, Techtronic Brookfield, NX Mississauga / Hong Kong (administration building of a logistics centre) / Singapore.
- R&D: MinebeaMitsumi Novazzano and Villingen; Nidec technical centres; AGC Yokohama Technical Center (former glass works). Mitsubishi and Sumitomo Chemical R&D inside chemical plants left out.
- Metro pins: Amada Sydney is in Bella Vista, Melbourne in Mulgrave; NX Halifax is in Beechville.
- Kenya Airways: town ticket/sales offices. West Japan Railway: branch offices. PTTGC: Rayong office.
- Coromandel Secunderabad is the registered office while Chennai is held as HQ. FACT state offices are flats, not added.
- Zijin, MMG Hong Kong, Asahi Kasei and some others have no street address on the page (address null; 28 in all).
- Daikin and TOTO Dubai offices are in Jebel Ali Free Zone.
- Left out: coworking/serviced (Sojitz Regus Pune, WeWork, Spaces Panama; MinebeaMitsumi and Taisei), Russia, Tehran, Kyiv, Itochu Algiers apartment; NX warehouses, logistics centres, airport sites, Casablanca ("APT"), and MOL Nairobi (unit beside the container depot).
- amada.de/.dk/.no/.pl/.fr all redirect to amada.eu, so several first requests reached that domain at about the same time (also milwaukeetool.eu and its uk subdomain once). Later requests were one at a time.

## Refused or closed to us
- hoshizaki.co.jp	near-empty HTML (113 chars)	2027-01-01T19:54Z
- milwaukeetool.com.hk	HTTP 403	2027-01-01T20:32Z
- milwaukeetool.com.hk	HTTP 403	2027-01-01T20:33Z
- amada.com.tw	HTTP 403	2027-01-01T20:34Z
- amada.com.tw	HTTP 403	2027-01-01T20:35Z
- amada.ch	robots.txt HTTP 503, not fetched	2027-01-01T20:35Z
- amada.com.cn	robots.txt unreachable, not fetched	2027-01-01T20:35Z
- chep.com	robots.txt disallows, not fetched	2027-01-01T20:36Z

## Not reached or nothing usable
- No offices on pages read: Toray, Nippon Paint, Asian Paints, Berger Paints India, L&T, UltraTech, CK Hutchison, Brambles, Fortescue, Genesis Minerals, Erdemir, K Line, Oji, BlueScope, Hindalco, Press Metal, Ma'aden, Mineral Resources, Yancoal, Bidvest, Sabanci, AD Ports, Adani, SingPost, DP World, ICL.
- Script-only, looping or missing pages: SABIC, Sekisui House, NMDC, Yang Ming, China Merchants Port, Inovance, MTR, Chinese airlines, Central Japan Railway.
- Airlines (ANA, Qantas, Singapore Airlines, Cathay): no office list found.
- Mainfreight: branches and depots mixed.

## Firms and offices added
- NYK Line 7
- Mitsubishi Chemical Group 4
- Sojitz 25
- Obayashi 14
- Logisnext 13
- Mitsui Kinzoku 6
- Hyundai Engineering & Construction 3
- Itochu 49
- Sumitomo Chemical 4
- Mitsui O.S.K. Lines 25
- Shimizu 25
- Taisei 15
- Yamato Holdings 8
- UPL 1
- Vedanta 1
- SRF 1
- Korea Zinc 5
- Samsung C&T 15
- Nippon Sanso Holdings 7
- NX Group 48
- Sanwa Holdings 13
- LIXIL 7
- Amada 15
- Doosan 13
- MISC 4
- Gujarat Fluorochemicals 8
- Pidilite Industries 2
- Sekisui Chemical 22
- Kandenko 15
- Shree Cement 4
- Evolution Mining 1
- Tosoh 18
- MMG 3
- Coromandel International 7
- Zijin Mining 6
- Chandra Asri 1
- MinebeaMitsumi 40
- Sumitomo Heavy Industries 18
- Daikin 38
- AGC 17
- Toshiba 16
- LG Chem 20
- PSA International 6
- Makita 1
- TOTO 25
- Koç Holding 7
- Kinden 14
- Kenya Airways 15
- Nidec 20
- West Japan Railway Company 10
- PTT Global Chemical 1
- Amman Mineral 1
- Coal India 6
- SG Holdings 2
- Steel Authority of India 15
- Asahi Kasei 6
- Hyundai Glovis 15
- Techtronic Industries 3
