# aero_cov42 (wave 58) notes

Run from 06:40 UTC (30 Dec), stopped early at 06:48 UTC when told to wrap up. Every web request went through tools/t.py get(). Scripts are in scripts/: g.py, wib.py, coord.py, pdf.py and links.py, copied from prior-tools/wave57-scripts with their paths changed to wv58\aero_cov42 (checked with grep), plus new unheld.py, dump.py and adt.py.

## Records written
- ModalAI (raw.jsonl). Sources, all read 2026-12-30:
  - modalai.com /pages/about-us: "ModalAI, Inc. is founded in San Diego" in 2018, spun out of Qualcomm. "Since 2019 we have grown from 5 to 120 employees". Products VOXL 2, VOXL 2 Mini, Starling 2 Max, Stinger and Seeker Vision FPV. It took part in the DoD Drone Dominance Gauntlets in 2026.
  - /pages/careers: "We are a San Diego company that spun out of Qualcomm in 2018".
  - /pages/contact-us: address 8880 Rehco Rd STE A, San Diego, CA 92121.
  - The San Diego city pin comes from ../known_pins.tsv.
  - For a human:
    - (a) No page uses the word "headquarters". The HQ rests on "We are a San Diego company" plus the contact-page address.
    - (b) The 120-employee figure is undated, so employees is null. It meets criterion 2 by the firm's own statement.
    - (c) Its FPV drones flew in the Drone Dominance Gauntlets, a program for one-way attack drones, so I applied the one-way-attack rule: HQ city only, address null, no other sites.
    - (d) The category is propulsion_systems (autopilots sold to drone makers). defense_tech would also be defensible.
    - (e) Founders are unnamed on its pages, so the list is empty.

## Counts (06:48 UTC)
- raw.jsonl: 1 record (ModalAI). check_raw_aero.py: 0 issues.
- rejected.tsv: 9 rows.
- Web searches used: 1 of 2. The search was for December 2026 defence-tech rounds. Every name it surfaced was already held, apart from Unmannd (a USD 5.2m seed, so it does not qualify).

## Method and sources
- The wave 57 "Not reached" leads first: Hong Ha, Labuan, Gading, Arab British Helicopter, Kea, Spacemanic and Dynon (en Wikipedia infoboxes, then their own sites). None qualified or none could be read. See rejected.tsv.
- The prior-cat_rows.jsonl lead list, screened against every known_*.tsv and all prior rejected files (scripts/unheld.py). Nearly all plausible names had already been screened in earlier waves.
- americadefensetech.com/startups and its open CSV (/data/us-defense-tech-startups.csv, CC BY 4.0, robots allowed): 193 US defence startups with their latest rounds. I screened it against held and rejected names; 79 were unheld, most of them small seed-stage firms. Reliability: an aggregator, used as a lead list only. newmarketpitch.com's military-drone funding ranking (updated 25 Dec 2026) is a lead list too: its large rounds are all held already.

## Blocked or refused (this run)
- singularitydefense.com: a near-empty page, so t.py marked it refused. Nothing more was sent.
- honghashipbuilding.com answered HTTP 500 to its home page.

## Not reached (leads for the next wave)
- Unheld leads from the americadefensetech CSV, to check for a stated 50+ headcount or a stated funding total:
  - Sea Machines Robotics (Boston, maritime autonomy)
  - Carnegie Robotics (Pittsburgh)
  - Hoverfly Technologies (Sanford FL, tethered drones)
  - MatrixSpace (Burlington MA, counter-UAS radar; the CSV says USD 58m total, Series B Oct 2025, so it needs a source stating that total)
  - Overwatch Imaging (Hood River OR)
  - Terradepth (Austin)
  - SpektreWorks and CoAspire (munitions: HQ city only)
  - Striveworks (Austin, military AI software; scope check)
  - Sedaro
- Singularity Defense (El Segundo, counter-drone; USD 80m Series A Jul 2026 per the CSV) needs a source other than its own site, which refused us; under the robots and refusal rules it is probably out.
- ShinMaywa and Showa Aircraft (from wave 44 notes) remain unchecked. So do Phantom Space and World View from the wave 57 list.
