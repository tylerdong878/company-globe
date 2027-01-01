# profiles_aero8, wave 37: notes

Started 12:03 UTC on 2026-12-22 (deadline 14:05). I was told to wrap up at about 12:15. Every fetch went through tools/t.py (robots-aware, 1.1 s per host).
Wikipedia requests were spaced 3.2 s apart (two batches, PIDs 6537 and 9035, both finished); no 429s came back. No web searches were used.
I filtered targets.tsv against every prior-output-* file first (work/rem.py, work/rem.txt: 225 firms still missing a field).

## Outcome
- `review.jsonl`: 8 records.
  - founders: SABCA (Georges Nélis), OHB (Christa Fuchs, Manfred Fuchs), Alta Ares (4 names), Uforce (Oleksiy Honcharuk, and others).
  - founded: Alta Ares 2024, Uforce 2025.
  - products: Stark (Virtus, Gambit, Cascade, Vanta 6, Vanta 12; website set to stark-defence.com), Irving Shipbuilding (AOPS, River-Class Destroyer).
  - employees: GomSpace 260 (own About page says "260+ employees").
- `rejected.tsv`: rows for each firm checked and left out (header plus one row per firm or field).

## Sources and reliability
- Firms' own pages (high): Stark Systems pages, Irving Shipbuilding Our Work page, GomSpace About page, H55 Company page, GA History page.
- Wikipedia (medium-high): fr Alta_Ares infobox (Création, Fondateurs), fr SABCA infobox, de OHB_SE lead ("die Gründer Christa & Manfred Fuchs"), en Uforce infobox and lead.

## Borderline calls for a human
- GomSpace employees: the page says "260+", so I wrote 260. Drop it if a floor figure does not count as a headcount.
- OHB founders: Christa Fuchs took over an existing firm (Otto Hydraulik Bremen, from 1958) in 1981. The de lead and the en lead both call the Fuchs family the founders.
- Uforce founded 2025 is the incorporation date (9 January 2025). The public launch was March 2026.
- Irving Shipbuilding products are ship programmes (AOPS, River-Class Destroyer), not branded products.
- Exail: fr Wikipedia Exail_Technologies names Jean-Pierre Gorgé as founder (1988), but that page is about the listed holding. Our Exail is the 2022 entity, so I wrote nothing.
- BlackSky: en Wikipedia BlackSky_Global redirects to Spaceflight Industries (founded 2009 by Jason Andrews), BlackSky's predecessor holding company. I wrote nothing.
- H55: the own Company page names André Borschberg, Sebastien Aymon-Demont and Gregory Blatt as co-founders. H55 needed only products, so I wrote nothing.

## Blocked / dead ends
- Robots ban: theon.com (Theon International) and cambridgeaerospace.com.
- Wikipedia 404 (en unless noted): Govini, Mercury_Computer_Systems, Mercury_Systems,_Inc., Draganfly_Innovations, Draganfly, AgEagle, Kraken_Technology_Group, H55_(company), Stark_Defence,
  Electro_Optic_Systems(_Holdings), Paras_Defence_and_Space_Technologies, Sidus_Space, AutoFlight, Constellr, pl Scanway, Karman_Space_and_Defense, Theon_Sensors,
  Data_Patterns_(India), Smack_Technologies, Blue_Water_Autonomy, Quickstep_Holdings, Volatus_Aerospace_Corp., Unusual_Machines,_Inc., Allen_Control_Systems,
  Gallatin_AI, Vatn_Systems, ThinKom_Solutions, Heaviside_Industries, Singularity_Defense, Red_Cat, Hadrian_(company).
- Wikipedia pages with no founder: Diehl_Defence, Zastava_Arms, Rafael, Telesat, AIDC, MKE (says "Turkish Government"), Eutelsat, UVision, Tekever (founded "by former students of IST", no names), Magellan, De_Havilland_Canada, fr Sonaca, es Aernnova.
- Kraken_Robotics is a different company (Canadian sonar maker), so I ignored it.

## Not reached
- The sitemap-based crawl (work/os2.py, configs c2a.json and c2b.json; PIDs 10725 and 10727) was stopped at wrap-up before I could review it.
  Its partial output is in work/os2a.jsonl and work/os2b.jsonl. It covers founders and founded years for Digantara, Turion, Machina Labs, Raphe mPhibr, Firestorm, Vatn,
  Reliable Robotics, Draganfly, EagleNXT, Red Cat, Unusual Machines, Volatus, Quickstep, Aalyria, Sidus Space, Scanway, constellr, AutoFlight, Electra.aero, Allen Control Systems,
  Scout AI, Smack, Gallatin, Blue Water Autonomy, Agon, Firehawk, ThinKom, Griffon, UVision, Mercury, INVISIO, Epic Aircraft, Axelspace, Karman, Beyond Gravity,
  MD Helicopters, BlackSky and Uforce products. Start there next wave.
- Planned web searches (none used) to find the official domains of Kraken Technology Group, Heaviside Industries and Singularity Defense.
- Products for the conglomerates (Teledyne, Curtiss-Wright, HEICO, TransDigm, Melrose, Howmet) and the aerostructure firms: not retried. Teledyne's annual report on its IR host is an untried source.
- The large state-owned or merged primes (AVIC, CETC, CSSC, RTX, Airbus, etc.) have no individual founders. They were left empty, which is correct.
