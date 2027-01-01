# products_aero (wave 17): named products for aerospace, space and defense firms, from their own sites

Ran 05:19 to about 05:26 UTC, 2026-12-19. No web searches, no barred or blocking sites, no sub-agents.

## Results
- `review_aero.jsonl`: 17 records, all `set.products` only. The checker (`python ../check.py review_aero.jsonl aero`) reports 0 issues.
- `rejected.tsv`: the other 119 of the 136 targets, each with a reason. Reasons:
  - homepage (and a linked products page, where one was found) names fewer than two products or only generic categories (64), plus 17 with a specific reason (one product only, subsidiaries only, model numbers only, parts for other firms' aircraft)
  - robots.txt bars ClaudeBot or did not answer (11): China State Shipbuilding, PGZ, SNT Dynamics, ARCA Savunma, Romarm (503), SAMI, Ovzon, Divergent, Mahindra Aerospace (522), Ramon.Space, Triumph Group
  - refused or unreachable (6: Melrose 403, TransDigm 403, Parker 403, HEICO 202, China South Industries no answer, Indra 301 not followed)
  - navigation script-rendered, no readable links (13: Teledyne, Hanwha Systems, Victek, Héroux-Devtek, Lumir, Vannevar Labs, Cowboy Space, Hypersonica, Reliable Robotics, KT SAT, Agon, Firestorm Labs, and others)
  - no website in our data (8): Theon International, Cambridge Aerospace, H55, Heaviside Industries, Singularity, Kraken Technology, Space42, Stark

## Method
1. `work/h17.py` (a copy of wave 15's `h15.py`) fetched each target homepage once through `tools/t.py`, which is robots-aware and rechecks the host after redirects. It kept link texts and h1-h3 headings in `work/h17.jsonl`. Pages were parsed in memory and not saved.
2. `work/pp17.py` re-read each remaining homepage, followed the first same-host link whose text is exactly a products label (Products, Products & Services, Ürünler, 製品, 产品 ...) and kept that page's link text and h1-h4 headings (`work/pp17.jsonl`, 29 pages). `work/pp17b.py` did the same with a looser label match (product, aircraft, satellite, UAS, platform ...) for firms with no exact products link (`work/pp17b.jsonl`). So each firm got its homepage plus at most one product page.
3. I picked products by hand. `work/b17.py` checks that every product string appears in the saved link text or headings for that firm (spaces, TM and R marks, and case ignored) before it appends a record. The cited URL is the final URL of the page that holds the names, read 2026-12-19; the reason says whether it was the homepage or a products page.

## Records and sources
- Homepage: John Cockerill Defense, Crane Aerospace & Electronics, Instalaza, Magellan Aerospace, Draganfly, Reflex Aerospace, Vatn Systems, Pipistrel, Asia Pacific Satellite, Eve Air Mobility, Stellant Systems.
- Products page: Woodward (woodward.com/products), AAC Clyde Space (aac-clyde.space/satellite-missions/epic), Smack Technologies (smacktechnologies.com/product), Leidos (leidos.com/products), GMV (gmv.com/es/productos-z), Griffon Aerospace (griffonaerospace.com/systems/uas).

## Borderline, for a human
- **Woodward:** the products page features GS16, TecJet, MicroNet XT, easYgen-3000XT and MFR-300. Most of these are industrial and power-generation products, not aerospace ones.
- **GMV:** the names come from page 1 of its A-Z product list (A to E only). It mixes sectors: CosmicGuard, Capture Payload Bay and Dronelocus are space or drone products; Antari is healthcare; Checker ATM Security is banking. A human may prefer only the space ones.
- **Asia Pacific Satellite:** Thuraya One, X5-Touch, XT-PRO and XT-LITE are satellite phones that APSI's site lists under its own products, but they are sold under Thuraya's brand. MarineStar is also listed.
- **Eve Air Mobility:** "TechCare" (written "techcare" in the site menu) and "Vector" (from the "UATM / Vector" menu item) are its services and urban air-traffic software. Its eVTOL aircraft has no name in the menu.
- **Smack Technologies:** the product page lists "Cage 1.0" and "Diet Cage 1.0" under "Our Models". "Omega" and "Alpha" follow them in the headings but may be features rather than models, so they were left out.
- **Leidos:** Sea Dart, Bloodhound, TeraText, SmartBRS and ID Haystack come from the "Learn more about X" links on its products page. It lists more (ADEPT, aimes, Imperium, Sterling Integration, TDL).
- **Reflex Aerospace:** SIGI, MARBLE SAT-1, OPTIMAS and TWINSPECTOR are listed under its Missions menu, so they are satellite missions, not catalogue products.
- **Vatn Systems:** S6 and S12 are its UUVs. Eyra, Æsir and SIGURD are named in the same menu, but the menu does not say what kind of product each one is.
- **Left out on purpose:** CBC (its linked page was "produtos importados", which lists imported brands); Air Industries Group (it makes parts for other firms' aircraft); Chemring and Cohort (only subsidiary names); GomSpace (only sized platform kits); BWXT (Project Pele plus fuel types).
- Nothing was pinned and no coordinates were written.

## Blocked or not reached
- robots.txt bars or did not answer: see `rejected.tsv`. Mahindra Aerospace's robots.txt returned 522 and Romarm's 503, so we stayed away.
- Script-rendered sites (Teledyne, Hanwha Systems and others) would need a products URL to read, and guessing one was not tried.
- Chinese, Japanese and Korean homepages (CETC, AECC, Jamco, SKY Perfect JSAT, Firstec, NEC Space Technologies, ArkEdge, ADASpace) named only business categories in their navigation.
- Robots files that t.py saved in dl/robots/ were deleted at the end; work/*.jsonl hold only extracted link text and headings.
