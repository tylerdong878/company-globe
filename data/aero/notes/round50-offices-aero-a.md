# offices_aero_a (wave 50) notes

Task: more offices for aero firms held with only their HQ (targets.tsv). Started 11:35 UTC.

## Method
- No prior-notes or prior-tools in this folder. tools/t.py follows redirects with curl -L, so I wrote tools/f.py:
  robots via t.robots, manual redirects (each hop checked against robots, never-contact list and refusal memory),
  per-domain refusal memory in dl/refused.txt (403/429/430/202/no answer/bot check/near-empty HTML).
  Redirect code tested on http://www.eutelsat.com -> https://www.eutelsat.com/ before the batch run.
- tools/disc.py: homepage -> up to 5 location/contact/careers/about pages -> Greenhouse/Lever/Ashby/Workday boards
  linked from those pages. Two background runs (firmsA.tsv international, firmsB.tsv US), Git Bash PIDs 2490, 2492.
- Sensitive, firearms and barred targets listed in rejected.tsv without contact.
  A third run (firmsC.tsv, PID 5113) covered Chinese, Japanese, Korean, Indian and European firms. All three runs
  finished on their own before the wrap-up (no process left running).

## Results (review.jsonl: 8 records, 25 add_offices, 1 set_coords; checker 0 issues)
- Eutelsat: 14 offices from its own Worldwide Offices map data file (themes/custom/front/office-eutelsat-markers.json,
  linked from the page's drupalSettings). Left out Moscow (Russia out of scope) and "Madeira" (no city). Note for a
  human: Eutelsat's JSON-LD gives HQ 32 boulevard Gallieni, 92130 Issy-les-Moulineaux (we hold Paris); not changed.
- Advanced Navigation: 5 offices from its contact page (Huntsville street pin via US Census Census2020 benchmark;
  Newcastle upon Tyne postcode pin via postcodes.io, precision "postcode"; Canberra, Newcastle NSW, Perth city pins).
  Botany NSW (Advanced Manufacturing Facility, 38 Lord Street) left out: no Wikipedia coordinates found and Sydney is
  already the HQ.
- Machina Labs: HQ street pin (set_coords, 20559 Prairie St) and MACH-ONE factory (9410 Owensmouth Ave), both
  Chatsworth, both US Census matches (MACH-ONE added at precision "address" in the HQ city).
- Hidden Level: Washington, DC (own About page milestone). Dhruva Space: Graz (Dhruva Space GmbH address on own pages).
  Havelsan: Istanbul (Naval Combat Management Technology Center, Pendik; city-centre pin only, engineering centre).
  Fortem Technologies: Chantilly, VA (own press release of 2022-12-11; check it is still open).
  Radionor Communications: Selbu (own news page: new manufacturing facility; pin from Wikipedia "Selbu Municipality").

## Borderline calls for a human
- Fortem Chantilly office source is from 2022.
- Havelsan's Pendik centre: pinned at Istanbul city centre only, never at the site.
- Evektor-Aerotechnik: evektoraircraft.com leads to the Evektor group site; group offices not added (rejected.tsv).
- Stark and Baykar treated as munitions makers (HQ only).

## Sources and reliability
- Firms' own contact/about/news pages: reliable. Job boards (Greenhouse/Lever/Ashby/Workday via linked boards):
  reliable but almost all HQ-only targets post only at their HQ or at launch/test sites (left out).
- Refusals this wave (dl/refused_log.txt): www.he360.com 403, edgegroup.ae 403, www.iai.co.il status 247,
  www.gilat.com 307 cookie gate, www.piesat.cn near-empty page, www.tcabtech.com no answer, www.lumir-inc.com
  near-empty page. Robots no answer: ehang.com, i-space.com.cn, chinasatnet.com.cn, dorbit.space.
- Wikipedia: 3 requests (Botany NSW, Newcastle NSW, Selbu), no 429.

## Not reached / no result
- Checked with no new office: Axiom Space, Momentus, Venus Aerospace, Kepler (Toronto only), Epirus, Portal, Scout AI,
  Vector, BRINC, SpinLaunch, Star Catcher, Williams, Robinson, Piper, MD Helicopters, Epic, Griffon, CPI Aero,
  Red Cat, Poseidon, Reflect Orbital, York, JOUAV, PIESAT, Chang Guang, COMAC, AutoFlight, TCab, LandSpace, Galactic
  Energy, ACSL, B-SAT, Huneed, APSI, Innospace, DCX, Robot Aviation, BRM Aero, Van's, FAdeA, Nilesat, NewSpace R&T,
  OMA, Secondo Mona, Avioane Craiova, CEA Technologies, Scanway, Summa Defence, POLARIS, Parrot, Axelspace, Quickstep,
  Kinéis, Aura Aero, ISISPACE, Wingcopter, Manna, SatVu, Meteksan, Skyroot, Uforce, Mbryonics, KP Labs, Unibap,
  Latitude, Skyrora, Pearson, Unimech, SASMOS, ArkEdge, iQPS, Elsight, NextVision (pages read, only HQ found; several
  are JS-rendered). Not attempted: Merlin's/others' annual reports; Exosens' and Havelsan's JS office maps beyond what
  is above. Page text extracts in dl/pages deleted after parsing; discovery summaries kept in disc_A/B/C.jsonl.
