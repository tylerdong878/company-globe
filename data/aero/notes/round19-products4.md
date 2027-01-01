# products_aero2 (wave 19): named products for aerospace firms, second pass

Ran 07:48 to about 07:53 UTC, 2026-12-19. The deadline moved from 08:14 to 08:00 partway through, so this pass was short. No web searches, no barred or blocking sites, no sub-agents, no package installs.

## Results
- `review_aero.jsonl`: 1 record (Panasonic Avionics: Astrova, Converix). The checker (`python ../check.py review_aero.jsonl aero`) reports 0 issues.
- `rejected.tsv`: 54 firms re-checked this wave and left out, each with a reason.

## Scope
Wave 17 had already gone through all 136 targets (17 records, 119 rejected). This pass re-checked the 55 rejected firms that had never had a products page read: the "homepage only" rejects, the script-rendered ones, and Indra (a 301 in wave 17). It skipped firms whose robots.txt bars us or did not answer, firms that refused us (403/202/no answer), firms with no website, and firms where wave 17 had already read one products page.

## Method
1. `work/pp19.py` fetched each homepage once through `tools/t.py`, which is robots-aware and rechecks after redirects. It collected same-host URLs from `<a href>` links and from quoted paths in the raw HTML (embedded JSON, which catches some script-rendered menus). It ranked them by the first path segment (product > aircraft > satellite > spacecraft > vehicle > fleet > platform > portfolio > solution > system ...) and read the top one. It kept link texts and h1-h6 headings in `work/pp19.jsonl`. Pages were parsed in memory and not saved.
2. For the 37 firms where no candidate URL turned up, a second script tried each site's `/sitemap.xml`, looking for a one-segment /products, /solutions, /systems, /aircraft or /satellites page. Only NEC Space Technologies matched, and its page was NEC Group's generic solutions page, so nothing was used. The script was inline; its output is in `work/sm19.jsonl`.
3. I picked products by hand. Each product string was checked against the saved link text and headings before the record was written.

## Borderline, for a human
- **Panasonic Avionics:** Astrova (its in-flight entertainment line) is listed under "Our offerings" on panasonic.aero/our-offerings. Converix(TM) appears in the site menu on the same page. Wave 17 left the firm out because its homepage named only Converix.
- **Uforce:** its sea-platform page names the Magura USV, model MV7. That is one product, so it was left out. Its other menu items (Intercept, RWS, C2) may be products, but the page does not say so.
- **ThinKom:** ThinAir Ka2517 is named, but only in a news heading. Otherwise the page names technologies (VICTS, CTS). Left out.
- **CPI Aerostructures:** its product pages are named after other firms' aircraft (G650 wing, Citation X, A-10, C-5). Left out, the same call wave 17 made for Air Industries Group.
- **Kepler Communications:** the link the script picked led to an Axiom Space press release, a different firm, so it was not used.

## Blocked or not reached
- ADASpace and Geespace: robots.txt did not answer this time (ROBOTS_DENY(0)), so we stayed away.
- Indra: still unreadable. Its homepage gave no products URL, and its sitemap.xml returned 500.
- Not reached: firms where wave 17 already read one products page (for example Curtiss-Wright, Mercury, Astronics, Liebherr-Aerospace, Wing and LeoLabs). A deeper second page, such as a single product family page, was not tried, because the task allows at most one products page. Sitemaps with few URLs (Hypersonica, Cowboy Space, Firehawk, Hadrian, Raphe mPhibr, Zeno Power, Star Catcher, Hubble) may name product pages that weren't one-segment paths. A next round could read those.
- Script-rendered sites (Teledyne, Hanwha Systems, Héroux-Devtek, Lumir, Vannevar Labs, Reliable Robotics, KT SAT, Agon, Firestorm Labs) still gave no readable products URL.
- Nothing was pinned and no coordinates were written. The robots.txt copies t.py saved in dl/robots/ are still there: a safety check blocked the delete. They hold only robots files.
