# ai_cov13, wave 24 (2026-12-19, 12:03-12:05 UTC; started with about 6 minutes left before the 12:09 deadline)

Output: `raw.jsonl` (0 records), `rejected.tsv` (1 line: Covariant). Scripts in `work/` (c.py = wave 23's Wikipedia
infobox reader re-pointed at this folder's tools; s.py = prints sentences matching a regex from a page). Every fetch went
through tools/t.py (robots-aware). Web searches: 0. No barred hosts used. No raw pages kept.

## What was done
- Covariant: rejected. en.wikipedia.org/wiki/Covariant_(company) (read 2026-12-19): founded 2017 (Pieter Abbeel, Peter Chen,
  Rocky Duan, Tianhao Zhang), HQ Emeryville, CA, total funding $222M after a $75M round on 2023-04-04. But on 2024-08-30
  Amazon licensed its technology and hired the founders and ~25% of staff; the page describes a "zombie company" with no
  website or social updates since 2024-08. Borderline for a human: it would meet criterion 3 if still counted as active.

## Dead ends (don't repeat)
- en.wikipedia.org /wiki/ returned 404 for: Insitro, Insitro_(company), Descript_(company), Anyscale_(company),
  Replicate_(company), Replicate_(platform), Adept_AI, Adept_(company), Abacus.AI, V7_Labs, Mintlify, Anyscale (plus wave 23's 404s for Descript, Anyscale, Insitro). Those firms likely have
  no English Wikipedia page under these titles; use their own sites, Ashby/Greenhouse boards and news (SiliconANGLE REST,
  VentureBeat, Axios) instead.

## Not reached
- Adept (check its own site/news for the 2024 Amazon acqui-hire before writing), Replicate, Anyscale, Descript, Mintlify,
  V7, Distyl, Adaptive ML, Abacus.ai, Ambient.ai, Slingshot AI, General Reasoning, Insitro: none researched beyond the
  Wikipedia 404s above. Plus everything in wave 23's "Not reached" list.
