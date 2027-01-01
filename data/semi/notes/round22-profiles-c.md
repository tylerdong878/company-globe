# profiles_semi_c, wave 26 - notes

Started 03:19 UTC with a 03:30 deadline (about 10 minutes), so coverage is thin.

## Method
- Parsed the saved wave-25 Wikipedia extracts (prior-data/wiki.jsonl, 82 pages; no new Wikipedia fetches) for firms in
  targets.tsv still missing `founded`: infobox keys 設立/成立/설립/Founded plus the lead text (founding years in leads).
- scripts/pp.py, pp2.py, pp3.py, pp4.py: own product pages of the biggest firms missing `products` (Lam Research, Tower,
  SUMCO, UTAC, Wolfspeed) through tools/t.py (robots-aware). Extracts in scripts/pp.jsonl.

## Sources and reliability
- ja/zh/de/he Wikipedia leads (saved extracts): good for founding years; each record quotes the line.
- Wolfspeed's own product table (static HTML, 1.8 MB) lists part numbers, so series prefixes are reliable.

## Borderline calls for a human
- JSR: written as 1957 (predecessor Japan Synthetic Rubber, ja.wikipedia lead). The ja infobox 設立 is 2023-06-15, the
  legal date of JICC-02 KK, the post-buyout entity; if the dataset prefers the legal entity date, change it.
- Shanghai Belling: 1988 is the founding of its predecessor 上海贝岭微电子制造有限公司 (the joint-stock company came later).
- Camtek: he.wikipedia only (the extract was flagged semi=False by the old keyword check, but the lead names Migdal
  HaEmek and inspection; it is the right firm).
- Wolfspeed products are MOSFET series prefixes (C3M, C4M, E4M); modules (e.g. WolfPACK) and diodes not checked.
- Tower Semiconductor platform names were left out as too generic (see rejected.tsv); a human may accept them.

- ASMPT products (SIPLACE V, SIPLACE SX, DEK TQ, WORKS Optimization) come from its own press-release titles as they
  appear in the URLs of asmpt.com/sitemap.xml; the release pages were not opened. Wave 25 rejected ASMPT for naming only
  SIPLACE on its homepage.

## Blocked
- lamresearch.com: robots.txt returns 403 from an Incapsula bot wall; stayed away.

## Not reached
- Products for Tongfu, Ferrotec, Sanken, Yangjie, KYEC, GlobalWafers, Nexchip, JSR, Allegro and the
  rest of targets.tsv; founders for none new (the wiki extracts held no new infobox founders for missing firms).
- Wiki rows after ~110 in targets.tsv were never fetched (wave 25 stopped there).

## Outcome (stopped 03:24 UTC)
- review.jsonl: 6 records (check.py semi: 0 issues): founded for JSR, Shanghai Belling, Comet, Camtek; products for
  Wolfspeed and ASMPT.
- rejected.tsv: 11 firms checked and left out, with reasons.
- Resonac product pages (scripts/pp.jsonl) are generic material names; sitemap lists ~150 product pages if a later
  round wants to read more of them.
