# Wave 40: tech_cov_m (continuation of wv39/tech_cov_l)

Stopped at about 08:05 UTC on the coordinator's wrap-up call (usage budget). No background processes were started.

## Outcome
- raw.jsonl: 4 records: Insta360, Udaan, Nium, Retool (checker `python ../check_raw_tech.py raw.jsonl`: 0 issues).
- rejected.tsv: 5 lines (Realme, Ele.me, Noon, Careem, Kredivo).
- review.jsonl: none. No further offices were found for Info Edge or Loft on their own pages (see below).
- Web searches used: 2 of 2 (Udaan valuation; Nium valuation).

## Sources and reliability
- Insta360: own About page insta360.com/about (offices: Los Angeles, Tokyo, Berlin, Shenzhen, Hong Kong; founded 2015; product timeline). stockanalysis.com market-cap history (S&P Global data, in CNY: 94.19B at 31 Dec 2025, 70.98B at the 11 Jun 2025 listing, 43.31B on 22 Dec 2026). English Wikipedia infobox (native name, SSE 688775, founder JK Liu, co-founders mentioned). Medium.
- Udaan: own about-us page (founded 2016 by Amod Malviya, Sujeet Kumar and Vaibhav Gupta; HQ Bengaluru). Business Standard 7 Jan 2021 and 14 Dec 2023 ('valued at $3.1 billion in its last equity funding round of $289 million in January 2021'). Good.
- Nium: own about-us page (co-HQ San Francisco and Singapore; offices London, Valletta, Amsterdam, Vilnius, Mumbai, Tokyo; founded 2014 by Prajit Nanu and Michael Bermingham; formerly Instarem). The Corporate Treasurer, 9 Feb 2022 ('doubles its valuation to $2 billion, its regulatory filings show'; rest of the article is paywalled). Good.
- Retool: own newsroom post 27 Jul 2022 ('raised $45M at a $3.2B valuation'), JSON-LD on the same page (founded 2017; 1550 Bryant Street, San Francisco), own careers page (SF, New York, Salt Lake City, London offices). HQ street pin from the US Census geocoder (street-and-number match). Good.

## Borderline calls for a human
- Insta360: the market-cap source states CNY, not USD. CNY 94.19bn at the end of 2025 is about USD 13bn at the 2025 exchange rates (7.0-7.35 CNY per USD), so I counted it as clearing the USD 10bn listed bar; drop it if a USD-stated figure is required. Category big_tech (devices), following Garmin, Anker and Logitech. employees null: stockanalysis gives 4,214, undated (and under 5,000 anyway). HQ address 'Jinlitong Financial Center' comes only from stockanalysis's profile; pinned at the city centre. founders 'JK Liu, and others' because Wikipedia says he 'met his co-founders'. Products are three names from the own timeline (Ace Pro 2, GO Ultra, Insta360 Flow 2 Pro); the X-series cameras weren't matched in my extract.
- Udaan: the $3.1bn (January 2021) is its last disclosed valuation; search snippets (multiples.vc, not read) say later rounds (Dec 2023, Feb 2025) were at about $1.8bn. funding_note says only 'Valued at $3.1bn in January 2021'. Category consumer_internet (B2B e-commerce marketplace); enterprise could also be argued. Only the Bengaluru HQ written ('offices in all metros' but none named). No funding total (Business Standard gives $1.52bn before the Dec 2023 round; I didn't add rounds).
- Nium: co-headquartered in San Francisco and Singapore; I set Singapore as HQ (the news source calls it Singapore-based) and San Francisco as an office. A search snippet says a June 2024 Series E was at a $1.4bn post-money valuation (not read from a source), so the $2bn mark is from February 2022 only. employees null ('700+'/'750+' are floors).
- Retool: now markets 'RetoolOS, the operating system for enterprise AI'; founded 2017 as an internal-tools builder, so treated as dev_cloud, not AI-native. founders empty (no read source names them). products only 'RetoolOS' (the homepage gave no other product names in my extract).

## Blocked or refused
- www.noon.com: robots.txt bars us (ROBOTS_DENY on /about-us/). Not contacted again.
- www.naukri.com: robots.txt bars /contactus (ROBOTS_DENY). Not contacted again.
- No 403, 429, 430, bot-check or empty-202 answers were met this wave.
- Pages that answered 404: en.wikipedia.org/wiki/Kredivo, /wiki/Noon.com, /wiki/Noon_(company); companiesmarketcap.com /insta360/ and /arashi-vision/; ma.tt/2021/02/automattic-funding/; retool.com/blog/series-c-2 and /newsroom/series-c-2.
- retool.com/blog, seismic.com/newsroom and sorare.com/press answered 200 but showed no valuation text or links in the extract (probably JavaScript-rendered).

## Not reached
- Further offices for Lufax (not tried). For Info Edge the own contact pages give only the Noida corporate and New Delhi registered offices; for Loft the institutional page names no other cities. Neither has an own office list that I found.
- Valuation sources for Sky Mavis, Yanolja, Kakao Mobility, Karrot and CloudWalk (Brazil): not tried this wave (no searches left; no known own-announcement URL).
- Sorare (own press page has no valuation text; fr/en Wikipedia cite Forbes/CNBC only), StockX, Patreon, Seismic, Automattic, Klook: still unsettled from earlier waves; not settled here.
- Zetwerk (scope question) and Akulaku: not checked.
- Insta360 headcount from its own annual report (SSE filing) and more product names; Nium and Udaan headcounts.

## Files
- scripts/ws.py (fetch and grep, per-host refusal stop; copied from wave 39 with the tools path changed), sa.py (fetch and regex extract), wr1.py-wr4.py (writers). w*.out are fetch extracts. No raw downloads kept (dl/ holds robots files only).
