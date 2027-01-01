# aero_cov38 (wave 54) notes

Run from 09:24 UTC (by `date -u`). Every web request went through tools/t.py's get(). Scratch scripts in work/ (g.py, w1.py,
links.py, coord.py, rec*.py); none saves downloads to disk. No background processes. Web searches used: 0.

## Progress log
- 09:25 Read BRIEF (incl. wave 54 additions), TASK (wave 54 continuation) and prior-notes-wave53; screened the leads
  against every ../known_*.tsv and prior-rejected files.
- 09:31 Written: Vigor Marine Group (own about page: 2,700 employees; contact page lists six yards), Boustead Heavy
  Industries Corporation (Bursa-listed, defence main industry; own contact page HQ address).
- 09:33 Written: Abeking & Rasmussen (impressum address; 410 staff (2018) from de Wikipedia citing the Bundesanzeiger
  accounts). Rejected HJ Shipbuilding & Construction (own site gave a near-empty page and is now refused).
- 09:37 Written: HyPrSpace (own site: "a team of 90 people", founders, OB1/Baguette One), CTA International (own company
  page: 50/50 BAE Systems/KNDS France JV, founded 1994, "workforce of one hundred", based in Bourges; munitions rule: HQ
  city only). Rejected Thai Aviation Industries (MRO), Mildef International (no headcount), ThrustMe, Destini.
- 09:43 Web search 1 of 2 used (domains for SMPP, Sigma Advanced Systems, NIBE). Written: Sigma Advanced Systems (own
  about and global-presence pages, Q4 FY26 investor presentation PDF on its own site; the PDF lists loitering munitions
  among its UAVs, so HQ city only per the loitering-munition rule; employees null because the site gives "700+").
- 09:50 Rejected NIBE (firearms: held, small arms on its about page), HBL Engineering, Solar Industries (explosives lead
  line). Written: Birdon (own home and about pages: founded 1977 by Jim Bruce in Port Macquarie; AU and US head offices
  and four US sites; "800+ employees" is a floor, so employees null). JMU's profile page links no PDF (not retried).
- 09:46 Written: Fassmer (own company, locations and contact pages: Defence is one of four business areas, German Navy
  and Singapore Navy orders in its news; 571 staff (31 Dec 2021) from de Wikipedia's infobox; HQ Industriestraße 2,
  Berne/Motzen plus Lemwerder and five subsidiaries).
- 09:52 Rejected Skaramangas (Hellenic) Shipyards, Jong Shyn, Eastern Shipbuilding (no stated headcount).
- 09:47 Wikipedia shipbuilder category screen (Germany, US, Turkey, Spain, Australia, Singapore, Indonesia, Japan, South
  Korea, Italy, Norway, Poland, Brazil, Vietnam, Finland). Most new names are units of firms we hold (Bath Iron Works,
  Ingalls, Electric Boat, Austal USA, NVL yards now under Rheinmetall), yacht, cruise or commercial yards, or historical.
  Written: Rauma Marine Constructions (en Wikipedia: 342 staff (12/2025); own home page: Pohjanmaa-class corvettes; own
  contact page: Suojantie 5, Rauma).
- 09:50 Rejected Uki Workboat (42 staff), Civmec, EMGEPRON (Navy-domain site, HQ in the Rio Navy Arsenal), Baglietto,
  Palindo Marine, Bumhan Industries. Written: Constructions Mécaniques de Normandie (own home page: "500 Employés",
  founded by Félix Amiot, Combattante; en Wikipedia: 450 (2024), parent CMN Naval; no street address on its pages).
- 09:53 Written: Piriou (own home and qui-sommes-nous pages: 1,500 employees, since 1965, 360 m EUR revenue in 2026;
  Défense is the first of six product lines; locations list gives the French yards and seven overseas sites).
- 09:55 Wrapped up: checker run, robots cache in dl/robots deleted, notes written.

## Records
- raw.jsonl: 11 (Vigor Marine Group, Boustead Heavy Industries Corporation, Abeking & Rasmussen, HyPrSpace, CTA
  International, Sigma Advanced Systems, Birdon, Fassmer, Rauma Marine Constructions, Constructions Mécaniques de
  Normandie, Piriou). check_raw_aero.py: 0 issues. Names and aliases screened against every ../known_*.tsv: no hits.
- rejected.tsv: 19 rows. No review.jsonl.

## Sources and reliability
- Own sites (high): vigormarine.com /about (2,700 employees, five states) and /contact (six yard addresses); bhic.com.my
  home and contact-us.php (HQ 17th Floor, Menara Boustead, 69 Jalan Raja Chulan, KL; Lumut and Langkawi yards);
  abeking.com home and /impressum/ (An der Fähre 2, Lemwerder; yachts, naval and special ships); hypr-space.com ("a team
  of 90 people", four founders, OB1 and Baguette One); cta-international.com /company/ ("workforce of one hundred",
  founded 1994, based in Bourges) and /legal-notice/ (registered office at KNDS France's Versailles address);
  sigmaadvsys.com about, global-presence and the Q4 FY26 investor-presentation PDF (loitering munitions among its UAVs);
  birdongroup.com home and /about-birdon/ (1977, Jim Bruce, AU and US head offices, 800+ employees); fassmer.de company,
  locations and contact pages; rmcfinland.fi home and /contact/; cmn-group.com home ("500 Employés", Félix Amiot);
  piriou.com home and /qui-sommes-nous/ (1,500 collaborateurs, since 1965).
- Wikipedia (medium): en Vigor_Industrial (founder Frank Foti, 2000), Boustead_Heavy_Industries_Corporation (MYX 8133,
  founded 2007, parent Boustead Holdings), HyPrSpace (HQ Le Haillan, founded 2019), Rauma_Marine_Constructions (342 staff
  12/2025, founded 2014), Constructions_Mécaniques_de_Normandie (450 in 2024, parent CMN Naval); de Abeking_&_Rasmussen
  (410 staff 2018, citing Bundesanzeiger accounts) and de Fassmer (571 staff, 31 Dec 2021; founder Johann Fassmer).
- US Census geocoder (high): Birdon's Denver head office and Fassmer Service America in Lauderhill matched to street number.
  All yards are city pins (wave 53 decision); city centres from known_pins.tsv or the city's en Wikipedia page.
- Web searches used: 2 of 2 (domains for SMPP, Sigma Advanced Systems and NIBE; one defence-funding sweep whose seven
  names were all held already or rejected before).

## For a human to check
- Shipbuilders written as defense_prime with naval and shipbuilding tags under the wave 53 decision (naval a major line):
  Vigor (mostly Navy ship maintenance and modernization, plus Army MSV(L) fabrication in Vancouver, WA; not MRO-only, but
  close), Abeking & Rasmussen (yachts, naval and special ships), Birdon (defence boats plus ferries, dredging and
  remediation), Fassmer (lifeboats lead; Defence is one of four business areas), Piriou (Défense is the first of six
  product lines; fishing, tugs and repair are large too), Rauma Marine Constructions (Pohjanmaa corvettes plus ferries and
  icebreakers). Drop any of them if naval work should be the largest line.
- CTA International: munitions and cannon maker, so HQ city only (Bourges, where its site says it is based); its legal
  notice gives a registered office at 7 route de la Minière, Versailles (KNDS France's address), not used. Parent left null
  because it is a 50/50 BAE Systems/KNDS France joint venture (stated in funding_note).
- Sigma Advanced Systems: HQ city only under the loitering-munition rule (its own presentation lists loitering munitions);
  its HQ street address, Bangalore, Sri City and six UK sites were deliberately left out. Employees null ("700+" floor).
  Listing status unclear (its site has a scheme-of-amalgamation section); funding_note left null.
- HyPrSpace: own site says both "a team of 90 people" and "over 90 experts"; I used 90. en Wikipedia gives 150 with an
  undated citation. Own pages read give no street address; HQ Le Haillan rests on Wikipedia.
- Vigor: HQ Portland rests on Wikipedia and its Portland purchasing contact; the Norfolk, Portsmouth and San Diego yards
  are private shipyards near naval bases (city pins only). Now owned by Antin Infrastructure Partners (August 2026).
- Boustead Heavy Industries: Wikipedia's 2,160 employees is undated, so employees null.
- Abeking & Rasmussen headcount is from 2018; Fassmer's from 2021.
- NIBE Limited: rejected as "firearms: held" because its about page names indigenous small arms (it also makes artillery
  and rocket-launcher systems and is NSE-listed). If a human treats it as a defence prime, note it also plans an
  ammunition park (munitions rule may apply).
- Solar Industries India: rejected because its home page leads with commercial explosives; if written, HQ city only
  (Nagpur). Eastern Shipbuilding Group calls itself the largest private employer in Northwest Florida but gives no number.

## Not reached
- Japan Marine United and CSBC Corporation: no annual-report PDF found (JMU's profile page links none; CSBC's site is a
  client-rendered Next.js app with a 233-byte sitemap). SMPP: no own website identified (search gave only IPO coverage).
- Dark (France) and X-RIS (Belgium): guessed domains www.dark.space and www.x-ris.com gave no robots.txt answer (status
  0), so I stayed away; real domains not confirmed.
- Kawasaki Heavy Industries' ship unit (now a KHI division per en Wikipedia, no headcount), Remontowa (no headcount on en
  Wikipedia), Özata, Desan, Cantiere Navale Vittoria, Ada Shipyard, Seatrium, Sasebo Heavy Industries, Helsinki Shipyard.
- Leads from waves 13-14 (VMZ Sopot, STM, Dedrone, Condor, Extra, Vulcanair) were not re-opened this wave (magniX is
  barred).

## Refusals and blocks met
- hjsc.co.kr answered a near-empty page (164 chars): t.py marked the domain refused; nothing more sent.
- No robots answer (status 0): www.dark.space, www.x-ris.com (guessed domains). No 403/429/bot checks. No barred host contacted.
