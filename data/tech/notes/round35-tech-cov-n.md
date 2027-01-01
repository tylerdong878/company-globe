# Wave 41: tech_cov_n (continuation of wv40/tech_cov_m)

Stopped at about 16:08 UTC when the coordinator called wrap-up (usage budget). No background processes were started.

## Outcome
- raw.jsonl: 2 records: Seismic, Automattic (`python ../check_raw_tech.py raw.jsonl`: 0 issues).
- rejected.tsv: 6 lines (Zetwerk out of scope; Klook bar not shown; StockX, Patreon, Sorare and Sky Mavis not settled).
- review.jsonl: none.
- Web searches used: 2 of 2 (Automattic 2021 valuation; Seismic 2021 valuation).

## Sources and reliability
- Seismic: its Business Wire press release of 16 Aug 2021 as posted by its investor JMI Equity (jmi.com). It says 'Seismic now valued at approximately $3 billion' after a $170m Series G led by Permira, with HQ in San Diego. The own newsroom boilerplate (seismic.com/newsroom, read 2026-12-24) confirms the San Diego HQ ('offices across North America, Europe and Asia-Pacific', 2,500 organizations). Product names come from the own site navigation. Good.
- Automattic: post by founder and CEO Matt Mullenweg on ma.tt, 16 Aug 2021 ('$250M share buyback at a $7.5B valuation'; February 2021 primary round of $288M). Own about page automattic.com/about: 1,325 Automatticians, remote-first since 2005, 'NoHo, NYC and Mission, SF spaces', JSON-LD foundingDate 2005-08-01. English Wikipedia gives the San Francisco HQ and lists Matt Mullenweg as founder. Good. ma.tt's WordPress REST search (/wp-json/wp/v2/posts?search=) worked and found the post.
- Zetwerk: own site (zetwerk.com, redirected to /en-us/) presents manufacturing services: castings, forging, CNC machining. Rejected as out of scope.
- Klook: en Wikipedia /wiki/Klook_(company) (the right page; /wiki/Klook is something else) and an SCMP article. Neither gives a valuation of $2bn or more.

## Borderline calls for a human
- Seismic: the valuation source is the firm's own press release, but the copy read was hosted by investor JMI Equity, not seismic.com (the own newsroom list is JavaScript-rendered). Fields left empty: founded and founders (no source read gives them), employees (none found; the homepage's '3,600 employees' figure is about a customer, Elastic, not Seismic). Only the San Diego HQ is written, because no own page names office cities and the careers board links only to LinkedIn (barred). Tag 'sales_enablement' is not in the schema's example list. Highspot is already in known_tech.tsv with parent Seismic.
- Automattic: the $7.5bn is from a share buyback (a share sale), announced by the founder on his personal blog rather than an automattic.com page. I counted that as the firm's own announcement. Wikipedia's own citation for the $7.5bn is TechCrunch (barred), so I did not use it. Category is enterprise_software, following Wix, Squarespace and Webflow. The headcount of 1,325 comes from the undated own about page, read 2026-12-24 (Wikipedia gives 1,479 for 2025). funding_usd_bn is null because no total is stated. Offices: San Francisco (HQ) and New York, from the own 'NoHo, NYC and Mission, SF spaces'.
- The investor-hosted press release and the founder's blog post: a human should confirm these count as each firm's own announcement.

## Blocked or refused (this wave)
- www.bluehost.com: HTTP 403 on its blog post about Automattic's valuation. Recorded in refused.txt and not contacted again.
- stockx.com: HTTP 403 on /about/press/. Recorded and not contacted again.
- www.wpnews.io: robots.txt bars us (ROBOTS_DENY). medium.com: robots.txt bars /feed/sorare.
- No 429, 430, bot-check or empty-202 answers.
- 404s: en.wikipedia.org/wiki/Zetwerk and /wiki/Zetwerk_Manufacturing; seismic.com/company/about-us/; tech.eu /wp-json/ search; www.kedglobal.com/search; zetwerk.com/about-us/; the channelnewsasia.com Klook IPO article.
- No Greenhouse board for slug 'seismic'.

## Not reached
- Valuation sources for Yanolja, Kakao Mobility, Karrot (Danggeun Market) and CloudWalk (Brazil): not tried this wave. KED Global's search URL guess answered 404.
- Sky Mavis: only an Axie Substack archive search was tried, without a result.
- Sorare and Patreon: valuation still unsourced. Next steps are fr/de Wikipedia citations other than Forbes, CNBC or TechCrunch, and Axios. StockX: its own site refuses us.
- Akulaku: not checked.
- Headcounts for Insta360, Nium and Udaan from their own pages (now in known_tech.tsv, so they would be review.jsonl updates): not reached.
- More offices for Seismic and Automattic (founded year and founders for Seismic).

## Files
- scripts/ws.py: fetch and grep. Copied from wave 40 with the tools path changed, and it now keeps a persistent per-host refusal file, refused.txt, checked before every request. scripts/wref.py: finds a Wikipedia citation for a phrase. scripts/ss.py: Substack archive. scripts/wp.py: WordPress REST search and sitemap scan. scripts/wr1.py and wr2.py: writers. w*.out: fetch extracts. No raw downloads are kept; dl/ holds robots files only.
