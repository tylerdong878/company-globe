# ai_cov58, wave 40 (2026-12-23; 07:56-08:06 UTC, stopped early on the coordinator's wrap-up order)

## Outcome
- `raw.jsonl`: 1 record (Kindo). `python -I ../check_raw_ai.py raw.jsonl` -> 0 issues.
- `review.jsonl`: 1 record (Healx founded 2014). `python -I ../check.py review.jsonl ai` -> 0 issues.
- `rejected.tsv`: 18 rows plus header (1 HELD for a human: Neural Pocket/Neural Group).
- Web searches used: 0 of 2. No barred host contacted; no archive or cache used. `dl/` holds only robots files.
- Scripts in `work/`: sc.py (home -> about/contact pages -> keyword windows), fs.py (FinSMEs REST excerpts), k1.py (targeted windows),
  k2.py (funding/headcount windows; stopped mid-run on the wrap-up order, its partial output in k2.txt was not used), geo1.py (US Census),
  wr1.py (writer). `tools/g.py` wraps t.get with a per-host refusal memory (dl/refused.json) and the brief's no-contact hosts.

## Sources and reliability
- Kindo: kindo.ai/company ("founded in August 2022", HQ Venice CA; Ron Williams founder & CEO, Charlie Hulcher and Tony Wong co-founders),
  /contact (2017 Pacific Ave, Venice, CA 90291), company-news press release 2026-11-12 ($30M round co-led by Crosspoint and Forgepoint,
  "bringing total capital raised to $57.6 million"), FinSMEs REST (same round). Geocoded with US Census (Public_AR_Current, exact street match).
- Healx: Companies House search: HEALX LIMITED 09018507, incorporated 30 April 2014, Charter House, 66-68 Hills Road (matches our HQ).
- FinSMEs REST excerpts and firms' own pages were reliable; Korean sites are often JavaScript-only.

## Borderline calls for a human
- Kindo: the same company page also says Ron Williams established Kindo "in October 2022" and Charlie Hulcher co-founded it "in 2021";
  I used 2022 (the page's "founded in August 2022"). Category ai_infra (agent management/governance platform); WhiteRabbitNeo is its
  cybersecurity model (named in its company-news list), listed under products, not notable_models.
- Healx: incorporation date used as founding year (previous name HEALX3 LIMITED).
- HELD: Neural Pocket, now Neural Group Inc. (TSE Growth 4056, 360 members including group firms): has become an AI-for-marketing and
  entertainment group buying advertising/media companies; scope call needed.
- ExaWizards founders: exawizards.com/en/company lists board members only (CEO Makoto Haruta) and names no founders; left unchanged.

## Refusals and blocks this wave
- None met: no 403, 429, 430, bot check or empty 202; dl/refused.json was never written. Laboro.AI's root answered 404 (not a refusal).

## Not reached
- Flawless AI, PostEra, Convai, Neosapience (/en/), Laboro.AI (/company/), Selvas AI (/en): funding/headcount pass was stopped mid-run.
- maum.ai and Selvas AI headcounts (KOSDAQ/KIND filings), Stradvision (JS-only site), ExaWizards founders and TSE listing confirmation.
