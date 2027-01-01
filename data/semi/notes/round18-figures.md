# figures_semi (wave 22): headcounts for semi targets

Started 11:26 UTC; deadline moved by the coordinator to 11:35 UTC, so this is a short partial run. Web searches: 0.

## Method
- `scripts/crawl.py` (PID 557, launched once, stopped by PID at wrap-up): for each target with a website, robots-aware
  fetch (tools/t.py) of the home page plus up to 6 same-site about/company/careers/investor/sustainability links,
  grepping English/Chinese/Japanese/Korean headcount phrases. Output `crawl.jsonl` (snippets only, no pages saved);
  about 105 of 272 firms done.
- `scripts/wiki.py` (PID 331, launched once, stopped by PID): English Wikipedia infobox employee/founded rows with
  their cited refs, into `wiki.jsonl`; about 45 firms done; no cited employee figure found yet.
- `scripts/ch.py`: Companies House search + accounts filing history for Paragraf, Pragmatic, Dynex, Edwards, Olix.

## Results
- review.jsonl: 3 records (Cohu 2,777; Camtek 750; ADTechnology 337 for 2024).
- rejected.tsv: 7 rows.

## For a human
- Camtek's 750 is an undated careers-page figure. ADTechnology's press release also says 388 for an early-2025 period
  (cut off in our extract); 337 (2024) was used.
- Companies House: only Olix Computing Ltd's accounts were iXBRL (13 average employees to 31 Aug 2025) and it is not
  confirmed as our Olix. The other four UK firms' accounts links were not parsed in time (likely PDF-only filings).

## Not reached
- Most of the crawl/wiki output was not reviewed: `crawl.jsonl` holds Chinese/Japanese/Korean hits (patterns 2-5)
  and founded-year hits that a follow-up can vet. Founded years: none recorded (79 targets lack founded).
- Taiwanese annual/sustainability reports, Japanese yuho (Stella Chemifa, TESEC, Tekscend), cninfo, ASX/SGX/Euronext
  annual reports (BluGlass, BrainChip, Micro-Mechanics, Melexis, MEMSCAP, Acconeer, poLight, Obducat).
- Blocked/dead ends from earlier rounds respected (DART, MOPS, winfoundry.com, vis.com.tw, chipmos.com not tried).
