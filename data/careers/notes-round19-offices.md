# Quant offices for HQ-only firms, wave 9b (2026-12-15): notes

## Method
- `tools/scan.py`: for each of the 250 targets with a website (188), fetch the homepage through `t.get` (robots.txt first), follow up to 4 same-site links whose URL or text says contact/locations/offices/about, and list mentions of ~170 city names (English and Chinese) that are not already an office. Snippets in `work/scan.jsonl`. Pages parsed in memory; nothing saved but the snippets.
- Each candidate city was then read by hand from the snippet; only cities the firm's own page names as an office (address, "offices in", contact block) were added. City-centre pins from the city's English Wikipedia page (`t.wiki`), `precision: "city"`, street address kept in `address` where given.
- `tools/scan2.py`: second pass on the same 188 sites trying fixed paths (/contact, /contact-us, /locations, /offices, /about-us, /about) not already read. It found nothing new (most were 404).
- `tools/scan3.py`: re-read the Chinese-language firms' pages for address lines (地址/办公/总部/落户) naming any Chinese or overseas city; it confirmed the Chinese adds and found nothing new.
- `tools/assemble.py` builds `review.jsonl` (pins via `t.wiki`); `tools/rejected.py` builds `rejected.tsv`. Snippets in `work/`.
- Background processes: scan.py (PID 8004) and scan2.py (PID 8834), each launched once; both exited by themselves.

## Output
- `review.jsonl`: 12 firms, 23 offices added, all `precision: "city"` (city centres from English Wikipedia). `check.py ... quant`: 0 issues.
  - QI Cap Investments: Mumbai, Bengaluru, Gandhinagar (GIFT City), Singapore, Dubai (homepage "Presence" list).
  - QCP Capital: New York, Abu Dhabi, Tokyo, Kuala Lumpur, Ho Chi Minh City, Belfast (About page: "a global team of over 150 across ...").
  - One River Asset Management: Santa Barbara, Zurich (contact page "OTHER OFFICES").
  - Yanfu Investments: Beijing (2026, "正式落户北京", Shanghai and Beijing offices).
  - Zhicheng Zhuoyuan Investment: Kunming, Shanghai (contact page addresses).
  - Parigain (Juncheng): Shenzhen; Hanrong: Shenzhen; Sunny Capital (Shangyi): Shanghai; Egret Quant (Bailu): Shanghai; Berkeley Brothers (Boxiong): Changsha (all from contact/footer addresses, street address kept).
  - Uranus Research: Shanghai (timeline "2021 启动上海总部"); Diametric Capital: New York ("offices in Boston and New York").
- `rejected.tsv`: 238 firms. 103 sites read with no second office named; 63 have no website in our data; 48 sites' robots.txt gave no answer (status 0: mostly Chinese hosts unreachable from here), so they were left alone; OSTC and DUNN bar our user agents; 3 homepages returned 202 with no content; the rest have specific reasons.

## Sources and reliability
- Firms' own homepages, contact and about pages: primary and reliable for current offices, but Chinese timelines ("落户", "启动上海总部") are dated statements, not addresses.
- English Wikipedia city pages for pins (`<span class="geo">`). GIFT City's page has no coordinates, so QI Cap's GIFT City office is pinned at Gandhinagar's centre with address "GIFT City".
- Greenhouse board `blackedgecapital` (linked from BlackEdge's site): 2 postings, both Chicago, so nothing added.

## Borderline calls for a human
- **QCP Capital:** "a global team ... across New York, Abu Dhabi, Tokyo, Kuala Lumpur, Ho Chi Minh City, and Belfast" names where staff sit, not formally "offices". Added all six.
- **QI Cap:** the homepage word is "Presence"; added as offices.
- **Uranus Research:** the timeline says a Shanghai headquarters was launched in 2021; we keep Chengdu (the registered manager's city) as HQ and add Shanghai. The HQ may belong in Shanghai.
- **Hanrong:** legal name is 深圳翰荣 (Shenzhen) and the footer lists Shanghai first; our HQ is Shanghai. Shenzhen added as an office; HQ choice worth a look.
- **Starvast (Xingkuo)** and **Yongyutianze:** their homepages name Qingdao entities (星阔（青岛）, 青岛永誉天泽) while our HQs are Beijing and Shanghai. No address given, nothing changed.
- **Not added, worth a human look:** Man AHL (Man Group's office list is the parent's; "Man AHL Trading Centre in Hong Kong" appears only in history), Allianz GI Systematic Equity and Robeco QI (divisions: parent offices only), Luoshu ("activities cover Shanghai, Hong Kong and Paris"; contact page gives only Shanghai), TTG Capital (parent Tower Trading Group's Chelmsford/Brentwood/Dublin offices in a timeline), Saichild (group footer lists Korea, Singapore, Hong Kong, Malaysia), Wuya (a 2020 Qingdao entity).

## Not reached
- The 63 targets with no website in our data (mostly Chinese private funds).
- Job boards beyond those linked in the pages read (round 9's careers agent covered boards; NFA BASIC not used, as told).
- The 103 sites read with nothing found: the scan followed at most 10 links per site, so offices named only on deeper pages or in script-rendered content would be missed.
