# Wave 21: tech_recheck7 (continuing wave 20's tech_recheck6b / 6a lists)

## Result
- raw.jsonl: 1 record (Talkdesk). `python ../check_raw_tech.py raw.jsonl`: 0 issues.
- rejected.tsv: 7 lines, all "not reached" (Topicus, Nuvemshop, Picnic, Tongcheng Travel, Adevinta, GoStudent, Alchemy). None is a firm rejection.
- No web searches used. Started 08:07 UTC (about 8 minutes before the 08:15 deadline).

## Sources and reliability
- talkdesk.com/press-releases-sitemap.xml led to the Series D release (12 Aug 2021): raised $230m, 'now valued at more than $10 billion'. Talkdesk's own site, so reliable. Passes the private-valuation bar if 2021 is inside the schema's "since" window (a human should check the year cut-off in SCHEMA_tech.md).
- talkdesk.com/about-us/: 'started in 2011 when our founder and CEO, Tiago Paiva'.
- Greenhouse board talkdesk2 (linked from talkdesk.com/careers/): 44 postings; on-site cities with 2 or more: Bellevue 5, Porto 4, Austin 2, Bengaluru 2. Used for offices.
- topicus.com: homepage 200, /investors/ 404. No headcount or market cap on the homepage.
- Note for scripts: tools/t.py's get() returns a dict {'status','url','body'}; use r['body'].

## Borderline calls for a human
- Talkdesk founders: only Tiago Paiva, because Talkdesk's own pages call him 'our founder'. Cristina Fonseca is widely described as co-founder, but no page we read names her, so she is left out. Add her if a source is found.
- Talkdesk employees null: the release says 'nearly 2,000' in 2021 (approximate and old), so it is not used as headcount.
- Talkdesk HQ is San Francisco from the release's dateline. Lisbon, Salt Lake City, London, Chicago, Denver and others had only one on-site posting each, so they are not listed as offices. Large Portuguese sites (Lisbon, Coimbra) may exist but were not confirmed.
- Talkdesk now markets AI agents heavily. It is classed as enterprise_software (cloud contact-centre), not AI-native.

## Not reached
- Topicus: read its Q3 2026 results release on topicus.com/news/ (headcount or market cap) and decide whether a Constellation Software subsidiary counts on its own.
- Nuvemshop, Picnic, Tongcheng Travel, Adevinta (/careers/locations/, /press-room/), GoStudent (/de-de/pressebereich/), Alchemy (2022 Series C release), and wave 20's open names (PayFit, MoonPay, ConsenSys, ManoMano).
- Scripts are in w/ (td*.py Talkdesk fetchers, rec_td.py, upd.py, tp.py).
