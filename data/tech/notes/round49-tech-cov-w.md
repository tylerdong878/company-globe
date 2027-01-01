# Wave 56: tech_cov_w (continuation of wv55/tech_cov_v)

Started 23:15 UTC (date -u). At about 23:28 by my reckoning, `date -u` jumped to 01:31 UTC, which is past the 00:05
deadline (earlier readings were 23:15, 23:20 and 23:22), so I wrapped up at once. Every web request went through
tools/t.py (get(), wiki(), census()). I ran no prior-tools script; my scripts are scripts/s1-s7.py and wr1.py, all
pointed at this folder only. Web searches used: 1 of 2 (OKX valuation). I started no background processes.

## Outcome
- raw.jsonl: 2 records (OutSystems, OKX). `python ../check_raw_tech.py raw.jsonl`: 0 issues.
- rejected.tsv: 7 lines plus the header (Navan, Airbyte, Sigma Computing, Tailscale, Yugabyte, Armis, Bybit).
- review.jsonl: none.

## Borderline calls for a human
- **OutSystems category:** I put it in dev_cloud (a low-code application platform, tags devtools and low_code).
  enterprise_software would also fit (en Wikipedia gives its industry as 'Enterprise Software, Platform as a Service').
- **OutSystems founders:** its own company page names 'Paulo Rosado, Founder & Chairman' and 'Rui Pereira,
  Co-Founder'. en Wikipedia names only Paulo Rosado. I wrote both. If there were other co-founders, the list is
  incomplete and should be dropped (the wave 54 rule).
- **OutSystems valuation** ($9.5bn, February 2021) comes from Built In Boston (17 Feb 2021), the non-barred citation on
  en Wikipedia. Its own 2021 press release was not in the sitemap. Its headcount is given only as '1,600+', so it is
  left null.
- **OutSystems Linda-a-Velha office:** en Wikipedia has no 'Linda-a-Velha' page (404), so the office uses the Oeiras
  row of known_pins.tsv (Linda-a-Velha is a parish of Oeiras), with the street address kept. The other offices come
  from its own office page, keeping 15 of 19 (Melbourne, Seoul, Kuala Lumpur and a second Menlo Park address were
  left out). The street pins for Boston and Menlo Park are from the Census geocoder.
- **OKX HQ (check this):** en Wikipedia gives San Jose as the HQ ('In April 2025 ... relocated its headquarters to San
  Jose'). OKX's own pages give only '99 South Almaden Blvd, Suite 600, San Jose, CA 95113' in the footer and never use
  the word 'headquarters'. The street pin is the Census geocoder's first match (it also returned '99 S Almaden Ave').
  The valuation ($25bn, ICE investment, 5 Mar 2026) is from fxstreet.com. The Reuters and Benzinga copies were
  barred or robots-denied, and so was fintechfutures.com. Products are left empty because no product names were
  confirmed on a page I read. Headcount is given only as '4,000+', so it is null.
- **Navan** is listed, and its market-cap peak ($8.99bn) is below the bar. Its private valuations (up to $7.25bn in
  2021) came before the listing.

## Blocked or refused
- www.armis.com: HTTP 403 (t.py marked the domain refused).
- Robots denials: fintechfutures.com and www.benzinga.com (article paths).

## Not reached
- Salesloft: en Wikipedia gives HQ Atlanta and says the Clari merger closed on 3 Dec 2025. No USD 2bn+ figure was read.
  The next step is its own press page on the Vista and Clari deals.
- Workrise: www.workrise.com answers 301 to www.rigup.com, so it may have reverted to the RigUp name. Not screened.
- Yuga Labs: en Wikipedia (Bored Ape Yacht Club) says 'In 2022, Yuga Labs was valued at US$4 billion'. I did not read
  the cited source, and yuga.com/about states no HQ.
- Ledger: no en Wikipedia page under 'Ledger (company)' or 'Ledger SAS'. www.ledger.com answers 200 but was not read.
- Calendly, Zapier, Raisin, Klook, Hotmart and Ebanx: not rechecked this wave (see wave 55's rejected lines).
- Remote and Supabase: not rechecked.

## Files
- scripts/s1-s7.py (fetches), with extracts in s1.out-s7.out; scripts/wr1.py (writer). No raw downloads are kept, and
  dl/robots was cleared at the end.
