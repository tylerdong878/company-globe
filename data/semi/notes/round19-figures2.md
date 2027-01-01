# figures_semi2 (wave 23): headcounts for semi targets

Started 11:45 UTC with a hard deadline of 11:55 UTC, so this is a very short run. Web searches: 0.

## Method
- Vetted the English, Chinese, Japanese and Korean hits in `prior-data/crawl.jsonl` (wave 22's crawl of 105 firms).
  Only English pattern hits gave usable headcounts; the Korean hits (Nepes, nepes ark) were event participant counts.
  No Chinese or Japanese headcount hits were present in that file.
- `scripts/crawl.py` (copy of wave 22's crawl.py, robots-aware via tools/t.py, skips firms already crawled) run once
  under a 330 s timeout for the remaining ~167 targets; output `crawl.jsonl` (snippets only).

## Results
- review.jsonl: 4 records: Racyics 170, Dolphin Semiconductor 147, Acconeer 50, Edwards Vacuum 8,000 (all from the
  firms' own pages).
- rejected.tsv: 10 rows.
- The crawl finished all 47 remaining targets that have a website (with wave 22's 105, every target with a website is
  now crawled): 37 home pages answered 200, 5 robots denials, 2 x 403, 1 x 429. Only 4 new firms had headcount hits.
- Direct fetches: melexis.com refused (403); poLight, BluGlass and Micro-Mechanics about pages had no headcount;
  obducat.com/about-obducat was 404.

## For a human
- All three figures are from undated web pages. Racyics' careers page says "more than 150" against 170 on its
  overview page; Dolphin's About page says "more than 132" against 147 on its home page; Acconeer says "over 50" on one
  page and "around 50" on another.
- Edwards Vacuum's 8,000 is an '8000+ colleagues' line on its join-us page; Semidynamics ('more than 150 engineers')
  was rejected as an engineers-only count and may be worth a look.

## Not reached
- Wikipedia scan (wave 22's wiki.jsonl stopped at about 45 firms): not continued.
- Annual reports: Melexis (site 403), MEMSCAP, poLight, Obducat, BrainChip, BluGlass, Micro-Mechanics (ASX/SGX/Euronext
  reports not opened); Taiwanese reports, Japanese yuho (Stella Chemifa, TESEC, Tekscend), cninfo.
- Companies House for Paragraf, Pragmatic, Dynex, Edwards (PDF-only accounts per wave 22).
- Founded years: none recorded (known_semi.tsv has no founded column, so missing founded could not be listed in time).
