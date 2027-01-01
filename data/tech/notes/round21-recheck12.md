# Wave 27: tech_recheck12 (continuing wave 26's tech_recheck11)

## Result
- raw.jsonl: 2 records (SolarWinds, Medallia); check_raw_tech.py: 0 issues.
- rejected.tsv: 6 lines, none a firm rejection (UKG, McAfee blocked or unsettled; Collibra, MoonPay, Alchemy, Tongcheng Travel not reached).
- 0 of 4 web searches used. Started 03:34 UTC, deadline 03:43 UTC.

## Sources and reliability
- solarwinds.com (robots allows): /company/contact-us lists the offices with street addresses (HQ 7171 Southwest Parkway Bldg 400, Austin TX 78735; Charlotte; Reston (federal); Singapore (APJ HQ); Manila office in Bonifacio Global City, Taguig; Bengaluru; Mumbai; Brno; Cork (EMEA HQ); Krakow). /company/about-us is 404. US Census geocoder matched the Austin HQ (street pin); the rest are known_pins.tsv city pins.
- en.wikipedia.org/wiki/SolarWinds: founded 1999 in Tulsa, founders Donald and David Yonce, HQ Austin, products, 2,305 employees (Dec 2022), public 2018-April 2025, bought by Turn/River Capital April 2025.
- medallia.com (robots allows): /contact-us/ 'Our Offices' gives 13 offices with addresses. en.wikipedia.org/wiki/Medallia: founded 2001, founders Borge Hald and Amy Pressman, HQ Tysons VA, Thoma Bravo $6.4bn take-private (Oct 2021), Blackstone-led creditor group took over (cited 18 June 2026).
- www.mcafee.com: Akamai 403 'Access Denied' on robots.txt and every page tried; treated as blocked.
- ukg.com: the one allowed retry answered 200 but the release URL now redirects to /company/newsroom (release gone); no 429 this time.

## Borderline calls for a human
- Medallia: employees left null because Wikipedia's 2,037 (January 2021) cites the 10-K (SEC-only). It qualifies only via the $6.4bn take-private price (October 2021); check that this counts as a valuation under the schema bar. hq_city 'Tysons' (Wikipedia) while the street address says McLean VA 22102; pin is the Tysons city pin.
- SolarWinds: employee figure is from December 2022 (newest on Wikipedia); confidence medium. Left out the 'Latin America Miami office' (78 SW 7th Street #9147, Miami), whose suite number looks like a mail drop. category dev_cloud with tag observability (network and systems monitoring).
- McAfee: Wikipedia gives founded 1987, founder John McAfee, HQ San Jose, employees '1,800+ (2023)'; a human with a browser could read mcafee.com for offices.

## Not reached
- UKG (needs a ukg.com page stating headcount), Collibra (needs a readable collibra.com page), MoonPay, Alchemy, Tongcheng Travel. Picnic, PayFit and Ellucian still await human calls (wave 23).
- Scripts: w1.py-w9.py (fetches via tools/t.py), wr1.py-wr2.py (write records).
