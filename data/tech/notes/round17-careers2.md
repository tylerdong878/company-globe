# careers_tech2, wave 23 (started 11:45 UTC, deadline 11:55 UTC: about 10 minutes of work)

Method: work/sr.py (robots-aware tools/t.py) read the boards that wave 22's discovery (prior-tools/wave22-work/disc.jsonl,
field ats_found) had found on firms' careers pages. Results:
- NICE: Greenhouse board 'nice', linked from https://www.nice.com/careers, 157 postings (read 2026-12-19 via
  boards-api.greenhouse.io/v1/boards/nice/jobs). Top cities Pune 32, Raanana 18, Sandy UT 16, Hoboken 10, London 9;
  31 remote. NICE had no careers line, so this is a new line (careers_url from wave-22 discovery, HTTP 200).
  jobs_early (4) is a title-keyword count (intern, graduate, apprentice, trainee, student, campus).
- SmartRecruiters: api.smartrecruiters.com robots.txt bars our agents (ROBOTS_DENY), so Playtech, Nemetschek and
  Entain stay without counts. Don't retry.
- Epic (Avature), Jack Henry (Avature), Dayforce (Dayforce 'mydayforce') and Worldline (jobs.worldline.com) pages load
  (HTTP 200) but are script-rendered; their HTML has no totals. Next round: Dayforce's JSON job search API
  (jobs.dayforcehcm.com/api/...), Avature's feed/RSS endpoints (if robots allows), Worldline's SuccessFactors feed.
- review.jsonl is empty: the one board read (NICE) shows cities that would need checking against known_tech.tsv
  before an office is added (Sandy UT 16 and Hoboken 10 on-site postings are NICE's known US sites; Alkmaar 6,
  Southampton 5 could be checked by a human).

For a human: check the NICE line (board linked from nice.com/careers; locations match NICE).
Not reached: /careers and careers./jobs. subdomain probing for script-rendered homepages (JD.com, Xiaomi, Experian,
Zalando, Amadeus, Veeam and others), Interactive Brokers' Dayforce board 'ibgllc', Visma's subsidiary boards, and
the ~110 unreached targets in targets.tsv. Nothing in targets.tsv was retried beyond the boards listed above.

Update 11:47 UTC: Dayforce's JSON search API (POST jobs.dayforcehcm.com/api/geo/mydayforce/jobposting/search) answered
HTTP 403 Forbidden. Treated as a block; not retried or worked around. Interactive Brokers' Dayforce board will hit the same.
