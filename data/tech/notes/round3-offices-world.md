# Tech offices for non-US firms held at 3 sites or fewer (wave 9, tech_offices_world)

Checked 2026-12-15. Scripts in `tools/` (copied from `prior-tools/`): `scan.py` (+ a SmartRecruiters probe), `build.py`,
`canva.py`. Config and results in `out/` (`cfg*.json`, `scan*.json`, `dec*.json`); extracted page text in `out/pages/`.

## Added (review.jsonl)
- WiseTech Global: 12 offices from its contact page (street addresses; coworking/PO-box entries skipped; others left out for the cap are named in `reason`).
- Canva: 9 offices from lifeatcanva.com country pages. Borderline: Beijing and Wuhan come from the China page's line
  "enjoy the best of what Beijing and Wuhan have to offer"; Manila from "Manila was the first place outside of Australia that Canva put down roots".
- ZTE: 23 overseas country offices (cap 25) from the 'Global Sales Outlets'/contact section of its English corporate-information
  page, with street addresses. These are sales/representative offices: the page names no R&D sites. One per major market
  chosen by judgement; Colombo was chosen but dropped (no Wikipedia coordinates fetched). A human may prefer fewer.
- Thought Machine: New York ("city-centre hubs in London, New York, Singapore" on its careers page).
- Xiaomi: Wuhan Smart Factory (mi.com/global/about/).
- SAP: Warsaw, Gliwice, Madrid, Barcelona from jobs.sap.com country pages. Bratislava is named on the Slovakia page
  but the sentence wasn't read in full, so not added. Only Poland, Slovakia and Spain have country pages linked; the
  region pages name countries only (SAP Labs in US, Canada, Latin America, India, China, Japan, Korea, Singapore,
  Vietnam, Czech Republic, France, Hungary, Israel) - a follow-up could look for city pages.

## Sources and reliability
- Firms' own pages (WiseTech contact, Canva and SAP careers location pages, ZTE corporate information, Thought Machine
  careers, Xiaomi about): first-party, current, good. All pins `precision: "city"` (repo gazetteer or the city's
  English Wikipedia page); no geocoder used.
- Job boards: Greenhouse/Lever/Ashby probes for 29 slugs (x3 kinds) found only n26, quintoandar, kavak, dreamgames,
  trendyol, none adding a city with 2+ on-site postings. SmartRecruiters API: robots.txt disallows our agents.
  Workday guesses (Amadeus, Worldline, Nemetschek, IFS, Klarna, Nintendo NOA, Ericsson, Prosus, Check Point, Sega): all 422.

## Blocked or empty
nintendo.co.jp and sap.com office/Labs pages (robots disallow), capcom.co.jp, ericsson.com, careers.checkpoint.com,
getir.com, nykaa.com, ir.kuaishou.com, ir.didiglobal.com, investors.trip.com (403), transsion.com (500),
about.rappi.com (robots unreachable). Details per firm in `rejected.tsv`.

## Not reached
JD.com, Huawei offices (no site list on the English page), OPPO, vivo (no site list), LY Corporation, Dassault,
Amadeus, Visma, Worldline, Prosus, Zalando, Delivery Hero, Revolut (barred), Acer, ASUS (only RMA service centres
found), Flipkart, Swiggy, Eternal, iFood, East Money, Meituan, PDD, Xiaohongshu, Sea, IFS, Glovo, Ualá, BharatPe,
Bending Spoons, Nexthink, Mercado Libre, ByteDance, Baidu, Moon Active, Mambu (done in wave 8), Kakao, Naver.
