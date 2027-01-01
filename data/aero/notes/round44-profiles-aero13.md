# profiles_aero13, wave 44: notes

Started 12:30 UTC on 2026-12-25 (deadline 13:10). Every fetch goes through tools/t.py (robots-aware, 1.1 s per host,
UA company-globe-research/0.1) wrapped by work/rf.py (wave 43's refusal memory, whole-domain blocking, with the wave-44
refusals added to its DENY list: safran-group.com, grupapgz.pl, casic.com, telexistence.com, x2robot.com, toss.im,
adaspace.com).

## Processes
- 12:32 UTC: work/ab.py (wave 43's own-site about/press script) on 17 firms (work/n1.txt) -> work/ab1.jsonl;
  PIDs 2390 (timeout 420 wrapper) and 2392 (python).

- 12:34 UTC: work/ab.py batch 2 (work/n2.txt, 33 firms) -> work/ab2.jsonl, PIDs 3030 (timeout 400) and 3032 (python);
  batch 3 (work/n3.txt, 26 firms lacking a headcount) -> work/ab3.jsonl, PIDs 3082 (timeout 400) and 3084 (python).
  ab.py now falls back to ../known_aero.tsv websites for firms not in targets.tsv.

- 12:37 UTC: work/ab_r.py (results-release variant) on 38 firms (work/n4.txt) -> work/ab4.jsonl, PIDs 4424 (timeout 420) and 4426 (python). Earlier batches had finished.
- 12:39 UTC: work/ab_r2.py (results releases + one about page) on 41 firms (work/n5.txt) -> work/ab5.jsonl; PIDs 5427 (timeout 420) and 5430 (python).
- 12:39 UTC: wrap-up order received. Stopped PIDs 5430 and 5427 (ab_r2.py batch, 39 of 41 firms saved) by PID; the
  earlier batches (2390/2392, 3030/3032, 3082/3084, 4424/4426) had already finished. No web request sent after
  that. The saved robots.txt copies in dl/robots were NOT deleted (a safety check blocked the wildcard removal; a
  person should delete them). work/*.jsonl hold only short extracts.

## Outcome
- review.jsonl: 5 records (all checker-clean): employees for MTU Aero Engines (14,085 at 30 June 2026, own H1 release),
  GE Aerospace (approximately 57,000, own Farnborough 2026 release boilerplate), Airbus (171,027 at 30 Sept 2026, own
  9m 2026 results release); products for Nilesat (Nilesat 301, Nilesat 201: own homepage fleet menu) and B-SAT
  (BSAT-3b, BSAT-3c, BSAT-4a, BSAT-4b: own English Corporation Profile).
- rejected.tsv: one row per firm checked and left (floors, conflicts, 404 titles, refusals, firearms held).

## Sources and reliability
- Own-site about pages, release boilerplates and results releases (via sitemaps): reliable; results releases with a
  dated "Number of employees" table (Airbus, MTU) are the best headcount source found. Most boilerplates give floors
  ("more than", "over", "+"), which stay null.
- Wave 43's unchecked extracts (prior-tools/wave43-work/ab1.jsonl) held nothing new: HII 46,000 and Lockheed Martin
  ~121,000 match our records; QinetiQ "more than 7,500" is a floor; AVIC's 2008 restructuring date vs our 1951 not changed.
- Wikipedia: 12 guessed titles, 11 were 404 (BlackSky_Technology, XTEND_(company), Stark_(company), INVISIO,
  Aalyria_Technologies, Quickstep_Technologies, Radionor_Communications, Electro_Optic_Systems_Holdings,
  Red_Cat_(company), AutoFlight_(company), Unusual_Machines,_Inc.); fr Kinéis infobox gave nothing new. No 429s.
- No web searches used.

## Borderline calls for a human
- MBDA: own homepage says "MBDA and its 18,000 employees" while its careers block says "over 22,000 people"; we hold
  22000. Not changed.
- Chemring: own homepage "employing approximately 2,500 people worldwide" (undated) vs our 2822. Not changed.
- Redwire: own About page "approximately 1,300 employees" vs an April 2026 release "approximately 1,400". Left at 1300.
- SRC Inc.: release boilerplate "Since 1957, SRC's commitment ..." vs our founded 1960. Not changed.
- Most remaining founder gaps are state groups, mergers or spin-offs (RTX, Airbus, KNDS, MBDA, HII, L3Harris,
  General Atomics "founded in 1955 as a Division of General Dynamics", SNC "owned by" the Ozmens): founders should
  probably stay empty for them.
- Not targets but seen on own pages (not written): Baykar about page "Özdemir Bayraktar, Late Founder and Chairman",
  "1986 Year founded", "9000+ Employees" (floor); EchoStar "Charlie Ergen co-founded EchoStar Corporation in 1980";
  ICEYE co-founders Rafal Modrzewski and Pekka Laurila, founded 2014, "over 1,500 people" (floor); Joby "Year founded
  2009", JoeBen Bevirt "founder and CEO"; Skydio co-founders Adam Bry and Abe Bachrach, 2014.

## Refusals and blocks met (wave 44)
- HTTP 403: mbda-systems.com (a careers URL, after the homepage and about pages had answered), www.asc.com.au (home),
  www.leonardodrs.com (home), cae.com (a results release), www.curtisswrightds.com -> defense-solutions.curtisswright.com
  (whole curtisswright.com domain now refused).
- Odd status 247 from www.rafael.co.il: treated as a refusal, nothing more sent.
- robots.txt bars us: Hexcel, Rocket Lab, Northrop Grumman, Korean Air Aerospace Division, Diehl (redirect to
  new.diehl.com barred).
- Firearms makers written only to rejected.tsv as held: IMBEL, Zastava Arms, Colt CZ Group, Indumil, Romarm.

## Not reached
- ab_r2.py batch stopped with 2 of 41 firms unsaved; the 39 saved extracts were only skimmed (nothing written).
  Renk, TKMS, SES, Hensoldt, Dassault Aviation, Bombardier, Textron and Héroux-Devtek gave no results-release URLs in
  the sitemaps read; their investor sites are the next place to look for dated headcounts.
- Products still missing for CETC, Norinco, CSSC, Indra, Howmet, Teledyne, Woodward, Curtiss-Wright (now refused),
  Mercury, Senior, Sonaca, Aernnova, Latécoère, Figeac Aéro, SKY Perfect JSAT (its English pages serve Japanese),
  SSC Space, Data Patterns, MilDef, Paras, Spacebel and the other firms prior waves already tried.
- Wikipedia titles still unknown for BlackSky, XTEND, Stark, AutoFlight, Aalyria, Electro Optic Systems, Red Cat,
  INVISIO, Radionor, Unusual Machines, Quickstep, Scanway.
