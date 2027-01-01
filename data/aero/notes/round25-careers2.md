# careers_aero2, wave 25 (2026-12-20)

Short round (started 03:07 UTC, deadline 03:23). No web searches. Every request went through `tools/t.py`
(robots.txt checked first per host, 1.1 s per host). Scripts and small extracts are in `work/`.

## Records
- `careers.jsonl`: 1 line. **Textron**: its group job site https://careers.textron.com/jobs/ (all business units)
  renders by script; robots.txt allows / and names a sitemap. `jobs_total` = 513, the unique job pages in
  https://careers.textron.com/sitemaps/jobs_1.xml (read 2026-12-20). `jobs_early` = 45 (title slugs with
  intern/co-op/student/apprentice/entry-level/graduate). `jobs_by_city` from the location slug in each job URL;
  the `hill-afb-ut` slug (15, a military base) left out.
  **Human check:** the count is from the job sitemap, not a search API; a sitemap can lag the live list. Wichita
  (Textron Aviation HQ) shows only 60, so check that Textron Aviation's roles are all on this site.
- `review.jsonl`: 0 lines (no board-derived office proposals this round; no time to geocode).
- `rejected.tsv`: firms checked and left out, reasons inside.

## Dead ends seen this round (don't repeat)
- General Dynamics: gd.com/careers/search/ is backed by Algolia (app ID in a Next.js chunk, index `gd-careers`).
  Reading it needs the search key embedded in the site JS; the session's permission policy blocked that call.
  A human should decide whether that is acceptable; otherwise GD stays without a count.
- UltiPro/UKG boards (recruiting.ultipro.com, recruiting.ultipro.ca): robots.txt denies the LoadSearchResults
  endpoint for our agent (AM General, MDA Space).
- api.smartrecruiters.com: robots denies our agent (Senior plc).
- careers.viasat.com: robots.txt fetch gave no answer (status 0), so stayed away.
- SuccessFactors jobs2web sites (ITP Aero, John Cockerill Defense, FN Herstal, Pilatus): jobs render by script;
  careers.itpaero.com robots.txt disallows /services/.
- EchoStar: jobs.echostar.com redirects to echostar.directapply.one (aggregator); not used.
- KNDS: careers page links only kndsuk.teamtailor.com (UK unit).

## Not reached
Everything else in `targets.tsv` (about 280 firms), including the Chinese state groups, BAE/Safran/Melrose,
Northrop (robots bars), Lockheed (eightfold robots bars), General Atomics (BrassRing), Cornerstone/CSOD boards
(Nammo, OHB, Ducommun), Mercury (ADP), and the SuccessFactors sites above.

## Link scan (03:12-03:14 UTC)
`work/p11.py` fetched the careers pages of 35 more `no count` targets with an unknown ATS (targets 26-60 of that
group, biggest first) and looked for public board links (Greenhouse, Lever, Ashby, Workday, SmartRecruiters,
Recruitee, Personio, Teamtailor, Workable). None found; all 35 are in `rejected.tsv` (statuses in `work/p11.jsonl`).
The first 25 of that group were not re-scanned (earlier rounds' crawl covered most of them).
