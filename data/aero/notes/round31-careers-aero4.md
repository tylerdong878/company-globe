# careers_aero4, wave 31 (2026-12-20)

Started 08:28 UTC, deadline 08:46. All fetches through tools/t.py (robots checked per host). Scripts in work/.

- Workday tenant guesses (no site link) all returned 422: leonardodrs wd1/wd5 leonardo_drs_careers, iridium wd1/wd5 Iridium, baesystems wd1 BAE_Systems_External_Career_Site, gknaerospace wd3 GKNAerospace. Dead end; don't repeat.
- BAE Systems: jobs.baesystems.com (BAE's own Phenom host; robots allowed) gives 2,059 postings via the page's eagerLoadRefineSearch block, 2,056 in the US (BAE Systems, Inc.). Line written with the link and jobs_total null (MBDA/KNDS precedent: one national unit's board). **Human check:** set the count if a US-only count is acceptable (Astronics precedent). Facets saved in work/bae.json.

## Records (wave 31)
- `careers.jsonl`: 4 lines.
  - **BAE Systems** (no line before): careers_url https://jobs.baesystems.com/global/en (BAE's own Phenom host); jobs_total null (see above). **Human check:** whether to set 2,059 (US-only).
  - **Archer Aviation**: Greenhouse `archer56`, 74 postings (74/74 texts name Archer; the careers page renders by script, so no link seen). San Jose 60, Salinas 5, Arlington 3, Huntington Beach 2, Hawthorne 1. jobs_early 0.
  - **Zipline**: Greenhouse `flyzipline`, 263 postings (263/263 name Zipline; page renders by script). jobs_early 8 (intern titles). Cities count each listed location of a posting.
  - **Open Cosmos**: Pinpoint `open-cosmos.pinpointhq.com` (linked from its careers page), 64 postings via postings.json; 34 postings give only "Oxfordshire" (county) and are left out of jobs_by_city.
- `review.jsonl`: 3 records, 26 offices, check.py 0 issues.
  - BAE Systems: 21 US offices of BAE Systems, Inc. from the Phenom city facet (Nashua 398 ... York 22), city-centre pins from known_pins.tsv or English Wikipedia. Left out as sensitive or base-adjacent: Wallops Island, Hill AFB, Saint Inigoes, Norfolk, Jacksonville, Radford, Fort Walton Beach, Fairborn, Annapolis Junction, Louisville, Clearfield. Endicott (94) and Greenlawn (47) left out: their Wikipedia pages had no wgCoordinates. **Human check:** the state for each city is inferred (facets give city and state separately), e.g. Westminster = Colorado, Hudson = New Hampshire, Wayne = New Jersey, York = Pennsylvania; and the facet counts include hybrid postings.
  - Zipline: Lagos, Phoenix, Amarillo (2+ single-location postings each). Not added: Abuja (2; no known pin, no time), Pambegua (3; small town hub), Ann Arbor (8, all listed jointly with South San Francisco).
  - Open Cosmos: Pallini (Greece) and Coimbra (Portugal), pins from English Wikipedia. Didcot (10) not added: we already have Harwell (the campus next to Didcot).
- `rejected.tsv`: 33 firms with reasons.

## Sources and reliability
- Greenhouse boards API, Pinpoint postings.json, Phenom eagerLoadRefineSearch block: live counts, reliable as snapshots.
- English Wikipedia (11 requests, 3 s apart, no 429).
- Web searches used: 2 of 4 (Leonardo DRS, Iridium boards); both found only aggregators or a robots-blocked iCIMS host.

## Not reached
- The rest of `targets.tsv` beyond the firms in rejected.tsv: Bombardier, Amazon Leo, Red Cat, Skyroot, Agnikul, Arianespace, Spacebel, Martin-Baker, Volocopter (no link), Panasonic Avionics, Continental Aerospace and most Asian firms.
- The `no count` primes (Lockheed, GD, Rheinmetall, Fincantieri, ST Engineering, Elbit, Naval Group): no new route this round.
- Austal: a human could decide whether to set the Australia-only Workday count (57) or find Austal USA's board.
