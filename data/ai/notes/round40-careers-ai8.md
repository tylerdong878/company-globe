# AI careers, wave 38 (careers_ai8), 2026-12-22 UTC

Started 12:31 UTC, deadline 13:00. No web searches. Every request through tools/t.py (robots-aware, 1.1 s per host).

## Qure.ai (done 12:37)
- career.qure.ai/jobs/Careers (Zoho Recruit on the firm's domain, linked from https://www.qure.ai/us/events/qurecareer)
  embeds its postings as a hidden JSON input (id "jobs"): 12 published postings on 2026-12-22. Bengaluru 6 (city field
  'Bengaluru', 'Bangalore North' or 'Bangalore'), Mumbai 4, Lima 1, Remote 1. Raw page deleted after parsing.
- review.jsonl: Bengaluru office added (6 on-site postings; we had Mumbai HQ, New York, London, Dubai). Lima has 1 posting only.

## Rescan of no-count careers pages (work/scan38.py, from 12:35)
- Each no-count firm's careers page (from targets.tsv; Chinese ATS, divisions, Comeet and barred hosts skipped) scanned
  for job-board patterns incl. Teamtailor. Hits followed by hand:
  - Kognic: careers page links its Teamtailor site careers.kognic.com; jobs.rss had 2 postings (Göteborg, hybrid). Line written.
  - NestAI: careers page lists 28 located postings (Teamtailor-synced, client-side filter list; titles of only 4 in the
    static HTML, so jobs_early null). Line written; review adds Tampere, Tallinn, Stockholm (none of the postings is marked
    remote, but the page gives no workplace type: a human may want to confirm). Vilnius (2 single-city postings; Lithuania
    is not in the site's Locations footer) and Riga (1) not added.
- The rescan stalled after 49 pages (no progress for several minutes; cause not found). I stopped it (my own PID 1554)
  and relaunched it once on the remaining firms (PID 3407), which also made no progress; stopped at 12:43. About 88
  no-count careers pages were not rescanned (list: targets.tsv no-count rows missing from work/scan38.jsonl).

## Name-guess sweep (work/guess38.py, 12:33-12:43; PID 1309, stopped by me at 12:43)
- For each non-Chinese, non-division target (no-count first, then no-line; firms with earlier refusals skipped) tried
  Greenhouse, Ashby and Lever with up to 3 slugs (domain stem, name joined, name hyphenated), skipping pairs earlier
  waves tried. 158 of 214 firms done. Boards with postings went to work/verify38.py, which re-read them and checked
  whether postings name the firm's domain or exact name.
- Kept: Outmarket AI (ashby 'outmarket', 19 postings, all remote; 18 name 'Outmarket' and its About text matches the
  firm; not linked from the firm's site, kept under the 60% rule).
- Rejected as other firms' boards (same-name traps): Abacus.AI (greenhouse 'abacus' = IT service-desk firm), Arcade
  (ashby 'arcade' = interactive-demo Arcade), Ora AI (greenhouse 'ora' = clinical-research firm), Onyx Security (ashby
  'onyx'), Rylo (lever 'rylo' = the old 360-camera Rylo), Sola Security (ashby 'sola' = Sola work automation). Jump
  (ashby 'jump': 3 talent-pool postings only). Snowflake AI Research (parent Snowflake's board, 397 postings: division).

## Outcome (12:45 UTC)
- careers.jsonl: 4 lines. Qure.ai 12 (no line before), NestAI 28, Outmarket AI 19, Kognic 2 (no count before).
  Lines for firms with a current line repeat its fields (Outmarket AI's evidence keeps its earlier text).
- review.jsonl: 2 records, 4 offices (Qure.ai Bengaluru; NestAI Tampere, Tallinn, Stockholm). check.py: 0 issues.
- rejected.tsv: 161 rows (guess-sweep firms with no usable board, rescanned careers pages with no board).

## For a human
- NestAI offices: the page gives no workplace type (none marked remote); Vilnius (2 single-city postings) and Riga (1)
  not added. NestAI is a defence AI firm: offices are city centres only.
- NestAI jobs_early is null: the static page carries only 4 titles (the rest load in the browser).
- Outmarket AI's Ashby board is not linked from outmarket.ai; kept on 18 of 19 postings naming the firm.
- Qure.ai: 'Bangalore North' (3) and 'Bangalore' (1) counted as Bengaluru; Lima (1 posting) not added as an office.

## Not reached
- 56 guess-sweep firms (mostly no-line firms late in targets.tsv) and ~88 no-count careers pages (stalled rescan).
- Chinese ATS firms (Moka encrypted; Zhiye/hotjob/Feishu need portal ids), divisions with parent boards (Google
  DeepMind, Meta Superintelligence Labs, Snowflake AI Research), Comeet boards (token in page) and earlier refusals.
