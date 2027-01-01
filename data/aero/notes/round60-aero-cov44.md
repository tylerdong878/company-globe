# aero_cov44 (wave 60) notes

Run from 17:02 UTC (31 Dec). Every web request went through tools/t.py. Scripts in scripts/ (chk.py, g.py, txt.py, links.py, coord.py, raw.py copied from prior-tools/wave59-scripts with paths changed to wv60\aero_cov44 and checked with grep; new w.py writes a record from recs/*.json).

## Records written (raw.jsonl)
- SIFCO Industries: sifco.com/about-sifco/ (read 2026-12-31): "an Ohio corporation, was founded in 1913. The executive offices of the Company are located at 970 East 64th Street, Cleveland, Ohio"; forgings "primarily for the Aerospace, Energy and Defense markets"; "SIFCO operates from two locations": Cleveland (SIFCO Forge) and Orange, CA (Quality Aluminum Forge). Ticker widget on /contact-us/ shows "SIF ... Exchange: NYSE" (the listing is NYSE American, but I copied the page's wording). Cleveland street pin from the Census geocoder; Orange city pin from en Wikipedia (no street address shown for QAF). Employees not on its own pages (only in SEC filings): null.
- Tokyo Keiki: tokyokeiki.jp/e/company/overview.html: established May 1, 1896; HQ HANEDA INNOVATION CITY Zone-B, 1-1-4 Haneda Airport, Ota-ku; "Employees 1,700 (Group - approx)" is undated, so employees null. Notability by listing: securities code 7721 (results PDF header). Segment table in Consolidated Financial Results for the six months ended 30 Sep 2026 (summary_FY2026-2Q.pdf on its own site): Defense & Communications 8,725m yen of 26,075m total segment sales (H1 FY2025: 9,453m of 25,181m), the largest reportable segment, ahead of Marine Systems (7,919m). Plants Nasu, Yaita and Sano from /e/office.html (English addresses only: city pins from en Wikipedia). HQ pin: GSI matched 羽田空港一丁目1番 (block level, not the number 4).
  - For a human: (a) Defense & Communications is its largest segment (about a third of sales), not a majority: is it "listed with aerospace or defense as its main business"? (b) category defense_prime vs propulsion_systems (avionics/subsystems).
- ATI (ATI Inc.): atimaterials.com/aboutati: HQ "ATI Corporate 2021 McKinney Avenue Suite 1100 Dallas, TX 75201", 57 locations in 17 countries; History page: formed August 15, 1996 by the Teledyne / Allegheny Ludlum merger; Specialty Materials HQ in Monroe NC; Ladish forging in Cudahy WI. 2024 Corporate Responsibility Report (PDF on atimaterials.com): "Aerospace and defense represented 65% of sales in the fourth quarter of 2024 and more than 62% for the full year"; sites named: Cudahy, Vandergrift PA, Brackenridge PA, Pageland SC, Stalowa Wola (Forged Products). Dallas street pin from the Census geocoder; other sites are city pins (en Wikipedia / known_pins). Employees not found outside SEC filings: null.
  - For a human: the NYSE ticker (ATI) is from general knowledge of its IR site naming, not quoted on a page I read; check.
- Frequency Electronics: freqelec.com home ("NASDAQ: FEIM", "Precision timing and frequency standards for defense and space. Since 1961"), /about ("Founded in 1961 and headquartered on Long Island, New York"; facilities list: Corporate Headquarters 55 Charles Lindbergh Boulevard, Uniondale NY; FEI-Zyfer 7321 Lincoln Way, Garden Grove CA; FEI-Colorado 2830 Wilderness Place, Boulder CO; FEI-NJ 260 Union Street, Northvale NJ), /contact (HQ address). All four street pins from the Census geocoder (Uniondale matched only on the Census2020 benchmark). Employees not stated: null.
  - For a human: category propulsion_systems (timing/avionics subsystems) vs spacecraft.
- Optex Systems: optexsys.com /about ("Founded in 1987"; "listed on the Nasdaq under the ticker symbol OPXS"; "headquartered in the United States"), footer and /contact: 1420 Presidential Dr., Richardson, TX 75081 (Census street match). Employees not stated: null.
  - For a human: the HQ city comes from the contact address plus "each of our headquarters locations" on /contact; the about page names only the country. Category defense_prime (established small defense supplier, as Meteksan Savunma is filed). Applied Optics Center location not stated, so not pinned.

## Counts (stopped about 17:13 UTC, told to wrap up)
- raw.jsonl: 5 records (SIFCO Industries, Tokyo Keiki, ATI, Frequency Electronics, Optex Systems). check_raw_aero.py: 0 issues.
- rejected.tsv: 10 rows. Web searches used: 0.

## Blocked or refused (this run)
- cubic.com: t.py flagged a bot-check/block page on the first request (domain now in refused_hosts.txt).
- www.mahindraaerospace.com: robots.txt denies us.
- sikaglobal.com/about-us.html answered a near-empty body (151 chars); t.py did not mark the domain, and I sent only the contact, facilities and investors pages after it.

## Method
- Screened about 330 brainstormed A&D names against every known_*.tsv, prior-rejected*.tsv and prior output with scripts/chk.py; almost all are already held. Checked the unheld ones on their own sites, biggest first.
- No background processes started. Only robots files sit in dl/ (no page downloads were saved).

## Not reached (leads for the next wave)
- Alp Havacilik (Turkey, aerostructures), Avcorp Industries (Canada, TSX), Sintavia (Hollywood FL; HQ 2500 SW 39th Street stated on /contact-us/, but no headcount or funding total found yet), Turbotech (founded 2017; founders named on its home page; no headcount), Carbonix, Skyborne, Krishna Defence, Starpath, Butler National (is aerospace its largest segment?), Lürssen naval / NVL (check whether held under Rheinmetall), MSM Group (munitions: HQ city only), Morpheus Space.
- From earlier lists, still open: Tesat-Spacecom (site was in maintenance in wave 59), Bell and Lycoming (Textron units: out by the wave 59 decision).
