# AI careers, wave 22 (careers_ai), 2026-12-19 UTC

Deadline cut to 11:35, so this is a short partial pass. No web searches. All requests through tools/t.py (robots.txt checked per host).
Method: work/scan.py fetched each target's careers page (or homepage, then its careers link) in targets.tsv order, regex-found
job-board links (Greenhouse, Lever, Ashby, Workable, Recruitee, SmartRecruiters, Personio, BambooHR; Workday/Teamtailor/Rippling
recorded only), and read the linked board's public API. Where no link was found it tried slug guesses on Ashby/Greenhouse/Lever;
guessed boards were NOT written (no time for the 60%-names-the-firm and same-name checks) and are listed below for a human.
work/build.py wrote careers.jsonl (existing lines' fields repeated, counts/evidence updated). Raw scan output: work/res.jsonl.

## For a human
- jobs_early is a title keyword match (intern, graduate, student, residency, etc.), approximate.
- jobs_by_city counts Ashby secondary locations and Lever allLocations, so city sums can exceed jobs_total.
- Boards found on division pages (may be the parent's) were not written.
- review.jsonl is empty: no time to pin board offices; on-site city counts per written firm are below for next round.

## Per-firm results (auto)
SpaceX Super Intelligence: NOT written. The careers page links greenhouse:spacex, which is the parent SpaceX board (3,584 postings, mostly Hawthorne/Starbase/Bastrop), so the count is not the division's own; existing line keeps null counts. Removed by hand after build.
Moonshot AI: unlinked slug-guess hits {'ashby:moonshot': (1, 0), 'greenhouse:moonshot': (27, 0)} (n, firm-name mentions) - not written, needs a human/60% check
ByteDance Seed: unlinked slug-guess hits {'greenhouse:seed': (2, 0)} (n, firm-name mentions) - not written, needs a human/60% check

## Not reached
Scan stopped at 11:30 UTC (deadline 11:35). Only the firms in work/res.jsonl (targets.tsv order, biggest first, 10 threads) were checked; every other target was not reached. Chinese ATS hosts (zhiye, mokahr, feishu, hotjob) have no public count API used, as in earlier rounds.
