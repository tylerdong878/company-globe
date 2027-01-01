# Wave 54: tech_cov_u (continuation of wv53/tech_cov_t)

Started about 09:25 UTC, finished about 09:52 UTC (deadline 10:15). No background fetch processes: one local grep
over the known_*.tsv files was moved to the background by the harness and finished on its own. Web searches used:
2 of 2 (Akulaku valuation; TeamSystem valuation). Every web request went through tools/t.py (get(), wiki(),
census(), greenhouse/ashby/lever, pdf_text()). I ran no prior-tools script: all my scripts (scripts/s1-s21.py,
wr1-wr5.py) import only this folder's tools/t.py and write only here (checked by grep after the coordinator's warning).

## Outcome
- raw.jsonl: 12 records: Klaviyo, ZOZO, MonotaRO, Yanolja, Descartes Systems Group, Scout24, Autotrader Group,
  Match Group, Bullish, AppFolio, Webull, Shift4. `python ../check_raw_tech.py raw.jsonl`: 0 issues.
- review.jsonl: none (Insta360's headcount, the only review lead, was not reached).
- rejected.tsv: 23 lines plus the header.
  - Below the bar (companiesmarketcap chart maximum for 2025-26 under USD 10bn): GDS Holdings ($9.31bn), Qifu/Qfin,
    Autohome, XD Inc., Mercari, NCSoft, Playtika, Fiverr, Payoneer, Pegatron ($8.52bn), Dropbox ($9.90bn).
    Tuya (1,441 employees) and Hi Sun (2,494), from their own HKEX annual-report PDFs read through t.pdf_text().
  - Not written for access: CAR Group (cargroup.com.au robots-denies us), XP Inc. (xpinc.com 403; scope also open).
  - Not settled: Global-e (no HQ stated in what I read, then the domain refused us), Chainalysis and TeamSystem
    (valuations trace only to barred sources), Akulaku (trackers only), Tongcheng Travel, Weimob and Urban Company
    (no companiesmarketcap page), StubHub (no page).
- Already in known_tech.tsv, so not rechecked: Talabat, Pine Labs, PhysicsWallah, TOTVS, AUTO1 Group.

## How the bar was met
- Bar 1 (listed, USD 10bn+ at a 2025-26 date) from companiesmarketcap.com chart data, as in wave 53 (`data = [{"d",
  "m"}]` in the page script; m / 10000 = USD bn; checked against each page's own end-of-year table):
  Klaviyo $12.67bn (15 Feb 2025), ZOZO $10.12bn (10 May 2025, one weekly point), MonotaRO $10.41bn (17 May 2025),
  Descartes $10.25bn (8 Feb 2025), Scout24 $10.32bn (26 Jul 2025), Auto Trader $10.78bn (24 May 2025), Match Group
  $10.50bn (24 Oct 2026), Bullish $10.35bn (23 Aug 2025), AppFolio $11.50bn (2 Aug 2025), Webull $12.15bn
  (19 Apr 2025, one weekly point), Shift4 $10.93bn (15 Feb 2025).
- Bar 2 (private, USD 2bn+ since 2021): Yanolja: KED Global, 15 Jul 2021: 'will be crowned the country's newest
  decacorn, or a company valued at over $10 billion' (re-read today).

## Borderline calls for a human
- **Chart data as a source** (same caveat as wave 53): if a figure must be visible text, all 11 bar-1 records drop.
  Several pass on only one or two weekly points: ZOZO (one), Webull (one, just after its April 2025 listing),
  Descartes, Global-e, Bullish, Match Group (two each).
- **Own site not read** (confidence "low"): MonotaRO (monotaro.com sent an empty page, so t.py marked the domain
  refused; the record rests on en and ja Wikipedia) and Shift4 (shift4.com answered 429; the record rests on en
  Wikipedia). Drop them if "the firm's own website" means a page we read. MonotaRO's parent is W. W. Grainger
  (50.34% per ja Wikipedia), which is not in our data. Its ja-Wikipedia headcount (765, end-2020) is old, so I left
  employees null.
- Yanolja: I used ko Wikipedia's HQ (서울특별시 강남구 테헤란로 108길 42; pinned with our Gangnam District pin) and
  the own site's founder 'Sujin Lee'. www.yanolja.co gave no robots.txt answer (status 0), so I stayed away. That is
  not a robots ban. Category consumer_internet/travel, although its site lists Cloud Hospitality, Transaction and Data
  solutions ahead of its Consumer Platform: enterprise_software is arguable. Products left empty.
- Bullish: HQ George Town, Cayman Islands per en Wikipedia (likely its legal seat; the own site names no HQ and
  says '7 Offices' without listing them). Founded 2020 per Wikipedia; its own about page says '2021 Born in the year
  of the Bull'. It owns CoinDesk.
- Webull: HQ St. Petersburg, Florida per en Wikipedia (the own about page states none). Founder 'Wang Anquan' as
  Wikipedia writes it.
- AppFolio: HQ Goleta (own contact page: '70 Castilian Dr. Goleta, CA 93117', with a Census street pin). Wikipedia
  says Santa Barbara.
- Autotrader Group: I used its own current name 'Autotrader Group plc' as the record name, with 'Auto Trader Group'
  as an alias. HQ is the own contact page's 'No.3 Circle Square, 3 Hawkshaw Street, Manchester M1 7BL'. The same
  page also mentions '1 Tony Wilson Place' under accessibility, so treat the street as unsure (city pin used).
- Scout24: the own site says it is headquartered in Munich (I had assumed Berlin), and that it has a location in
  Berlin and offices in Cologne and Vienna. '1100 employees' is the own site's undated 'At a glance' figure, also
  Wikipedia's (2023). Founded 1998 'by Beisheim Holding Schweiz AG' (a company), so founders are empty.
- Klaviyo: offices are the six hubs on its careers page plus Singapore (6 postings) and Paris (3) from its
  Greenhouse board. Munich and Palo Alto (2 postings each) were left out. Wikipedia's 2,368 employees (2025) is
  probably from its 10-K, so I left it null.
- ZOZO: 1,875 employees is the own profile's whole-group figure (31 Mar 2026). No source I read names a founder
  (Yusaku Maezawa is not named on the pages read; en Wikipedia /wiki/Zozo is a disambiguation page), so founders are
  empty. Logistics centres (ZOZOBASE) and ZOZOSTUDIO are left out.
- Match Group: only the Dallas HQ (its '20 offices worldwide' are not listed on the pages read). Founders are empty
  (an IAC spin-off).
- Descartes: five North American offices from its own contact page. The EMEA, Asia-Pacific and South America pages
  were not read.
- Yanolja source note: the KED re-read today matched the decacorn sentence. I didn't re-match '2 trillion won
  ($1.7 billion)'; wave 53 quoted it from the same article.

## Sources and reliability
- companiesmarketcap.com: consistent. Slugs that worked: klaviyo, zozo, monotaro, gds-holdings, 360-digitech (titled
  Qfin Holdings), autohome, xd-inc, mercari, ncsoft, playtika, fiverr, payoneer, pegatron, tuya, bullish,
  descartes-systems, global-e, carsales, scout24, auto-trader-group, rightmove, match-group, webull, dropbox,
  appfolio, shift4-payments, technology-one, clearwater-analytics, xp-inc. These answered 404: qifu-technology,
  tongcheng-travel, tongcheng-elong, weimob, urban-company, car-group, hi-sun, hi-sun-technology, tuya-smart, klook,
  stubhub, seek.
- XP Inc.'s chart series has an odd $16.35bn point on 10 Oct 2026 against an end-2026 table value of $8.17bn. Its
  2025 points ($10.1-10.2bn in May 2025) look normal.
- HKEXnews PDFs through t.pdf_text() worked (Tuya, Hi Sun). The headcount lines were in tables that earlier text
  greps missed.
- en, ja and ko Wikipedia: no 429s at 3 s spacing. US Census geocoder worked.
- pulse2.com worked, but its TeamSystem valuation is 'according to Reuters'. finimize.com robots-denies us.

## Blocked or refused this wave (added to refused_hosts.txt by t.py)
- monotaro.com (empty page, 0 characters), shift4.com (HTTP 429), xpinc.com (HTTP 403), global-e.com (HTTP 403
  from investors.global-e.com).
- ROBOTS_DENY: www.cargroup.com.au and finimize.com. No robots.txt answer: www.yanolja.co.

## Not reached / still open
- Insta360's headcount (STAR Market annual report: SSE's query needs a Referer header, and cninfo has no search I
  can use). Valuations for Tanium, Raisin, Klook and Hotmart (no searches left). Klook has no companiesmarketcap page.
- Global-e's HQ (domain now refused). CAR Group if a human allows another of its hosts (Wikipedia gives
  www.cargroup.com).
- Private candidates not in known_tech that may clear bar 2 through their own funding announcements: dbt Labs,
  Starburst, Lattice, Calendly, Zapier, Cribl, Neo4j, Redis, Remote, ThoughtSpot, Clari, Gopuff, Ebanx, Scalable
  Capital, Temporal.
- Other leads: offices beyond the HQ for Match Group, Bullish, Webull, Shift4 and MonotaRO.

## Files
- scripts/s1-s14.py, s17.py, s19.py (fetches; s16.py was edited in place into s19.py, and s15, s18, s20 and s21 ran
  inline), with extracts in s1.out-s21.out; wr1.py-wr5.py (writers). No raw downloads are kept
  (t.pdf_text deletes its PDFs; dl/robots cleared at the end).
