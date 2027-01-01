# aero_cov20 (wave 36) notes

Started 09:23 UTC, deadline 10:10. Slice: aerospace/space/defense firms in Japan, Korea, India, Taiwan, Singapore, Australia,
Brazil, Turkey, Israel, UAE, Spain, Italy, Poland, Czechia and the Nordics. All pages read via tools/t.py (robots-aware) on
2026-12-21. Scripts in work/ (screen.py screens names against ../known_*.tsv and every prior-rejected file; wk.py = Wikipedia
infobox fetch, 3.2 s apart; site.py = home + 2 about/contact pages per firm; g.py/ja.py = targeted greps; make*.py write records).
Web searches used: 0. Wikipedia: about 50 requests, no 429s.

## Records (raw.jsonl)
- Weibel Scientific (Allerød, DK; defense_prime): own site counters (raw HTML data attributes) "Founded 1977", "Employees 600+";
  who-we-are "Since 1977 ... more than 4,500 ... instruments ... over 40 countries"; footer "Solvang 30, 3450 Alleroed".
  Founder "M. P. Weibel" and parent "Weibel Scientific Holding A/S" from en Wikipedia infobox. The en Wikipedia Allerød page
  has no coordinates, so the pin is Lillerød (the town of Allerød municipality, en Wikipedia), city precision.
- MyDefence (Nørresundby, DK; defense_tech): homepage "191 Employees worldwide", "5000+ systems deployed"; about-page JSON-LD
  foundingDate 2013-11-14, legalName MyDefence A/S; contact page: Bouet Møllevej 5, 9400 Nørresundby; MyDefence Asia,
  438 Alexandra Rd #03-02 Singapore; MyDefence North America LLC, 14055 46th St N Ste 1101, Clearwater FL (Census street match).
  A UK office is listed but its line was cut off in the text read (not added).
- Kencoa Aerospace (Sacheon, KR; propulsion_systems): homepage counters (data-count) Established 2013, Employees 450+, Listed in
  2020, 7 global locations; footer: HQ/Plant 2 172 Jongpo Sandan-ro, Yonghyun-myun, Sacheon; Plant 1 152-44 Oegukgieop-ro;
  USA 345 Airport Rd, Eastman GA 31023 (Census street match). Exchange not named on pages read.
- Mecaer Aviation Group (Borgomanero, IT; propulsion_systems): home "8 Facilities Worldwide, 950+ Employees, 224 ML€ in
  sales"; about "Founded in 1995, through a buy-out by private investors"; locations menu: Borgomanero, Monteprandone, Laval
  (Montreal) Elimetal Inc., Mecaer America Processing, Mecaer America Inc., Reggio Emilia, Philadelphia. City pins only.
- Strata Manufacturing (Al Ain, UAE; propulsion_systems): home "600+ EMPLOYEES", "69% UAE nationals"; contact "Al Ain
  International Airport, Al Ain"; parent Mubadala (site menu and press headlines "Mubadala subsidiary"). Founded year not stated
  in text (timeline begins 2009), so null.
- Unibap Space Solutions (Uppsala, SE; spacecraft): about-us "2013 - company founded, 2016 - first hardware in space, 2017 -
  listed on Nasdaq First North"; contact: Unibap Space Solutions AB (publ), Västra Ågatan 16, 5 tr, SE-753 09 Uppsala. Product
  iX20 from the homepage.
- IMBEL (Brasília, BR; defense_prime): en Wikipedia infobox 1,912 employees (2022, cited); imbel.gov.br footer gives HQ in
  Brasília. HQ address left null on purpose (it is in the Army's Setor Militar Urbano); factories (Piquete etc.) are munitions
  plants and are not pinned. en Wikipedia gives "Founded 1934"; left null because the company as such may date from 1975
  (not verified) - a human may fill it.
- BRM Aero (Kunovice, CZ; aircraft): bristell.com/about "Founded by a father and his son in 2009", "aviation engineer Milan
  Bristela ... and his son Martin founded BRM AERO", "140+ People in Kunovice", "1,200+ aircraft delivered".
- Unimech Aerospace (Bengaluru, IN; propulsion_systems): company-overview "2016 Established", "850+ Skilled Workforce",
  "3 Manufacturing Facilities"; contact page addresses in the Hitech Defence and Aerospace Park (Bengaluru North). Listing not
  confirmed (IR page 404).
- AeroEdge (Ashikaga, JP; propulsion_systems): company profile (ja): 設立 2015-09-16; 本社工場 〒329-4213 栃木県足利市寺岡町482-6
  (aircraft-engine turbine blades); 東京証券取引所グロース市場へ上場 (year line just before 2024). GSI geocoder returned
  寺岡町482番地 (block number match; "-6" not in the result) -> precision address. No headcount on the page.
- Summa Defence (Espoo, FI; defense_tech): summadefence.fi/en "defense and security technology group", "shares are listed on
  the Nasdaq First North Growth Market in Sweden and in Finland"; companies Uudenkaupungin Työvene, Lännen Tractors, Summa
  Drones, LightSpace Technologies; contact: Lars Sonckin kaari 16, 02600 Espoo.
- Secondo Mona (Somma Lombardo, IT; propulsion_systems): company page "employing today around 350 people", "same site acquired
  by the founder in 1918 in Somma Lombardo", "120 years of history", family-owned; fuel systems, actuators, hydraulic, engine and
  landing-gear equipment. Founded year and founder name not stated -> null/[].
- Kale Aero (Istanbul (Tuzla), TR; propulsion_systems, criterion 4): company profile "In early 2008, Kale Aero is established in
  Istanbul, bringing together the Group's Defense and Aerospace businesses"; Kale Group is a ceramics/chemicals/etc. conglomerate;
  contact: Kale Havacılık Sanayi A.Ş., Istanbul Industry and Trade Free Zone, Aydınlı, 6. Sokak No:5, Tuzla. No headcount.

- Aequs (Belagavi, IN; propulsion_systems): our-journey page "Aequs currently engages over 3,000 people and operates
  manufacturing facilities across India, France, and the United States"; aerospace sites "Aequs SEZ, Belagavi ... Paris (TX,
  USA), Cholet (France)"; footer: registered office No. 55 Whitefield Main Road, Bengaluru 560048 and corporate office Aequs SEZ,
  No. 437/A, Hattargi Village, Hukkeri Taluk, Belagavi (HQ). A Moneycontrol article republished on aequs.com (3 Dec 2025):
  "$102.4 million IPO ... fully subscribed", "majorly into aerospace component manufacturing ... supplier to Boeing and Airbus".
  Founded year not stated in text (journey starts 2006-07) -> null. Also makes toys and consumer durables (aerospace is main).
- SASMOS HET Technologies (Bengaluru, IN; propulsion_systems): sasmos.com/overview "1000+ employees and counting"; home: aerospace,
  defense and space interconnection systems and electromechanical assemblies, Boeing BCA and Lockheed Martin contracts. No street
  address or founding year read -> city pin, null.

## For a human to check
- Category calls: Weibel and IMBEL as defense_prime (like Terma/INVISIO and CBC/Munitions India); Unimech (aerospace plus
  energy and semiconductor work; name and tagline are aerospace) - drop if aerospace is not judged its main line.
- IMBEL makes small arms and ammunition; earlier waves rejected Sarsilmaz/Canik as firearms makers, but held CBC and Munitions
  India; IMBEL is a state defense company, so I included it. Drop if small arms are out of scope.
- MyDefence founders: the CEO letter signed "Dan D. S. Hermansen, CEO" says "my co-founder and former CEO, Christian Steinø";
  both listed as founders on that reading.
- Mecaer HQ: Borgomanero chosen (first location, heritage site); the pages read do not say "headquarters".
- Kencoa "Listed in 2020" (own site) - exchange not named; funding_note says only "Publicly listed since 2020."
- Kale Aero is a unit of Kale Group (criterion 4); no headcount found.
- NextVision Stabilized Systems (Israel): "team of over 100 professionals", co-founders Boris Kipnis and Chen Golan, EO/IR gimbals
  (RAVEN 2.5, CONDOR, RAPTOR, NIGHTHAWK2, DRAGONEYE2) - would qualify, but no HQ city or founding year on pages read; rejected for now.

## Sources and reliability
- Firms' own sites: good. Several sites keep figures in JS counters; the numbers are in the raw HTML (data-count /
  data-value-to attributes) - Weibel, Kencoa.
- Robots-barred or no answer (stayed away): pbs.cz (deny), altinay.com (deny), dearsan.com (deny), alpaviation.com, amaero.com,
  primoco.cz, aerosekur.com, ferra.com.au, salver.it, aresshipyard.com (no answer). Bot checks / refusals: bsel.co.il (202),
  sapa.es (202), siatt.com.br (429), sypaq.com.au (403), explosia.cz/about (403), astramwp.com (307 empty), grupooesia.com (302 empty).
- en Wikipedia: useful for IMBEL, PBS, Weibel, India's 2021 DPSUs (no headcounts); many smaller firms have no page.
- Geocoders: US Census (Clearwater, Eastman), Japan GSI (AeroEdge). Other pins: known_pins.tsv or the city's en Wikipedia page.

## Not reached
- Heven AeroTech (formerly Heven Drones): qualifies (154 employees, founded 2019 by Ben Levinson) but HQ is Dulles, VA, so it
  belongs to aero_cov19's US slice; facts in rejected.tsv for whoever takes it.
- NextVision HQ; Space Norway headcount (state-owned satellite operator); Insta Group (defence share/headcount); Systematic (DK).
- Further candidates not opened: Nippon Avionics, Huneed Technologies, Magnaghi Aeronautica, OMA (Foligno), Sky-Watch,
  Heven Drones, Sofitec, Comrod headcount, Andøya Space (rejected earlier as a state body), India Optel/Yantra headcounts
  (annual reports), AMZ-Kutno, Teldat (PL).

Finished about 09:50 UTC: 15 records in raw.jsonl (checker: 0 issues), rejected.tsv rows as counted in the final reply.
dl/ holds only the robots.txt cache (pages were parsed in memory; no raw page downloads saved).
