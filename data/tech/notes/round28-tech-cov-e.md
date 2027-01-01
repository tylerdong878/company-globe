# Wave 34: tech_cov_e (continuing wave 33's tech_cov_d)

## Result
- raw.jsonl: 11 records: Toss, CRED, Just Eat Takeaway.com, Zepto, Pine Labs, Physics Wallah, Cars24, OYO, ShareChat, Rokt, Chargebee. `python ../check_raw_tech.py raw.jsonl`: 0 issues.
- rejected.tsv: 9 lines: MakeMyTrip, Info Edge, Unacademy, Ola Consumer, Lenskart, Innovaccer, Traveloka, Papaya Global, TOTVS.
- 3 web searches used (the limit): the Toss 2021 valuation (found KED Global), the CRED 2022 valuation (found BusinessToday and Business Standard) and the Chargebee 2022 valuation (found Entrackr).
- Worked 05:14 to about 05:30 UTC (deadline 05:50).
- Every firm's own-site robots.txt was checked in code before writing (toss.im, cred.club, justeattakeaway.com, zepto.com, pinelabs.com, pw.live, cars24.com, oyorooms.com, sharechat.com, rokt.com, chargebee.com all allow us).

## Sources and reliability
- Toss: KED Global (Korea Economic Daily), 23 Jun 2021: raised 460 billion won at an 8.2 trillion won ($7.4bn) valuation. Good. The Korea Herald, 2 May 2026: founded 2013 by Lee Seung-gun, and a January 2026 share swap with Ant Group put the valuation at 20.5 trillion won. Own page toss.im/en-us/company: affiliate names and the HQ address 142 Teheran-ro, Gangnam-gu.
- CRED: BusinessToday and Business Standard, both 9 Jun 2022: Series F at $6.4bn. Good. Wikipedia infobox for the legal name Dreamplug Technologies, founded 2018, Bengaluru HQ.
- Just Eat Takeaway.com: its Annual Report 2024 (PDF on s205.q4cdn.com, linked from justeattakeaway.com/investors/shareholders-meetings/). Average headcount 13,524 in 2024 (table 'Employee Headcount by Employee Sub Types and Gender'); the report also says 'approximately 20 thousand FTE' including employed couriers and 'approximately 13 thousand FTEs, excluding couriers'. Good. The PDF was deleted after parsing.
- Zepto, Pine Labs, ShareChat, Chargebee: Entrackr article pages (Aug 2024, Feb 2022, Jul 2021, Feb 2022). Fine. Chargebee's own /company/ and /company/careers/ pages for the co-founders and founded 2011.
- Physics Wallah, OYO: The Economic Times article pages (Sep 2024, Oct 2021). Fine.
- Cars24: Moneycontrol (18 Sep 2025), which says it raised about $450m in December 2021 at a $3.2bn valuation.
- Rokt: The Information briefing headline only (16 Jan 2025, 'Rokt Valued at $3.5 Billion in Secondary Deal'); the body is paywalled. Offices come from the Wikipedia lead (New York HQ; London, Seattle, Sydney, Tokyo, Toronto), not from its careers page.
- companiesmarketcap.com: MakeMyTrip $5.30bn and Info Edge $8.66bn in December 2026, both under the bar.
- Blocked or refused: thehindu.com and deccanherald.com (robots.txt bars us, so the $7bn Zepto valuation from The Hindu was not used), news18.com (403), nocamels.com (robots.txt unreachable). Entrackr's wp-json search returns an HTML page, so it can't be used as an API.

## Borderline calls for a human
- Toss: founded is set to 2013 (Korea Herald). Wikipedia's infobox says 2014, and the e-commerce registration number on toss.im is a 2014 one. The name is the brand 'Toss', with 'Viva Republica' as an alias. funding_note gives both the 2021 round and the January 2026 Ant Group share swap. No headcount was found (employees is null).
- CRED: Wikipedia says that in June 2026 Meta announced a $900m investment for a 20% stake (valuation about $4.5bn) and that Kunal Shah left to head WhatsApp. Wikipedia itself marks the Meta claim 'failed verification', and I didn't read any source for it, so funding_note gives only the June 2022 $6.4bn round. The infobox's 800 employees is undated and uncited, so I didn't use it.
- Just Eat Takeaway.com: parent is set to Prosus. Wikipedia says Prosus bid EUR 4.1bn in February 2025 and lists the type as Subsidiary. It keeps its own brand and its own careers site. Employees is the 2024 average headcount (13,524), not the 20,000 FTE figure that includes couriers. Only the Amsterdam HQ was written; no locations page was found.
- Physics Wallah: edtech with about 180 offline centres. It is in scope only if edtech counts as consumer_internet, so confidence is low. Founded is set to 2020, when it became a company; it started as a YouTube channel in 2016.
- OYO: a hospitality and hotel-booking platform, put under consumer_internet with the travel tag. Wikipedia also gives a June 2024 valuation of $2.5bn, but I traced only the 2021 $9.6bn figure (ET).
- Rokt: Wikipedia says it 'uses artificial intelligence and machine learning'. It is an e-commerce offers and ads platform, which I put under enterprise_software, so confidence is low. A human may decide whether it is AI-native. Its 'founded in Sydney' and its offices are from Wikipedia only.
- Pine Labs and Physics Wallah are now listed (NSE/BSE). Both qualify through private valuations since 2021 ($5bn in Feb 2022; $2.8bn in Sep 2024). No 2025-26 market cap was checked for either.
- Chargebee: HQ is set to San Francisco, with Chennai as a second office. Entrackr calls it 'Chennai and San Francisco-based' and no page read names one HQ. Its tag 'billing' is not in the schema's example list. The fourth founder, Thiyagarajan T, is from Entrackr only; the own About page lists three co-founders.
- All HQ pins are city centres from ../known_pins.tsv. No offices were written beyond the HQ, except Rokt's and Chargebee's.

## Not reached
- More offices for every firm written here. Their careers and locations pages were not read.
- Headcounts for Toss, CRED, Zepto (Wikipedia gives 16,898 for March 2026, source not traced), Pine Labs, OYO, Cars24 and ShareChat.
- Candidates screened as unheld but not checked: Recruit Holdings (borderline: staffing may be its largest segment), StoneCo, PagSeguro, Auto1, GetYourGuide, Creditas, Bitso, CoinDCX, HighRadius, Udaan, OfBusiness, Zetwerk, Dailyhunt/VerSe, Immutable, Advance Intelligence, Coda Payments, MoMo, VNG, Noon, Careem, Lazada, Payoneer, Playtika.
- Papaya Global: Fortune's Sep 2021 article was read, but the valuation figure wasn't in the extracted text.
- Traveloka: the source for its $3bn valuation in Jan 2022 was not traced.

## Files
- Scripts w1.py-w13.py (fetches through tools/t.py; extracts in w*.out), screen.py (name screen against ../known_*.tsv), wr1.py-wr4.py (write records). The raw downloads (Wikipedia HTML, the JET PDF and its text) were deleted. dl/ holds only robots files.
