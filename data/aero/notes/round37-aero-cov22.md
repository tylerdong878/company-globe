# aero_cov22 (wave 37) notes

Run 12:03-12:16 UTC (resumed after the usage reset; stopped early on the coordinator's wrap-up). Slice: Asia, Latin America, Middle
East, smaller European countries. All pages through tools/t.py (robots-aware), read 2026-12-22. Scripts in work/ (screen.py, mg.py
multi-grep, wkl.py any-language Wikipedia infobox at 3.2 s spacing, gsi.py Japan GSI geocoder, make*.py write records).
Web searches used: 0. Wikipedia: about 25 requests, no 429s. dl/ holds only the robots.txt cache (no raw page downloads saved).

## Outcome
- raw.jsonl: NextVision Stabilized Systems, Huneed Technologies, Nippon Avionics, EDePro, OGMA, plus VMZ Sopot and Avioane Craiova
  only if their city coordinates came back in time (see final reply; otherwise they are rejected.tsv leads with all facts).
- rejected.tsv: Insta Group, Systematic, Space Norway, Magnaghi Aeronautica, STM, OMA, AMZ-Kutno, Teldat (PL), FAMAE (+VMZ/ACV if
  not written).

## Records and sources
- NextVision (Ra'anana, IL): IR site "Founded in 2009 and listed on the Tel Aviv Stock Exchange in 2021", TASE:NXSN; IR contact
  "Dafna 9, Ra'anana, Israel 4366223"; IR about: "CTO & Co-Founder Boris Kipnis", "Chairman & Co-Founder Chen Golan"; main site
  "team of over 100 professionals"; products from the site menu. City pin from known_pins.
- Huneed Technologies (Incheon, KR): ko.wikipedia infobox: founded 1968-12-11, KRX 005870, HQ 87 Venture-ro, Yeonsu-gu, Incheon;
  huneed.com/about (Korean): tactical communications / C2, MANET/FANET, aircraft electrical components and avionics, Boeing F-15
  electrical/electronic systems supplier. No headcount read (notability: listed, defence/aerospace main business).
- Nippon Avionics (Yokohama, JP): avio.co.jp profile: founded 1960-04-08, TSE Standard, 1,090 consolidated staff at end of March
  2026 (the page says this includes agency staff); business page: "with defense technology at its core, three businesses"
  (information systems = defense equipment for the JSDF; micro-joining; infrared sensing). Offices page: HQ Ikonobe-cho 4475,
  Yokohama Works (registered office, Hongo 2-28-2), Shin-Yokohama Works (Ikonobe-cho 4206), branches Nagoya/Osaka/Fukuoka.
  GSI matched all three Yokohama addresses (Hongo to block 28 only). Parent NAJ Holdings (50.11%, ja.wikipedia).
- EDePro (Belgrade, RS): en.wikipedia infobox: founded 1997-02-11 (current form), Kralja Milutina 33, Belgrade, 446 employees
  (2025); solid rockets, turbojet-powered missiles, energetic materials. Only the HQ city is pinned.
- OGMA (Alverca do Ribatejo, PT): ogma.pt/en/people "With around 2,000 employees"; services: aircraft maintenance, engines and
  components, aerostructures; en.wikipedia: founded 1918-06-29, parent Embraer.

## For a human to check
- NextVision category: propulsion_systems (avionics payloads sold to drone makers) vs defense_tech.
- Nippon Avionics as defense_prime: the firm says defense technology is its core, but no revenue split was read.
- Huneed as defense_prime (follows Victek/Firstec precedent); small firm.
- OGMA: MRO is a large share of its work (also aerostructures); drop if judged MRO-mainly.
- VMZ Sopot (if written): munitions maker; only a Sopot city-centre pin, headcount from 2017 (bg.wikipedia).
- Avioane Craiova (if written): no headcount; notability rests on its AeRO-market listing and state ownership.

## Blocked / dead ends
- www.magnaghi.it is a parked page; www.magnaghiaeronautica.it robots.txt gave no answer.
- en.wikipedia "Space Norway" redirects to the Norwegian Space Agency (same-name trap).
- 404 on en.wikipedia: Nextvision, IAR (company), Intracom Defense, UTVA Aviation Industry, Eldis Pardubice, Asco Industries,
  Samel-90, BlueBird Aero Systems, CIAC, MKU Limited, Elsight; it/da/no pages for Magnaghi, Systematic, Comrod, OMA.

## Not reached
- Comrod (no new source tried), STM headcount (Turkish page), OMA headcount (company-profile PDF), AMZ-Kutno historia/kariera pages.
- Screened NEW but not opened: Intracom Defense (GR), IAR Brasov (RO), Samel-90 (BG), Utva (RS), Konstrukta-Defence (SK),
  Eldis (CZ), Meopta, Threod Systems, Marduk Technologies, Granta Autonomy, Reaktor Space Lab, Asco Industries, Wingtra,
  OQ Technology, Pale Blue, Delta V Space, Elsight, BlueBird Aero Systems, Intra Defense Technologies, Mac Jee, Desaer, Novaer,
  CIAC, Innova Space, Asio Technologies, MKU, Edisoft, Critical Software, Spin.Works, EID, Integrasys, Alen Space,
  Zero 2 Infinity, Aistech, FOSSA Systems, Apogeo Space, Aiko, Kayser Italia, Blackshape, Angel Wings, Arktis, Vestdavit.
