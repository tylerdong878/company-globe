# Wave 20: tech_recheck6a (continuing wave 19's not-reached list)

## Result
- raw.jsonl: 1 record (Island). `python ../check_raw_tech.py raw.jsonl`: 0 issues.
- rejected.tsv: 7 lines, none a firm rejection: 3 unsettled (PayFit, MoonPay, ConsenSys) and 4 not reached (ManoMano, Adevinta, GoStudent, Alchemy).
- No web searches used. Started 07:54 UTC. The deadline moved from 08:08 to 08:00 UTC, so I stopped at about 07:58.

## Sources and reliability
- island.io: the press release (24 Sep 2026) states the $6.4bn valuation and 1,000 employees, and names Mike Fey and Dan Amiga as co-founders. The /about page lists the offices Dallas, London and Tel Aviv. Island's own site, so reliable.
- payfit.com/press links its Series E release PDF on datocms-assets.com. The PDF was parsed with pdftotext and then deleted.
- web.archive.org CDX answered once and then returned empty.

## Borderline calls for a human
- Island: HQ is Dallas because of the release dateline and because the about page lists Dallas first. founded is null: the release says only 'since its 2022 launch', and no founding year was read. funding_usd_bn is null because no source we read states a total. Category is security (enterprise browser), not AI-native, although its copy now leads with AI agents.
- PayFit: €1.82bn (January 2022) would pass the bar only after converting to USD at that date's rate (about $2.05bn). I did not convert. Your call. The PDF's date line says 2021, but the filename and its account of the earlier round point to 2022.

## Blocked
- about.manomano.com: robots.txt bars us.

## Not reached / for the next round
- Adevinta: read /careers/locations/ and /press-room/ (and check whether it is a classifieds marketplace or a media group). GoStudent: /de-de/pressebereich/. Alchemy: the 2022 Series C release (the newsroom is JS-rendered). MoonPay: newsroom posts. ConsenSys: retry the CDX query for consensys.net/blog/press-release/ and for consensys.io/blog/.
- Scripts are in w/ (a1, a2, a4 bulk fetchers and rec_island.py).
