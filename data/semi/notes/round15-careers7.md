# Semi careers, wave 19 (careers_semi7), 2026-12-19 UTC

No web searches. Every request through `tools/t.py` (robots.txt for ClaudeBot, anthropic-ai, Claude-Web and `*` first).
Started 07:48 UTC; deadline moved from 08:14 to 08:00, so this round is short. Scripts: `tools/s1.py` (careers page ->
ATS links -> t.workday), `s2.py`-`s5.py` (Cirrus Logic), `wk.py` (Wikipedia pins), `w1.py` (writes records), `s6.py`.
Extracts in `work/` (s1.jsonl, cirrus.json, pins.json).

## Counts found (careers.jsonl, 1 line)
- **Cirrus Logic 124** (15 early: Intern/Co-op 11 + New College Grad 4). Cirrus does not use a public Workday board: guessed
  tenant cirrus.wd1 (sites External, Cirrus_Logic) answered 422, and cirrus.com/careers links no ATS. Its jobs are listed on its
  own site, https://www.cirrus.com/careers/opportunities (search-index state embedded in the page: nbHits 124, 'Results 10 of 124';
  category facets sum to 124; work-type facets sum to 121, so 3 postings carry no work type). Location facets sum to 124.
  This settles the 'Cirrus Logic Workday retry' left by rounds 7, 12 and 17: the earlier 429s were from a guessed tenant.

## review.jsonl (check.py: 0 issues; 1 record, 5 offices)
- Cirrus Logic + Newbury (6), Pavia (6), Taipei (3), Hsinchu (2), Porto (2). We list only Austin and Edinburgh.
  City-centre pins from English Wikipedia (wgCoordinates). London 1 and Singapore 1 not added (below 2).

## For a human
- Cirrus location facets don't mark on-site vs hybrid; only 'Remote, US' (1) is flagged remote. Hsinchu and Porto rest on 2 postings each.
- Cirrus Newbury (6 postings) and Pavia (6) are new to us; worth a glance against Cirrus's own site before merging.

## Not reached
- Advantest: regional job pages (advantest.com /en/about/career-na/jobs/, career-kr/jobs/, career-se-asia/jobs-india/ and jobs-sea/,
  /tw/about/career-tw/jobs/, advantest-career.de/en/jobs/ for EU) could be summed for a group count next round; Japan not seen.
- Amkor and ASMPT careers pages show no static board link (script-rendered or none).
- Every other `no count` / `no line` firm in targets.tsv (TSMC, Qualcomm, ASML, ... ) was not reached.
