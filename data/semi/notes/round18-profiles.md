# profiles_semi, wave 22 — notes

Task: founders / products / founded for semi firms in targets.tsv (biggest first).

## Method
- scripts/wikibulk.py: one background pass over targets.tsv, fetching each firm's English (or source-listed zh/ja)
  Wikipedia /wiki/ page through tools/t.py (robots obeyed, ~1.3 s per request). Extracts infobox Founded / Founder(s) /
  Products, the lead and "founded by" sentences into wiki.jsonl. Records written by hand-review of those extracts.
- Firm product pages (scripts/links.py) for a few big firms whose Wikipedia infobox lists only generic product types.

## Outcome (deadline moved to 11:35 UTC; stopped early)
- review.jsonl: 0 records. The first 58 Wikipedia extracts (biggest firms) gave no new founders: almost all big targets
  are spin-offs, mergers or joint ventures (Infineon, ST, ASML, NXP, onsemi, Renesas, Kioxia, GlobalFoundries, KLA,
  ams OSRAM, Skyworks, SUMCO), and their infobox "Products" are generic types, not named lines. Reasons in rejected.tsv.
- STMicroelectronics: Wikipedia infobox lists "Founders: Elihu Thomson; Camillo Olivetti" (founders of predecessor
  parents). A human may want to make sure no merge copies these in.
- Blocked/limits: en.wikipedia returned 429 from ~row 38 on (shared with other agents). I stopped the run (PID 435)
  and added a 45 s backoff to scripts/wikibulk.py, but did not rerun it. lamresearch.com/products returned 403 (not retried).
- homelinks.jsonl: homepage product-link texts for some firms with no products (PID 873 stopped at the deadline). Not reviewed;
  a later round can pick named product lines from it.
- Not reached: targets rows 59-489; product names from firms' own pages; founded for the 96 firms with none.
- Reusable: scripts/wikibulk.py (resumable; skips names already in wiki.jsonl), scripts/show.py, scripts/homelinks.py.
- homelinks.jsonl (16 firms) reviewed at 11:31: the nav links give only generic product types (LEDs, lasers, CMOS,
  FinFET, packaging types). GlobalFoundries lists one trademark (FDX FD-SOI), which is not enough for a products list.
  Homepages refused with 403: Huatian (ht-tech.com), Lam Research, UMC, Toshiba EDS, Hitachi High-Tech. Not retried.
