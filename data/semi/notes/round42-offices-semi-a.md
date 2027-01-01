# offices_semi_a (wave 46) notes

Scan: tools/g.py (no auto-redirects, per-hop check, domain refusal memory) + scan.py (homepage + up to 4 location/contact/about links per firm).

## Result (stopped early on coordinator's wrap-up call, ~09:29 UTC)

review.jsonl: 4 records, 39 add_offices, checker 0 issues.
- Tera Probe: +Ashikita (Kyushu site), +Hukou (TeraPower Technology, Taiwan) from teraprobe.com/company/branches/ (good: own page with full addresses).
- MaxLinear: +14 offices from maxlinear.com/support/contact-us (good: own page, street addresses). Taipei office left out (15-site cap).
- Toyo Tanso: +14 sites from toyotanso.com/Company/Base.html (good: own page). Kept plants, R&D and production subsidiaries; left out Toyonaka (Ohwada Carbon), Chengdu, Seoul, Singapore, Cikarang and smaller Japanese sales offices (Nagoya, Sendai, Toyama, Hiroshima, Fukuoka) for the cap.
- Scientech: +9 sites from scientech.com.tw/zh-hant/AboutUs/Contact/Location (good: own page). Chiayi (Taibao) office and second Tainan (Shanhua) address not added separately.
All pins are city centres (known_pins.tsv or the city's English Wikipedia page); street addresses kept in address. No geocoder used.

## For a human to check
- Toyo Tanso "Kanonji" uses the Wikipedia page Kan'onji, Kagawa; Roncello and Langgöns pins are coarse Wikipedia coords (45.6, 9.45 / 50.5, 8.667).
- Tera Probe Hukou is subsidiary TeraPower Technology Inc. (listed on Tera Probe's own sites page).
- MaxLinear Paterna (Spain) is in the Valencia Parque Tecnologico.

## Refusals / blocks met (domain refusal memory, refused.txt)
Near-empty HTTP 200 on the first request (treated as refusal per wave-46 rule; some may be meta-refresh pages, a human could recheck next wave): abov.co.kr ardentec.com eotechnics.com eugenetech.co.kr faraday-tech.com gaonchips.com hygon.cn inficon.com ips.co.kr lbsemicon.com li-on.com navitassemi.com sfasemicon.com techwing.co.kr xintec.com.tw 
Robots deny / no robots answer / pre-barred: 0 https://www.natachem.com/lianxiwomen/;0 https://www.taiwansemi.com/;ROBOTS_DENY(0) https://www.alitech.com/;ROBOTS_DENY(0) https://www.allwinnertech.com/;ROBOTS_DENY(0) https://www.baecltd.com.cn/;ROBOTS_DENY(0) https://www.china-core.com/;ROBOTS_DENY(0) https://www.fstech.com.tw/;ROBOTS_DENY(0) https://www.gcoreinc.com/;ROBOTS_DENY(0) https://www.gritek.com/;ROBOTS_DENY(0) https://www.hftc.com.cn/;ROBOTS_DENY(0) https://www.orientalsemi.com/;ROBOTS_DENY(0) https://www.wingtech.com/;ROBOTS_DENY(200) https://www.silterra.com/;ROBOTS_DENY(200) https://www.unimicron.com/;ROBOTS_DENY(200) https://www.winfoundry.com/;ROBOTS_DENY(500) https://www.weltrend.com.tw/;
Wingtech: homepage redirected to http://www.wingtech.com:80/cn and the robots check on the port host got no answer, so it was skipped.

## Not reached / no usable data
Scanned but no office list extracted (JS-rendered or only HQ): Ferrotec (location page content not in HTML), GlobalWafers (business-group page content not in HTML), Realtek, Yangjie, Nexchip, Comet (locations JS-loaded), Park Systems (JS locator), Actron (distributors only), QuickLogic (sales offices; Walton-on-Thames is a Regus), Morse Micro (countries only), Cornelis (HQ only), Espressif (HQ + distributors), Montage (HQ only), ESMT, MPI, ChipMOS, OSE, Walton, Silicon Box. Scan extracts for these and ~50 more firms (list2, partly run) are in scan/*.txt for the next wave: Aehr, Loongson, Taiwan Mask, Changchuan, Eswin, SICC, GCS, Everbright, Chipmore, Forehope, ALT, nepes ark, AWSC, Semidynamics, Signetics were fetched but not read.
Not started: the rest of targets.tsv (list2 scan was stopped part-way; no records from it).
