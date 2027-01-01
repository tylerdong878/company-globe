# Tech offices for HQ-only companies (wave 8, tech_offices)

Checked 2026-12-14. Output: `review.jsonl` (35 firms, `add_offices` only), `rejected.tsv`, this file. Scripts in
`tools/`: `scan.py` (homepage link discovery for /locations, /offices, /contact pages + guessed paths, gazetteer city
scan, targeted Greenhouse/Lever/Ashby/Workday probes), `build.py` (writes review lines), `dec1.py`/`dec2.py` (the
office choices, with reasons), `fix.py` (four pins fetched again). Extracted page text (not raw HTML) is in
`out/pages/`, scan results in `out/scan1.json`, `out/scan2.json`, `out/nokia.json`.

## Sources and reliability

- **Firms' own office, contact and careers-location pages** (best source this round): Apple careers locations,
  Ubisoft careers locations, Spotify (lifeatspotify.com), Booking.com careers locations ("main hubs" sentence), Nexi
  group-locations, Nokia careers country pages, Epic contact, Zendesk contact, Palo Alto Networks about-us/locations,
  Dynatrace careers/locations, Alibaba global-location, Konami location, Wise office pages (wise.jobs), Cvent,
  Docusign, Nutanix global-offices, Tyler locations, GoDaddy careers locations, Kaseya, Icertis, HiBob, Mews, Mambu,
  Rapyd, Arctic Wolf, Dayforce, REA careers locations, Whatnot careers, Interactive Brokers contact pages, Veeam
  careers locations, Bolt careers. Many give street addresses, kept in `address`.
- **Job boards:** Workday facets for Sony (sonyglobal, 131 postings), FICO (76) and Zendesk (139, used only to order
  Zendesk's offices); Lever for Lalamove (134). 2+ on-site postings per city.
- **Pins:** all `precision: "city"`. Cities already in the repo's datasets reuse those Wikipedia city pins; new ones
  come from the city's English Wikipedia page (`wgCoordinates`). No geocoder used.

## Borderline calls for a human

- **Lists without office types** (Spotify 28 cities, Nutanix ~50, Tyler ~40, Palo Alto ~77, Ubisoft ~40, Nexi ~30):
  I picked within the cap (15, or 25 for 10,000+ staff) by judgement, engineering sites first where known; the
  reason field names what was left out. Palo Alto: only the three offices the page describes (Singapore APAC HQ,
  Amsterdam, Tel Aviv R&D).
- **Sony:** offices of Sony group companies from its global Workday board; Pencoed (manufacturing), Dalian and
  Shenzhen left out as likely plants.
- **Konami:** Osaka and Kobe were matched on the location page without their full context lines.
- **HiBob:** Berlin, Lisbon, Zagreb and Toronto are named on the contact page, but only the start of the "offices in"
  sentence was read in full.
- **Docusign** lists Cairo; **Cvent** lists Frankfurt and München as "Remote" (not added).
- **Wealthsimple** calls its Calgary, Vancouver, NYC and San Francisco hubs "coworking spaces": not added.
- **Highspot:** highspot.com/careers now redirects to seismic.com/careers; it may have merged into Seismic. Check
  whether the record should stay.
- **GoodLeap:** its contact page gives a Roseville (California) address; our HQ is San Francisco. Not changed.
- **Lalamove's** board includes ops and city-launch roles; all listed cities have 2+ on-site postings.
- **Overlap:** the parallel `tech_careers` agent also adds board offices for all 260 tech firms; the merge should
  de-duplicate cities that appear in both review files.

## Blocked or empty

sap.com (robots.txt disallows the office page), deliveryhero.com, revolut.com, adp.com, globalpayments.com (403),
checkpoint.com contact (202 bot challenge), jobs.twilio.com (robots disallow), careers.sea.com and acer.com (robots
unreachable), ifs.com (429). Script-rendered or no office list: Amadeus, Arista, Dell (Oracle candidate site),
Dassault, Infor, Visma, Worldline, Klarna, Zalando, LY Corp, Huawei, Meta, Prosus, Circle, Vinted, Glovo, Nexthink,
Instacart, Cloud Software Group, Bending Spoons, Allegro. Workday site guesses returned 422 for Dell, Akamai, Nutanix,
Ericsson, Tyler, Paychex, Cvent, Infor, Global Payments, Docusign, Cloud Software Group, Dassault and Nokia; Autodesk's
"Ext" site has only 3 postings. Greenhouse/Lever/Ashby slug guesses mostly 404 (see `out/scan1.json`).

## Not reached

Chinese and Indian firms (JD, Huawei, ZTE, Xiaomi, OPPO, vivo, Transsion, Kuaishou, Meituan, PDD, TME, DiDi,
Xiaohongshu, East Money, Futu, Flipkart, Swiggy, Eternal, Nykaa, CARS24, BharatPe, Dream Sports, Zerodha), Japanese
and Korean firms other than Konami (Nintendo, Sega Sammy, Nexon, Capcom, Naver, Kakao), and Uber, ServiceNow,
Shopify, Meta, Dell, Akamai, Autodesk, Fortinet, SAP, Ericsson, Delivery Hero, Zalando, Revolut, Check Point, Klarna,
Carvana, Paychex, Roper, Constellation, ADP, Global Payments, Circle, Twilio, Instacart, GitHub, LinkedIn, SAS, IFS,
Getir, Glovo, Vinted, Deel, Kraken, 1Password, Dream Games, Ualá, iFood, Rappi, Canva, Bending Spoons, Cohesity,
Cloud Software Group. Zalando's software-engineering page names Bucharest; not added without context. REA's
"REA Cyber City" (probably Gurugram) not added.
