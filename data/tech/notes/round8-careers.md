# Wave 14 careers_tech: careers counts for tech firms missing one (2026-12-18 UTC)

Web searches: 0. Every request through tools/t.py (robots.txt for ClaudeBot, anthropic-ai, Claude-Web and * first, 1.1 s per host).
Deadline moved to 10:46 UTC, so about 15 minutes of work. Probe: tools/probe14.py (run once in the foreground, 45 s, results work/probe14.jsonl).

Three probe scripts, each run once in the foreground (no background processes): `tools/probe14.py` (Greenhouse/Lever/Ashby
slug guesses for 35 firms, own-site robots.txt checked first, 45 s, `work/probe14.jsonl`), `tools/probe14b.py` (Workable
widget API, Personio XML feeds, more Lever/Ashby slugs, 27 s, `work/probe14b.jsonl`), `tools/probe14c.py` (Workday tenants
for 4 firms, 28 s, `work/probe14c.jsonl`). One re-read of Personio's XML to count early roles. No raw pages kept (only compact
JSON results in `work/`). Firms were chosen from `targets.tsv` that the earlier rounds' notes never name (to avoid their dead
ends); most are mid-size firms further down the list, because the biggest targets are robots-barred or own-system dead ends.

## Outputs

- `careers.jsonl`: 5 new lines (`checked` 2026-12-18), 120 open roles, 2 early-career, 4 with `jobs_by_city`:
  - Personio 72 (Personio's own XML job feed `personio.jobs.personio.de/xml`; every position's subcompany is a Personio
    entity; early 2 = working-student titles; cities Munich 50, Berlin 31, Dublin 15, Madrid 6, London 6, Amsterdam 3).
  - Squarespace 23 (Greenhouse `squarespace`; 23 of 23 postings name the firm; New York City 17, Aveiro 3, Dublin 3).
  - Algolia 20 (Greenhouse `algolia`; 20 of 20; Paris 8, London 5, New York 3; 4 remote roles dropped from cities).
  - Netlify 3 (Greenhouse `netlify`; all 3 remote, one is a talent-community posting; jobs_by_city null).
  - Kavak 2 (Lever `kavak`; both in Buenos Aires).
  - careers_url is the board itself (job-boards.greenhouse.io / jobs.lever.co / the Personio jobs page), as in round 10;
    careers_status 200 means the board's API answered, the board page itself was not loaded.
- `review.jsonl`: 0 records. Every city with 2+ postings on these boards is already in data/tech/tech_offices.csv
  (Squarespace Aveiro and Dublin; Algolia Paris, London, New York; Kavak Buenos Aires; Personio's six cities).
  `python ../check.py review.jsonl tech`: 0 issues.
- `rejected.tsv`: 31 rows, each with the slugs/feeds tried, so they need not be retried.

## Borderline calls for a human

- None of the 5 boards was found as a link on the firm's own pages (not checked for lack of time); all are kept on the
  60%+ name rule (100% each). Personio's feed is on Personio's own product domain.
- Netlify (3) and Kavak (2) look small for firms of their size; they are what the boards list on 2026-12-18. A human may
  prefer to drop counts this small or look for another board.
- Squarespace's one regex hit for an early role was 'Internal Developer Experience'; corrected to 0 by hand.
- Personio: www.personio.com robots.txt answered 429 (a 4xx, so no rules per the brief).
- Personio feeds for Mambu, Tradeshift and Getir: their `<slug>.jobs.personio.de` robots.txt denies us (the firm may not use
  Personio at all).
- Several Workable accounts exist with 0 jobs (Tradeshift, DriveWealth, Nexthink, Rapyd, Getir, CARS24, Ualá, Glovo); the
  Workable 'clio' account is another firm (Klyomuse). Not used.

## Blocked / not reached

- Own site robots.txt bars us: Genesys, Strava, SAS Institute (added to the known list).
- Not tried this round: every firm earlier rounds found robots-barred or dead (Amazon, Microsoft, Huawei, Oracle, Alibaba,
  JD.com, ByteDance, SAP and the rest of the top of `targets.tsv`), Chinese/Japanese/Indian own job systems, SmartRecruiters
  firms (API robots bars us), Comeet/HiBob-hosted boards (Tipalti, Rapyd, Moon Active, Zepz, HiBob), Uber, Revolut, Spotify's
  own jobs API, Shopify's own system.
