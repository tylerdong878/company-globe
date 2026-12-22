# addr_us (wave 12): street addresses for US offices

Pass 1 stopped early on the coordinator's wrap-up call (11:16 UTC); a second pass ran 11:30-11:37 (below). No web searches were used.

## What was done
- `crawl.py` read each firm's homepage, the locations/offices/contact links on it and a set of default paths
  (/locations, /offices, /contact, /about/locations ...), plus city-named sub-pages of a locations page. All requests
  went through `tools/t.py` (robots.txt checked and obeyed, 1.1 s per host). Pages were parsed in memory and not saved.
- Addresses were taken only when a street number + street name sits right before "<target city>, <state> <ZIP>"
  (or from JSON-LD PostalAddress with a matching addressLocality). `addr.py` re-parses each hit strictly: the
  street is the last number + street-suffix run before the city, a ZIP before the city or a non-unit tail drops it.
- Filtered out: store, support, dealer, partner, colocation, heritage/museum pages (e.g. a Microsoft Store page
  for New York, an Nvidia colocation-partner page, a Rolls-Royce Heritage Trust branch), template placeholders
  (Honeywell Aerospace JSON-LD "[INSERT ...]"), and anything naming a base, arsenal or other military site.
- 386 of 879 target firms were crawled (biggest first) before the stop; 493 firms were not reached.

## Outputs
- review_tech.jsonl 35 firms / 103 offices; review_semi.jsonl 21 / 46; review_aero.jsonl 17 / 67;
  review_ai.jsonl 2 / 2; review_quantum.jsonl 1 / 2. No quant firm reached a hit. All pass `check.py` (0 issues).
- 218 entries are `precision: "city"` (the current pin kept, the street address recorded); 2 are
  `precision: "address"` (Airbus Mobile, Fanatics New York) from a US Census geocoder Exact match run earlier.

## For a human / next round
- **Geocoding not run:** the wrap-up came before the US Census batch step. `python -I build.py` with
  `NOGEO = False` sends all picks to the Census batch endpoint (Current, then ACS2026 and Census2020 for misses).
  It upgrades to `precision: "address"` only when the house number matches, the street name matches and the point
  is within 30 km. Running it also checks the addresses: a street that doesn't exist in that ZIP won't match.
- **Several addresses in one city:** where a page lists more than one address in a target city (Google Sunnyvale,
  Curtiss-Wright Brea, Woodward Windsor, Qnity Wilmington/Newark, Sierra Nevada Englewood, Micron, Intuit), the one
  named on the most pages was picked (ties: the first found). The reason says how many were listed.
- Addresses were not hand-checked, only parsed by rule, so a spot-check is worth doing. Parse errors were most likely
  on pages that list many offices in a row (Intuit's locations page was the worst before the stricter re-parse).
- Big multinationals mostly gave nothing: 403 (Safran, BAE Systems, Oracle homepage), JS-only location finders
  (RTX, Lockheed Martin, Boeing global-presence pages), or no street addresses at all (IBM, Tencent).
- rejected.tsv: 51 firms whose robots.txt bars us on the homepage; 259 crawled firms with no usable address;
  plus individual candidates dropped by the filters above.
- Not reached: target firms 387-879 in targets.tsv order (mostly smaller AI, aero and tech firms). `crawl.py START
  END` resumes from any index.

## Second pass (11:30-11:37 UTC)
- `crawl.py` now skips firms already in crawl_log.tsv. It ran once (PID 1349) over the 493 firms not reached in pass 1.
  At 11:35 it had finished 492 of them; I stopped it by PID with one firm (1 of 879) still running.
- `build_geo.py` (NOGEO=False) then sent all 257 firm-city picks to the US Census batch geocoder: 224 matched on
  Public_AR_Current, 0 more on ACS2026 and 1 more on Census2020. 221 were accepted as `precision: "address"`
  (house number and street match, point within 30 km). The other 36 keep the city pin with the address recorded.
- Full files (pass 1 + pass 2, firms / offices / address pins): quant 2/2/2, ai 13/14/12, aero 26/82/70,
  semi 24/50/45, quantum 3/4/4, tech 37/105/88. All pass check.py with 0 issues.
- `review_<ds>_pass2.jsonl` holds only the firms that are new in pass 2 (quant 2, ai 11, aero 9, semi 3,
  quantum 2, tech 2 firms; 37 offices in all). Use these to merge on top of the pass-1 merge. Pass-1 copies are in
  `pass1/`.
- rejected.tsv rebuilt: 73 firms whose robots.txt bars us on the homepage, 700 crawled firms with no usable address,
  plus dropped candidates. Most smaller firms put no street address with a ZIP on their homepage or contact page.
