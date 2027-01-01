# Wave 57: tech_cov_x (continuation of wv56/tech_cov_w)

Started 05:36 UTC (date -u) and finished at about 06:00 UTC, well before the 06:45 deadline. The clock read normally
throughout (05:36, 05:40, 05:44, 05:49, 05:53, 05:58). Every web request went through tools/t.py (get(), wiki(),
census(), greenhouse(), lever(), ashby()). I ran no prior-tools script. My scripts are scripts/s1-s27.py (fetches,
with extracts in the matching .out files) and scripts/wr1-wr7.py and rej1.py (writers). They all point at this folder
only. I used 2 of 2 web searches (the Salesloft/Clari valuation and the Raisin secondary). I started no background
processes. I went past the brief's guideline of about 50 tool calls, because the TASK says to use the whole time.

## Outcome
- raw.jsonl: 9 records (Tekion, Anchorage Digital, Tricentis, BILL, Upgrade, Forter, ClickUp, Kong, Melio).
  `python ../check_raw_tech.py raw.jsonl`: 0 issues.
- rejected.tsv: 25 lines plus the header.
- review.jsonl: none.

## Sources and how reliable they were
- Firms' own pages gave every valuation used: Tekion's July 2024 release ('valuation above $4 billion'), Anchorage
  Digital's February 2026 release ($4.2bn), Tricentis's November 2024 GTCR release ($4.5bn), Upgrade's November 2021
  release ($6bn pre-money), Forter's May 2021 Series F post ($3bn), ClickUp's October 2021 Series C post ($4bn),
  Kong's company page ($2bn Series E) and Melio's about page ('Xero Completes Acquisition of Melio for $2.5B',
  October 2025).
- companiesmarketcap.com's BILL chart data: the units check out against the page's year-end table (the 2024 row
  '$8.99 B' matches the 28 Dec 2024 point 89980), so the 1 Feb 2025 point 100154 is $10.02bn.
- English Wikipedia infoboxes were used for founders and HQ where the firm's own pages were silent (Tricentis
  founders, BILL founder and HQ, Upgrade founder, Forter founders and HQ, ClickUp founders and HQ street address).
  Wikipedia employee figures were not used, because their cited sources were not opened (BILL's is probably its 10-K).
- Census geocoder street pins: Tekion (Pleasanton), Tricentis (Austin), Upgrade (San Francisco), ClickUp (San Diego),
  Kong (San Francisco, Chicago). It found no match for either of BILL's addresses, so those are city pins.

## Borderline calls for a human
- **Anchorage Digital scope:** its main entity is Anchorage Digital Bank N.A., a federally chartered trust bank, and
  banks are out of scope. I wrote it as fintech (crypto custody, staking, trading and settlement for institutions), as
  the dataset already holds Paxos (a trust company) and Fireblocks. Its own pages say 'Founded in 2017 in San
  Francisco' but never use the word headquarters; the HQ (San Francisco) is from en Wikipedia.
- **BILL** sits barely over the bar: one weekly point, $10.02bn on 1 Feb 2025. Its 2024 points (up to $10.08bn on
  7 Dec 2024) do not count. I used the name 'BILL', as the firm brands itself, with 'Bill.com' as an alias.
  Category: fintech (Wikipedia: 'Financial technology'). enterprise_software (AP/AR automation) would also fit.
- **Tekion:** its valuation is 'above $4 billion' (floor wording), which still clears the $2bn bar. Its 2021 release
  also mentions a 'Product Innovation Hub' in Austin; I did not add Austin, because current pages don't list it.
  Cincinnati rests on 2 Ashby postings at 'Cincinnati Office' (customer support roles). All 42 postings name Tekion,
  but the board is not linked from tekion.com.
- **Tricentis:** its own locations page lists 28 offices. I kept 15, but which ones are engineering sites is my guess
  (Vienna, Prague, Brno, Pune, Łódź and Cork come first).
- **Upgrade:** Wilmington (state not given) and 'Orange County' (a county) regional offices were left out. Its
  funding total ($750m) is from its own October 2025 Series G release, which gives no valuation.
- **Forter (check):** en Wikipedia gives two HQs, 'Tel Aviv, Israel' and 'New York City'. I set New York as HQ and
  added Tel Aviv as an office. The Greenhouse board 'forter' (New York 7, Tel Aviv 3, Singapore 3, Sydney 2) was not
  shown to be linked from forter.com, so Singapore and Sydney were not added. Category: fintech (fraud prevention for
  merchants); security would also fit. Products are left empty.
- **ClickUp founders:** the firm's release names only 'Zeb Evans, CEO and Founder'. en Wikipedia names Zeb Evans and
  Alex Yurkowski, and I wrote both. The census match for '350 Tenth Avenue, San Diego' came back as '350 N 10TH AVE,
  SAN DIEGO, CA, 92101'.
- **Kong:** the HQ is the JSON-LD Organization address on konghq.com/company (44 Montgomery Street, San Francisco);
  no page calls it a headquarters. The Series E month is not on the page (it sits in the '2023 - 2025' part of the
  history), so funding_note has no month. 'Mashape' (the 2009 name in its history) is an alias. Its Neuilly-sur-Seine
  office was left out.
- **Melio (check scope):** it is now a Xero subsidiary (parent: Xero). It clears the bar through the $2.5bn sale to
  Xero (October 2025) and recruits under its own brand (lifeatmelio.com). HQ New York is from its JSON-LD address
  only. Employees '600+' is a floor, so null.

## Blocked or refused
- withpersona.com: HTTP 403 (t.py marked the domain refused).
- Robots denials: www.sophos.com (/en-us/company), www.trellix.com (/about/).
- en Wikipedia redirect traps: 'Klook' served Kenny Clarke; 'Dapper_Labs' served Venrock.

## Not reached
- Not rechecked this wave (earlier rejected lines stand): Tailscale, Bybit, Calendly, Zapier, Hotmart, Ebanx, Remote,
  Supabase. No new route without web searches; both were used.
- Leads for the next round, each with a likely route:
  - Framer and Phantom clear the valuation bar on their own pages but name no HQ.
  - Jeeves: its $2.1bn post carries no date.
  - StarkWare: HQ Netanya is stated, but no valuation was read.
  - Mysten Labs, Aptos Labs and Ava Labs: no about or valuation pages found.
  - Sourcegraph: its Series D post URL was not found.
  - Clip, OPay and Chipper Cash ($2.2bn extension): not read.
  - Riot Games and Activision Blizzard (subsidiaries): not screened.
  - Qi An Xin: needs its annual report for headcount.
  - Many listed games, Japanese internet and crypto-exchange names from my screen are missing from known_*.tsv, but
    most look below the bar.

## Files
- scripts/s1-s27.py with s*.out extracts; scripts/wr1-wr7.py and rej1.py (writers). No raw page downloads are kept,
  and dl/robots was cleared at the end. refused_hosts.txt (withpersona.com) is kept.
