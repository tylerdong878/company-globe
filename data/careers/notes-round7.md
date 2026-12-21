# Quant careers, round 7 (2026-12-14): notes

## Output
- `careers.jsonl`: 130 lines, all checked 2026-12-14.
  - 20 update existing lines with a count they lacked. Every field of the current line is repeated, Kadoa counts included, and round 7's evidence is appended.
  - 110 are new lines for firms that had none: 93 have a careers link only, 17 have a count, and 9 have a students link.
- `review.jsonl`: 1 record, adding Hamilton (Bermuda) and Richmond (Virginia) offices to Susquehanna International Group. The source is SIG's own job board, with 4 on-site postings in each city. `check.py` reports 0 issues.
- `rejected.tsv`: 1,177 firms checked and left out, each with a reason.
- Tools are in `tools/`:
  - `run.py` is the prior round's crawler, with robots.txt checks locked per host.
  - The other scripts are `hand_quant.py`, `hand2.py`, `hand3.py`, `probe_ats.py`, `verify_probe.py`, `assemble.py` and `office_cands.py`.
  - Raw results are in `work/`.

## Method
1. **Crawl.** `run.py counts` ran on the 202 targets that have a careers URL. `run.py nocareers` ran on the 657 that have a website but no line: it finds the homepage's careers link and then the board behind it. Every request went through `t.get`/`t.post_json`, so robots.txt was obeyed per host.
2. **Kadoa as a hint.** Kadoa's quant-jobs `public/data/jobs.json` (raw.githubusercontent.com, main branch, newest posting 2026-12-11) was used only to find which board a firm uses. Counts come from the boards themselves.
   - Kadoa's posting URLs pointed to SIG's Jibe API (careers.sig.com/api/jobs), Pinpoint JSON (Systematica, Wolverine) and iCIMS (GTS).
   - They also pointed to firm-hosted lists. G-Research has 64 distinct /vacancies/ links and D. E. Shaw 96 distinct /careers/<slug>-<id> links. D. E. Shaw's 96 include "all positions in ..." general-application postings. Renaissance has 13 distinct `selectedPosition` entries.
   - Kadoa counts in existing lines were left as they were, from the 2026-11-27 refresh.
3. **Slug probe.** Greenhouse, Lever and Ashby were probed by slug for 450 firms without a count. A hit was kept only if its postings carry the firm's full name, an alias or its domain (`verify_probe.py`), plus an eyeball check of its cities.
4. **Early roles.** `jobs_early` counts titles matching intern, graduate, campus, student, trainee, placement and similar words. Apprentice and recruiter titles are excluded. For Workday boards it uses the worker-subtype facet where one exists.

## Borderline calls for a human
- **Same-name rejects from the slug probe:**
  - Dimensional: the ashby board 'dimensional' sits in San Francisco and Shenzhen.
  - Seldon Capital: ashby 'seldon' looks like the London ML company.
  - Bridgeway Capital Management: greenhouse 'bridgeway' is remote-only and never names the firm.
  - Epoch Capital: one posting located "All".
  - Optiver and Laurion: the boards are empty.
- **Tanius Technology** was kept although its postings don't name it in full: they sit in Alamo, CA, the firm's home town.
- **Divisions** keep the careers link but no count, because the only board is the parent's. They are:
  - BlackRock Systematic: a Workday search of BlackRock_Professional for "Systematic" found no title naming it.
  - Robeco QI: Robeco's 8 postings, none of them quant.
  - Allianz GI Systematic Equity: Allianz's Phenom board, 1,705 roles.
  - Schroders QEP (Oracle board), Invesco Quantitative Strategies (Workday), AGF Systematic, GAM Cantab and AlphaSimplex (Virtus board).
  - Allspring Systematic Edge (iCIMS board).
  - Avantis keeps its own American Century Workday site, AvantisCareers, with 2 roles.
- **Counts from firm-hosted pages** (D. E. Shaw, G-Research, Renaissance) are counts of distinct posting links on the page, not an API total.
- **Zero counts:** some boards linked from a firm's own site are empty (APT Portfolio, SummitTX, Dynamic Beta Investments). They are kept as 0. Empty boards found by the slug probe were dropped.
- **SIG's new offices:** Hamilton, Bermuda may be an affiliate. The postings are on SIG's own board.

## Blocked or not reached
- **Barred by robots.txt** (left out, as before): Jump (jumptrading.com) and Millennium (mlp.eightfold.ai).
- **Return 403 to our client:** Citadel and Citadel Securities.
- **Boards we could not read:**
  - Balyasny (Salesforce site bambusdev.my.site.com, rendered by JavaScript).
  - Two Sigma (the Avature search page returned 404).
  - DRW, Optiver, PEAK6, AlphaGrep, Futures First and Danske Commodities (lists rendered by JavaScript).
  - Campbell & Company and SCALP Trade (ADP).
- **No website in our data:** 340 firms were not attempted.
- **No careers link on the homepage:** 290 firms. Another 135 homepages failed to load or were robots-denied.
- **No count:** 393 firms with a careers page have no public board we could find.
- **Duplicate probe run:** a chained waiter started a second copy of the slug probe while the first ran, so the Greenhouse, Lever and Ashby APIs got about two requests per 1.1 s for part of the run. Results were deduplicated.
