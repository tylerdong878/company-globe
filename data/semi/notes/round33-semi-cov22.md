# semi_cov22 wave 37: listed TW / STAR / JP semiconductor firms

Started 12:03 UTC; told to wrap up at about 12:20 UTC. All fetches went through tools/t.py (robots-aware, UA company-globe-research/0.1). Web searches used: 0 of 3. Scripts in work/ (b.py batch fetcher, f.py, gp.py, copied from wave 35).

## Outcome
- raw.jsonl: 0 records. No record was finished before the wrap-up order (Hamamatsu Photonics was closest; see below).
- rejected.tsv: 9 rows (robots.txt bars us or gave no answer: VPEC, APEC, Chang Wah Technology, Lontium, Jadard, Smarter Micro, Chipsea, Kiwi Instruments, Motorcomm).
- Name check done first: ACM Research and Amlogic are already held. Sino-American Silicon Products, JX Advanced Metals, Osaka Organic Chemical, Furuya Metal, Optorun, Japan Material, Shinkawa and Elite Advanced Laser are in prior rejected files. None were re-checked.

## Nearly ready: Hamamatsu Photonics (not in any known_*.tsv)
- Largest segment is opto-semiconductors. Source: the firm's Q3 FY2026 report (www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/01_HQ/ir/financial-information/results-briefing/h_ir_260806_se_en.pdf, August 2026, read 2026-12-22 12:16 UTC), segment sales table. FY2025 (year to Sep 2025): Opto-semiconductor JPY 80,472m, Electron tube 72,467m, Imaging and measurement instruments 32,781m, Laser 22,455m, Others 3,874m, total 212,051m. FY2026 revised forecast: Opto-semiconductor 92,800m, Electron tube 81,700m, total 239,000m.
- Listing: TSE Prime 6965 (from the firm's dividend notice h_ir_info20261110_en.pdf, dated 10 Nov 2026).
- At-a-glance page www.hamamatsu.com/jp/en/our-company/at-a-glance.html (read 12:11 UTC): founded 1953; 6,736 employees, consolidated, as of September 2026; over 15,000 products.
- Still needed: HQ address and sites (look for a company profile or locations page, or use Integrated_Report_E_2025.pdf from the IR page), and founders (the history page /jp/en/our-company/history.html was fetched but not parsed). Planned category idm; tags sensors, image_sensors, photonics, public.
- Human call: opto-semiconductors are about 38% of sales. The rest is photomultiplier tubes, cameras and lasers, so the firm is in only if the largest segment decides.

## Fetched but not parsed (leads; robots.txt allowed us; extracts deleted)
- Japan: Enplas (www.enplas.co.jp/english/company/info/, /company/network/, /company/history/, /ir/ir_highlights/) and Yamaichi Electronics (www.yamaichi.co.jp/en/aboutus/outline/, /aboutus/office/, /aboutus/history/, /ir/highlight/). Both need a segment check: test sockets against plastics (Enplas) and connectors (Yamaichi).
- Taiwan: Jentech Precision (www.jentech.com.tw/companyprofile, /location, /history; makes heat spreaders and lids, so check whether it fits `materials`), Orient Semiconductor Electronics (www.ose.com.tw/about/about-ose, /about/about-ose/contact; its /en/ paths return 404), Lingsen Precision (www.lingsen.com.tw), Walton Advanced Engineering (www.walton.com.tw), LandMark Optoelectronics (www.lmoc.com.tw contact page).
- China STAR: Southchip (www.southchip.com/about-us, /contact-us, /investor-relations), Thinkon (www.thinkon-cn.com/About.html, /history.html), Halo Microelectronics (www.halomicro.com/about.html), Chipown (www.chipown.com.cn/cn/about.html, /cn/contact/199.html), Leadmicro (www.leadmicro.com/about, /contact; check its solar against semiconductor split), MEMSensing (www.memsensing.com/About.html, /Contact.html), Zbit (www.zbitsemi.com), Centec (www.centec.com: a 2 KB page, likely a JS redirect), Injoinic (www.injoinic.com: a 2.5 KB page).

## Not reached
- Everything in the two sections above.
- China STAR: Eswin Material, Fuchuang Precision, Shanghai Hejing, PERIC Special Gases, Guanggang Gases, Jingyi Equipment, Huahai Chengke, Novoray, Longtu Photomask, Jingzhida, Weice, Liyang, Chippacking, Biwin (borderline: memory products), Yj-semitech (laser chips), Zhongjuxin, Aisen.
- Taiwan: Integrated Service Technology, E&R Engineering, Gallant Precision Machining, Group Up, Tyntek.
- Japan: Adtec Plasma Technology, AIMECHATEC, Takatori.
- Most Chinese and several Taiwanese domains were guessed. Where a guessed domain gave no robots.txt answer, finding the real domain may change the result.

## Source reliability / blocks
- Firm sites (hamamatsu.com and its IR PDFs): high.
- robots.txt bars us: a-power.com.tw. No robots.txt answer (stayed away): vpec.com.tw, cwtc.com.tw, lontiumsemi.com, jadard.com, smartermicro.com, chipsea.com, kiwiinst.com, motor-comm.com.
- Hamamatsu PDFs were read with pdftotext and then deleted. The work/p1-p4 text extracts are deleted. The background fetch finished on its own (exit 0).
