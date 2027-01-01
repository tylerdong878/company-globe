# semi_cov26 wave 41: remaining semiconductor leads (continuation of wv40/semi_cov25)

Started 16:01 UTC; stopped at 16:08 UTC on the coordinator's wrap-up order. All fetches went through work/r.py (copied from wave 40: tools/t.py plus a per-host refusal memory in refused.json, checked before every request, pre-seeded with every host BRIEF.md lists through wave 41). UA company-globe-research/0.1. Web searches used: 0. Background processes: work/a1.py (PID 1367), work/a2.py (PID 1624, then rerun as PID 1777 after a title-regex fix); all three had finished before wrap-up (ps shows none). Downloaded PDFs were deleted after parsing; dl/pdf is empty.

## Sources and reliability
- cninfo (www.cninfo.com.cn hisAnnouncement query; static.cninfo.com.cn PDFs): 2025 annual reports. High reliability (exchange filings). Sites come from the financial-statement note "企业集团的构成" (subsidiaries with main place of business and business type); only manufacturing/testing subsidiaries with a named city were added.
- Firms' own sites: point2tech.com (locations, team, Series B release dated 2026-08-10), mojo.vision (about, news list, Series B Prime release dated 2025-09-04, EDA-engineer posting saying "We are based in Cupertino, California"), innosilicon.com (about), sophgo.com (about), lumai.ai. Reliable for their own facts.
- US Census geocoder: Point2's San Jose address, street-and-number match (100 Century Center Ct).
- English Wikipedia: Hohhot (coordinates); Innosilicon page is 404.
- companiesmarketcap.com semiconductor list pages 1-2 (169 rows; pages 3-4 are 404). Of 43 Japanese, Korean and Taiwanese rows, 40 are held; the other three are in rejected.tsv.
- City pins: known_pins.tsv (Wuxi, Nanjing, Shenzhen, Nantong, Beijing, Guangzhou, Singapore, Huai'an, Shanghai, Zhuhai, Seoul, Cupertino), wave 40's Wikipedia pin for Qianjiang, Hubei, and Hohhot from Wikipedia.

## review.jsonl (6 records, 13 offices, 1 headcount; check.py: 0 issues)
- V-Test: + Wuxi, Nanjing, Shenzhen (IC-test subsidiaries).
- Fortune Precision: + Nantong, Beijing, Guangzhou, Singapore (Nova-Tech Mfg) manufacturing subsidiaries.
- PERIC Special Gases: + Huai'an, Shanghai (Jinshan), Hohhot (Togtoh County; the Hohhot city pin is about 60 km from Togtoh).
- Grandit: + Qianjiang (Hubei Zhongjuxin, manufacturing).
- Aisen Semiconductor Material: + Nantong (city from the subsidiary's name 南通艾森; the table gives only the province).
- Longtu Photomask: employees 273 (177 parent + 96 subsidiaries, end of 2025; the AR is titled "688721_龙图光罩_2025年_年度报告", which is why wave 40's regex missed it) + Zhuhai manufacturing subsidiary.
- Not added: Jingyi Equipment (subsidiaries named only by province, Anhui, or are a Japan sales arm); HHCK (all domestic subsidiaries in Lianyungang, the HQ city; Korea and Malaysia units name no city); US and Japan subsidiaries of Fortune (no city).

## raw.jsonl (2 records; check_raw_semi: 0 issues)
- Point2 Technology (fabless, San Jose HQ at address precision, Seoul office): founders Sean Park and HM Bae (team page titles both "Founder"); funding_usd_bn null because the release states a Series B total ($136M), not a total of all equity.
- Mojo Vision (Cupertino): $75M Series B Prime (Sep 2025) meets criterion 3.

## Human calls
- Mojo Vision: category set to `idm` ("wafers-in, wafers-out micro-LED platform"); its micro-LEDs serve AI-glasses displays and optical interconnects. A human may judge it a display maker (excluded) or prefer another category. Founders and founding year not on any page read.
- Point2: funding_note quotes the Series B total; a human may want a total-equity figure.
- PERIC's Hohhot site is in Togtoh County; city pin is approximate.
- rejected.tsv rows for Lite-On, Maruwa and Tomen Devices rest on general knowledge of their main business, not on a page read this wave: confirm before treating them as final.
- Innosilicon and Sophgo are held, not final rejections (see Not reached).

## Refusals met
- No HTTP 403/429/430, bot check or empty 202 this wave (refused.json was never written).
- robots.txt bars us: www.skorpios.com (Skorpios left out).
- No robots.txt answer (status 0), stayed away: www.xiangdixian.com, www.houmo.ai.
- www.glenfly.com/site/about-us gave no answer (status 0) after the home page answered 200; not retried.
- Not contacted per BRIEF: www.fortune-semi.com, www.hhck-em.com, www.asem.cn.

## Not reached
- Innosilicon: qualifies on staff ("over 1300 employees", floor, so employees null), but its HQ city (believed Wuhan) needs a source, e.g. its contact/global-offices page or a filing.
- Sophgo: needs a headcount or funding-total source (join-us page returned 100 chars).
- Lisuan Technology (no site found or tried), Glenfly, Xiangdixian, Houmo: no source read; Biren, Iluvatar CoreX, Denglin, Moffett, MetaX, Moore Threads, Enflame, Kunlunxin, Jingjia Micro and Bitmain are already held.
- companiesmarketcap covers only 169 firms; Japanese, Korean and Taiwanese equipment and materials makers outside its list (e.g. Kokusai, Ulvac, Ferrotec, Towa, Rorze, Tokyo Ohka, Wonik IPS, Eugene, PSK, Jusung, HPSP, Leeno, ISC, Soulbrain, Park Systems, Gudeng, Scientech, GPTC, Chroma, MPI, CHPT, WinWay) were not checked against known_semi (the check was about to run at wrap-up).
- Openchip, Osaka Organic Chemical, SmartKem, Racyics, Semron, Pulsic, Cambridge Mechatronics, CG Semi (round-9 leads), Ubitium, Vaire, Swave Photonics, Phlux, Alcyon.
- V-Test's Tianjin and Shanghai software subsidiaries and Aisen's Wuhan service subsidiary (not added as sites); Jingyi's Anhui site city.
