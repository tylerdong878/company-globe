# aero_cov39 (wave 55) notes

Run from 10:09 UTC. Every web request through tools/t.py get(). Scripts in scripts/ (copied g.py, coord.py, paths repointed to wv55/aero_cov39).

## Progress log
- 10:12 Leads screened against known_*.tsv and prior rejected (Dedrone, Condor, Extra, Vulcanair, STM, JMU, CSBC dead ends already recorded). Web search 1 of 2: Dark (dark-space.co; shut down Oct 2025 per Via Satellite) and X-RIS (xris.eu).
- 10:14 Written: VMZ Sopot (bg Wikipedia: 4,576 staff (2017), founded 1936, state-owned; own about/contacts/production pages; munitions rule: HQ city only). Rejected Dark (shut down), X-RIS (18 staff), Desan (domain trap: desan.com.tr is a mat maker), Helsinki Shipyard, Seatrium, Sasebo Heavy Industries (repair-only), JMU (still no headcount), Remontowa.
- 10:16 Web search 2 of 2 (late-2026 space/defence rounds): leads Hypersonica, CesiumAstro, Covenant, Amca.
- 10:18 Wikipedia category screen (defence companies of Greece, Romania, Serbia, Croatia, Pakistan, Taiwan, Ukraine, South Africa, Singapore, UAE, Switzerland, Israel; spacecraft, rocket-engine and helicopter makers; aerospace companies of Italy and Spain): rows in cat_rows.jsonl.
- 10:21 Written: Reutech Radar Systems (criterion 4: named defence unit of JSE-listed Reunert, whose segments are electrical engineering, ICT and applied electronics; own ownership, history, products and contact pages). Rejected Ashot Ashkelon (robots bar), Aryt (no robots answer), KS&EW, Brodosplit, Đuro Đaković, GIDS, LIDAX, VT Halter Marine, MPrest, Carmor.
- 10:25 Written: Antonov (own site antonov.com pages read for scope; en Wikipedia for HQ Kyiv, founded 1946, 13,700 staff (2014), parent Ukrainian Defense Industry; Ukrainian rule: HQ city only). Rejected Star One and AEC (no robots answer), JAMSS, EID (Cohort unit), Alexandria Shipyard (no stated headcount).
- 10:27 Rejected PTC Industries, Kuznia na Rybalskomu (zkr.com.ua gave HTTP 429 and is now refused), Malyshev, Luch, MIC, Photoprylad, West Sea, China Satcom, LinkSpace, SYOS, Khartron. The coordinator then asked me to wrap up. My last probe (iar.ro links) finished by itself and its output was not used.
- 10:31 Wrapped up: checker run, robots cache in dl/robots deleted, notes written. No background processes still running.

## Records
- raw.jsonl: 3 (VMZ Sopot, Reutech Radar Systems, Antonov). check_raw_aero.py: 0 issues. Names screened against every ../known_*.tsv: no hits.
- rejected.tsv: 37 rows. No review.jsonl.
- cat_rows.jsonl: Wikipedia category screen results (unheld names per category), kept as a lead list.

## Sources and reliability
- Own sites (high): vmz.bg /en/about, /en/contacts, /en/ (production list: artillery and mortar ammunition, MRL and aircraft rockets, RPG rounds, hand grenades, fuzes, ATGMs); reutechradar.com /about/ownership/ (division of Reutech in the Reunert Group; Reunert's segments are electrical engineering, ICT and applied electronics), /about/history/ (founded 1987), /products/defence/ (RSR and RDS product names), /contact/ (35 Elektron Avenue, Technopark, Stellenbosch 7600); antonov.com /en and /en/history (cargo and passenger aircraft, cargo transportation; its newest news item is dated Feb 2022).
- Wikipedia (medium): bg Вазовски_машиностроителни_заводи (4,576 staff in 2017, founded 1936, owner State Consolidation Company); en Antonov (HQ Kyiv, founded 31 May 1946, 13,700 staff (2014), parent Ukrainian Defense Industry); en Reutech_Radar_Systems (HQ Stellenbosch, parent Reunert). Category pages used as lead lists. No 429 from Wikipedia.
- City pins from known_pins.tsv (Kyiv, Stellenbosch) and en Wikipedia (Sopot, Plovdiv Province: 42.65, 24.75). No street geocoding (no official geocoder for BG, ZA or UA in the allowed list).
- Web searches used: 2 of 2 (Dark and X-RIS domains; late-2026 space and defence rounds, whose leads Hypersonica, CesiumAstro, Covenant, Amca, Overland AI, Northwood and Method Security are all held already or were rejected before).

## For a human to check
- VMZ Sopot: munitions maker, so HQ city only (the street address bul. Ivan Vazov 1 is left out). Its own about page also describes an open weapons test site, which is not pinned. The headcount is the 2017 figure from bg Wikipedia's infobox.
- Antonov: written with HQ city only under the Ukrainian arms-maker rule. Employees 13,700 is dated 2014 (en Wikipedia) and may be far out of date. The HQ rests on Wikipedia, because the own-site pages read give no address. It is a distinct brand under Ukrainian Defense Industry (held); drop it if it should be folded into that record.
- Reutech Radar Systems: written under criterion 4 (a named defence unit of Reunert, which is outside aerospace). Category propulsion_systems follows the earlier precedent for electronics and radar suppliers; defense_prime is the alternative. No headcount stated.
- Sasebo Heavy Industries: rejected as repair-only (new shipbuilding stopped Jan 2022; naval and commercial ship repair plus machinery; 366 employees on its own company-info page). A human may decide it counts like Vigor.
- Desan: desan.com.tr belongs to a door-mat maker (a same-name trap). The shipyard's own domain is still unknown.

## Not reached
- Özata, Ada Shipyard (no domains found; no searches left), CSBC (no new source), IAR Brașov's own site (iar.ro, cut off by the wrap-up), Bangkok Dock, Elefsis Shipyards, EADS 3 Sigma, Integrated Dynamics, GIDS (">27,000" floor), Kharkiv and other Ukroboronprom units without their own sites. Other unheld category names are listed in cat_rows.jsonl (Egyptian NAMP factories, Saudi AEC and Abdallah Al Faris, Malaysian yards, Spacemanic, Kea Aerospace).

## Refusals and blocks met
- zkr.com.ua: HTTP 429, so t.py marked it refused. No robots answer (status 0; I stayed away): www.arytltd.com, www.starone.com.br, www.aecl.com, photopribor.ck.ua, www.chinasatcom.com. Robots bar: www.ashot.co.il. No barred host contacted.
