# semi_cov13 wave 27: remaining semiconductor leads

Worked 03:34-03:37 UTC (deadline 03:43; started at 03:34, so a very short round). Web searches used: 0 of 4. All fetches through tools/t.py (robots-aware, UA company-globe-research/0.1). No downloads kept.

## Records
- raw.jsonl: 0 records. rejected.tsv: 3 lines (Snowcap Compute rejected; Diamond Foundry and Optorun held for a human call). Checker check_raw_semi.py: 0 issues (0 records).

## Findings
- Snowcap Compute: own homepage states a USD 23M seed led by Playground Global (June 2025); no headcount. Fails criteria 2 and 3 for now.
- Diamond Foundry (HUMAN CHECK, main business): diamondfoundry.com now presents itself as a semiconductor-grade diamond wafer / chip-cooling firm with a USD 2.77B fab planned in Spain (Nov 2025 news item on its homepage); en Wikipedia frames it as a lab-grown diamond maker that bought jewelry brand Vrai and Oro (2016). No source read says which line is largest; no dated headcount. The Wikipedia infobox parse failed (my regex hit the JS config); retry with a proper infobox parser (prior-tools wave26-work/wp.py).
- Optorun (HUMAN CHECK, criterion 1): optorun.co.jp/en/ lists evaporation, sputtering, ALD, etching and gas-cluster-trimming systems; slogan "One Optics, Many Hearts" suggests optical thin-film coaters are the main line (not wafer-fab). No segment split or market cap read. Its office list from /en/company/access.html is ready if a human admits it: HQ 6-1-1 Fujimi, Tsurugashima, Saitama 350-2201; Tokyo office 8F Yaesu K Bldg, 2-1-8 Yaesu, Chuo-ku; Optorun (Shanghai) and Optorun (Shanghai) Trading, 267 Cheng Yin Road, Baoshan; Optorun Semiconductor System Corp, 1507 Panchuan Road, Baoshan, Shanghai; Optorun Taiwan, No.398 Youyi Rd, Zhunan, Miaoli; Optorun Vina, VSIP Bac Ninh, Vietnam; Optorun USA, 1294 Kifer Road Suite 703, Sunnyvale CA 94086; Afly solution Oy, Tekniikantie 2, Espoo; Optorun India, Nungambakkam, Chennai. /en/company/about.html (Corporate Facts) returned a body my parser saw as empty (employees/founded not read).
- Mitsui High-tec (mitsui-high-tec.com/en/) homepage: no segment text in static HTML. Sumitomo Bakelite (sumibe.co.jp/english/): IR has a "Business Overview by Segment" page; not read. Both need the segment page checked (motor cores vs lead frames; semiconductor materials vs high-performance plastics / quality-of-life products).

## Source reliability
- optorun.co.jp, snowcapcompute.com, diamondfoundry.com, mitsui-high-tec.com, sumibe.co.jp: robots allowed, pages read fine. optorun.co.jp/en/company/profile/ is 404 (company pages are /en/company/about.html, access.html, history.html).

## Not reached (leads for next round)
- Sagence AI (wave-22 lead; don't re-check its homepage/about/contact, which had nothing).
- Simmtech, Daeduck (both substrate/PCB makers: check whether package substrates count as materials or fall under the PCB-maker exclusion), Hansol Chemical, Duksan, Foosung, Mitsui High-tec, Sumitomo Bakelite segment pages, Tokuyama, Kinik.
- Kanto Denka Kogyo still held for a human call (not touched).
