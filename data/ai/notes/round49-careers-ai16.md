# AI careers, wave 47 (careers_ai16), 2026-12-26 UTC

Started 09:41 UTC. No web searches, no sub-agents. All requests go through tools/t.py via work/b47.py (wave 46's b46.py with
paths changed, the wave-47 BRIEF bars added (apply.workable.com among them, so Workable boards are not read), redirects
checked hop by hop, and the near-empty-200 refusal rule limited to HTML pages, never JSON API replies).

## Method
- work/jl47.py = wave 46's jl46.py resumed (skips the 12 firms jl46 finished, firms in prior outputs, firms with prior
  refusals, big-parent divisions and Moka/Feishu/Zhiye/Hotjob/NAVER/greetinghr/nodi/WTTJ hosts). Output work/jl47.jsonl.
- Redirect code tested on one URL first (http://superhuman.com/company/careers -> https:// hop logged, then followed).
- Housekeeping slip: my first launch wrote a one-line PID file (jl47.pid) into the project folder because the cd ran in
  the background subshell only; I deleted that file at once. The prior-refused firm list was first built with a regex that
  matched every date ("202"), so that first run scanned only 6 firms; I rebuilt the list and reran (it skips done firms).

## What happened
- The coordinator asked for wrap-up at about 09:45 UTC. I stopped the scan (background task bjf6scpbh) and a sleep/check
  command (bteu2v1wv) by task ID, checked no jl47.py process remained, and sent no more web requests.
- jl47 finished 30 firms (6 in the first run, 24 in the rerun), in targets.tsv order from Unisound to Accrual.

## Results
- careers.jsonl: 1 line. Jasper: its careers page https://www.jasper.ai/careers (HTTP 200, 2026-12-26) still links Ashby
  board 'Jasper AI'; api.ashbyhq.com shows 0 postings, so jobs_total 0 (TASK rule: a firm-linked board with no openings).
- review.jsonl: 0 records (check.py: 0 issues). rejected.tsv: 30 rows (29 scanned firms + Superhuman).

## Sources and reliability
- Firms' own careers pages via t.py (robots obeyed); Ashby/Lever/Greenhouse public APIs. Reliable where a board link is on
  the firm's page.

## For a human
- Superhuman: its careers page's "View open roles" button points to job-boards.greenhouse.io/grammarly, which now answers
  404, and the Greenhouse API for 'grammarly' answers 404 too. The firm has moved its board; the new one is unknown. I did not
  guess other slugs (a board not linked from the firm's site counts only if nearly every posting names the firm).
- Definely: its careers page carries 1 JSON-LD JobPosting while Ashby 'definelycareers' shows 0. No line written.
- SpaceX Super Intelligence: its careers page links SpaceX's whole Greenhouse board 'spacex' (3,636 postings, 179 gh_jid
  links on the page). That is the parent's board, so it was not counted. Scope call needed.
- Moonvalley: its page names Ashby 'moonvalley-ai', but the posting API gave no readable reply. Recheck.
- Unitree Robotics (27 inline job links) and Preferred Networks (8) have job links on their own pages but no board API;
  not counted.
- Deep Genomics (Lever 0) and Fathom (Ashby 0, careers URL on the barred jobs.ashbyhq.com) already have jobs_total 0 in
  careers_current.jsonl; no new lines.

## Refusals met
- None new: work/refusals.log stayed empty. Skipped because barred by the BRIEF: Tecorigin (tecorigin.com), iMotion
  (imotion.ai), Fathom's jobs.ashbyhq.com careers URL. Arintra's careers URL answered 404.

## Not reached
- About 46 of the 76 rows jl47 would scan (after Accrual in targets.tsv). Resume with work/jl47.py; it skips firms in
  work/jl47.jsonl and work/jl46_prev.jsonl.
- Fiddler AI's Ashby board reread (zero-board list) and Definely's conflict.
- All 107 "no line" rows of targets.tsv.
- Office checks for review.jsonl (no board with on-site postings was found to check).
