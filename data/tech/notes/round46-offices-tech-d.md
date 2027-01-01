# wv53 offices_tech_d notes

Started 19:23 UTC (deadline 20:10 UTC). Fetching only through tools/t.py get(); work/f.py follows redirects by hand,
sending every hop back through t.get (bars, refusal memory, robots). Scratch scripts and page texts are in work/.

## Written (review.jsonl)
- Paychex (+10): own "Paychex Office Locations" page (www.paychex.com/locations) features ten cities beside the
  Rochester HQ; each city page gives a street address (text and JSON-LD). Nine US Census street-and-number pins; Tempe
  matched a different street (N Desert Cove Dr), so it is a city-centre pin from ../known_pins.tsv.
- Unity Technologies (+14): Workday board unitytech.wd1.myworkdayjobs.com/Unity, linked from unity.com/careers/positions
  (106 postings): Mountain View 32, New York 26, Montreal 15, Bellevue 12, Tel Aviv 6, Beijing 5, Brighton 5,
  Bengaluru 4, Copenhagen 4, London 4, Shanghai 4, Vilnius 4, Toronto 3, Singapore 2 (San Francisco HQ 25, held).
  One-posting cities (Helsinki, Stratford-upon-Avon, Tokyo) and "Remote, ..." locations left out.
- Edenred (+15): Workday board wd3.myworkdaysite.com/recruiting/edenpeople/Edenred_Careers, linked as "All our job
  offers" from edenred.com (287 postings): Mexico City 32, Montrouge 26, Sao Paulo 26, Milan 23, Kleinostheim 20,
  Frankfurt 18, Campo Bom 17, Porto Alegre 12, Swindon 11, Munich 8, Brussels 7, Taipei 7, London (Paddington, PPS) 7,
  Dubai 6, Athens 5 (Issy-les-Moulineaux HQ 23, held). Cap reached; Istanbul 4, Guarulhos 4, Tokyo 3, Warsaw 3,
  Buenos Aires 2, Belem 2 left out; "Romania - Edenred Digital Center" (17) names no city.
- Checker: `python ../check.py review.jsonl tech` -> 0 issues (3 records, 39 added offices).

## Sources and how reliable they were
- Workday location facets on boards linked from the firm's own site (Unity, Edenred): good and fast. Cloud Software
  Group's board was not usable: nearly every posting lists dozens of state "Home Office" locations at once, so city
  counts say nothing about on-site work.
- Paychex's own locations pages: good (street address in text and JSON-LD on each city page).
- Greenhouse/Lever/Ashby slug probes (work/bp.py, two rounds, ~60 slugs): mostly 404 or remote-only boards; no new
  offices (Carvana's board is dominated by reconditioning/logistics sites; Kraken, Chainguard, Webflow, JumpCloud,
  Consensys remote; Karrot, Groww, Polymarket, Sorare HQ-only).
- Chinese firms' own sites (Hundsun, Hithink, DiDi, Meituan, Bilibili, Shein careers, Kakao careers) are script shells
  with no data in the HTML; East Money and Lufax give only the HQ address; OPPO and Huawei pages name no sites.
- Annual reports: not usable this run. tools/t.py's get() decodes every body as UTF-8 text, so PDF annual reports
  (Huawei, Lufax, Garmin, Meituan...) cannot be parsed with pdftotext, and I wrote no separate binary fetcher.
  If a later wave should read annual-report PDFs, t.py needs a binary mode.
- Pins: ../known_pins.tsv city centres; English Wikipedia for Montrouge, Kleinostheim, Campo Bom (3 requests, 3 s
  apart, no 429). US Census geocoder for Paychex (9 street-and-number matches, 1 miss).

## For a human to check
- Edenred: Kleinostheim is probably the UTA Edenred (fleet/mobility unit) site, London Paddington is tagged "PPS" (an
  Edenred payments unit), and Campo Bom/Porto Alegre are likely Edenred Brazil units (my reading, not checked). All are listed as locations on Edenred's own
  group board, so I used them; drop them if subsidiary sites should not count. Montrouge has as many postings as the
  held Issy-les-Moulineaux HQ; a human may want to check which is the current head office.
- Unity: Beijing and Shanghai postings may belong to Unity China (a separate joint venture); they are on Unity's own
  board, so kept.
- Paychex: the ten cities are the ones featured on the locations index page; Paychex has many more branch offices
  (the per-state pages list them). Tempe is a city-centre pin (geocoder matched N Desert Cove Dr, not N Desert Dr).
- Qihoo 360: its overseas R&D page lists a Sunnyvale CA centre (111 W Evelyn Ave Suite 206) and a Taiwan centre, but
  the page carries no date (and 360 has been on the US Entity List since 2020), so nothing was written.

## Blocked or refused (refused_hosts.txt)
- zhipin.com (ir.zhipin.com, HTTP 403, Kanzhun), kuaishou.com (ir.kuaishou.com, HTTP 403), huawei.com
  (e.huawei.com/en/branch-office-query, HTTP 403 at 19:41 UTC; earlier www.huawei.com pages had answered 200).
- Barred: www.ga-me.com redirects to www.ztgame.com (barred), so Giant Network was not read.

## Not reached
- Annual-report office lists (PDF) for Meituan, ASUS, Lufax, Kuaishou, Kakao, Garmin, Hundsun, East Money, Kanzhun,
  Huawei, OPPO, Shein, KE, PDD: not readable through t.get (see above); KE, PDD and Bilibili IR hosts are barred.
- Not tried: Amadeus (refused a prior wave), PagBank, Naver beyond prior notes, Physics Wallah (offline centres are
  learning centres, not offices), Toss, Bitso (careers 404 in wave 51), OYO, Dream Sports, ShareChat, MPL, VerSe,
  BharatPe, Loft, Ualá, CloudWalk careers pages (only board-slug guesses, all 404), Shopify, TOTVS.
- Stopped new requests at 19:42 UTC.
