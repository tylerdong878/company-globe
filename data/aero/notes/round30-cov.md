# aero_cov14 (wave 30) notes

Started 08:06 UTC, deadline 08:22. All pages fetched through tools/t.py (robots-aware) on 2026-12-20; scripts in work/.

## Leads from wave 29
- Vector Launch: robots.txt on vectorlaunch.com and www.vector-launch.com gave no answer -> stayed away (rejected).
- Mesodyne: mesodyne.com home/about: founded 2018 by MIT ISN researchers, LightCell portable generator; no headcount, no USD 50m+ -> rejected.
- SpaceNews: robots.txt bars us (ROBOTS_DENY) -> not used.
- Breaking Defense: site allowed, but its WP REST search answers 401 (auth required) -> no round list from it.
- SiliconANGLE REST search answered 403 this wave.

## Round list used instead
- newmarketpitch.com/blogs/news/military-drones-list-deals (found by web search; tracker of 138 deals). Parsed the table; every USD 50m+ name is already held except "Vector" (Utah). Unheld firms under USD 50m (Orqa, NewSpace Research & Technologies, AITAN, SE3, Arcanus...) were not checked for the 50-employee bar.

## Records (raw.jsonl)
- Vector (Bluffdale, Utah; tfvector.com). Qualifies on criterion 3: $61m Series A (Sep 2025) per run.vc (8 Sep 2025), DroneLife (3 Mar 2026) and TechBuzz News (14 Dec 2026). Founded 2024 and co-founders Andy Yakulis (CEO) and Matt Long (CSO) from tfvector.com/company. HQ Bluffdale per TechBuzz (Dec 2026, "company's headquarters ... in Bluffdale, Utah"); the firm's own company page says it moved HQ to "Salt Lake City, Utah" in mid-2025. City pin from en.wikipedia Bluffdale (40.47333, -111.94444); no street address found (contact page lists only emails).
- Second tracker page newmarketpitch.com/blogs/news/defense-tech-list-deals (and evtol-list-deals) parsed; unheld USD 50m+ names: Tiberius Aerospace, Optics11, Foundry Robotics, Dream Security (cyber, out of scope), Kela Technologies, Rivet Industries, Sensofusion, Roark Aerospace, ReOrbit, Gecko Robotics (industrial inspection, out of scope), Second Front Systems (software, out of scope), Volant Aerotech (China eVTOL). The tracker is an aggregator: used only to find names; facts come from the firms' sites and news pages.
- ReOrbit (Helsinki). Own site: founded 2019, "150+ Employees" (stated lower bound, so employees left null; meets the 50-staff bar), HQ address Henry Fordin katu 6, 00150 Helsinki (city pin from en.wikipedia Helsinki; Finland has no allowed geocoder). Site says "2 Hubs" but names only Helsinki; second hub not found. Tracker lists a USD 53m Series A (Sep 2025) not confirmed from a news page.
- Sensofusion (Vantaa). Own site JSON-LD: legal name Sensofusion Oyj, foundingDate 2016, HQ Hakamäenkuja 1, FI-01510 Vantaa; "Now on Nasdaq Helsinki" (criterion 1). Sites list: Vantaa HQ/manufacturing, Ottawa (product development and manufacturing), Tel Aviv (customer and field support) were pinned (city pins). Left out: Eastern Uusimaa outdoor test range (test site), Halli aircraft manufacturing (Halli is an airfield with military history; human to decide), Kyiv field support (sensitive), Gulf states (no city), United States and Tewkesbury UK ("standing up").
- Kela Technologies. kela.io: "Headquartered in the US", offices Los Angeles, Washington DC, Tel Aviv, Abu Dhabi; JSON-LD foundingDate 2024; about page names founders Alon Dror, Hamutal Meridor, Jason Manne, Omer Bar-Ilan. Globes (globes.co.il did=1001545976, undated in my extract): "Capital raised: $300 million", "Employees: About 150", latest round $200m at $1.2bn led by Stripes and D1. JPost (article-895259) same round, about 150 employees.
- Optics11 (Amsterdam). Own site: HEAD OFFICE Optics11 B.V., Hogehilweg 1, 1101CA Amsterdam; R&D team 9D Beckett Way, Park West, Dublin D12DE79 (both city pins from en.wikipedia; NL/IE have no allowed geocoder). About page: "more than 120 specialists across 32 nationalities" (lower bound; employees left null, meets the 50-staff bar). Founding year not stated on the pages read. Homepage: "another €50 million ... surpassing €100 million in just 15 months" (a 15-month figure, not a lifetime total, so funding left null).

## For a human to check
- Optics11: scope call. Main lines are underwater security / anti-submarine sensing and energy-grid monitoring; recorded as defense_tech. Drop it if the energy side is judged the main business.
- Kela Technologies HQ: site says only "Headquartered in the US"; Los Angeles is the only US city in its JSON-LD, so HQ = Los Angeles. Globes says work is mainly in Israel with a factory in southern Israel (city not named, not pinned). employees 150 copies Globes' "About 150".
- Vector HQ: TechBuzz (Dec 2026) says Bluffdale; the firm's own page says it relocated HQ to "Salt Lake City, Utah" in mid-2025. Bluffdale used. Firm says "nearly 100 employees" (approximate, left null). The Arsenal pages (Dagger, Hammer, Hilt, Mace, HV-ESAD by URL) were not read, so products is empty.
- Sensofusion: Halli aircraft-manufacturing site left out (airfield); add if judged a normal factory. No headcount found (investor pages not read).
- ReOrbit: second "hub" unknown.

## Not reached
- Rivet Industries (confirm the USD 58m Series A and an HQ), Foundry Robotics, Tiberius Aerospace and Roark Aerospace real domains, Volant Aerotech (robots 522).
- Smaller unheld drone firms from the military-drones tracker that may meet the 50-staff bar: Orqa (Croatia), NewSpace Research & Technologies (India), AITAN, SE3, Arcanus Aerial Systems.
- Older leads still open: VMZ Sopot / STM headcounts, Condor Non-Lethal, Extra Aircraft, Vulcanair, magniX (not re-checked this wave).
- Web searches used: 3 of 4. No raw page downloads were saved (t.get keeps bodies in memory); dl/robots holds only t.py's robots.txt cache.
