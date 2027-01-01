# Wave 8, tech_careers: careers links and open-role counts for the 260 tech targets (2026-12-14)

Web searches: 0. Every request went through `tools/t.py` (robots.txt for ClaudeBot, anthropic-ai, Claude-Web and `*` first,
1.1 s per host) via the quantum round's `run.py`/`r9.py` (copied to `tools/`). Pages parsed in memory; `work/` keeps compact
extracts only (`res_crawl.jsonl`, `res_guess.jsonl`, `res_extra.jsonl`, `hand.json`, `offices_spec.json`, `geo.json`).
Tools: `tools/tc.py` (crawl, 12 threads, keeps r9.SKIP dead ends), `tguess.py` (Greenhouse/Ashby/Lever slug guesses, kept
only if >= 30% of the first 40 postings name the firm), `textra.py` (Eightfold on own careers hosts, IBM and Tencent APIs,
SmartRecruiters slugs checked against the postings' company name), `tassemble.py` (careers.jsonl), `toffcand.py`
(office candidates + rejected.tsv), `toffices.py` (review.jsonl).

## Outputs

- `careers.jsonl`: 179 lines (`match` = our exact name, `checked` 2026-12-14); 170 with a careers URL, 94 with an open-role
  count (19,949 postings, 363 early-career by round 6's title rule or Workday worker-type facets). By source: Greenhouse 41,
  Ashby 25, Workday 15, Lever 6, Oracle HCM 2, HRMOS 2 (CyberAgent, Nexon), Phenom 1, Comeet 1, Tencent's own API 1.
  No line got a `students_url` (the crawl's student links were not hand-checked; left null).
- `review.jsonl`: 16 update records adding 30 city-precision offices (2+ on-site postings in a city we lack, within the 25/15
  cap). Every pin reuses a city pin already in our data (the reason names the firm whose pin it is). `check.py ... tech`: 0 issues.
- `rejected.tsv`: 580 rows: 81 firms without a line, counts left out, rejected slug guesses, office candidates not added.

## Borderline calls for a human

- Slug guesses kept (board not linked from a page we could read, postings name the firm): Qualtrics, LG Electronics (US
  board), Datadog, MongoDB, Rubrik, Zscaler, Stripe, Robinhood, Celonis, Verkada, AppLovin, Samsara, Cato Networks, Fivetran,
  Coinbase, Roblox, Contentful, Carvana, GoDaddy, Twilio, Bitpanda, NinjaOne, Epic Games (68%), QuintoAndar, Kaseya
  (Greenhouse); Airwallex, Doctolib, Miro (11 only), Kalshi, Polymarket (Ashby); Veeva (Lever 874). Kalshi had Greenhouse 28 and
  Ashby 44, Dream Games Greenhouse 1 and Lever 22: the larger board was used.
- Rejected guesses (boards of same-name firms): Adyen, Toast, Block, SoFi, Chime, Eternal (0-2% name the firm).
- Partial counts: Samsung Electronics 592 is the US Workday site (sec/Samsung_Careers) linked from samsung.com/us/careers.
  Tencent 2,002 is careers.tencent.com's post-query API (social recruitment). Carvana's 1,509 Greenhouse roles are mostly
  reconditioning and auction-site jobs.
- Counts dropped (regional/subsidiary boards): Fanatics (Oracle HCM, 14 China roles), Visma (Visma Finland Teamtailor, 4),
  Rakuten Group (RakutenAsia Workday, 21). ZTE and Xiaomi dropped: their careers links land on error pages.
- Office candidates dropped by hand (44): Carvana sites, field-collection and field-sales cities (Paytm, Doctolib), territory
  sales roles (Cyera, Relex, Cato Networks, Contentful), multi-city postings (GoodLeap, NinjaOne US), Fivetran "Ontario".
  Kept offices still come from boards only, not from the firms' location pages: LG Electronics Alpharetta/Troy/Huntsville/
  Santa Clara, Paytm Luxembourg, Carta Hamilton (Bermuda), iCapital Boca Raton, Ramp Washington, Gen Digital New York/Mountain
  View, Mirakl Bordeaux, Notion Singapore/Seoul/Hyderabad, NinjaOne Bandung, 1Password Tel Aviv/Austin/Sydney, Plaid New York,
  Cyera Chicago, Vanta London/Tokyo, GoodLeap Plano, Kaseya Pune/Dublin/Bengaluru/Reading/Sunnyvale, Lalamove Parañaque/Chicago.
- Workday/Oracle boards give only facet cities (no on-site flag), so they produced no office candidates.

## Blocked or not reached

- 23 firms whose own site's robots.txt bars us stay out (earlier rounds' rule), among them Oracle, SAP and Mercado Libre; 51
  had no careers link the crawl could find (JD.com and others); Snowflake was skipped as an earlier rounds' dead end.
- Careers link but no count (85), among them IBM (search API answered 400), Microsoft (Eightfold API returned an HTML page;
  earlier rounds found its job APIs disallowed), Apple, Salesforce, Atlassian, Block, PayPal, HP, Dell (Oracle HCM not read),
  Huawei, ByteDance, Alibaba, Ericsson, Nokia, Lenovo (Avature), Intuit (Radancy), Booking Holdings, Expedia, EA, Rappi
  (Workday URL that did not answer). These need a per-firm look at their own job systems.
- No SmartRecruiters slug matched a firm's company name.
