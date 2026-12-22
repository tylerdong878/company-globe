# AI careers, wave 23 (careers_ai2), 2026-12-19 UTC

Started 11:45 UTC (deadline 11:55), so this is a short pass. No web searches. All requests went through tools/t.py, which checks robots.txt for each host.
Method: I reused wave 22's scan.py and build.py (copies are in work/). scan.py skips the firms already in wave 22's res.jsonl and continues down targets.tsv in order, stopping at 11:51. Raw output is in work/res.jsonl.
Changes to build.py:
- The division filter now also catches evidence that mentions "parent".
- A slug-guessed board is written only when 60% or more of its postings name the firm. The evidence says it was found by guessing.

## Google DeepMind
- Not written. Greenhouse 'deepmind' (boards-api.greenhouse.io/v1/boards/deepmind/jobs) answered HTTP 404 "Job not found" on 2026-12-19.
- deepmind.google/careers/ (HTTP 200) has no Greenhouse, Lever or Ashby link in its HTML.
- The board probably lives behind a script or on another slug. A human should check the page in a browser.

## Results
- Scanned 143 more targets. Rows were taken in targets.tsv order with 10 threads; the furthest one reached is index 174 of 316.
- careers.jsonl has 6 lines and rejected.tsv has 136 rows. review.jsonl is empty and check.py reports 0 issues.
- Campfire: ashby 'campfire' is linked from campfire.ai/careers; 42 postings.
- Five boards were found by slug guess, each with 60% or more of postings naming the firm:
  - Listen Labs: 32 of 38
  - Normal Computing: 31 of 31
  - Valkai: 17 of 17
  - All Purpose: 5 of 5 (no careers_url)
  - Rylo: lever, 8 of 8
- Per-firm detail is in work/notes_auto.txt.

## For a human
- Rylo: known_ai gives HQ Tel Aviv (alias Nagish), but all 8 Lever postings are in San Francisco. Check that the board is this firm's and not the older Rylo camera company.
- Essential AI: essential.ai/careers led to greenhouse 'essential' (81 postings), but none of them name Essential AI. Not written, possibly a same-name trap.
- Possible offices for review.jsonl (2 or more on-site postings in a city):
  - Listen Labs: New York 15, London 5, Austin 4
  - Normal Computing: Mountain View 29, London 15
  - Campfire: New York 15, London 4
  - Valkai: San Francisco 17
- Ashby secondary locations are counted, so a firm's city counts can add up to more than its total.
- The review.jsonl office records were not written: no time to geocode.
- jobs_early is approximate: it is a match on keywords in job titles.

## Not reached
- Targets after index 174 in targets.tsv, plus any rows in that range the threads had not reached by 11:51.
- Chinese ATS hosts (zhiye, mokahr, feishu, hotjob): skipped, as in earlier rounds.
- Google DeepMind: see the section above.
