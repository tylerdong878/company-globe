# Wave 15: offices for large tech firms held with few (round 3), offices_big_tech3

Checked 2026-12-18, 10:47-11:00 UTC. No web searches, no geocoders. Scripts in `work/` (`crawl.py` robots-aware
home-page crawl via tools/t.py that follows location/about/contact links and counts gazetteer city names; `fetch2.py`
page fetch that also finds Workday/Greenhouse/Lever/Ashby links; `boards.py` board probes; `wiki.py` English Wikipedia
city pins; `build.py` writes review records). Page text extracts in `dl/pages/` deleted after parsing.

## Added (review_tech.jsonl, 7 records, 81 offices; checker: 0 issues)
- Palo Alto Networks +21 from its Workday board (paloaltonetworks.wd5/panwexternalcareers, linked from
  jobs.paloaltonetworks.com). Only facets the board itself labels 'Office - <country> - <city>' with 2+ postings were used
  (Bengaluru Bagmane Tech Park 105, Tokyo 64, Petach Tikva 39, Mumbai 19, Sofia 16, ...). Reliable.
- Zebra Technologies +24 from its Workday board (zebra.wd501/Zebra_careers, linked from zebra.com careers page); on-site
  city facets with 2+ postings, 'Offsite' facets ignored. Reliable for presence; does not say which sites are factories.
- Embracer Group +14 from its own Global Locations page (embracer.com/about/global-locations/): parent suboffice Stockholm
  and the largest studios (Crystal Dynamics, Eidos Montréal, 4A Games, Flying Wild Hog, Dambuster, Milestone, Vertigo,
  Tarsier, THQ Nordic Vienna, Aspyr/Gunfire Austin, Crystal Northwest, Grimlore). Cities only, no street addresses.
- Netskope +7 from its Greenhouse board (netskope): Bengaluru 9, Taguig 9, Taipei 6, New York 5, Toronto 2, Singapore 2, Lima 2.
- vivo +6 R&D centres named on its own newsroom release (4 March 2026): Shenzhen, Nanjing, Beijing, Hangzhou, Shanghai, Xi'an.
- Tipalti +6 from its own careers page 'Where We Work': Tel Aviv (largest, 350+), Toronto, Medellín, London, Amsterdam, Tbilisi.
- Delivery Hero +3 from its own careers site: 2 on-site postings each in Dubai (talabat), Barcelona (Glovo), Budapest (foodora).
- Pins: city centres reused from `../known_pins.tsv` (from English Wikipedia city pages) or read from the city's English
  Wikipedia page (Kraków, Holtsville NY, Buffalo Grove IL, Kenosha WI, Morris Plains NJ, Bourne End, Preston, Opole,
  Greenville WI, Medellín, Needham MA, Reston VA); all `precision: "city"`.

## Borderline for a human
- Embracer: the page still lists Crystal Dynamics, Eidos Montréal, Dambuster, Flying Wild Hog and 4A Games under Embracer,
  but the same site has a 'Fellowship Entertainment spin-off' page; if that spin-off has completed, those five studio
  cities (San Mateo, Montreal, Nottingham, Warsaw/Kraków, Kyiv, Bellevue, Austin in part) may belong to the new company.
- Netskope: the Greenhouse board was not confirmed as linked from netskope.com; Greenhouse location names do not say
  on-site vs remote (New York 5 could be field sales).
- Delivery Hero: the three cities are brand (subsidiary) hubs; the careers list read was the first page only.
- Palo Alto 'Delhi' pinned at New Delhi; 'Office - USA - TX' (23) and 'Office - USA - NY' (8) name no city, left out.
- Zebra: Bentonville (3) and Flowery Branch GA (3) left out (likely customer-site/distribution roles); Greenville is
  Greenville, Wisconsin, not the gazetteer's Greenville SC.
- vivo's page names no factory cities; Xiaomi, OPPO, Transsion, Huawei, JD pages give no city lists in HTML.

## Blocked / dead ends (don't repeat)
Robots deny: cgm.com, www.mercadolibre.com, careers.bookingholdings.com, careers.paychex.com, bj.ke.com, thunis.com.
403: ir.kuaishou.com, hexagon.com, swiggy.com, capcom.co.jp, careersatcoolblue.com, goflink.com, experian.com/careers.
Script-loaded: corporate.jd.com, experianplc.com, careers.trip.com, hoyoverse.com about, ASUS about, Check Point careers.
Boards with nothing new: Epic Games, Monzo, Coinbase, Grafana (remote), Wealthsimple/Kraken (Ashby, remote), SailPoint
Workday (Local Office 1 posting each), PointClickCare Lever, Prosus Ashby. No Greenhouse/Ashby board: Grab, Bolt, miHoYo,
Tipalti, PointClickCare.

## Not reached
Chinese firms' annual reports on their IR sites (JD, Meituan, Baidu, Tencent, NetEase, Kuaishou, PDD, KE, Bilibili) - their
HTML pages give no office lists, so the IR PDFs are the next lead. Also Alibaba, Huawei R&D sites, Amadeus (jobs.amadeus.com
script-loaded), Sage, Worldline, Advantech, Acer, ASUS, Shein, Flipkart, Revolut, Swiggy, Japanese/Korean firms (LY names
countries only).

## Pin state check (after coordinator heads-up, 2026-12-18)
All US/CA/AU offices written were re-checked: every known_pins row used has a region matching the office state/province (San Mateo CA, Austin TX, Bellevue WA, Chicago IL, New York NY, Reston VA, Montreal QC, Mississauga ON, Toronto ON, Sydney NSW, Melbourne VIC, Perth WA). Greenville is from the Greenville,_Wisconsin Wikipedia page (not the gazetteer Greenville SC row); Holtsville NY, Buffalo Grove IL, Kenosha WI, Morris Plains NJ, Needham MA from their "City, State" Wikipedia pages. No rows needed fixing.
