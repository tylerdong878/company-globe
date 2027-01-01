# Wave 19, offices_big_semi7 (2026-12-19, 07:48-07:53 UTC; deadline moved 08:14 -> 08:00 -> 07:57)

Semi only. No web searches, no geocoders. All requests went through tools/t.py (robots.txt first). Scripts are in work/.
All pins are city centres (`precision: "city"`) from known_pins.tsv. Street addresses were copied from the firms' pages.

## Records (review_semi.jsonl; checker: 0 issues)
- Texas Instruments +2 (Melaka MY, Kuala Lumpur MY). Source: ti.com manufacturing page and the TI news release of 6 Nov 2025
  (second Melaka assembly/test factory, "established operations in Kuala Lumpur"). High. TI is now at 12 of 25.
- Tokyo Electron +6 (San Jose US: TEL Technology & AI Design; Kiryat Gat IL; Bayan Lepas MY; Bengaluru IN; New Delhi IN;
  Boise US). Source: TEL group-company pages www.tel.com/about/locations/<code>.html (high; street addresses given). TEL is now at 21 of 25.

## For a human / next round
- TEL: five more sites from the same pages were dropped only because no known_pins.tsv row matched by city and region in time:
  Crawley GB (Tokyo Electron Europe HQ: Pioneer, Crawley Business Quarter, Fleming Way, RH10 9QL; tee.html),
  North Chelmsford MA (8 Technology Drive, Suite 101; tmea.html), Fremont CA (2859 Bayview Dr.; tea.html),
  Albuquerque NM (3901 Singer Blvd NE, Suite D; tea.html) and Vimercate IT (Via Energy Park 6; tee.html). Any four fill TEL to 25.
  Further offices on those pages: Springtown (Londonderry), Kuching and Kulim satellites (tmy), Alabang and Quezon City PH (tep),
  Cheonan KR (tek), Lehi US (tea).
- TI: the assembly-test page (ti.com/en-us/about-ti/worldwide-manufacturing/assembly-test) did not show a site list in its static
  HTML; a later round could read its localised copies or per-site pages for Baguio, Clark, Aguascalientes, Taipei and others.

## Blocked / dead ends
- Workday: analogdevices.wd1 and amat.wd1 robots.txt answered 503 (stayed away); kla.wd1 (site Search) and the Microchip board
  on wd5.myworkdaysite.com returned 303; renesas.wd3 (Renesas_External) returned 422.
- kla.com home page: no location links in its HTML.

## Not reached
- Renesas, Microchip, Analog Devices, Applied Materials, KLA (own location pages not found in time), Samsung, SMIC, NXP, the rest of targets.tsv.
