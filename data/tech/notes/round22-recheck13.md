# Wave 28: tech_recheck13 (continuing wave 27's tech_recheck12)

## Result
- raw.jsonl: 5 records (MoonPay, Alchemy, Collibra, OpenSea, JumpCloud); check_raw_tech.py: 0 issues.
- rejected.tsv: 4 lines: Tongcheng Travel (fails the listed-firm bar, market cap about US$6-7bn), StockX (unsettled: valuation only from Reuters), UKG and McAfee (not retried, per TASK).
- 4 of 4 web searches used (Alchemy valuation announcement; Tongcheng market cap; Collibra press release URL; JumpCloud Series F release). Started 07:35 UTC, deadline 07:47 UTC.

## Sources and reliability
- en.wikipedia.org/wiki/MoonPay (200): founded 2019, founders Ivan Soto-Wright, Victor Faramond, Maximilian Crown, HQ Miami, $3.4bn valuation at the November 2021 $555m round (cites Financial News 'valued at $3.4bn after Coatue and Tiger injection' among others; some of its refs are Business Insider/Markets Insider, which are barred, but the valuation also rests on the FN London and Bloomberg refs). New US HQ in New York (April 2025); Helio and Iron acquisitions (2025).
- api.lever.co/v0/postings/moonpay (200): 23 postings naming MoonPay; New York 4, Bengaluru 4 (hybrid/on-site); London 1, Amsterdam 1, rest remote. Ashby and Greenhouse slugs 'moonpay' are 404. moonpay.com/about is 404; /contact 200 but gave no office text (JS page).
- alchemy.com (robots allows): /blog/alchemy-equity-investment gives '$200M Investment at $10.2B Valuation' (Feb 2022) and 'Joe Lau, CTO and co-founder'; /careers lists 'San Francisco / New York' and 'Bucharest' and links the Ashby board 'alchemy' (14 postings: SF 6, NY 5, Bucharest 2). /about is 404. SiliconANGLE (8 Feb 2022) names Nikil Viswanathan co-founder and CEO.
- collibra.com (robots allows): /contact-us now answers 200 and lists every office with street addresses (Global HQ Brussels, North America HQ New York, Raleigh, Arlington VA public-sector unit, London, Prague, Ghent (Raito BV), Paris, Munich, Amsterdam, Wroclaw, Alcobendas, Stockholm, Saint John NB, Melbourne). The Series G release itself is 404 (both /company/ and /us/en/ paths), but the Snowflake-investment release says 'In November 2021, Collibra announced $250 million in Series G funding, more than doubling its valuation to $5.25 billion'. /company/about-us is 404. SiliconANGLE's WP REST search answered 403 (not retried).
- en.wikipedia.org/wiki/Alchemy_(company) is a defunct film distributor (same-name trap); no Wikipedia page used for the blockchain firm.

## Borderline calls for a human
- Alchemy: founded left null (2017 appears only in search-result summaries, not on a page read). hq_city San Francisco from the careers page listing SF first and the largest job count there; no page read says 'headquartered'. Founders list is the two people the sources call co-founders; no source gives a founder count. employees null (Feb 2022 blog says 'just under 50', not current). funding_usd_bn null: no source states a total. category dev_cloud with tag crypto.
- MoonPay: employees null (only a 2021 'staff of 130', cited to Markets Insider, barred). category fintech, tag crypto. Offices only where two or more on-site postings exist (New York, Bengaluru) plus the Miami HQ; London/Amsterdam/Lisbon not added. Wikipedia also reports (19 Dec 2025) talks with ICE about an investment; not used.
- Tongcheng Travel: rejected on market-cap figures that came from web-search summaries of finance sites (Yahoo Finance, TradingView), not a page read; a human may want to confirm on HKEX.

- Collibra: founded and founders left null/empty (no page read states them; Wikipedia has no article). employees null. category dev_cloud, tag data_governance (data catalogue/governance platform; enterprise_software is the alternative). Left out Saint John NB (44 Chipman Hill Suite 1000 looks like a registered-office address) and London's second address (Broadgate Tower, same city). Ghent is listed under Collibra's Belgium entry but belongs to Raito BV (an acquired unit); kept. Raleigh pin is the known_pins.tsv row (35.8542, -78.7619), which sits north-west of downtown.

- OpenSea: only the Miami HQ (Wikipedia); its Ashby board 'OpenSea' has 2 postings (NYC 1, remote 1), too few for a New York office. employees null (July 2022 '~20% laid off' gives no count). category fintech (crypto/NFT trading) vs consumer_internet (marketplace) is a judgement call. Valuation cites The New York Times (a TechCrunch ref also exists but is not relied on).
- StockX: checked en.wikipedia.org/wiki/StockX (founded 2015, Detroit, founders Dan Gilbert, Josh Luber, Greg Schwartz, Chris Kaufman; offices London, Eindhoven) but its only post-2021 valuation ($3.8bn, April 2021) is quoted from Reuters (barred); not written, logged in rejected.tsv as unsettled.

- JumpCloud: only the Louisville CO HQ (Wikipedia says the firm went fully remote during COVID); valuation and 'over $400 million' total from its own release (jumpcloud.com/press/seriesFclose, 19 Oct 2021); funding_usd_bn null because 'over' is not an exact total. category security (identity/access) vs enterprise_software is a judgement call. Wikipedia's valuation ref is TechCrunch (barred), not used.

## Not reached
- ActiveCampaign, Talabat (the last names on wave 15's list not yet in our data or prior outputs). Picnic, PayFit and Ellucian still await human calls (wave 23). UKG and McAfee left alone per TASK.
- Scripts: w1.py-w13.py (fetches via tools/t.py), wr1.py-wr5.py (write records). No raw page downloads were saved (dl/ holds only robots files).
