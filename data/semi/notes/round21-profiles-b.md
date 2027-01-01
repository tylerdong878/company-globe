# profiles_semi_b, wave 25 — notes

Task: founders / products / founded for semi firms in targets.tsv (list B). Started 03:07 UTC with a 03:23 deadline
(about 15 minutes), so coverage is thin.

## Method
- scripts/wikibulk.py (copied from prior-tools, paths changed, 3 s sleep plus t.py's own delay per request, 60 s
  backoff, stop after two 429s; skips firms already in the wv22 extract file and firms with a parent). Background
  PID 784. Output wiki.jsonl, read with scripts/show2.py.
- scripts/plinks.py: product-link texts from 8 firms' own product pages (scripts/plinks.jsonl).
- scripts/about.py, scripts/pg.py: about/profile pages of firms missing `founded` (scripts/about.jsonl).
- scripts/fsweep.py: background sweep (PID 2887) of every target with no `founded`: homepage plus up to two
  about/company pages, regex for "founded/established/since <year>" (scripts/fsweep.jsonl).

## Findings
- Most infobox founders in the bigger targets are already in our data (Cirrus Logic, SG Micro, Episil, Nexchip);
  the rest are spin-offs, mergers or JVs with no individual founders. The gaps that remain are mostly `products`,
  and firms' product menus list generic categories (Wolfspeed, Allegro, VAT valves).
- Same-name trap: en.wikipedia "Signetics" is the 1961 US firm, not our Korean OSAT (signetics.com). Left out.
- Episil Holding: zh.wikipedia infobox 創辦人 徐建華; our record already has founders, so nothing written.

## Blocked / errors
- amlogic.com HTTP 500; verisilicon.com/en/ 404; ferrotec.co.jp/english/ 404; kfmic.com 403 (none retried).
- Resonac outline page and belling.com.cn/about.html gave no founding sentence in the static HTML (probably images or
  scripts).

## Outcome (stopped 03:14 UTC)
- review.jsonl: 3 records (check.py semi: 0 issues): Teledyne DALSA founded 1980 (own company profile);
  GlobalFoundries products FDX FD-SOI and 12LP+ (own pages; only two named lines, a human may want more);
  Lattice Semiconductor founders C. Norman Winningstad, Rahul Sud, Ray Capece (en.wikipedia History section;
  investors Merlo, Moyer, Piacentini left out).
- rejected.tsv: 40 firms checked and left out, with reasons.
- wikibulk (PID 784) stopped by me at 03:13 after 82 extracts (targets rows 1-~110, skipping wv22 ones and firms
  with a parent); no 429s seen. fsweep (PID 2887) stopped at 03:13 after 27 firms; its English-only regex misses
  Japanese/Korean/Chinese founding lines, and many about pages render by script.
- Teledyne DALSA, Onto Innovation and Camtek product pages render product names by script: no names in static HTML.
- For a human: YC Chem homepage says 'Since 2001' (business start, not explicitly founding). Episil founder 徐建華
  (zh.wikipedia) is already covered by our data.
- Not reached: products for almost every target (the main remaining gap); founded for Resonac, JSR, KESM,
  Shanghai Belling, PSK, Comet, Camtek and the ~30 small firms after row 120; wiki rows past ~110.
- Next round: parse ja/zh/ko infoboxes (設立 / 成立 / 설립) from wiki.jsonl pages; product names need a renderer-free
  source (sitemaps or product JSON feeds) for script-built sites.
