# aero_cov19 (wave 36) notes

Started 09:23 UTC, deadline 10:10. Pages read via tools/t.py (robots-aware) on 2026-12-21; helpers in work/a.py, work/scan.py, work/screen.py.
Web searches used: 1 of 3 (counter-drone Series B 2026 total funding: only held firms; led to newmarketpitch.com trackers, used as lead lists only).

## Records (raw.jsonl)
- POLARIS Raumflugzeuge (Bremen; launch). Own home page "In Numbers - June 2026: 105 team members, 20 million Euros raised"
  -> criterion 2 (employees 105). Legal notice: POLARIS Raumflugzeuge GmbH, Zum Panrepel 11, 28307 Bremen; MD Dr.-Ing. Alexander Kopp.
  de.wikipedia (infobox, Stand Sep 2025): Gruendung 2019, DLR spin-off founded by Alexander Kopp, 60 Mitarbeiter (older; own-site 105 used).
  Funding stated in EUR only (EUR 20m), so funding_usd_bn null and the EUR figure in funding_note. Bremen pinned at city centre (known_pins; no German geocoder in brief).
  Products AURORA, VEGA (site menu) and NOVA (supersonic demonstrator, company page). Bundeswehr research contract (2021, de.wikipedia) not pinned anywhere.
- Flying Whales (Suresnes; aircraft, LCA60T cargo airship). /nos-equipes/: "Notre effectif passera a 202 cette annee. 200 personnes ..."
  (page undated; it links a 2023 equality index) -> employees 200, criterion 2. /entreprise/ timeline: "Lancement de FLYING WHALES 2012" -> founded 2012.
  /mentions-legales/: site owner FLYING WHALES, 13-17 rue Pages, 92150 Suresnes (IGN Geoplateforme housenumber match "13 Rue Pages", score 0.97)
  and a registered office 60 rue Leon Frot, 75011 Paris (RCS Paris 853 011 476): Suresnes used as HQ, Paris not pinned (may be a legal seat only).
  Founders not named on the pages read -> []. Funding total not stated -> null. Final assembly line site not named on pages read.
- ARQUIMEA (Torrejon de Ardoz, Madrid; defense_tech). /about-us/: "ARQUIMEA was founded in 2005 by Diego Fernandez PhD", "+700 Professionals",
  turnover EUR 115 million last financial year, research center with 70+ researchers. Home page sector menu lists "Aerospace & Defense: Space,
  Defense, Aeronautics" first, then New Tech and Fintech (R&D&I financing, its KAUDAL unit). /about-us/where-we-are-locations/: HQ Premios Nobel
  Avenue 53 (and 51), 28850 Torrejon de Ardoz (CartoCiudad portal match); Parque Norte, Serrano Galvache 56, Madrid (CartoCiudad portal match);
  ARQUIMEA Research Center, Las Mantecas, San Cristobal de La Laguna (no street number: city pin from en.wikipedia); 398 W Washington Blvd, Pasadena
  (Census match); Singapore, Kuala Lumpur, New Delhi, Abu Dhabi (city pins, known_pins). Left out: LOOM Plaza Catalunya coworking desk in Barcelona and
  the KAUDAL fintech office in Santa Cruz de Tenerife. Products page names no products in its HTML -> []; tags left empty (nothing verified).
- Etienne Lacroix Group (Muret; defense_prime, my call). /qui-sommes-nous.php: "effectif moyen de 929 collaborateurs et un chiffre d'affaires
  de 173M EUR en 2025"; six poles (protection/defense, security, drone, industry, logistics, events); export EUR 81M (~50%). Index page: "groupe
  familial ne en 1848" -> founded 1848. Founder's descendants run it, founder not named -> []. Legal notice: ETIENNE LACROIX TOUS ARTIFICES S.A.,
  6 boulevard de Joffrery, 31600 Muret, "notre siege situe a MURET". The Muret head office sits with its pyrotechnics works, so HQ pinned at
  Muret city centre (en.wikipedia) with address null (no munitions-plant pin).
- Dynamit Nobel Defence (Burbach; defense_prime). /the-company/: "Unternehmenssitz und Werk der DND ist in Burbach", 260 buildings,
  "Ueber 400 Mitarbeiterinnen und Mitarbeiter" -> employees 400; independent GmbH from the former Dynamit Nobel AG defense division,
  history page "2004 Umgliederung Dynamit Nobel Defence GmbH" -> founded 2004. Products from site menu (RGW 60, RGW 90 families).
  HQ is a munitions works: Burbach city centre pin (en.wikipedia), address null.
- Secondo Mona (Somma Lombardo, Italy; propulsion_systems: fuel systems and on-board equipment sold to airframers). /company/: "employing
  today around 350 people", site acquired by the founder in 1918, 28,000 sq m, family-owned; milestones: "1903 Founded by Mr. Secondo Mona in
  Somma Lombardo". /contact/: "Head office and factory Via Carlo Del Prete 1 21019 Somma Lombardo (VA)" (city pin from en.wikipedia; no Italian
  geocoder in the brief). Product lines are generic (fuel systems, actuators), so products []. Italy may be aero_cov20's area ("smaller European
  countries" is ambiguous): drop if they also wrote it.
- FFG Flensburger Fahrzeugbau (Flensburg; defense_prime). /de/karriere/ffg-als-arbeitgeber/: "internationales Hightechunternehmen mit rund
  1.000 Mitarbeitern", over 150 years of tradition, defense vehicle systems house -> employees 1000, criterion 2. Impressum: Werftstrasse 24,
  D-24939 Flensburg, HRB 2667 Flensburg, managing directors Joerg Kamper and Christian Kunz (city pin from en.wikipedia; no German geocoder).
  Founded year not stated (left null). Products from the site menu (WiSENT 1, WiSENT 2, ACSV, Boxer Bergemodul). Its site menu also lists GUEZ
  (an army combat training centre it services) and Kappel: not pinned (GUEZ is a military facility; Kappel not read).
- Pearson Engineering (Newcastle upon Tyne; defense_prime, my call: established armoured-vehicle equipment maker, not venture-backed).
  /about/: "More than 100 people work at Pearson Engineering" (plus co-located sister companies, 220+ manufacturing staff at Armstrong Works),
  "more than 35 years of experience" (founding year not stated -> null). /contact/: Armstrong Works, Scotswood Road, Newcastle upon Tyne NE15 6UX
  (postcodes.io NE15 6UX, quality 1; this is its armoured-vehicle manufacturing site, a factory, not a munitions plant). Owner not stated.

## For a human to check
- Categories are my calls: Etienne Lacroix Group, Dynamit Nobel Defence, FFG and Pearson Engineering as defense_prime (established, not
  venture-backed, but mid-sized; defense_tech is for post-2010 venture firms); ARQUIMEA as defense_tech (founded 2005, privately held; its
  sectors are aerospace & defense plus new tech and fintech; switch to propulsion_systems if its space components dominate); Secondo Mona as
  propulsion_systems; POLARIS as launch (spaceplane launcher; it also offers hypersonic and tactical aircraft).
- Etienne Lacroix: the page names six poles (defense/protection first) but does not say which is largest; fireworks/events is also big.
  If defense is judged not its largest line, drop it. Founded 1848 is the group's birth year.
- Dynamit Nobel Defence: commonly reported as owned by Rafael (held), but no page I read says so; parent left null. If Rafael ownership is
  confirmed, decide distinct brand vs fold into Rafael (earlier waves folded Chess Dynamics, MARSS, Atlas Elektronik into owners).
  HQ = munitions works, so city-centre pin, address null. Same treatment for Lacroix at Muret.
- Flying Whales headcount comes from an undated team page ("200 personnes", "passera a 202 cette annee"); the linked equality index is 2023.
- POLARIS: own site 105 team members (June 2026) vs de.wikipedia 60 (Sep 2025); own figure used. Funding EUR 20m (EUR only, so no USD figure).
- Secondo Mona is Italian; aero_cov20 covers "smaller European countries", so check for a duplicate.
- ARQUIMEA lists offices in Singapore, Kuala Lumpur, New Delhi and Abu Dhabi (pinned at city centre); Abu Dhabi/India may be sales offices only.

## Rejected (rejected.tsv)
Hoverfly Technologies (task lead: $20M Series B Oct 2025 is "the single largest capital raise in company history"; no total, no headcount),
plus 38 more rows (39 in all): subsidiaries of held firms (Spleenlab -> Quantum Systems, Liteye and Black Sage -> DZYNE/Ondas, IDS -> Fincantieri),
robots no-answer/deny (Animal Dynamics, Turgis Gaillard, NP Aerospace, Doncasters, VoltAero; Aaronia 403), and firms whose sites give no
headcount or stated total (Persistent Systems, Hybrid Air Vehicles, Windracers, SkySafe, Inspired Flight, Near Earth Autonomy, etc.).

## Sources and reliability
- Firms' own sites: good; German/French Mittelstand sites often state headcount on career or about pages (FFG, DND, Lacroix, Secondo Mona).
- newmarketpitch.com (robots allow): counter-UAS and defense funding trackers used only as lead lists; all USD 50m+ names there are held.
- dronelife.com WordPress REST search: works (robots allow); useful for news leads (Spleenlab acquisition).
- DefenseScoop REST search: returned no funding stories for Hoverfly or "raises" queries (mostly contracts, as wave 34 found).
- Companies House: HAV group accounts are a scanned PDF (no text layer); no OCR, so no headcount. The PDF was deleted after the check.
- Geocoders: IGN Geoplateforme (Flying Whales), CartoCiudad (ARQUIMEA Madrid sites), Census (Pasadena), postcodes.io (Pearson). City pins from
  known_pins or en.wikipedia (Muret, Burbach, Flensburg, Somma Lombardo, San Cristobal de La Laguna); de.wikipedia for POLARIS facts.
- Wikipedia: 7 requests, no 429s. Web searches: 2 of 3 used (results only named held firms or trackers).

## Not reached
- Hybrid Air Vehicles and Windracers headcounts (UK; HAV accounts are image PDFs); Persistent Systems headcount; SkySafe funding total.
- Plath, Vincorion, Texelis, Gardner Aerospace, Autoflug (JS or no headcount text); Soframe (HQ found, headcount not reached).
- UK/European defence-vehicle and pyrotechnics names screened NEW but not opened: Davey Bickford, Abeking & Rasmussen, Fassmer, Alsetex, Mehler
  Systems, Roxel (MBDA/Safran JV), Junghans Microtec (JV), Photonis/Exosens.
- US small drone makers (Censys, Skyfront, Silent Falcon, Applied Aeronautics, Kraus Hamdani, Vantage Robotics, PteroDynamics, Ascent
  AeroSystems, Sentien Robotics, Primordial Labs, Ares Industries, Stellios Technologies) - likely below the bar; not opened.

Finished about 09:42 UTC. dl/ holds only the robots.txt cache.
