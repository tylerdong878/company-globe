# aero_cov17 (wave 33) notes

Started 09:25 UTC, paused at usage limit ~09:27, resumed 13:12; deadline 13:36. All pages via tools/t.py on 2026-12-20; scripts in work/.

## Records (raw.jsonl)
- Rotor Technologies (Nashua, NH): rotor.ai/company ("Founded by a team of MIT aerospace engineers"; "develop, certify, flight
  test, manufacture, and service our products at our campus in Nashua, NH"), footer address 85 Perimeter Road, Nashua, NH 03063;
  rotor.ai/news lists Sprayhawk and R44 Airtruck releases (latest 8 Sep 2026). en.wikipedia infobox: founded 2021, founder Hector Xu.
  Employees 50 from Concord Monitor (31 Jan 2024): "The company, which now has about 50 employees". Criterion 2 rests on "about 50".
  No stated funding total ("eight figures" per Wikipedia) -> funding null.
  Pin: Census geocoder street match "85 PERIMETER RD, NASHUA, NH, 03063" (42.779351, -71.517838). The campus is a hangar at
  Nashua's civil airport (Boire Field); it is their HQ and factory, not a military site. Category aircraft (civil UAVs).
- Atlas Aerospace (formerly Atlas Dynamics; Riga, Latvia): atlasdynamics.eu redirects to atlasuas.com. About page: "Founded in
  Riga in 2015", "58 People in Latvia", 2,400 m2 manufacturing/integration/test, "In 2026, Atlas became part of XTEND AI
  Robotics ... Atlas continues to develop and manufacture its own product portfolio" (distinct brand -> own record,
  parent "XTEND"; XTEND itself is not held: rejected in waves 17/20). Contact page: "Riga, Latvia. Design, manufacturing
  and support under one roof" (no street address) -> Riga pin from known_pins. Product names from the home-page menu.
  Employees 58 from an undated own page read 2026-12-20. Category defense_tech.

- Dcubed (Germering, Germany): lead from Payload's WordPress REST search (payloadspace.com, robots allowed). dcubed.space
  about page: "2019 Founded in Munich", "CEO & Founder Dr. Thomas Sinn", HQ "Headquarters, engineering, product development and
  manufacturing" in Munich area; careers page: "80+ Employees in Europe and the US", "2 Facilities in Germering (DE) and Denver
  (US)"; contact page: Dcubed GmbH, Burgweg 6, 82110 Germering and Dcubed USA Inc., 308 Mountain View Dr F, Berthoud, CO 80513.
  Payload (18 Nov 2026): EUR 27.2m Series A extension led by Warsaw Equity Group after a EUR 4.4m Series A (Aug 2024); no
  stated total, so funding_usd_bn null. Criterion 2 on "80+" (lower bound, so employees null, as wave 32 did for "400+").
  Pins: Germering city centre from en.wikipedia Germering (48.13333, 11.36667; no official German geocoder in the brief);
  Berthoud by Census street match (40.337271, -104.985837). Careers board also lists 1 Louisville and 1 Johnstown/Berthoud
  role: not pinned separately. Category propulsion_systems (components sold to others).

- Observable Space (Los Angeles): lead from Payload REST search. Payload (28 May 2026): "$90M Series A" led by Lux Capital, co-led
  by Upfront, Detroit Venture Partners, Island Green Capital, RTX Ventures; "founded in February 2025, when telescope company
  PlaneWave Instruments merged with OurSky"; builds hardware "at its facilities in Los Angeles, CA and Michigan"; Space Force
  IDIQ worth up to $94M. observable.space home: team lists Dan Roelker (Co-Founder & CEO), Rick Hedrick (Co-Founder &
  President), Connor Poole (Co-Founder & CTO); footer address 2228 Cotner Ave, Los Angeles, CA 90064 (Census street match
  34.038961, -118.438956); "Connecting with over 2,000 telescopes worldwide". Criterion 3. www.observablespace.com robots gave
  no answer (not used). Michigan site not pinned (no city named; Payload only says it will grow manufacturing in Detroit).

## For a human to check
- Rotor: employees rest on "about 50" (Concord Monitor, Jan 2024); a web-search summary also mentioned ~40 (Forbes 2023, barred,
  not used) and a 2021 $21m raise (not read). Drop if "about 50" is judged below the bar.
- Atlas: 58 is "People in Latvia" (the only site it names). Founders not stated.
- ALL.SPACE was rejected as a York Space Systems subsidiary (York held, NYSE: YSS). If kept as a distinct brand instead, or
  for a York review: all.space/contact lists UK Head Office (NOW Building, Thames Valley Park Drive, Reading RG6 1RB),
  Engineering Campus (Unit 2-6, 64 Portman Road, Reading RG30 1EA), US Office (8 Market Place, Suite 381, Baltimore, MD
  21202); its redomicile release names a planned U.S. Technical and Manufacturing Hub in the Shoals (Florence-Muscle
  Shoals, Alabama). History: founded 2013 as Isotropic Systems Ltd, renamed 1 Aug 2022 (all.space/about-us).
- Blue Bear Systems Research: Saab subsidiary (81 average employees 2025); could be a Saab office lead: trading address
  Unit 4 Highfield Parc, Highfield Road, Oakley, Bedfordshire MK43 7TA (from its accounts).
- Process slip: a link filter in work/ selected a LinkedIn URL from atlasuas.com; t.get checked robots.txt (cached/denied) and
  made no page request. No LinkedIn data used.

## Sources and reliability
- Firms' own sites (rotor.ai, atlasuas.com, all.space, crisalion.com, rivada.com, byeaerospace.com): good; read via t.py.
- Companies House: filing-history pages fine; PDF accounts here are scanned images (pdftotext gives no text; deleted), but
  the iXBRL "xhtml" accounts links work and give AverageNumberEmployees (used for Blue Bear, Hill Helicopters).
- Wikipedia (one request, 200) and Concord Monitor (200, robots allowed).
- Web searches used: 3 of 3 (see end). Results only pointed to pages; barred hosts in the
  results (CB Insights, Forbes) were not opened.

## Rejected (rejected.tsv)
- ALL.SPACE (York Space Systems subsidiary), Crisalion Mobility (no headcount/total), Rivada (no headcount/total; not in service),
  Blue Bear Systems Research (Saab subsidiary), Hill Helicopters (accounts: no employees), Doroni Aerospace (only own "$60M+"
  crowdfunding claim), Spear UAV (robots bars us), Sabrewing (robots 5xx), Scout Space (robots no answer), Max Space
  (maxspace.com is an unrelated shop), Bye Aerospace (script page, no facts), FIXAR (no headcount/total).
- Not re-checked because already in prior-rejected: Argotec (new EUR 50m round, Payload 29 Oct 2026 - a human may want to
  revisit), Hydrosat ($60M Series B, Payload 15 Jan 2026 - same), ElevationSpace, Aerospacelab/Ectro, Fortastra, Antares.

## Blocked / dead ends
- Companies House PDF accounts for ALL.SPACE, Hill and Blue Bear are image-only (PDF 1.1); downloaded to dl/ch, gave no
  text, deleted. ALL.SPACE files no iXBRL, so its headcount stays unread.
- robots no answer/deny: www.blue-bear.co.uk, spearuav.com, www.sabrewingaircraft.com (5xx), www.scoutspace.com,
  www.observablespace.com.
- Payload WordPress REST search works and is a good bulk lead source; its recent unheld USD 50m+ names are now done.

## Not reached
- Sirius Aviation, Tetra Aviation (small; not checked), Atlas's parent XTEND (still lacks a readable headcount/total).
- Argotec and Hydrosat now look qualifying on new rounds but are in prior-rejected (rule: do not re-check) - a human call.
- Vulcanair, Condor Non-Lethal, Extra Aircraft (robots-barred) from the older lists.

Finished 13:22 UTC. Web searches used: 3 of 3 (Rotor; ALL.SPACE; space Series B Dec 2026 - the last only gave held firms).
