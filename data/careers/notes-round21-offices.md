# Quant offices for HQ-only firms beyond the 250 biggest, wave 11 (2026-12-17): notes

## Method
- `targets.tsv`: 328 firms, all with a website. 107 of them were already read by round 19 (`prior-tools/scan.jsonl`); they were not re-read (rejected with that reason).
- `tools/scan.py` (PID 954, launched once, exited by itself): for the other 222, fetch the homepage through `t.get` (robots.txt first), follow up to 5 same-site links whose URL or text says contact/location/office/about/team/global/联系/关于, and list mentions of ~200 city names (English and Chinese). Snippets in `work/scan.jsonl`, summary in `work/hits.txt`.
- `tools/scan2.py` (PID 1726, launched once, exited by itself): for the 87 sites where pass 1 read at most 2 pages, try fixed paths /contact, /contact-us, /locations, /offices, /about-us, /about. Snippets in `work/scan2.jsonl`. It found nothing new.
- `tools/scan3.py` (PID 2360, launched once): re-read the 200-status pages of the 162 readable sites, grepping for office wording ("offices in", "other offices", escritório, Niederlassung, 分公司, 办公地址 ...) and JSON-LD `addressLocality`, to catch cities outside the fixed list. Snippets in `work/scan3.jsonl`.
- Pages parsed in memory; nothing saved but the snippets. Each candidate was read by hand from the snippet; only cities the firm's own page names as its office were added. City-centre pins from English Wikipedia (`t.wiki`), `precision: "city"`.

## Sources and reliability
- Firms' own homepages, contact and about pages: primary and reliable for current offices. Most city mentions are biographies (universities, past employers), exchange lists or service-provider addresses in privacy notices, and were ignored.
- Greenhouse board `sevenresearch` (linked from Seven Research's site): 16 postings, all New York.
- English Wikipedia city pages for pins.

## Blocked / not reached
- 45 sites whose robots.txt gave no answer (status 0: mostly Chinese hosts unreachable from here): left alone.
- 6 sites whose robots.txt bars our user agents; 9 homepages returned 202/0/403/404 with no content.
- Job boards beyond those linked from the pages read (earlier careers rounds covered boards). NFA BASIC not used, as told.
- Offices named only on deeper pages or in script-rendered content would be missed.

## Borderline calls for a human
- **OTS Capital:** homepage says "Our group has multiple proprietary trading floors ... with physical offices in the United Kingdom, Dubai, Cyprus, South Africa and the Bahamas" that house traders for Optimal Traders and OTS Capital. Group floors, named mostly by country; not added. Dubai could be added if group floors count.
- **SQM Technologies:** homepage timeline "2027 Next Start trading in Japan | Set up the Brisbane office"; Brisbane may be a 2027 plan. Not added.
- **LO:TECH:** Series A news says the money will fund expansion into New York and Singapore (planned). Not added.
- **Realindex Investments / PL Capital AQUA:** office lists on their pages are the parents' (First Sentier Group; PL Capital/Prabhudas Lilladher branches). Not added, as with round 19's divisions.
- **Skynet Trading:** about page says "multiple offices across the globe" but names none. Not added.
- **Wright Research:** a registered office in Lucknow appears in its SEBI disclosure; HQ Mumbai. Not added (registration address, not a working office).

## Output
- `review.jsonl`: 1 firm, 1 office added (Nino Options: Paris, from its homepage "Offices in Amsterdam and Paris"; city-centre pin). `check.py ... quant`: 0 issues.
- `rejected.tsv`: 328 firms: 107 already read in round 19 and not re-read; 150 sites read with no second office named; 13 with specific reasons (above and in the file); 45 robots.txt unreachable; 6 robots.txt bans; 9 homepages without content.
- scan3 (office wording + JSON-LD) found only HQ localities and the cases above; nothing new beyond Nino Options.
- Yield was low: firms beyond the biggest 250 are mostly single-office shops, and their sites name only the HQ.

## Job-board pass
- `tools/boards.py` (PID 2875, launched once; stopped by that PID at 00:49 UTC before finishing, for the deadline): for the top 196 targets, tried the website's domain stem as a Greenhouse, Lever and Ashby slug. Hits: Lever `quantlane` (2 postings, both Prague = HQ) and Ashby `seldon` (London and San Francisco postings), which belongs to an AI startup, not Seldon Capital (same-name trap). Nothing added. Greenhouse and Lever passes may not have covered the full list before the stop.
