# profiles_aero5, wave 33: notes

I started at 09:25 UTC on 2026-12-20, stopped at the usage limit around 09:27, resumed at 13:12 (new deadline 13:36) and finished at 13:21. Every fetch went through tools/t.py, which is robots-aware. I used no web searches and started no background processes.

## What ran (scripts in work/)
- `wk.py`, `wk2.py`, `wk3.py`: these read the English Wikipedia `/wiki/` infobox (Founded, Founders, Employees) for firms that no earlier round had tried on Wikipedia. Requests were spaced 3.2 s apart and no 429s came back. There were 39 titles in total. Results are in wk*.jsonl.
- `pc.py`, `pc2.py`: these check candidate product names, case-sensitive and whole-word, on the firms' own product and operations pages. Candidates are recorded only when the firm's page carries them.
- `hd2.py`, `nx.py`: these read homepage headings and trademark names, then follow product links, for start-ups and group firms that still lack products.

## Sources and reliability
- **H55 founded/founders:** taken from the English Wikipedia infobox (Founded 2017; André Borschberg, Sébastien Demont, Gregory Blatt). Its HQ, Sion, matches our record. Our record has no website, so I could not cross-check the firm's own site.
- **Kawasaki products:** Kawasaki's own Air page lists the aircraft and helicopters by name. I kept 5, because the checker caps the list at 5. The page also lists MCH/CH-101, CH-47J/JA and the V2500 engine.
- **Terra Drone products:** taken from the "Our Business" block on its own Japanese homepage. I kept 5 of the 7 Terra-branded products; Terra Roofer and Terra UT were dropped.
- **Precision Castparts products:** taken from the group's own Operations page. They are its operating businesses (PCC Structurals, PCC Airfoils, Wyman-Gordon, TIMET, Special Metals), which is the same approach the Chemring, Cohort and Loar records used.

## Borderline calls for a human
- **Precision Castparts:** the products are operating-business names, not product names. A human may prefer to leave products empty.
- **Kawasaki:** CH-47J/JA and MCH-101 are licence-built designs, so I left them out. The 5 kept are P-1, C-2, T-4, BK117 and OH-1. BK117 is co-developed with Airbus Helicopters.
- **NEC Space Technologies:** NEXTAR, NX-300L and ASNARO-1/2 appear on NEC Corporation's space page as the parent's satellite systems. I did not write them for the subsidiary.
- **Cowboy Space Corporation:** the homepage headings "Big Iron Express" and "Trailhead" might be product names, but the page does not say so. I did not write them.
- **Kepler Communications:** the Wikipedia infobox names 4 founders, but our record already has founders, so I made no change.

## Blocked / dead ends
- **Robots ban:** www.space42.ai.
- **Script-rendered pages with no names in the HTML:** Teledyne, Firestorm Labs, Vannevar Labs, Wing, Geespace.
- **Wikipedia 404** (no English page): Venus Aerospace, Fortem Technologies, AutoFlight, Aalyria, constellr, Terra Drone, Elixir Aircraft, Quickstep, Stark, JOUAV, Uforce, Blue Water Autonomy, Scout AI, Firehawk, Machina Labs, Firestorm Labs, Divergent Technologies, Kraken Technology, Star Catcher, Spacebel, Kinéis.
- **Wikipedia infobox with no founder person:** Griffon Aerospace, UVision Air, i-Space, CAS Space, Evektor-Aerotechnik, Avibras, Instalaza, Plasan, Senior plc, Havelsan, Israel Shipyards, Indumil, MD Helicopters (which also has no year).
- `Northwood_Space` on Wikipedia is not the company.

## Results
- `review.jsonl`: 4 records, and the checker reports 0 issues. They cover founded 1 (H55), founders 1 (H55) and products 3 (Kawasaki Heavy Industries Aerospace Systems Company, Terra Drone, Precision Castparts Corp.).
- `rejected.tsv`: 53 rows plus the header.

## Not reached
- **Products:** about 100 firms still lack them, mostly script-rendered sites and group firms behind 403 or bot checks (TransDigm, HEICO, Parker, Melrose, BAE). Teledyne, Hanwha Systems, Liebherr-Aerospace, MilDef, DefTech, Héroux-Devtek, Figeac Aéro and SABCA have pages that give only categories.
- **Founded years:** still blank for most start-ups in the founded list (Venus Aerospace, Fortem, AutoFlight, Aalyria, Northwood Space, Scout AI, Smack Technologies, Blue Water Autonomy, Firehawk, Agon, Heaviside, Singularity, Stark, Uforce), plus the divisions (Subaru Aerospace, Mitsubishi Electric Space Systems, Parker Aerospace).
- **Founders:** Terra Drone, Elixir Aircraft, Machina Labs, Firestorm Labs and Divergent (its own site bars robots) need a news or press source naming them. I did not try a web search.
