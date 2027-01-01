# Wave 55: tech_cov_v (continuation of wv54/tech_cov_u)

Started about 10:09 UTC. Wrapped up at 10:31 UTC when the coordinator said to stop (deadline was 11:00). Web searches used:
1 of 2 (Raisin valuation). Every web request went through tools/t.py: get(), wiki(), census(), greenhouse(), ashby().
I ran no prior-tools script. My scripts (scripts/s1-s16.py, wr1-wr2.py) import only this folder's tools/t.py and
write only here. Background processes: the two s4.py scans and one s15.py run. All of them have exited (checked with
ps); none is still running.

## Outcome
- raw.jsonl: 6 records: Cribl, Lattice, Temporal, Neo4j, Redis, Starburst. `python ../check_raw_tech.py raw.jsonl`:
  0 issues.
- review.jsonl: none.
- rejected.tsv: 20 lines plus the header.

## How the bar was met (all bar 2, private, USD 2bn+ since 2021, from the firm's own announcement)
- Cribl: $3.5bn Series E, own press release dated 27 Aug 2024.
- Lattice: $3bn, own blog post dated 18 Jan 2022.
- Temporal: $12.55bn Series E, own press release dated 14 Sep 2026. Its earlier Series D at $5bn is also on its blog.
- Neo4j: 'over $2 billion' Series F, own press release dated 17 Jun 2021.
- Redis: 'more than $2 billion' Series G, own press release dated 7 Apr 2021.
- Starburst: $3.35bn Series D, own blog post dated 9 Feb 2022.

## Borderline calls for a human
- **Temporal HQ.** The JSON-LD on its own about page gives the organisation address as '2337 148th Ave NE, #1335,
  Bellevue, WA'. That is a suite address, so I set a Bellevue city pin with no street address. Its press releases are
  datelined San Francisco, and San Francisco has the most on-site postings. If the Bellevue address is only a
  mailbox, the HQ may really be San Francisco. Offices come from its Ashby board (linked as temporal.io/careers),
  counting only cities with 3 or more primary postings: San Francisco, London, Singapore, Atlanta and Seattle. Paris
  and Bengaluru (2 each) were left out, and I did not check the board's workplace type.
- **Starburst HQ (confidence low).** No page I read says 'headquarters'. The HQ rests on its privacy policy's
  company address ('68 Harrison Ave Ste #605 PMB 82089 Boston', a mailbox, so I used a city pin), on the careers
  page listing Boston first among its 'major offices' (Boston, San Francisco, London, Warsaw, Tel Aviv), and on 10
  Boston postings on Greenhouse. Founders are left empty. The about page has a 'Founders' section of eight people
  (Justin Borgman, Matt Fuller, Kamil Bajda-Pawlikowski, Anu Sudarsan, Grzegorz Kokosinski, 'Klukasz Osipiuk' (sic),
  Martin Traverso, Piotr Findeisen), but one name is misspelt there and it reads as a founding-team list. A human
  should decide. Founded is left null: no page I read gives a year.
- **Redis HQ** (San Francisco) comes from en Wikipedia, which says it moved from Mountain View in mid-2024. The 2021
  press release is datelined Mountain View. No offices beyond the HQ (no Greenhouse board under redis or redislabs).
- **Lattice:** HQ from its privacy policy ('headquartered in San Francisco'). Its postal address '2261 Market Street,
  Suite 10902' is a mail suite, so I used a city pin. The alias 'Degree, Inc.' is its legal name.
- **Cribl:** total raised is stated only as 'over $600 million', and headcount only as 'more than 700' and
  '1,000+'. Both are floors, so both stay null. Its street pin is from the Census geocoder. The office is on floor 13,
  not in a mail suite.
- **Neo4j:** Malmö, London and Washington DC come from its Greenhouse board (11, 11 and 4 postings). Wikipedia's
  undated '1,000' employees is left null.
- **Remote and Supabase both clear the private bar on their own blogs but state no HQ** (see rejected.tsv). A human
  could allow Supabase's Singapore 'place of business' (65 Chulia Street, OCBC Centre) or Remote's San Francisco
  dateline as the HQ.

## Sources and reliability
- Firms' own sitemaps were the best way to find funding posts (scripts/s4.py and s10.py). This worked for Cribl,
  Starburst, Lattice, Temporal, Neo4j, Redis, Remote, Supabase, Dremio and Raisin. clari.com, calendly.com,
  zapier.com, hotmart.com and ebanx.com gave few or no usable URLs.
- JSON-LD Organization blocks gave addresses, founding dates and founders for Cribl and Temporal.
- en Wikipedia: no 429s at 3 s spacing. Many valuation citations on it point to barred sites.
- GLEIF queries returned status 0 (no answer) this time, probably because of how my URL was built (unencoded
  brackets). I did not retry.
- companiesmarketcap.com worked (stubhub-holdings, global-e). Other slugs answered 404.

## Blocked or refused this wave (added to refused_hosts.txt by t.py)
- theinformation.com (HTTP 403), gopuff.com (HTTP 403), chabad.org (HTTP 403; it was only a Wikipedia citation).
- Robots denials seen: newstribune.com, nbcbayarea.com, theguardian.com, pcmag.com, zdnet.com, bloomberg.com,
  i-programmer.info, nbcnews.com, bostonmagazine.com, wwd.com, bisnow.com, finance.yahoo.com.

## Not reached / still open
- Outreach (valued at $4.4bn in 2021) and Sourcegraph: their sitemaps showed no funding pages, and Outreach has no
  en Wikipedia page under 'Outreach_(company)'. Next places to try are their own press pages.
- Other missing names from a quick check against the known lists (not screened): Salesloft (scope: merged with
  Clari), Navan (now listed), Workrise, Yuga Labs, OKX, Bybit, Ledger, Airbyte, Sigma Computing, Tailscale,
  Yugabyte, OutSystems, Armis (check whether it has been absorbed by ServiceNow).
- Chainalysis and Akulaku: not rechecked (no new source). Global-e's HQ is still open.
- Insta360's headcount (from wave 54's list) was not reached.

## Files
- scripts/s1-s16.py (fetches; s11.py and s13.py reuse s10.py's helpers by exec), with extracts in s*.out; wr1.py and
  wr2.py (writers). No raw downloads are kept: t.py keeps only robots files, and I cleared dl/robots at the end.
