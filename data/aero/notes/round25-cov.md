# aero_cov11 (wave 25) notes

Started 03:07 UTC, deadline 03:23. All pages fetched through tools/t.py (robots-aware) on 2026-12-20. 0 of 4 web searches used.

## Records (raw.jsonl)
- **TYTAN Technologies** (Munich, defense_tech). tytan-technologies.com JSON-LD: foundingDate 2023, address Moosacher Straße 70-74, Munich. /about-tytan: "150+ Team members", "€48M Total Funding", "33+ Nationalities". /newsroom: EUR 30M Series A (24 Feb 2026, Armira and NATO Innovation Fund); new Munich HQ and production facility opened (2 Feb 2026). Qualifies by criterion 2 (150+ staff).
  - For a human: employees set to 150 from "150+"; null it if a floor figure doesn't count. funding_usd_bn left null (total is in EUR, not converted). Founders not named on the pages read. Pin is Munich city centre (en Wikipedia), not geocoded.
- **REGENT** (North Kingstown, RI, aircraft). regentcraft.com/company: co-founders Billy Thalheimer (CEO) and Mike Klinker (CTO); "raised over $340 million from world-class investors"; D.C. office opened July 2024. /careers: HQ in North Kingstown combines manufacturing, testing and office space; Washington, D.C. office supports certification and defence work. Press release 27 Aug 2026: USD 240M Series B co-led by Mare Liberum and AE Ventures, "with debt capital provided by Erebor Bank".
  - For a human: funding_usd_bn 0.34 copies "over $340 million"; that figure may include the Erebor Bank debt. Category: Seagliders are wing-in-ground-effect craft (regulated as vessels); I chose aircraft. Founded year not stated on the pages read (left null). Pins are city centres (en Wikipedia).

## Rejected (rejected.tsv, 26 rows)
- Robots.txt denies us: atomosspace.com (Atomos), quindar.space (Quindar), venturispace.com (Venturi Space; I guessed this domain, so a human may want to confirm it is the firm's).
- No live site: mangatanetworks.com shows a Wix "ConnectYourDomain Error" 404 (Mangata may be inactive). supernal.aero renders no text.
- No stated headcount or USD 50m+ total on own pages: Skylock (skylocksys.com JSON-LD gives only a 51-200 range), Kayhan, Aldoria, Nordic Unmanned (founded 2014), STM Turkey (founded 1991, no figure), Donaustahl (founded 2019 by Stefan Thumann), Germandrones, Percepto, Skydweller, Dronamics, Zone 5, Seasats.
- Theseus: YC profile says Team Size 7. Xwing: site is now branded "Joby | Xwing" (Joby is held).
- Air Space Intelligence: Vercel 429 checkpoint, not reached. Sentrycs skipped (pending scope, per TASK.md). Magdrive not re-checked (robots deny, wave 24).

## Sources and reliability
- Firms' own sites (JSON-LD and page text): good. tytan-technologies.com and regentcraft.com gave clear figures. ycombinator.com company profile: good for team size.
- en Wikipedia: used only for three city-centre coordinates (Munich, North Kingstown, Washington, D.C.), 3 s apart, no 429s.

## Not reached (leads for the next round)
- Origin Robotics and Delian Alliance: no new pages tried (wave 23 found no figures); their news pages may state round totals.
- Elistair, Flytrex, AIRO Group subsidiaries' offices, Hypersonix (rejected earlier), XPeng AeroHT/Aridge (no usable HQ source yet).
- Unchecked names not in any known_*.tsv: Whisper Aero, Hylio, Skyways, Aerovy, Vaya Space, iRocket, Wright Electric, Dufour Aerospace, Overair, Airobotics (merged into Ondas), Lux Aeterna, Distributed Spectrum, Arkisys, Kall Morris (KMI), Quub.
- SpaceNews / Breaking Defense round lists: not reached; no web searches used.
- Added late: Whisper Aero, Dufour Aerospace, Skyways, Hylio (own sites state no headcount or USD 50m+ total); Excalibur Army (CSG subsidiary; CSG is held). Elistair re-tried: /about-us has no figure, /careers and /company 404.
- Name screen (2026-12-20): about 200 aero names checked against known_aero.tsv; misses not covered above are already in prior-rejected files (Spirit AeroSystems, Parsons, CACI, V2X, Amentum, Otokar, Poongsan, Milrem, Sener, Hisdesat, Calidus and others). SAIC is unheld but is an IT services contractor like CACI (not checked).
