# Wave 32: tech_cov_c (continuing wave 31's tech_cov_b)

## Result
- raw.jsonl: 3 records (Tabby, Groww, Meesho); `python ../check_raw_tech.py raw.jsonl`: 0 issues.
- rejected.tsv: 11 lines (Confluent, CyberArk, Elastic, Amdocs, Krafton, OpenText, Toss, CRED, Blue Yonder, Yonyou, Just Eat Takeaway.com).
- Unity: already in known_tech.tsv as "Unity Technologies", so skipped.
- 4 web searches used: Tabby releases on tabby.ai, Groww market cap, Meesho market cap, Toss valuation on toss.im. That is one over this wave's 3-search allowance (the older part of TASK.md allowed 4).
- Started 08:58 UTC, finished about 09:08 UTC (deadline 09:22).

## Sources and reliability
- companiesmarketcap.com /<slug>/marketcap/ pages (same source earlier waves used): year-end market-cap history. Used only to reject (Elastic, Amdocs, OpenText, Krafton, Yonyou all under USD 10bn at end-2025 and in December 2026) and to note Confluent/CyberArk passed the bar before being acquired. No page for Groww, Meesho, Kingdee or Hundsun.
- Tabby: own newsroom release 14 Sep 2026 ($233m at a $6.5bn valuation, Blue Pool Capital; dateline Riyadh; 'Hosam Arab, CEO and Co-Founder'); own About page; own careers page ('in-person offices in Riyadh, Dubai and Cairo'). Good.
- Groww: PL Capital (plindia.com, a SEBI-registered broker) news 17 Nov 2025 (market cap crossed ₹1.04 lakh crore; founded 2016); own About page (HQ address, Bellandur); own careers page (listed on NSE and BSE since Nov 2025). Fair.
- Meesho: Repute Today 3 Dec 2026 (market cap about ₹1.24 lakh crore); BusinessToday 18 Dec 2025 (crossed ₹1 lakh crore; listed 10 Dec 2025); Wikipedia infobox (founded Dec 2015, founders, HQ Bengaluru; citations not traced). Fair.
- Confluent: Wikipedia infobox (Parent IBM; 3,263 employees Q3 2025); confluent.io/careers/ redirects to IBM careers search.
- CyberArk: cyberark.com about and careers pages redirect to paloaltonetworks.com/idira (rebranded as Idira by Palo Alto Networks).
- Blocked/unusable: meesho.com/about answered HTTP 403 (not a robots ban; not retried); www.opentext.com still answers HTTP 444 (two requests went to it from a link list on its IR host, both 444); Groww Wikipedia page 404; no job boards found for Tabby (Ashby, Lever, Greenhouse all 404) or CyberArk; Confluent's Ashby board is empty.

## Borderline calls for a human
- Groww and Meesho: the market-cap sources state rupees (₹1.04 lakh crore on 17 Nov 2025; ₹1.24 lakh crore on 3 Dec 2026). The USD conversion (about $11.7bn and $13.8bn, at roughly ₹89-90 per USD) is ours and is written in the source notes. Both are well over USD 10bn at any 2025-26 rate.
- Groww: name 'Groww' with the listed parent 'Billionbrains Garage Ventures' as an alias (one record, as the brand is what recruits). Founders left empty (own About page and the PL Capital article do not name them). Only the HQ office written; no headcount read.
- Meesho: founders and founded year come only from the Wikipedia infobox (citations not traced). Only HQ written (no street address read).
- Tabby: HQ written as Riyadh from the release dateline and the careers page's office list (no page read says 'headquarters'). Founded year left null; founders written as ['Hosam Arab', 'and others'] because the release calls him 'CEO and Co-Founder'. funding_usd_bn null (no stated total). Tags include 'bnpl', which is not in the schema's example list.
- Confluent: met the market-cap bar (end-2025 $10.63bn) and still runs confluent.io with its Mountain View HQ, but recruits through IBM careers; rejected as absorbed for hiring purposes. A human may prefer a record with parent IBM.
- CyberArk: rebranded under Palo Alto Networks (Idira); rejected as absorbed.

## Not reached
- Toss (Viva Republica): a 2021+ valuation statement (e.g. a Korean news report of the 2021 Series G) or a 5,000+ headcount; its FY2024 audit report PDF is on static.toss.im (not read).
- CRED: its 2022 valuation announcement (not found on cred.club).
- Blue Yonder: a first-party or dated headcount source (Wikipedia: 8,000, Oct 2024, uncited); its /about/locations page for offices.
- Just Eat Takeaway.com headcount (annual report); Kingdee and Hundsun (HKEX/SSE annual reports for headcount); Epicor; Sangfor (403 earlier).
- More offices for Groww, Meesho and Tabby (no job boards found).

## Files
- Scripts w1.py-w13.py (fetches via tools/t.py; extracts in w*.out), wr1.py-wr3.py (write records). dl/ holds only robots files.
