# aero_cov36 (wave 52) notes

Run from 12:43 UTC (by `date -u`) to about 12:51. Every web request went through tools/t.py's get() (barred_hosts.txt check,
robots.txt per RFC 9309, no automatic redirects, refusal memory). Scratch scripts are in work/ (w1.py, w2.py, w3.py, cat.py);
none downloads files to disk. No background processes. Web searches used: 0.

## Progress log
- 12:43 Read BRIEF (incl. wave 52 additions), TASK and prior-notes-wave51. Screened the wave 51 "Not reached" leads against
  known_aero.tsv and every prior rejected/output file: none held.
- 12:44 Wikipedia infoboxes and own sites for Conair Group, KF Aerospace, 3D Robotics, Flirtey, Mission Control Space Services,
  NordSpace, Eycore. All left out (operator, MRO-only, defunct, floor headcount, no stated headcount/funding).
- 12:45 Wikipedia national category pages (Poland, Canada, South Korea, Japan, Turkey, Australia, Czech Republic, Finland, Spain,
  Italy, Romania, Norway, Germany, India, Brazil, Switzerland) screened by normalised name against known_aero.tsv and prior files.
- 12:46 Nurol Teknoloji, Maskpol, Fleet Canada, CMC Electronics, SeAH Aerospace & Defense checked: left out (see rejected.tsv).
- 12:47 Written: Jelcz (PGZ military truck maker; own site for HQ address; Wikipedia for 600 employees (2021), founded 1952, owner).
- 12:49 Written: ATR (Airbus/Leonardo regional turboprop JV; not in known_aero.tsv under any alias). Own who-we-are page for HQ and
  the site network; Miami Springs address geocoded with the US Census geocoder (street match); others city pins from known_pins.tsv.
- 12:50 Diehl Aerospace screened (diehl.com robots bars us per prior waves): rejected. Tatra (CSG 65%), Santa Barbara Sistemas
  (GDELS) and Kongsberg Defence & Aerospace (Kongsberg Gruppen unit) rejected as units of held parents. Wrapped up 12:51.

## Records
- raw.jsonl: 2 (ATR, Jelcz). check_raw_aero.py: 0 issues.
- rejected.tsv: 16 (Conair Group, KF Aerospace, Flirtey, 3D Robotics, Mission Control Space Services, NordSpace, Eycore,
  Nurol Teknoloji, Maskpol, Fleet Canada, CMC Electronics, SeAH Aerospace & Defense, Diehl Aerospace, Tatra, Santa Barbara
  Sistemas, Kongsberg Defence & Aerospace).
- No review.jsonl.

## Sources and reliability
- www.atr-aircraft.com/about-us/who-we-are/ (own site, high): HQ 1 Allee Pierre Nadot, 31712 Blagnac; commercial offices, customer
  service centres, regional customer support offices and training centres; "Since 1981"; joint partnership of Airbus and Leonardo.
- en.wikipedia.org/wiki/ATR_(aircraft_manufacturer) (medium): founded 1981, products, employees ">1,300 (2017)" (a floor, so
  employees left null), Airbus 50% / Leonardo 50%.
- geocoding.geo.census.gov (high): 4355 NW 36th St, Miami Springs, FL 33166 matched to street number.
- jelcz.com.pl home and /kontakt/ (own site, high): Jelcz sp. z o.o., ul. Inzynierska 3, 55-221 Jelcz-Laskowice, KRS 0000015446.
- en.wikipedia.org/wiki/Jelcz (medium): founded 1952, 600 employees (2021, given in the infobox without a citation), part of PGZ since
  2013, sole owner Huta Stalowa Wola since 2012, Langusta and Homar-K chassis. City pin from en Wikipedia's Jelcz-Laskowice page.

## For a human to check
- ATR: employees null (only a floor, ">1,300 (2017)"). Parent left null following the ArianeGroup/MBDA 50-50 JV precedent in
  known_aero.tsv; a human may prefer "Airbus; Leonardo". Left out of offices: the third-party "c/o" warehouses (DHL, Apple Express,
  Air New Zealand, Airbus Brasil), the Tokyo office c/o Airbus Japan, and the Jakarta and Antipolo regional support offices (no
  street address; Antipolo is in a residential village).
- Jelcz: employees 600 rests on the Wikipedia infobox "600 (2021)" with no citation; the firm's own pages state no headcount.
  Category set to defense_prime (Oshkosh Defense precedent for military vehicle makers). It builds chassis for rocket-artillery
  systems but not munitions, so its factory is pinned at city level with the street address kept.
- Conair Group: own site says "650+ professionals" (a floor) and it converts aircraft into airtankers (4+ large airtankers a year);
  rejected as an aerial firefighting operator, but a human may count the conversion line as aircraft manufacturing.
- Nurol Teknoloji and Maskpol: probably notable (Wikipedia 430 and 500 staff, both uncited and undated); no stated headcount found.
- CMC Electronics: I believe TransDigm owns it (since 2023), which would put it under TransDigm Group, but I did not read a page
  confirming that this wave.

## Not reached
- Category screen leads not checked: ShinMaywa (listed; largest segment may be special trucks), Showa Aircraft
  Industry, PD AeroSpace, Black Sky Aerospace, Telespazio Germany, Loft Dynamics, Air Works (India MRO), Saab Aeronautica Montagens,
  Cascade Aerospace (MRO), Vantage Group, LS Mtron/Hyundai WIA/Poongsan (largest lines likely outside scope; Poongsan is munitions).
- Firearms makers seen in categories (SNT Motiv, FB Lucznik Radom, Zaklady Mechaniczne Tarnow, Cugir, Astra-Unceta, Ugartechea,
  Esperanza y Cia) were not checked; per TASK they go only to rejected.tsv as "firearms: held" if checked.
- SeAH Aerospace & Defense own site (seahaerospace.com) not read.

## Refusals and blocks met
- fleetcanada.com: robots.txt denies us. No 403/429/bot-check refusals met. No barred host contacted.
