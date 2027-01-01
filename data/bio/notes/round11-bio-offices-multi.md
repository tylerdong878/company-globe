# bio_offices_multi, wave 64 (run 21:15-21:24 UTC, 2026-12-31)

Output: review.jsonl (7 records, 72 add_offices, 1 set_coords; `python ../check.py review.jsonl bio` gives 0 issues), rejected.tsv.

## Firms and sources
- Novartis (+2: Cambridge US, Hyderabad IN). novartis.com is barred, so English Wikipedia only. Thin: the article names few sites. A human or a later wave with another allowed source (annual report on a non-barred IR host) could add many more.
- Bayer (+11 in two records: Berlin, St. Louis from English Wikipedia; Wuppertal, Monheim am Rhein, Frankfurt, Bergkamen, Dormagen, Weimar, Bitterfeld-Wolfen, Grenzach-Wyhlen, Lyon from German Wikipedia 'Bayer AG' Standorte table). bayer.com is barred. Two records for Bayer; merge them if staging needs one per firm. Borderline: St. Louis (the source says St. Louis; Bayer Crop Science's campus is in suburban Creve Coeur) and Berlin/St. Louis/Monheim/Lyon are division HQs of Bayer AG (not separately named subsidiaries). Wuppertal includes the Aprath drug research centre, but the pin is Wuppertal's city centre and the cited works is Elberfeld's pharma research and production site.
- Merck & Co. (+37). msd.com 'Worldwide locations' page (linked from merck.com's header) gives each country company's street address. Added the Ballydine (Clonmel) plant, the Costa Rica financial services hub (Santa Ana), the Haarlem site and country headquarters. Merck's R&D locations page lists only sites we already hold. Now at the 50-office cap. Borderline: the country headquarters are affiliate offices that may be mostly commercial; a human may prefer to drop some for plants found later.
- AstraZeneca (+2: Rockville, Liverpool). astrazeneca.com is barred, so English Wikipedia only (Rockville cell therapy plant opened 2025; Liverpool vaccine manufacturing site).
- GSK (+5 including 2 second sites). gsk.com/en-gb/innovation/rd-locations/ is a Nuxt page; the site list and addresses come from the embedded data. Cambridge US now has three labelled sites (Binney Street = existing office via set_coords, Tech Square, Cambridge Park Drive), all US Census street pins. Also Zebulon (Census street pin), Mumbai and Hyderabad (India GCC 'additional locations').
- Sanofi (+15). sanofi.com has no locations page; jobs.sanofi.com (linked from sanofi.com) France page 'Our key sites' lists R&D and production sites; the Germany page names BioCampus Frankfurt Höchst. Borderline: Marcy-l'Étoile is a vaccine R&D and production site (city-centre pin; the page states no containment level). French Wikipedia gives Sanofi's seat as 82 avenue Raspail, Gentilly, while we hold Paris as HQ: worth a human check of the HQ city.

## Refusals
None in this run. Barred and not contacted: novartis.com, bayer.com, astrazeneca.com.

## Not reached
Eurofins, Boehringer Ingelheim, IQVIA and the rest of targets.tsv. Sanofi outside France and Germany (other jobs.sanofi.com country pages such as /en/india and China). GSK's /en-gb/locations/ page.
