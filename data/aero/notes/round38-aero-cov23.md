# aero_cov23 (wave 38) notes

Run 12:31-13:00 UTC. All pages through tools/t.py (robots-aware), read 2026-12-22. Scripts in work/ (copied from wave 37: mg.py
multi-grep, screen.py, lib.py; new: pdfg.py = robots-checked PDF download -> pdftotext -> grep -> delete; geo.py = geo.admin.ch
SearchServer; lst/lst2.py = funding-tracker table dump). Web searches used: 1 of 2. Wikipedia: ~6 requests, no 429s.
dl/ holds only the robots.txt cache; PDFs were deleted after grepping.

## Records (raw.jsonl) and sources
- Intracom Defense (Koropi, GR): annual report IFRS 31.12.2025 (intracomdefense.com PDF): "the company employed 562 and 471
  people" at 31.12.2025/2024 (average 516); registered office 21 km Markopoulou Ave., Koropi; IAI owns 95.276%. History page:
  derives from INTRACOM (1977), defense electronics from 1992, independent defense company since 2005 (founded left null).
  City pin from en.wikipedia Koropi.
- Wingtra (Zurich, CH): wingtra.com/company: "125+ employees" (floor: employees null, but clears the 50-staff bar), ETH Zurich
  Autonomous Systems Lab origin, HQ Giesshübelstrasse 40, 8045 Zurich (geo.admin.ch address match), other office Fort
  Lauderdale (city pin, known_pins). Founded year and founders not read.
- Elsight (Ramat Gan, IL): ASX:ELS (IR page; S&P/ASX 300); contact page: Icon Tower, 13 Menachem Begin Blvd., Ramat-Gan;
  about page: "Roee Kashi Co-Founder & CTO"; Halo connectivity platform for drones/unmanned systems. No headcount in the 2025
  annual report text grepped.
- OMA (Officine Meccaniche Aeronautiche) (Foligno, IT): OMA Executive Summary 04.2026 PDF: "privately held Italian aerospace
  Company established in 1948", "Workforce: ~ 700 Employees", 4 sites in Foligno, subsidiary Sky Eye Systems (Tuscany, UAS);
  2025 revenue split 42% integrated aerostructures / 45% on-board systems / 13% product support. Founder Umberto Tonti and
  address Via Cagliari 20 from the company-profile page (wave 37 read). City pin from en.wikipedia Foligno.

## For a human to check
- Intracom Defense: 95% owned by Israel Aerospace Industries (held). Wave 36 rejected Excalibur Army as a CSG subsidiary, but
  wave 37's OGMA (Embraer) was merged; drop IDE if subsidiaries of held groups should be listed under the parent.
- Wingtra: notability rests on the firm's "125+ employees" floor (clears 50 though the figure itself stays null).
- Elsight: category propulsion_systems (connectivity hardware sold to drone makers, as NextVision was) vs defense_tech;
  notability = ASX listing with unmanned-systems connectivity as its business.
- OMA: "~ 700" is an approximate figure, used as 700.

## Rejected (rejected.tsv, 31 rows) - the useful ones
- STM: re-read tr/hakkimizda, en/about-stm and both sustainability pages: still no headcount and no report PDF linked. Needs a
  dated source (e.g. a Defense News Top 100 page or a Turkish annual report) before it can go in.
- Eldis Pardubice: "employees > 250" (floor), CSG member: rejected for consistency with Excalibur Army (list under CSG).
- IAR Brasov: home page calls it an MRO unit for Puma/Alouette III helicopters (BVB: IARV); excluded as MRO-mainly.
- AMZ-Kutno: special vehicle bodies (ambulances, bank vans, buses); last headcount 394 (2009).
- OQ Technology: founded 2016 by Omar Qaise (en.wikipedia); funding stated only as rounds (EUR 13m Series A, EIC grant), no
  total >= USD 50m, no headcount.
- mPower Technology: own site "$46.76M RAISED" total, below the bar.
- Robots-barred or no robots answer: Threod Systems, Marduk Technologies, Kayser Italia, Reaktor Space Lab, Asco Industries,
  MKU, Konstrukta-Defence, Edisoft, ElevationSpace, Asio Technologies. Refusals: FOSSA Systems (401), Blackshape (202 empty).
- Same-name trap: utva.rs is UTVA Silosi (silo maker), not the Utva aircraft maker.

## Searches
- Web search 1 (defense drone Series B): Fortem, Firestorm, Heaviside, Unusual Machines all held; it led to the
  newmarketpitch.com counter-UAS deal table (77 deals) and fundraiseinsider.com defense/space list (102 names): every
  >= USD 50m name there is already held (Alta Ares, Sensofusion, Robin Radar, Allen Control Systems, CHAOS, Epirus, Hidden
  Level, Cambridge Aerospace, TYTAN); the 36 unscreened names are seed/pre-seed or small rounds.
- Web search 2 (space Series B): Turion, Starfish, Ramon.Space held; ElevationSpace robots gave no answer.

## Not reached
- Comrod (no new source idea), EID (ourpeople/about-us pages not read; check ownership), Critical Software, Meopta, Spin.Works,
  Zero 2 Infinity, Aistech, Apogeo Space, Angel Wings, Arktis, Vestdavit, Granta Autonomy, Delta V Space, Innova Space, Desaer,
  Novaer, Intra Defense Technologies (domain unknown), Flight Design, Sky Eye Systems (OMA subsidiary), CIAC headcount.
- Wingtra founding year/founders (en.wikipedia "Wingtra" exists but the grep found no infobox fields; read it next time).
- OMA's Cascina (Tuscany) site from its executive summary: not added (no Cascina coordinates fetched).
