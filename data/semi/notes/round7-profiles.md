# semi_profiles (wave 11): founders, products, founded for semiconductor firms

Started 00:35 UTC with a 01:00 UTC deadline, so this round covers the top of `targets.tsv` only.
No prior-notes-* or prior-tools/ were present in this folder.

## Method
- Source: English Wikipedia `/wiki/` article pages only (t.py fetcher, robots-aware, 1.2 s between requests,
  backoff on 429). Script: `work/wiki.py`; raw infobox fields per firm in `work/wraw.jsonl`.
- Same-name check: a page counts only if the infobox Website domain matches our website's domain label.
- Founders: taken from the infobox Founder(s) field, kept only when the article text says "founded/established ...
  by" that person (first automated pass wrongly gave STMicroelectronics the founders of its predecessor firms,
  Elihu Thomson and Camillo Olivetti; that pass was discarded). Firms with a parent in known_semi get no founders.
- Products: infobox Products field, kept only named product lines/brands (generic categories dropped by hand).
- Founded: only filled where our record has none.

## Results (00:49 UTC)
- English Wikipedia pass: 87 of the top ~200 targets matched a page whose infobox website equals ours; ~120 had
  no matching page (Chinese/Japanese firms, ambiguous names; see rejected.tsv). Yield was very low: big
  semiconductor firms are mostly spin-offs or mergers with no Founder field, and their infobox Products fields
  are generic categories ("Microcontrollers", "Semiconductor manufacturing products"), which the task excludes.
  Only Yuanjie Semiconductor Technology got founders (Zhang Xingang) from this pass.
- Own-site pass (`work/own.py`): for 10 top firms I fetched the firm's own product page and kept only product names
  that appear on it verbatim. Kept: TSMC (3DFabric page: CoWoS, InFO, SoIC), Tokyo Electron, Synopsys, Amkor,
  Infineon, onsemi. Blocked/empty: Lam Research (403 on /products/), KLA and ams OSRAM (names not in served HTML,
  likely rendered by script), GlobalFoundries (only generic terms matched).
- Borderline for a human: Amkor's list is thin (SWIFT, S-SWIFT); TSMC's 3DFabric names are packaging
  technology platforms rather than chips; "Episode" was dropped from Tokyo Electron as it may be ordinary text.
- Wikipedia founders traps: STMicroelectronics' infobox lists Elihu Thomson and Camillo Olivetti (founders of
  predecessor firms); ASML's lists Philips and ASM International (companies). Both left out.

## Not reached
- Targets below row ~200 of targets.tsv; `founded` for Resonac (Wikipedia infobox has no year for the renamed firm).
- Next round: firms' own product pages work far better than Wikipedia infoboxes for `products`; zh/ja Wikipedia
  for founders of Chinese and Japanese firms.
