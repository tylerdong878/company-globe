# wv68 offices_hq_only: notes

Task: add offices to HQ-only firms (medtech, auto, consulting). All fetches through tools/t.py get(). No web searches used.

## Sources (all firms' own pages, read 2026-12-31)
- Zimmer Biomet: /en/about-us/contact-us.html (International Offices + North America). Reliable, full street addresses.
- Insulet: /about-insulet/locations (names countries only; Johor Bahru plant is the only non-HQ city named).
- Getinge: /int/contact/find-manufacturing/ (only the United States tab is in the HTML; other country tabs load by script).
- Abbott: /en-us/global-locations-contacts/<country> pages (China page 404).
- Coloplast, Demant, Dexcom contact pages give the HQ only: nothing added.

## Coordinates
- US street pins: US Census geocoder (street-and-number match). Census spells Getinge's Wayne and Merrimack streets
  "Barbour Pond Dr" and "Continental Blvd" where the page says Road and Drive (same number and street name; a human may
  prefer city pins for those two).
- Everything else: city centres from ../known_pins.tsv, street address kept in `address`.

## Borderline calls
- Zimmer Biomet Hanoi is a Regus coworking suite: left out (coworking gets no street pin; I left it out entirely).
- Zimmer Biomet's Zhejiang plant (No. 980 Shenli Road, 321000) names no city: left out.
- Abbott: one pin per city; the Indian plants (Baddi, Goa, Jhagadia) and the Irish plants (Donegal Town, Sligo) not added
  (cap 15 with employees null in our record; no Donegal/Sligo pins on hand).
- Caps: all our medtech/auto/consulting records have employees null, so the cap is 15 non-HQ offices.

- Smith & Nephew: country contact pages (China, Japan, Germany, India, Australia, Canada, France, Switzerland, Singapore);
  the United States country page redirects to page-not-found. Aarau plant (Schachenallee 29, 5000 Aarau) not added: no
  pin on hand (geo.admin.ch could street-match it next time).

## Auto
- Komatsu (known_auto employees 67,279, so cap 50; I added 15): own Global locations page lists every subsidiary with
  address and operations. Picked regional HQs, development centres and main plants; left out the Russian subsidiaries
  (sanctions rule), finance/leasing arms, the Dubai JAFZA PO-box site, and sites with no known pin (Vilvoorde, Birtley,
  Umeå, Este, Oragadam). Borderline for a human: Komatsu has a Japanese defense line (ammunition; formerly light
  armoured vehicles). If the project counts that as a military-vehicle line, the plants (Milwaukee, Suzano, Changzhou,
  Jining, Chonburi, Jakarta) would have to go under the offices-only rule; none of them is a defense site.
- Bridgestone (employees 115,716, cap 50; I added 9): own Locations pages. Regional head offices Zaventem and Singapore;
  technology centers Yokohama, Rome, Wuxi, Pathum Thani; tire plants Bilbao, Poznań, Bari. Proving grounds listed on the
  R&D page (Tochigi, Hokkaido, Fort Stockton, Columbiana, Acuña, Aprilia, Ayutthaya, Karawang, Yixing...) never pinned.
  Bridgestone Americas' page names only "Tennessee": not added.
- Lear, Magna, Michelin contact pages: HQ or form only. Deere redirected (not followed). Honda, Pirelli, BYD homepages
  showed no locations link.

## Consulting
- WSP Global: own Our Offices page ("Showing 538 office(s)" with addresses); 15 large cities picked (cap 15). The UK
  London entries and New York state entries did not parse cleanly and were skipped.
- Tetra Tech (/locations/ renders by script), Roland Berger (/en/locations and /en/contact render offices by script;
  /en/locations/germany/start is 404), NTT DATA (contact page gives Tokyo head office only): nothing added.

## Refusals
- None. No host answered 403/429/401/406/451, a bot check or a near-empty page. No refused_hosts.txt entries.

## Not reached
- Medtech: Teleflex (homepage body is small; no locations link seen), Dexcom, Sonova, Demant, Coloplast (contact pages
  HQ only; try annual-report site lists), Cochlear (homepage guess 404), Solventum (contact page gives only a "Mailing address" at 1750 Yankee Doodle Road, Eagan, not called an office: not added),
  Getinge's non-US manufacturing tabs (script-loaded), Abbott's other country pages and its Donegal Town/Sligo plants.
- Auto: Honda, Hyundai, Kia, BYD, Magna, Lear, Michelin, Pirelli, Volvo Cars, Deere; Bridgestone's Americas/Asia/Japan
  tire-plant pages and more Komatsu sites (cap 50).
- Consulting: Roland Berger, Tetra Tech, NTT DATA, CGI and Bain (already hold 12 and 26 offices).
- rejected.tsv has the header only: no candidate firm was checked and left out (this was an offices task).
