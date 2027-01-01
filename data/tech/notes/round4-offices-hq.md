# Wave 10: offices for tech firms held at HQ only, US first (tech_offices_hq)

Checked 2026-12-15/16 (UTC). Output: `review.jsonl` (`add_offices` only), `rejected.tsv`, this file. Scripts in `work/`
(`probe.py` robots + Workday/Greenhouse/Ashby guesses, `pages*.py` own pages, `garmin*.py` Garmin careers city pages,
`build.py` copied from prior-tools with this folder's path, `dec.py` choices and reasons). Probe results in `out/*.json`,
page text in `out/pages/`, Wikipedia pins in `out/wikicoords.json` (seeded from the r9* rounds' caches). No web searches.
One background run (Garmin city counts, the harness moved it to the background after 180 s; it has its own time cap).

## Added
- Wayfair +6: its careers 'Locations' page (aboutwayfair.com/careers/locations) lists corporate offices Boston (Global
  HQ), Mountain View, Toronto, London, Galway, Bangalore (filed as Bengaluru), Shanghai. Customer-service centres, retail
  stores and fulfilment/home-delivery sites on the same page left out.
- Jack Henry & Associates +12: careers.jackhenry.com job-search/alert 'Location' selector lists 14 work locations.

## Sources and reliability
- Own pages: first-party, current. robots.txt checked for each firm's own site before use (garmin.com, zebra.com,
  verisign.com, jackhenry.com, corpay.com, wayfair.com, unity.com, grafana.com, highspot.com, paycom.com all allow the
  root; nintendo.co.jp bars /corporate/en/).
- Pins: all `precision: "city"`, repo gazetteer or the city's English Wikipedia page. No geocoder.

## Borderline calls for a human
- Jack Henry: the list is the careers site's location selector, not a page titled 'offices'. Shawnee Mission KS left out
  (a postal name for several Johnson County cities, next to Lenexa). Branson and Elizabethtown are small towns but are in
  the firm's own list.
- Wayfair: Bangalore filed as Bengaluru (our gazetteer's name).

## Blocked or empty this round
Workday tenant guesses all answered 422 (zebra, garmin, verisign, jackhenry, fleetcor, corpay, unity) or 401 (wayfair).
Greenhouse/Ashby slugs 404 for unity, unitytechnologies, wayfair, highspot, paycom, grafana. autodesk.com and adp.com
pages 403; corpay, paycom, highspot, paychex, zebra, infor location URL guesses 404; arista contact page loads by script.
See rejected.tsv.

## Leads not used
- Garmin: careers.garmin.com/jobs/locations (read 2026-12-15) lists job cities for Canada, Chile and the US only: Atlanta,
  Austin, Boulder, Brea, Cary, Chandler, Chanhassen, Cochrane, Dartmouth, Elkhart, Fort Pierce, Goleta, Little Rock,
  Louisville, Mesa, Miami Beach, Middlebury, Miramar, New Century, Olathe, Orlando, Portland, Reno, Sacramento, Salem,
  Salt Lake City, San Antonio, Santa Rosa, Santiago de Chile, St. Louis, Summerville, Tucson, Tulsa, Wichita, Yarmouth.
  Per-city pages (`/jobs/locations/city/<City>`) load their postings by script, so no counts; not added (the 2+ on-site
  postings rule can't be checked). A human could pick the known engineering sites (Chandler, Salem, Cary, Yarmouth, Tulsa,
  Wichita, Miramar) from another first-party source.

## Not reached (stopped on the coordinator's wrap-up call)
Japan and Korea (LY Corporation beyond its overview page, Sega Sammy, Nexon, Naver, Capcom, Kakao, OBIC), Meta, Uber,
Supermicro, NetApp, Roper, Constellation, Shopify, Twilio and the rest of the US list, and all non-US/non-JP/KR targets.
