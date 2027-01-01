# Wave 31: tech_recheck16 (continuing wave 30's tech_recheck15)

## Result
- raw.jsonl: 5 records (Ripple, Gong, PhonePe, Razorpay, Pennylane); check_raw_tech.py: 0 issues.
- rejected.tsv: 6 lines (Trip.com Group already in known_tech.tsv; Alan is an insurer; Tanium, Monday.com, Krafton, Toss unsettled).
- 4 of 4 web searches used (Monday.com market cap; Alan valuation; PhonePe $12bn release; Pennylane 2026 valuation). Started 08:27 UTC, finished about 08:37 UTC.

## Sources and reliability
- Ripple: own press release of 5 Nov 2025 ($500m at a $40bn valuation), ripple.com/careers/locations (London, SF, Singapore, New York), ripple.com/company ('1000+ Employees', a floor, so employees null), its own Greenhouse board (all 99 postings name Ripple and link to ripple.com/careers/all-jobs) for Chicago, São Paulo, Sydney, Dublin, Miami, Toronto (2+ on-site postings each). Wikipedia infobox for founded 2012 and founders Chris Larsen, Jed McCaleb. HQ 600 Battery St street pin from the US Census geocoder.
- Gong: own blog of 3 June 2021 ('Gong is now valued at $7.25B'), gong.io/about (co-founders Amit Bendov and Eilon Reshef, eight office addresses), gong.io/careers, its Greenhouse board 'gongio' (all 65 postings name Gong) for Berlin and London. Census street pins for SF, Chicago, Austin; Lehi missed (city pin, street in address). No en Wikipedia page.
- PhonePe: own press release of 19 Jan 2023 ($12bn valuation, General Atlantic; 'Founded in December 2015'); about-us page for the three founders; Wikipedia infobox for HQ (Salarpuria Softzone, Bengaluru) and parent Walmart. The press page shows a 'Preview Mode: draft content' banner but carries the dated release text.
- Razorpay: own newsroom release of 20 Dec 2021 (Series F, valuation $7.5bn; Harshil Mathur and Shashank Kumar named as co-founders); razorpay.com/about for HQ address. en Wikipedia 404.
- Pennylane: Maddyness 20 Jan 2026 (valued at EUR 3.5bn, TCV round; Arthur Waller co-founder and CEO), SiliconANGLE 20 Jan 2026 ('Paris-based'; $204m; reported $4.25B citing Bloomberg), Pennylane's own blog of 7 Apr 2025 (EUR 75m round).
- Market caps: stockanalysis.com market-cap pages (S&P Global data; robots allows) give year-end values only.
- Blocked/unusable: none refused this round. krafton.com robots.txt answered 403 (counts as no rules); not used further.

## Borderline calls for a human
- Gong: its own boilerplate now calls it a 'Revenue AI Operating System'; written as enterprise_software (revenue-intelligence SaaS founded before the LLM wave), not AI-native. A human may disagree. founded left null (the June 2021 blog says 'We started Gong exactly five years ago', which implies 2016 but is not a stated year). HQ San Francisco from the first address on the About page (the legal entity is Gong.io Ltd.). The board's 'Salt Lake City' postings probably mean the Lehi UT office; no separate SLC office written.
- Ripple: founders per Wikipedia infobox (Chris Larsen, Jed McCaleb); the firm's own site was not read for founders. funding_usd_bn null (no total stated). Ripple's Dubai office (press-release title only) not written.
- PhonePe: parent Walmart from Wikipedia's infobox only. Only the HQ office written (the June 2022 US engineering office post names no city). employees null.
- Razorpay: founded null (release says 'these seven years' in Dec 2021, no year stated). Only the HQ written.
- Pennylane: Maddyness says EUR 3.5bn; CFNEWS (snippet only) EUR 3.6bn post-money; SiliconANGLE reports $4.25B citing Bloomberg. founded and employees null (Maddyness gives a target of 1,200 staff by end-2026, not a headcount). Only Paris written.
- Tanium: the schema's category table names Tanium as a security example, but no 2021+ valuation source was read (its Jan 2021 $150m release states none).
- Monday.com and Krafton: likely above USD 10bn at some 2025 date, but no page read states a 2025 figure at or above it.

## Not reached
- Toss/Viva Republica own-source valuation (toss.im has no funding page in its sitemap), Krafton's own IR for 2025 market cap/headcount, Monday.com 2025 market cap from a stating source, Alan (excluded as insurer), Dassault's office finder, Rippling's other offices, UKG and McAfee left alone as before.
- Scripts: w1.py-w17.py (fetches via tools/t.py), wr1.py-wr6.py (write records). dl/ holds only robots files.
