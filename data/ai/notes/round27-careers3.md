# AI careers, wave 24 (careers_ai3), 2026-12-19 UTC
Started 12:03 UTC (deadline 12:09): very short pass. No web searches. All requests via tools/t.py (robots-aware).
Method: wave-23 scan.py and build.py copied to work/; scan.py now also skips firms in wave 23's res.jsonl and Rylo. Scan ran 12:03-12:07 with 10 threads.
## Results
- Scanned 92 more targets (furthest index reached in targets.tsv: 267 of 316). Raw output: work/res.jsonl; per-firm detail: work/notes_auto.txt.
- careers.jsonl: 16 lines; rejected.tsv: 76 rows; review.jsonl: empty (check.py run).
- Lines written (firm, total, reason start) are listed in work/written.txt.
## For a human
- Guessed-slug boards are kept only at 60%+ postings naming the firm; check small-count ones (e.g. 2-3 postings).
- Wave-23 items still open: Essential AI (greenhouse 'essential', no posting names the firm), Google DeepMind board not found.
## Not reached
- review.jsonl offices for Listen Labs, Normal Computing, Campfire, Valkai (no time to look up city pins).
- Targets after index 267, and any rows threads had not reached by 12:07. Chinese ATS hosts skipped as before.
