# Wave 8: private tech and software companies, US and Canada

Output: `raw.jsonl` (48 records, 189 offices, checker: 0 issues), `rejected.tsv` (about 115 candidates), this file.
Scripts: `s1.py`–`s8.py`, `lib.py`, `build_a.py`, `build_b.py`, `build.py` (rebuilds `raw.jsonl` in full). Fetch
caches with short extracts only are in `dl/` (no raw pages kept).

## Method and sources

- **Candidates:** the seed list in TASK.md, then Wikipedia's *List of unicorn startup companies* (rows for the US and
  Canada valued at $2bn or more), then large private-equity-owned software firms (Epic Systems, SAS, Infor, Qualtrics,
  Zendesk, Dayforce, Cvent, Kaseya, Cloud Software Group, Veeam).
- **Wikipedia** company pages (`/wiki/` only): infobox founded, founders, HQ, employees, products; plus every
  valuation or headcount sentence with its citation URLs. I kept a figure only when at least one citation is not on a
  barred site (Forbes, TechCrunch, Reuters, CNBC, Business Insider, PitchBook and others). Many seeds fail here:
  their valuations are cited only to TechCrunch, CNBC or Reuters (see rejected.tsv).
- **Firms' own pages:** press pages and about pages gave several valuations (Deel $17.3bn, Fivetran $5.6bn, NinjaOne
  $12.3bn, iCapital >$7.5bn, Cyera >$12bn, Veeam $15bn, Druva >$2bn, Vanta's Series C post) and headcounts
  (Fanatics 22,000+, Cvent 5,500+, 1Password 1,400 via BetaKit).
- **Job boards** for offices (Greenhouse, Ashby; slug guesses checked against the board's company name or the firm's
  name in descriptions): a city counts with 2+ on-site postings; remote postings ignored. Boards found for 60 firms.
- **BetaKit** WordPress search for Canadian firms (Wealthsimple, Hopper, 1Password, Clio).
- **Coordinates:** all pins are city centres from the English Wikipedia city pages (`precision: "city"`); street
  addresses where a firm's own JSON-LD or page gives them are kept in `address` only. No geocoder was used.

## Blocked or refused

- SiliconANGLE's REST search now returns **403** to us (robots.txt allows it): 90 queries gave nothing. Fortune's
  WP REST search 403; VentureBeat 429.
- robots.txt bars us on bizjournals.com, latimes.com, finance.yahoo.com, fintechfutures.com, sas.com, bloomberg.com,
  socure.com; businesswire.com robots.txt gave no answer (stayed away). Those URLs appear in `sources` only as
  citations taken from Wikipedia, not pages I read.
- 403 from epicgames.com, gusto.com, gopuff.com, cohesity.com, lucid.co.

## Borderline calls for a human

- **Valuations from Wikipedia citations I could not read** (WSJ, Bloomberg, FT, LA Times, coindesk, yahoo): Ramp,
  Plaid (mg21.com), Kraken, Mercury (inc.com), Carta, Bilt, Kalshi, Polymarket, Addepar, GoodLeap, Faire, Pendo,
  Highspot, Icertis, AlphaSense, Fanatics, Epic Games (gamedeveloper.com), Whatnot, Cohesity, Snyk (sdxcentral),
  Arctic Wolf (bizjournals), Verkada (securitysales.com), Postman (its own blog), Notion (SiliconANGLE article),
  Kaseya (Miami Herald), Cloud Software Group (crn.com), Dayforce (thomabravo.com).
- **Stale valuations:** Stripe's note uses the March 2023 $50bn round (sourced to WSJ and Stripe's newsroom list);
  later tender offers ($91.5bn in 2025, $159bn in 2026 per Wikipedia's list) were found only via TechCrunch. Ramp
  uses $13bn (March 2025, FT); later rounds ($44bn June 2026, $60bn Oct 2026) were cited only to TechCrunch/CNBC.
  Epic Games uses April 2021 ($28.7bn); later figures were Reuters-only. Veeam's $15bn has no month on the page read.
- **HQ cities with weak sourcing (confidence low or medium):** Carta, Faire (San Francisco, from job boards and
  common knowledge of the firm, no HQ statement read), Highspot (Seattle, from the Seattle Times headline), Deel
  (San Francisco; Wikipedia says it operates remotely), Kraken (San Francisco per Wikipedia; remote-first).
  GoodLeap's HQ is San Francisco per Wikipedia.
- **Categories:** Kalshi and Polymarket are prediction-market exchanges, put under `fintech` (the schema excludes
  stock exchanges; a human may prefer to drop them). Cohesity, Druva and Veeam (backup and data protection) are under
  `security`, as the firms describe themselves as data security. Verkada (physical security cameras) is `security`.
  NinjaOne and Kaseya (IT management) are `enterprise_software`. Cloud Software Group (Citrix, TIBCO) is
  `enterprise_software`.
- **Parents:** Brex `Capital One` (acquired April 2026; still recruits on its own board), Wiz `Alphabet` (acquired
  March 2026; still recruits on its own Greenhouse board `wizinc`), Infor `Koch Industries`. Private-equity owners
  (Silver Lake for Qualtrics, Hellman & Friedman/Permira for Zendesk, Thoma Bravo for Dayforce, Blackstone for Cvent)
  are not set as `parent`.
- **Employees left null** when the only figure was a floor ("4,000+", "1,500+", "1,000+") or from a barred source:
  Stripe (8,500 via Business Insider), Deel (7,500 via CNBC), Epic Games (4,000+), Wealthsimple (1500+), Mercury
  (1,000+), Cyera (over 1,500), Pendo (850+). Fanatics (22,000) and Cvent (5,500) are "more than" figures from the
  firms' own sites, recorded as stated. SAS (about 13,700 across its stated locations) is left null.
- **Offices:** job-board cities, so some are sales hubs; firms with remote-first boards (Kraken, 1Password,
  Supabase) or no board found have HQ only. Epic Systems, SAS, Infor, Zendesk, Dayforce, Cvent, Kaseya, Veeam, Cohesity
  and Arctic Wolf have HQ only: their careers sites are Workday or custom and were not read for city lists.
- Fivetran's Greenhouse board carries dbt postings (locations tagged "(dbt)"); I did not find a merger source in
  budget, so dbt Labs has no record and Fivetran's products list only Fivetran.

## Not reached

Rippling, Gusto, Discord, Gopuff, Flexport, Ripple, Chainalysis, Supabase, Retool, Webflow, Chainguard, Island,
OneTrust, Socure, Cockroach Labs and many PE-owned firms (UKG, Genesys, Medallia, Coupa and others): each needs a
non-barred valuation or headcount source (the firms' own press releases are the likely route). ClickHouse, Grafana
Labs, Clay, Checkr, PointClickCare and Clio have notability sources but no confirmed HQ city.
