# profiles_semi (wave 13): founders, products, founded for semiconductor firms

Started 14:02 UTC, deadline 14:40 UTC. Prior notes (wave 11) read first: that round ran English Wikipedia over the
top ~200 targets (low yield: spin-offs without founders, generic infobox products) and suggested own product pages
and zh/ja Wikipedia. No prior-tools were present, so this round wrote new scripts in `tools/`.

## Method (scripts in tools/, raw extracts in work/)
- `tools/wk.py en`: English Wikipedia `/wiki/<name>`, `/wiki/<name> (company)`, `/wiki/<first alias>`, rows 200+
  first (the wave 11 round covered rows 1-200), via t.py (robots-aware, 1.2 s per host). A page counts only when an
  external link in its infobox has the same domain label as our website (same-name check).
- `tools/wk.py nat`: zh/ja/ko Wikipedia by our `native_name` then English name, for firms with HQ in CN/TW/HK/JP/KR.
- `tools/wk.py own`: each firm's own robots.txt (ClaudeBot/anthropic-ai/Claude-Web/*) plus homepage JSON-LD
  (`founder`, `foundingDate`). Firms whose robots.txt bars us, or whose robots.txt did not answer, are left out.
- `tools/nav.py`: homepage anchor texts on product links, to pick named product lines verbatim from the firm's site.
- Founders are kept only when the article text (not just the infobox) says the person founded the firm.

## Results (wrap-up at 14:10 UTC: the coordinator stopped the round early because of the usage cap)
- `review_semi.jsonl`: 13 records (3 founders, 10 products, plus founded 2022 for Rapidus if ours was empty). Checker: 0 issues.
  Built by `tools/build.py`, which only fills fields that targets.tsv marks missing, gives no founders to firms
  with a parent, and leaves out firms whose own robots.txt bars us or did not answer.
- Founders: MediaTek (zh Wikipedia, 蔡明介, romanised Tsai Ming-kai), Realtek (zh Wikipedia: five named of seven
  founding engineers, + "and others"), Rapidus (own JSON-LD). Black Semiconductor's JSON-LD founders matched data
  we already have (nothing missing).
- Products: Arm, Qnity Electronics, Advantest, Himax, Nova, Tazmo, MaxLinear, Anlogic, EV Group, Lightelligence,
  copied from the product menus on each firm's homepage (anchor text, read 2026-12-17).
- `rejected.tsv`: 70 firms whose own robots.txt bars us (Diodes, MACOM, WIN Semiconductors, Hwatsing, SilTerra:
  status 200 with a disallow) or gave no answer (status 0, e.g. STMicroelectronics, Nexchip, Hana Micron, KEC, Lapis,
  Fujian Jinhua, SJ Semiconductor): left out under the rules, even where Wikipedia would answer.

## Borderline, for a human
- Realtek and Rapidus founders are in native script, as the sources give them (Rapidus: Tetsuro Higashi and
  Atsuyoshi Koike, if you romanise). MediaTek's founder was romanised as Tsai Ming-kai, following en Wikipedia.
- EV Group's products (ComBond, MLE, IR LayerRelease) are branded technologies rather than tool model names. Advantest's
  list comes from the homepage menu and leaves out V93000 and T2000 because that menu does not name them.
- Wikipedia infobox `Products` (en and zh) were generic again (UMC, SMIC, Chipbond, MaxLinear, Dynex, Semikron, SPIL,
  SiTime), so none were used.

## Sources and reliability
- zh Wikipedia `/wiki/` worked and was the best source for Taiwanese founders. ja Wikipedia: our native names end in
  株式会社, which Wikipedia titles usually leave off, so many lookups 404'd. Next round: drop the suffix.
- Firm homepage JSON-LD: 5 hits in 490 sites (MediaTek, GlobalFoundries and Nuvoton gave only a foundingDate).
- Homepage product menus: about 10% gave named brands. Hosts that answered 403: Huatian, Lam Research, UMC, Toshiba
  EDS, Hitachi High-Tech, Hua Hong.

## Not reached
- en Wikipedia pass: only rows 200-~265 of targets.tsv (rows 266-491 not tried this round; rows 1-199 were done in wave 11).
- zh/ja/ko Wikipedia pass: only about the first 77 CN/TW/HK/JP/KR targets were tried. Not tried: everything below
  roughly row 150, and the matches the background view (task br57fne3w) printed after wrap-up, which were not reviewed.
- `work/nav.jsonl` holds 413 firms' homepage product-menu texts. Only the brand-like ones (TM/R, CamelCase) were
  reviewed; a person could pick more named lines from it with no new fetches.
- `founded` gaps (90 targets) were not worked beyond Rapidus.
- Raw pages were never saved to disk (parsed in memory). `work/*.jsonl` hold short extracts only, and `dl/robots/` holds t.py's robots cache.
