# Wave 50, offices_tech_a: notes

Task: more offices for tech firms we hold with only their HQ (`targets.tsv`, 126 firms). Started 11:34 UTC, finished about 11:55 UTC.

## Method
- Copied wave-49 `s.py` (no automatic redirects; every hop checked against robots.txt, the barred list and a whole-domain
  refusal memory in `refused.txt`), `mk.py` (pins from `../known_pins.tsv`, writer) and `scan.py` from
  `../offices_ai_e/prior-tools/wv49-offices_ai_d-tools/`. Added the wave 37-50 never-contact hosts to `s.py`. Tested the
  redirect code on http://grafana.com first (one hop to https, fine).
- Ran `scan.py` once in three shards (PIDs 2192, 2194, 2195, each a single copy; all finished by themselves before 11:46):
  home page, up to 7 contact/careers/about links, JSON-LD addresses, and any linked Greenhouse/Lever/Ashby/Workday board.
  Output in `scan_0..2.jsonl`. Then read leads by hand (`tools/save.py`, `wd.py`, `wdp.py`, `probe.py`).
- Pins: city centres from `known_pins.tsv`; New Castle (Delaware) and Villars-sur-Glâne from their English Wikipedia
  pages (two requests, 3 s apart). Street pins: US Census for Seismic Boston and Seattle and Paycom Grapevine
  (street-and-number matches); postcodes.io for Seismic London (postcode EC2A 1DS, so it is a postcode-centroid pin
  with precision "address").

## Sources and how reliable they were
- Firm-linked Workday boards (JD.com, Corpay, Advantech, Rappi): good, but facets name only cities. JD's board is mostly
  logistics jobs: I added only cities whose postings include corporate roles (category, account, finance, HR, product,
  localization) and left out warehouse and delivery-station cities.
- The firms' own office lists: Seismic /company/, Pine Labs /contact-location, Twilio careers ("Global offices in San
  Francisco, Bengaluru, Dublin, and São Paulo"), Hello Inc. contact page (Chinese, translated), Dream Games about page,
  Info Edge, Upstox and OfBusiness registered-office pages, Paycom contact page, PayFit careers, Kingdee careers.
- Verisign Greenhouse board, linked from verisign.com/careers/jobs/.

## For a human to check
- Corpay: Brentwood (21+5+2 postings), Lexington (14), St. Charles (8) and Richmond (7) have many postings but the
  board gives no state or country. Probably Brentwood TN, Lexington KY, St. Charles and Richmond in the US, but I could
  not confirm the states, so I left them out.
- Registered offices added as offices (Pine Labs Gurugram, Info Edge New Delhi, Upstox New Delhi, OfBusiness Ahmedabad).
  These are the firms' own registered offices in commercial buildings, not agent addresses. Drop them if registered
  offices should not count.
- Advantech: the "Linkou" facet (91 postings) is pinned at the New Taipei city centre with the address "Linkou District,
  New Taipei". I placed it in New Taipei from general knowledge of where Linkou District is, not from a source.
- Animoca Brands: the contact page lists 211 McIlwraith Street, Princes Hill VIC (a residential suburb of Melbourne).
  Not written.
- Pine Labs' Kuala Lumpur and Dubai offices belong to its subsidiaries (Pine Payment Solutions Sdn Bhd, Pine Labs Payment
  Services Provider LLC). The parent's own page lists them, which the rules allow.
- Check Point: its contact page was read before the careers page refused us (HTTP 202). The stored extract has only
  street lines (100 Oracle Parkway, 1155 6th Ave), no cities, so nothing was written.

## Blocked or refused this wave (new entries in refused.txt)
hexagon.com (403), akamai.com (403), revolut.com (403), checkpoint.com (202 on /careers/), swiggy.com (403),
capcom.co.jp (403), ztgame.com (Giant Network; near-empty page), futuholdings.com (500 on /careers), autodesk.com (403),
nykaa.com (403), kalshi.com (429). Also: metacareers.com/locations returned an almost empty page (do not retry), and
the paychex.com/careers redirect target gave no robots answer. Robots-denied home pages: www.ke.com, www.kuaishou.com,
opensea.io; www.acer.com robots.txt gave no answer.

## Not reached or left thin
- Huawei: its consumer-support contact page lists country offices by postcode and street only, with no city names.
  Working out the cities would mean guessing, so not done.
- Playtech's locations page names countries only. Unity says "45 locations" but lists none. Garmin's careers pages are
  rendered by script.
- Paychex: the /locations page lists sales branches by state only.
- I did not look for annual-report office lists (the investor sites of Foxconn, Meituan, ASUS, Casio, Sega Sammy, Nexon
  and others); a later wave could.
