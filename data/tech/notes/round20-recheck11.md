# Wave 26: tech_recheck11 (continuing wave 25's tech_recheck10)

## Result
- raw.jsonl: 0 records. rejected.tsv: 8 lines, none a firm rejection (UKG half-done; the rest not reached).
- 1 of 4 web searches used (UKG release headcount). Started 03:19 UTC with the deadline at 03:30 UTC, so about 10 minutes of work.

## Sources and reliability
- ukg.com (robots allows): /about-us and /company/newsroom carry Organization JSON-LD with the HQ address 900 Chelmsford St, Lowell, MA 01851. The US Census geocoder matched it at lng -71.325826, lat 42.616109. Release boilerplate (the 'AI productivity paradox' release, about Aug-Oct 2026) says 'more than 80,000 organizations worldwide' and has no headcount.
- ukg.com then answered HTTP 429 to every newsroom release we tried (four tries over about 2.5 minutes with backoff, the last at 03:23 UTC). We did not retry further and did not use archives to get around it.
- en.wikipedia.org/wiki/UKG (title 'UKG_(company)' is 404): infobox gives founded April 1, 2020 (merger of Ultimate Software and Kronos), dual HQ Weston FL and Lowell MA, owners H&F and Blackstone. It has no employee count. The $22bn valuation is from the 2020 merger announcement, so it does not meet the 'since 2021' bar.

## For a human
- UKG: search results (ukg.com only) say releases from 2024-25 state 'more than 15,000 employees' (U Krewers). Candidate pages: https://www.ukg.com/company/newsroom/ukg-earns-spot-forbes-americas-best-large-employers-list-once-again and https://www.ukg.com/company/newsroom/ukg-ranks-3-best-place-work-it; also https://www.ukg.com/company/newsroom/ukg-launches-global-innovation-hub-bulgaria (a Sofia office lead). A short fetch once the 429 clears should settle the record. Category: enterprise_software (HR, payroll), tags hr_software. Founders: none (formed by merger). known_pins.tsv has Lowell MA; Weston FL is not in it.

## Not reached
- UKG (see above), Collibra, MoonPay, Alchemy, Tongcheng Travel, SolarWinds, McAfee, Medallia. Picnic, PayFit and Ellucian still await human calls (wave 23).
- Scripts: w1.py-w10.py (fetch + grep via tools/t.py; t.get returns a dict with 'status', 'url', 'body').
