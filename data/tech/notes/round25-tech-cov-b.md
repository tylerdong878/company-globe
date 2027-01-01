# Wave 31: tech_cov_b (continuing wave 30's tech_recheck15)

## Result
- raw.jsonl: 5 records (Agoda, Ripple, PhonePe, Gong, Razorpay); check_raw_tech.py: 0 issues.
- rejected.tsv: 10 lines (Mercari, Fiverr, Elastic, CyberArk, Confluent, OpenText, Amdocs, monday.com, Tanium, Alan).
- 4 of 4 web searches used (all restricted to the firm's own domain, to find press-release URLs: Ripple, PhonePe, Gong, Razorpay).
- Started 08:28 UTC, deadline 08:46 UTC.

## Sources and reliability
- Agoda: own About page (agoda.com/about-agoda: HQ Singapore, part of Booking Holdings, 'more than 8,000 staff', '8,000 Employees', founded 2005, acquired 2007); own careers site careersatagoda.com (open roles per city; offices written for cities with 2+ roles, 15 incl. HQ); Wikipedia infobox for founders.
- Ripple: own press release 5 Nov 2025 ($500m at a $40bn valuation; $1bn tender offer at the same valuation); ripple.com/company ('1000+ Employees', '15+ Offices'); Greenhouse board 'ripple' (board name 'Ripple', postings say 'At Ripple, we're building a world where value moves like information'); Wikipedia infobox (founded 2012, founders Chris Larsen, Jed McCaleb, HQ 600 Battery Street). HQ street pin: US Census geocoder match.
- PhonePe: own press release 19 Jan 2023 ($12bn pre-money valuation, General Atlantic; founded December 2015); own About page (founders); own Contact page (registered address, Bellandur, Bengaluru).
- Gong: own press release 3 Jun 2021 ($7.25bn valuation, Series E $250m, total funding $584m); own About page (offices with street addresses); Greenhouse board 'gongio'. HQ street pin: US Census geocoder match for 201 Spear St.
- Razorpay: own newsroom 20 Dec 2021 ($7.5bn valuation, Series F about $375m, $740m raised since 2014, founders); own About page (HQ address, Adugodi, Bengaluru).
- Blocked/unusable: opentext.com answers HTTP 444 to everything (treated as refusing us); krafton.com 403; sangfor.com 403; about.mercari.com returned no text; tabby.ai about URL 404; toss.im no readable text; blueyonder.com about URL 404; SiliconANGLE search gave no Ripple hits.

## Borderline calls for a human
- Agoda: employees written as 8000 from 'Agoda in numbers 8,000 Employees' (the same page also says 'more than 8,000 staff', so it is a floor). Offices come from careers-site open-role counts (the page does not say the roles are on-site); New York City written as 'New York' to match known_pins.tsv. Wave 30 left Rippling's '6 k+' null; a human may prefer null here too.
- Ripple: employees null ('1000+' is a floor). Category fintech (crypto payments/custody). Offices from the Greenhouse board (2+ postings per city); Ripple says 15+ offices, so some are missing.
- PhonePe: its registered name is now 'PhonePe Limited (Formerly known as PhonePe Private Limited)', so it may have listed or be about to; if it is listed, bar 2 ('private') no longer applies and a market-cap source should replace the 2023 valuation. Only the HQ office written; no headcount read. Valuation is pre-money $12bn (2023).
- Gong: may count as AI-native (it now markets a 'Revenue AI' platform); written as enterprise_software since its product is sales software founded before the AI-app wave. Founded year and founders left empty (Wikipedia page 'Gong_(company)' 404; own pages read don't name them). The Tel Aviv office's address is in Ramat Gan (the firm labels it Tel Aviv). funding_usd_bn 0.584 is the June 2021 stated total; later raises, if any, not read. Lehi, UT office uses the known_pins.tsv Lehi/UT row.
- Razorpay: its IR site hosts an updated draft prospectus (UDRHP-I), so an IPO may be under way; valuation is from December 2021. Only HQ office written; no headcount read. funding_usd_bn left null (the $740m total is as of Dec 2021, given in funding_note).

## Not reached
- From the big-firm screen: Confluent (IBM deal status), CyberArk (Palo Alto deal value), Elastic market cap, Amdocs headcount source, OpenText via its IR host, Trip.com Group (HKEX annual report), Krafton, Toss, CRED, Groww, Meesho, Tabby, Just Eat Takeaway (HQ Piet Heinkade 61, Amsterdam per its site; now Prosus-owned; no headcount read), Blue Yonder, Epicor, Unity, Hundsun/Yonyou/Kingdee/Sangfor, Agoda's offices beyond careers counts, Ripple's other offices.
- Scripts: w1.py-w11.py (fetches via tools/t.py; extracts in w*.out), wr1.py-wr5.py (write records), s1.py (name screen). dl/ holds only robots files.
