# Wave 51, offices_tech_b: notes

Task: more offices for tech firms held with only their HQ (`targets.tsv`). Started 12:18 UTC (22 minutes to the deadline).

## Method
- `work/b.py`: for each firm, fetches its careers page with `tools/t.py` (robots per RFC 9309, barred list, no automatic
  redirects; each hop is checked against the barred list and a whole-domain refusal memory in `work/refused.txt`),
  pulls any Greenhouse/Lever/Ashby/Workday board linked from that page, and reads the board's location counts.
  Redirect code tested once on http://grafana.com first. Two runs in the background (PIDs 1622 and 1624, one copy each).
- Only boards linked from the firm's own careers page are used; a city needs 2+ on-site postings.
- Then read firms' own office and group-company pages by hand (`work/lk.py` link finder, `work/sn.py` snippet grep,
  short inline scripts). Records written with `work/w.py`. Both background runs (PIDs 1622, 1624) and a restart of the
  last six firms (after a format bug in the Workday-link parser) ended by themselves; none left running.
- Finished 12:29 UTC. `python ../check.py review.jsonl tech`: 0 issues (7 records, 54 added offices).

## Records (review.jsonl)
- DraftKings (+11): careers location pages (US: Las Vegas, New York, Hoboken, Atlantic City, Houston; Sofia, Plovdiv,
  Dublin, Tel Aviv, Kyiv, London).
- Foxconn (+7): "Global Footprint" page (Shenzhen Longhua, Zhengzhou, Chengdu, Yantai, Kaohsiung, Ciudad Juárez, Bac Giang).
- Sega Sammy Holdings (+14): "Group Companies List (Overseas)" page with addresses (Irvine, Las Vegas, Montreal,
  Toronto, London, Horsham, Farnham, Espoo, Barcelona, Stockholm, İzmir, Sofia, Eindhoven, Tallinn).
- Casio (+14): "CASIO Group" page with addresses (factories at Higashine, Zhongshan, Dongguan, Shaoguan, Nakhon
  Ratchasima; then Shenzhen, Shanghai, Guangzhou, Norderstedt, Jersey City, Hong Kong, Taipei, New Delhi, Singapore).
- Nemetschek (+5): About-us Locations section (Pasadena, Hyderabad, Navi Mumbai, Riyadh, Singapore).
- DATEV (+2): contact page (Berlin capital-city office, Brussels EU office).
- Alteryx (+1): linked Workday board, "Bangalore, India" facet with 8 postings.

## Sources and how reliable they were
- Firms' own group/location pages (Sega Sammy, Casio, Foxconn, Nemetschek, DraftKings, DATEV): good; they give company
  names and street addresses. Foxconn's data sits in the page's embedded JSON payload, not the visible text.
- Linked job boards: mostly useless for this list. Grafana, Netlify, Hopper, Wealthsimple are remote-first boards.
- Pins: city centres from `../known_pins.tsv`; Wikipedia pages for Atlantic City, Bắc Giang, Horsham, Higashine,
  Shaoguan, Norderstedt (one request each, 3 s apart, no 429s). postcodes.io for Sega Europe (W4 5AN) and Two Point
  Studios (GU9 7UG): postcode centroids marked precision "address" as wave 50 did. RH12 1JW (Creative Assembly) gave 404,
  so Horsham is a city-centre pin.

## For a human to check
- Sega Sammy, Casio and Foxconn offices are group subsidiaries listed on the parent's own page (the TASK allows this).
  Sega Sammy's list includes acquired brands (Rovio, Stakelogic, Coolbet/Vincent Group, GAN). Drop any that should not
  count as Sega Sammy offices.
- Postcode-centroid pins (London W4 5AN, Farnham GU9 7UG) are marked precision "address" though they are not
  street-and-number matches; change to "city" if preferred.
- Bac Giang: region set to "Bac Giang"; Vietnam merged Bắc Giang province into Bắc Ninh in 2025, so the region may
  need updating.
- Casio Thailand's factory is in Chok Chai district; pinned at the Nakhon Ratchasima city centre with the address kept.
  Casio Shaoguan's factory is in Wengyuan County; pinned at the Shaoguan city centre.
- DATEV's Berlin and Brussels offices are public-policy offices (the firm's own contact page lists them).
- Nemetschek's Riyadh office address says "13714 Ad Diriyah"; I used the page's own name "Riyadh Office" and the
  Riyadh centre pin.
- Foxconn sites whose city the page does not name (Wisconsin park, Ohio factory, Czech, Slovak, Hungarian, Indian,
  Baja California, Malaysian, Australian, Funing in Vietnam) were left out; a human who knows the cities could add them.
- Wealthsimple's hubs in Calgary, Vancouver, NYC and San Francisco are coworking spaces by its own description, so left
  out. Nemetschek Bengaluru (IndiQube building) left out as serviced office.

## Blocked or refused
- None this run (refusal memory empty). amadeus.com/en answered a 1 KB page; I did not contact it again and wrote nothing.

## Not reached
- Annual-report office lists on investor sites (Meituan, ASUS, Lufax, Kuaishou and others) not read: no time.
- Nexon's about page is script-rendered (no data in the HTML). M3, ASUS, Software AG, Edenred, Unity, Carvana, Naver:
  no office list found in the pages read.
- Not tried: Huawei, Meituan, OPPO, Lufax, Kuaishou, Dahua (barred), Paychex, Shein, M3 group pages, Amadeus, Acer,
  Hundsun, Bilibili, Eternal, PagBank, Playtech, Naver affiliates, East Money, Hithink, Kanzhun, Garmin, Kakao, and most
  of the smaller firms after row 50 of targets.tsv.
