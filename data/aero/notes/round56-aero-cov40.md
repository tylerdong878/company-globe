# aero_cov40 (wave 56) notes

Run from 23:15 UTC (29 Dec). Every web request went through tools/t.py get(). Scripts in scripts/ (g.py, links.py, coord.py copied from wave55-scripts with paths repointed to wv56/aero_cov40 and checked by grep; wib.py and write_iar.py are new). No web searches used.

## What happened
- 23:15-23:21 Read BRIEF, SCHEMA_aero and TASK. Screened the wave 55 "Not reached" leads against every ../known_*.tsv and prior rejected files (no hits for IAR Brasov, Bangkok Dock, Elefsis, EADS 3 Sigma, Integrated Dynamics). Read en Wikipedia infoboxes for all five (3 s apart, no 429).
- 23:21 A fetch of IAR's 2024 annual report (ESEF .xhtml, 229 KB) together with idaerospace.com pages ran past the tool's 2-minute limit and went to the background. The clock then read 01:30 UTC, well past the 00:05 deadline, so I wrote the one record I had sourced and stopped. I am reporting late, past the hard deadline.

## Records
- raw.jsonl: 1 (IAR Brașov). check_raw_aero.py: 0 issues.
- rejected.tsv: 2 rows (EADS 3 Sigma, Integrated Dynamics).

## Sources and reliability
- iar.ro (own site, high): home and /contact block (Strada Hermann Oberth nr. 34, Ghimbav, 507075 Brasov; listed on BVB as IARV), /despre-noi/ (more than 360 Puma and Alouette III helicopters built under Aerospatiale licence; now a specialised unit for maintenance, repair and overhaul of Puma and Alouette III), /domenii-activitate/ (development, upgrade programmes, customisation, structural subassemblies and wiring manufacture, level D maintenance), /informatii-generale/ (traded on BVB since 14.07.2015; founded 6 Aug 1925; re-established 1968 as ICA Ghimbav, "the present IAR S.A."), 2024 annual report .xhtml (average 372 employees in 2024, 369 in 2023).
- en Wikipedia: Ghimbav (city pin 45.66278, 25.50611); EADS 3 Sigma (liquidation 2012); Integrated Dynamics (website idaerospace.com); Bangkok Dock Company (website bangkokdock.co.th, state enterprise owned 99.999% by the Ministry of Finance); Elefsis Shipyards (no website in infobox).
- No street geocoding (no allowed official geocoder for Romania): the IAR pin is city precision with the street address kept.

## For a human to check
- IAR Brașov: its own about page calls it, at present, a specialised maintenance, repair and overhaul unit for Puma and Alouette III helicopters, but its activities page also lists development, upgrade programmes and manufacturing of structural subassemblies and wiring. I wrote it as not MRO-only (category aircraft, criterion 1: listed on BVB with aerospace as its main business). Romaero was rejected earlier as MRO. Drop it if it should count as MRO-only. Founded is 1968 (the year ICA Ghimbav, "the present IAR S.A.", was set up). The 1925 IAR is its forerunner. Products left empty: it no longer builds helicopters itself. The headcount is the 2024 average from the annual report.

## Not reached
- Bangkok Dock (bangkokdock.co.th answers; its home page is in Thai and says it is a state enterprise under the Royal Thai Navy; no headcount read yet), Elefsis Shipyards (own domain not found), and the unheld cat_rows leads (Greek AEKKEA-RAAB, Chropei, Econ group, Elviemek, Kioleides, Motomarine, Ordtech and Pyrkal, Romanian Arsenalul Aeronautic, Astra Aircraft Factory, I.O.R., Pakistani NRTC, Heavy Mechanical Complex, Taiwan's ITEC and DronesVision, Egyptian NAMP factories, Saudi Abdallah Al Faris, Malaysian yards, Spacemanic, Kea Aerospace). Also GIDS, CSBC, Ozata and Ada Shipyard from wave 55.

## Refusals and blocks met
- www.en.iar.ro: robots.txt gave no answer (status 0); stayed away. No barred or refused host contacted; refused_hosts.txt unchanged by this run except as t.py recorded.
