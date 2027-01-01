# products_offline (wave 14): named products for semi, aero and tech targets

Started 10:27 UTC. The deadline moved from 10:58 to 10:46; the round finished at about 10:36.

## Results
- `review_semi.jsonl`: 24 records. `review_aero.jsonl`: 10. `review_tech.jsonl`: 21. 55 in all. The checker reports 0 issues on each file.
- `rejected.tsv`: the other 623 target rows, each with a reason. The reasons are: saved text generic; homepage generic; homepage 403/429; robots bars us; or not reached.

## Method
1. **Saved text (no new fetches):** `prior-data/semi_nav.jsonl` and `prior-data/aero_tech_cand2.jsonl`.
   - `work/view_semi.py` and `work/view2.py` filtered the menu items for brand-like names (TM/R marks, CamelCase, model numbers, caps words that are not standard acronyms). I then picked by hand.
   - `work/build.py` checked that every product string occurs in the saved items. It also rechecked each firm's own robots.txt through t.py. All 23 firms allowed ClaudeBot.
   - Cited URL: the saved page URL, read 2026-12-17.
   - Yield: 22 semi firms from the saved menus (21 first pass + Kandou AI), plus Entain (tech) and Munitions India (aero) from saved Wikipedia Products/brand sections.
2. **Own homepages, one fetch per firm (2026-12-18):** about 150 firms where the saved text was generic or missing. `work/home.py` fetched each homepage once through t.py (robots-aware). It kept only brand-like anchor texts, and I picked by hand. 31 records came from this pass. The cited URL is the homepage, read 2026-12-18.
3. No web searches. No barred or blocking sites. Pages were parsed in memory and never saved; `dl/robots/` holds only t.py's robots cache.

## Sources and reliability
- Product menus on the firm's own homepage are reliable for names. They give what the firm currently markets, not necessarily its biggest lines.
- Wikipedia infobox `Products` was generic for almost every aero/tech firm again. Only the Entain brand list and the Munitions India product list were usable.
- **Homepages refused or robots-barred:**
  - 403: NetApp, HEICO, TransDigm, Hexagon AB, Ericsson, GoDaddy, Melexis, Global Payments, Roper Technologies.
  - 429: SentinelOne, Contentful, Personio, IFS.
  - robots bars us or did not answer: Triumph Group, Theon International, Pixelworks, Divergent Technologies, CompuGroup Medical, Kingsoft, Inspur (redirect host), Ovzon.
  - All of these are left out. None was retried.

## Borderline, for a human
- **Model numbers rather than brands:** JF Technology (ATS300, ATS200), Stathera (STA320, STA156), Neurophos (T100 OPU, T100 Rack), Micronics Japan (AP-80A), and Electro Optic Systems' R-series weapon stations. These are the firms' own product designations.
- **TOWA:** the source says "CPMシリーズ" etc. I wrote "CPM series", "PMC series", and so on.
- **T-Head Semiconductor:** products are in Chinese script as the site gives them (倚天710 Yitian, 含光800 Hanguang, 真武810E Zhenwu, 镇岳510 Zhenyue). Romanise them if wanted.
- **Not product lines in the strict sense:**
  - Ducommun: "VersaCore Composite" is a branded technology.
  - Ciena: "Blue Planet" comes from a link to BluePlanet.com (a Ciena software brand).
  - Miro: "Intelligent Canvas" and "TalkTrack" are features of the Miro product.
- **Entain:** the products are its betting/gaming brands (BetMGM is a joint venture), taken from the Wikipedia brand list.
- **Munitions India:** "Pinaka Multi Barrel Rocket Launcher" is a DRDO system for which MIL makes rockets. The Wikipedia product list names it as such.
- **Garmin:** "fēnix 9" is written in Garmin's lowercase style. The homepage shows "FĒNIX® 9".
- **Bittium and Hemeria:** `targets.tsv` lists them as aero, so their records are in `review_aero.jsonl`.

## Not reached
- About 470 target rows. Most of them are mid-size semi firms whose saved menus were generic, and tech startups. A next round could fetch each one's /products page.
- The semi_nav review used heuristics. Plain-word brand names in long menus may have been missed.
