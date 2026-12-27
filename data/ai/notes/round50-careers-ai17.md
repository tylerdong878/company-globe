# AI careers, wave 48 (careers_ai17), 2026-12-26 UTC

Started 09:57 UTC. Wrap-up came at about 09:59 UTC. No web searches, no sub-agents.

## Method
- work/b48.py = wave 47's b47.py with paths changed and the wave-48 bars added (vanchip.com, ajinextek.com, haesungds.com,
  hideep.com, huategas.com, sicarrier.com, tck.co.kr, xiaoduoai.com, pangram.com, worldlabs.ai, plus town.com and unconv.ai
  for Town and Unconventional AI, whose sites deny us). Redirects are checked hop by hop (tested on one URL first:
  http://superhuman.com/company/careers -> https:// hop logged in work/redirects.log, then followed).
- work/jl48.py = wave 47's jl47.py resumed; its done-set also reads work/jl47_prev.jsonl (wave 47's jl47.jsonl),
  prior-output-wave47-careers.jsonl and careers.jsonl. It found 52 rows left to scan.

## What happened
- jl48.py (background task bvea6obby) ran about one minute and was stopped by task ID at wrap-up before any firm finished,
  so work/jl48.jsonl was never written. A Superhuman JS-bundle scan (task b7luhje97) was stopped by task ID too, with no
  output. No jl48 or other process of mine remains (one python cand.py process seen in the process list belongs to another
  agent; not touched).

## Results
- careers.jsonl: 0 lines. review.jsonl: 0 records. rejected.tsv: 1 row (Superhuman).

## Superhuman (for a human)
- https://superhuman.com/company/careers (HTTP 200, 2026-12-26): its "View open roles" button now points to
  https://superhuman.com/company/careers/jobs (HTTP 200, 2026-12-26). That page renders its job list client-side: its HTML
  and __NEXT_DATA__ hold no greenhouse/ashby/lever/workday link, no gh_jid and no job titles. The careers page still has 6
  "greenhouse.io/grammarly" strings (that board answered 404 in wave 47). The next step is to scan the page's script
  bundles on superhumanstatic.com (22 script src URLs) for a board API endpoint; that scan was stopped at wrap-up.

## Sources and reliability
- Firms' own careers pages via tools/t.py (robots obeyed). Nothing new was verified this wave.

## Refusals met
- None: work/refusals.log was not created (no 403, 429, bot check or near-empty page met).

## Not reached
- All 52 rows jl48.py would scan (the "no count" rows of targets.tsv after wave 47's 30 firms). Resume with
  `python -I work/jl48.py <HH:MM stop>` from this folder; it skips done firms.
- Superhuman's board (JS bundle scan above).
- Moonvalley's Ashby board 'moonvalley-ai' reread, and Fiddler AI's zero-posting Ashby board 'fiddler-ai' reread.
- Definely stays unwritten (JSON-LD posting vs empty Ashby board).
- All "no line" rows of targets.tsv, and office checks for review.jsonl.
