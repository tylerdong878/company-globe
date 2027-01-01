# careers_tech3, wave 25 (started 03:07 UTC, deadline 03:23 UTC: about 15 minutes)

Method: work/run.py (robots-aware tools/t.py, 14 threads) took every target wave 22 never reached plus every
"no count" target (NICE skipped, done in wave 23). For each: homepage (robots check first; a ROBOTS_DENY on the firm's
own site means left out), careers-like anchors from the homepage HTML, the existing careers_url, then path probes
`<site>/careers`, `careers.<domain>`, `jobs.<domain>` (a probe counts only if it answers 200 and its URL or page text
mentions careers/jobs). Each careers page, and up to two linked "jobs" pages, were scanned for Greenhouse, Lever,
Ashby and Workday links; the first readable board gives jobs_total, jobs_early (title keywords: intern, graduate,
apprentice, trainee, working student, campus, placement; null for Workday) and jobs_by_city (top 10 locations).
Workday totals that cap at 2,000 were replaced by the sum of a single-choice facet (job family / time type) when larger.
Every board kept is linked from the firm's own careers page (the 60% name test was not needed). Trails: work/trail.jsonl.
Not retried (prior dead ends): SmartRecruiters API (robots bars us), Dayforce API (403), Avature/SuccessFactors pages.

## Results (03:16 UTC)
- careers.jsonl: 42 lines. 8 with open-role counts (read 2026-12-20 from each board's public API): Proofpoint (Workday
  proofpoint/proofpointcareers, 136), FIS (Workday fis/SearchJobs, 476), Oura (Greenhouse oura, 98), ServiceTitan (Ashby,
  79), Sonar (Lever sonarsource, 111), Talkdesk (Greenhouse talkdesk2, 44), DriveWealth (Ashby, 29), Age of Learning
  (Greenhouse ageoflearninginc, 7). The other 34 are link-only (jobs_total null): careers page found and HTTP 200, but
  script-rendered or on a board without a public API we may read.
- Workday lines (Proofpoint, FIS) have jobs_by_city null: their location facets give countries, states or site codes
  (e.g. "US FL JAX 347"), not cities. jobs_early is null for Workday.
- review.jsonl: empty. Every board city with 2+ on-site postings (Bengaluru, Yerevan, Toronto, Austin, Geneva, Porto,
  Chicago, Hyderabad, Helsinki, London) is already in data/tech/tech_offices.csv for that firm. Checker: 0 issues.
- 4 link candidates dropped in post-processing (URL was a homepage, community forum or CSS asset): Exabeam, Illumio,
  Webflow, Adevinta.
- Own site's robots.txt bars our agents (left out): Hewlett Packard Enterprise, Airbnb, Netflix, eBay, Fortinet,
  Pinterest, Figma, Reddit, SumUp, Instacart, Strava, LinkedIn, SAS Institute, Vinted, Xiaohongshu. (LinkedIn is
  a target firm; only its robots.txt was read, which bars us.)
- Visma: Lever 'silverfin' link on visma.com/careers is a subsidiary (Silverfin) board; not read as Visma-wide.

## For a human
- Check link-only careers_url values picked by path probing or anchor text: Meta (https://www.meta.com/careers; the
  usual page is metacareers.com), Supermicro (jobs.supermicro.com), Alibaba Health (alihealth.cn/careers),
  Kaspi.kz (job.kaspi.kz), Full Truck Alliance, GoStudent (German karriere page).
- FIS's Workday total (476) looks low for a firm of FIS's size; the board answered with that total uncapped.
- Talkdesk's slug is 'talkdesk2' (linked from talkdesk.com/careers).

## Not reached
- Dahua Technology hung (slow host) and the run was stopped at 03:15; Guazi and Century Huatong have no website.
- Script-rendered careers pages with no board link in HTML (most "none" rows in rejected.tsv: Microsoft, Huawei,
  Alibaba, ByteDance, Ericsson, Lenovo, Coupang, Dassault Systemes, SS&C and others) need each firm's own jobs API;
  not attempted for lack of time. Prior dead ends (SmartRecruiters, Dayforce, Avature) not retried.
