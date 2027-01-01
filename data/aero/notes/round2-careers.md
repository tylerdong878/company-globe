# Aero round 2, careers: careers links, job boards, ITAR and offices for the 244 aerospace companies (2026-12-07/08)

I used no web searches. Every request went through the brief's `t.py` (copied to `tools/t.py`). `tools/net.py` wraps it with a
per-host lock so the 1.1 s spacing holds under threads, and it refuses the brief's barred hosts (plus helsing.ai and wayve.ai,
which the AI rounds refused). No raw pages were kept: pages were parsed in memory with `python -I`. `work/boards/` holds only
compact per-posting extracts (title, location labels, workplace type, posting address, short workplace and ITAR snippets).
`dl/` (the robots.txt cache) was deleted at the end.

## Outputs

- `careers.jsonl`: 202 lines in the `ai_careers_format.jsonl` shape (`checked: "2026-12-07"`).
  - 77 have an open-role count from a public API: Greenhouse 36, Ashby 25, Lever 9, Personio 3, Gem 2 (JetZero, Firestorm
    Labs), Workable 1 (Destinus), Pinpoint 1 (Impulse Space).
  - 74 have a careers link and a named ATS with no public count API we use: Workday 16, SuccessFactors 9, Rippling 5,
    Phenom 4, iCIMS 4, UltiPro 4, ADP 4, Oracle HCM 3, Cornerstone 4, others 1-2 each. The primes are here, with null counts.
  - 51 have a careers link but no board we could read (JS-loaded pages or the firm's own portal).
  - 45 have a students link. 44 have early-career postings.
- `unresolved.jsonl`: 42 lines. The reason is in `evidence`. See "Blocked" below.
- `review.jsonl`: 38 update records. `python ../check.py review.jsonl aero` reports 0 issues.
  - 80 `add_offices`. One is at address precision: Hadrian Bellevue, 10800 NE 8th St, which the Census geocoder matched.
  - 7 `set_coords`, posting addresses that the Census geocoder matched: Hadrian Washington (20 M St SE), Turion Irvine,
    Starfish Tukwila, Scout AI Sunnyvale, Electra Manassas (HQ office entry), Reflect Orbital Hawthorne and Allen Control
    Systems Austin.
  - 19 `itar` tags.
- **Our data changed during the run:** `aero_firms.json` was rewritten at 2026-12-08 01:47. The build re-reads it, adds no
  city we now hold (BETA's Plattsburgh was dropped for that reason) and starts from the current tags.

## Method

1. **Crawl:** `tools/crawl.py` and `tools/task1.py` come from AI round 8, with these changes:
   - More ATS patterns: Taleo, Phenom, Avature, Oracle HCM, Eightfold, UltiPro, Paylocity, ADP, BrassRing, Dayforce,
     Cornerstone, HiBob, ApplicantPro, Radancy and others.
   - ITAR snippets are saved per posting.
   - Ownership check for guessed boards: 30% or more of the first 40 postings must name the firm or its domain. For
     common-word names (Air, Apex, Vast, Planet, Agon, Stark, Astra...), only the domain counts.
2. **Hand fixes** (`tools/fix.py` and `work/hand.json`, applied by `tools/assemble.py`):
   - Shield AI: the crawler took the first board it found, Greenhouse `aechelontechnology` (its Aechelon Technology unit, 23
     postings). The main board is Ashby `shield` (704), linked from the same page.
   - Loft Orbital: Lever `loftorbital` (83) is the main board. Its Greenhouse `loftfederal` (Loft Federal, 18) is also linked.
   - Astrobotic: its careers link goes to Voyager's careers page and board. The count is null because the board is the
     parent's.
   - Boards read from careers-page scripts:
     - K2 Space: Greenhouse `k2spacecorporation`.
     - Neros: Greenhouse `nerostechnologies`. Its careers page loads Greenhouse jobs, and the board's name is "Neros
       Technologies".
   - Guessed boards that passed the 30% check:
     - Varda: Greenhouse `vardaspace`, 100%.
     - Vast: Greenhouse `vast`, 100% name Vast, and 183 of 200 postings are in Long Beach.
     - Cambridge Aerospace: Ashby `cambridge-aerospace`, 100%. It has no website in our data, so no careers link.
     - Spire (`spire`), Albedo (`albedo`) and SpaceX (`spacex`): 100%.
   - Counts from public endpoints:
     - Gem: JetZero and Firestorm Labs (`api.gem.com/job_board/v0/<slug>/job_posts/`). JetZero's postings carry no locations.
     - Pinpoint: Impulse Space (`impulsespace.pinpointhq.com/postings.json`).
   - Careers links:
     - Added SpaceX's /careers/ (HTTP 200).
     - Dropped GomSpace's, which points back to the homepage.
     - Removed tracking parameters from Boeing, ULA, Karman and Williams.
     - Dropped 10 students links that were job postings or product pages.
3. **ITAR** (`tools/analyze_aero.py`, which writes `work/itar.json`):
   - **Which postings count:** a posting counts if its text says US citizenship, US-person status, ITAR or a security
     clearance together with must, required, requires, only or "ability to obtain". "Preferred" or "a plus" alone doesn't
     count. For non-US firms, only US citizenship, US-person or ITAR wording counts.
   - **When a firm gets the tag:** when 15% or more of its postings count, or 20 or more of them do. Each reason quotes one
     posting and gives its URL.
   - **Tagged:** True Anomaly, Turion Space, K2 Space, Air, Terran Orbital, Apex, Starfish Space, Voyager Technologies,
     Scout AI, CesiumAstro, Heven AeroTech, Karman, Defense Unicorns, Tomorrow.io, Vatn Systems, HawkEye 360, BETA
     Technologies, AST SpaceMobile and Planet.
   - **Planet:** 36 of its 109 postings require US-person status or US citizenship, or are ITAR-controlled. Its other hits
     are NATO/EU clearances.
4. **Offices:**
   - **Candidates:** `prior-tools/analyze.py`, applied to our aero data.
   - **The rule:** 2 or more on-site or unspecified postings coded to a city we don't hold, or the board's own office entry.
     Remote postings, countries, metro labels and multi-city labels are left out.
   - **Pins:** `tools/build_review.py` reuses a pin already in our aero, AI or quant data. Otherwise it takes the city's
     English Wikipedia `/wiki/` page (`work/geo.json`). US street addresses go to the Census geocoder (Public_AR_Current,
     then ACS2026 and Census2020). A match needs the same street number and must fall within 30 km of the city pin.
   - **Decisions:** `work/spec.json`.

## Decisions for a human

- **Left out on purpose:**
  - Military bases or nearby on-site roles: SpaceX Vandenberg (35 postings); Palantir Norfolk, Laurel, Fayetteville and
    Kitsap; Onebrief Wiesbaden; Terran Orbital Santa Maria; Muon Woodbridge VA.
  - Test sites:
    - Voyager Mojave and Penrose
    - Saronic Gulfport
    - Reliable Robotics San Martin and Albuquerque
    - Ursa Major Galeton
    - Anduril test ranges and Quonset RI (33 postings, probably Quonset Point, North Kingstown)
    - SpaceX Pecan Island (13)
    - Impulse Mojave and "Boulder County"
- **Same site under another name:**
  - SpaceX "Brownsville" is the Starbase office (580).
  - Terran Orbital's "Barranca", "50 Technology" and "Spectrum" are Irvine streets.
  - Voyager Pittsburgh (35) is Astrobotic's city, and we list Astrobotic separately.
  - The Exploration Company Bordeaux (50): we hold Mérignac and Le Haillan.
- **The board's weight suggests the HQ is elsewhere** (noted, not moved):
  - K2 Space: 224 postings in Los Angeles vs. Torrance.
  - Hadrian: 170 on-site postings in Los Angeles vs. Torrance. "SF Bay Area" (101 postings) was left out as a metro label.
  - Hermeus: 62 postings in Los Angeles vs. Hawthorne.
  - Inversion Space: every posting says "Playa Vista (HQ)", a district of Los Angeles, which we hold.
  - True Anomaly: 171 Denver postings, mostly "Denver; Long Beach", vs. Centennial.
- **Kept with a weaker tie:**
  - Vast and Neros boards: see Method.
  - SpaceX Southaven MS (61) and Canandaigua NY (14): coded SpaceX offices whose role we didn't check.
  - Scout AI Paso Robles: 8 on-site postings, which could be a field site.
- **Addresses kept at city precision:**
  - Dominion Dynamics Montreal (9900 Boul. Cavendish) and Toronto (243 College St): no NRCan query was made.
  - Hadrian Mesa and Cherokee: no Census match on any benchmark.
  - Not written: Alta Ares Paris (47 bis rue du Rocher, would need IGN) and Dominion Ottawa (103A Schneider Rd, would need
    NRCan).
- **ITAR near-misses** (not tagged):
  - The Exploration Company: 13 of 131 postings, its Houston roles.
  - Skydio: 15 of 184.
  - Neros: 8 of 112.
  - Uforce and Vast: 2 and 4.
  - Lever's `descriptionPlain` leaves out the list sections, so Lever boards undercount. Hermeus, Machina, Venus and
    Palantir show 0 but already have the tag.

## Blocked or not fetched

- **robots.txt disallows our agents:**
  - grupapgz.pl, diehl.com, roketsan.com.tr, rocketlabcorp.com, northropgrumman.com and hexcel.com
  - isaraerospace.com, divergent3d.com, dorbit.space and ramon.space
  - Some paths on York Space's site
- **403:** baesystems.com, safran-group.com, melroseplc.net, edgegroup.ae, iridium.com, transdigm.com and hondajet.com.
- **Bot challenges** (not retried): heico.com, vertical-aerospace.com and sierraspace.com (202); iai.co.il and rafael.co.il
  (247); intuitivemachines.com (302); gilat.com (307).
- **blueorigin.com:** answered 429, so we stayed away.
- **Helsing:** skipped, keeping the AI round's precedent.
- **Senior plc:** its SmartRecruiters API returned nothing.

## Not reached

- **No count possible with t.py:** Workday, Phenom, SuccessFactors and similar portals need POST or have no public API.
- **Rippling:** Overland AI, PDW, Aalyria, Forterra and Astra have no count, as in the AI round.
- **Workable account not found** under guessed slugs: Space Forge and Manna.
- **JS careers pages with no board found:** Castelion (Greenhouse-style job IDs, slug unknown), Archer, Zipline, Stoke,
  Relativity, Boom, Saildrone, Quantum Systems, Open Cosmos, Smack, Piper and others.
- **No careers link found:** Turkish Aerospace, Aselsan, Baykar, Navantia, GMV, PLD Space, Firehawk, Dassault Aviation,
  Lanteris and MBDA. MBDA's homepage links only an MBDA Italy Workday site.
- **No website and no board:** Heaviside Industries, Kraken Technology and Stark. H55's Ashby `h55` has 2 postings and no
  domain.
- **Office analysis** covered only Greenhouse, Ashby and Lever boards. The Gem, Pinpoint, Workable and Personio postings
  were not analysed.

## Files

- `careers.jsonl`, `unresolved.jsonl`, `review.jsonl` and `NOTES.md`
- `tools/`:
  - fetcher: `t.py` (the brief's) and `net.py` (shim)
  - adapted from AI round 8: `task1.py`, `crawl.py` and `analyze.py`
  - new: `analyze_aero.py`, `diag.py`, `fix.py`, `assemble.py` and `build_review.py`
- `work/`:
  - crawl output: `raw.jsonl`, `trace.jsonl`, `crawl_log.txt` and `fetch_log.jsonl`
  - decisions: `hand.json` and `spec.json`
  - analysis: `itar.json`, `office_cands.json` and `analyze_out.txt`
  - pins and geocoder answers: `geo.json`
  - posting extracts only: `boards/`
