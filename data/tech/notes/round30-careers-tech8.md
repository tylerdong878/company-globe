# careers_tech8, wave 36 (09:23-09:45 UTC, 2026-12-21)

Method: started from targets.tsv firms no earlier wave had tried (Just Eat Takeaway.com, Chargebee, CRED, OYO, Physics
Wallah, Pine Labs, Rokt, Toss, Zepto), guessed recruiting hosts for "no line" firms, and own-site job lists for "no
count" firms. work/s1.py fetched careers pages through the robots-aware tools/t.py, scanned for board markers, probed
Greenhouse/Lever/Ashby slugs and a few Workday tenants; s2-s6 saved and parsed lead pages (Phenom eager-load JSON,
Bolt's embedded postings, Teamtailor cards, Odoo's JSON-LD lists); s7-s11 probed HRMOS, Moka, Workable, Teamtailor,
Personio, Recruitee, Phenom and TalentBrew endpoints; w1.py and two inline writers wrote the lines. All reads
2026-12-21. Web searches: 0. Wikipedia: 1 request (Sunderland coordinates, no 429). Raw pages (dl/pages) deleted.

## Results
- careers.jsonl: 17 lines.
  - New lines with counts (firm had no line): Just Eat Takeaway.com (Phenom site careers.justeattakeaway.com,
    totalHits 124), Odoo (own Odoo Recruitment site odoo.com/jobs?all_countries=1, 186 unique postings over 17 pages),
    Casio (HRMOS casio, 21, linked from casio.co.jp/saiyou), Sharp (HRMOS sharp, 90, linked from
    corporate.jp.sharp/recruit).
  - Count added to firms with a link-only line (existing fields repeated): Bolt (135 postings embedded in
    bolt.eu/en/careers/positions/), TradingView (Teamtailor tradingview, 25, linked from tradingview.com/careers),
    Jack Henry & Associates (Radancy TalentBrew careers.jackhenry.com/search-jobs, 87; earlier line said Avature).
  - New link-only lines: Toss, Trip.com Group (Moka boards linked), Shein (careers.shein.com), Hikvision, Xiaomi
    (hr.xiaomi.com), JD.com (zhaopin.jd.com), OPPO (careers.oppo.com), Bilibili (jobs.bilibili.com), Chargebee, Pine Labs.
- review.jsonl: 3 records, 16 offices. Just Eat Takeaway.com +London +Berlin +Wrocław +Enschede +Toronto +Bristol
  +Sunderland +Brussels; Bolt +Kyiv +Tbilisi +Prague +Stockholm +Bangkok +Vilnius +Bratislava; TradingView +Limassol.
  Checker: 0 issues.
- rejected.tsv: 30 rows.

## Sources and reliability
- Phenom (JET): the search-results page's eagerLoadRefineSearch JSON states totalHits and city/country facets;
  paging with ?from=N&s=1 gave 115 unique postings (order shifts between pages), used for titles/jobs_early only.
- Bolt: the positions page embeds all 135 postings (id, roleTitle, team, locations); its ?page=N links return the same set.
- Odoo: each posting card prints the office street address; jobs_by_city maps address to city (all 186 matched).
- HRMOS: the board page states 'N件'; Japan experienced-hire boards only (no new-grad or overseas roles).
- TalentBrew (Jack Henry): data-total-results and facet inputs (data-count) on /search-jobs.

## For a human
- JET offices come from the Phenom city facet (no remote flag); titles checked per city. Edmonton (2) and field-sales
  towns (Cork, Canterbury, Blackpool, Liverpool, 1 each) left out. Sunderland's roles are customer-service/tech ops.
- Bolt: Washington (3; fleet mechanics, fleet operations assistant) not added; 2-posting cities (Amsterdam, Lisbon,
  Baku, Madrid) not added. All new Bolt offices are local-operations/sales hubs, not engineering.
- TradingView jobs_by_city keeps 'Germany' (1) as given on a card; Limassol office added from 15 postings.
- Odoo already lists 16 offices (over the 15 cap for firms under 10,000 staff), so Tangerang (16 postings at
  'Biomedical Campus, Knowledge Tower LT.6 ... Jalan Damai Foresta, 15345 Sampora, Cisauk, Tangerang BT, Indonesia')
  and Gold Coast (4, '169 Varsity Parade, Varsity Lakes, 4227 Gold Coast QLD, Australia') were not added.
- Chinese link-only lines (Xiaomi, JD, OPPO, Bilibili) use recruiting hosts on the firms' own domains that were not
  seen linked from the homepage (homepages are script-rendered); titles confirm they are recruiting sites.
- Casio/Sharp jobs_early left null (Japanese titles; the English early-careers regex does not apply).
- Capcom: HRMOS board capcom (96) not used: capcom.co.jp answers 403 and only 32 of 96 cards name Capcom.
- Sega Sammy: HRMOS 'segasammy' has 1 posting; 'sega' (44) is the subsidiary Sega Corporation. No count written.
- PDD Holdings: careers.pddglobalhr.com redirects to a campus page on a non-pddholdings domain; not written.
- Jack Henry's city facet counts a multi-location posting in each city, and 25 postings are marked Remote.

## Blocked / dead ends (new)
- Robots-barred or no answer: epic.avature.net (/Careers/SearchJobs), hr.vivo.com (no answer), job.zte.com.cn (no
  answer), careers.topicus.com (no answer), careers.highspot.com, jobs.visma.com (via visma.teamtailor.com),
  *.jobs.personio.de (robots bars /xml). Recruitee answered 429 to 5 slugs (don't retry this wave).
- Moka API (app.mokahr.com) returns encrypted data with a 'necromancer' key: not decoded (Trip.com, Giant Network).
- Dayforce candidate portal (Software AG) loads jobs by API behind reCAPTCHA; no count.
- Workable accounts exist with 0 jobs for most fintech/Indian slugs tried (tabby, talabat, glovo, nexthink, rapyd,
  highspot, whatnot, tradeshift, flutterwave, uala, deel, sharechat, upstox, nykaa, cars24, bharatpe, phonepe, toss...).
- Workday 422/401: akamai.wd1 (akamai_careers, External), unity.wd5 External, supermicro.wd5, wayfair.wd1 (401).
  autodesk.wd1 'Ext' answers with total 3 (not the main board).
- TalentBrew /search-jobs (and /en/search-jobs) on the careers hosts of all 91 "no count" targets: no data-total-results hit (68 answered 404).
- Apple: jobs.apple.com search shows a US-only totalRecords (4803); no global total, not written.

## Not reached
- Chinese own recruiting APIs (JD, Xiaomi, OPPO, Bilibili, Hikvision, Kuaishou, Meituan, ByteDance, Alibaba).
- Teamtailor/Workable/Recruitee boards for Indian and Gulf firms (Tabby, Talabat, PhonePe, Zepto, CRED) beyond slugs
  tried; Toss's script-loaded job list; Comarch's paginated list (no total); Cegid's DigitalRecruiters list.
