# Aero wave 7, aero_offices: more sites for firms we hold at one or two offices (2026-12-14)

Output: `review.jsonl`, 13 update records with 40 `add_offices`. `python ../check.py review.jsonl aero` reports 0 issues.
4 offices have `precision: "address"` from the US Census geocoder (street-and-number matches: ORBCOMM Rochelle Park,
Parry Labs Huntsville and Columbia, Contec Haslet). The other 36 are city pins from the city's English Wikipedia page,
with the source's street address kept in `address` where it gave one. No web searches, about 45 tool calls. Every
request went through `tools/t.py` (robots.txt first, 1.1 s per host).

## New kind of source: sitemaps

Wave 6 read each homepage plus 3 links. This round `tools/sitemap.py` read the `Sitemap:` lines of 197 targets'
robots.txt files (or `/sitemap.xml`), walked up to 7 sitemap files each and kept URLs that look like locations, contact,
subsidiary or about pages (`work/sitemaps.jsonl`). `tools/deep.py` (wave 6's) and `tools/raw.py` (new: searches raw HTML,
scripts included, for script-rendered pages) then read about 70 of those pages. `tools/wikisec.py` read Wikipedia
articles in any language for firms whose own sites bar us. `tools/build3.py` builds the records from `work/spec.json`.
Skipped as in wave 6: the Ukrainian targets, Munitions India, and the robots-blocked Chinese, Turkish, Israeli and Gulf firms
(only Diehl was retried, through German Wikipedia). The sitemap crawl (PID 2791, started by me) finished on its own.

## What was added

| Firm | Offices | Source |
|---|---|---|
| SSC Space | 13: Stockholm teleport, Gilching, Darmstadt, Cascina, Noordwijk, Madrid, Lower Gwynedd PA, Lethbridge, Colina (Chile), Mexico City, Tokyo, Si Racha, Mingenew | worldwide contact page |
| ORBCOMM | 8: Rochelle Park, Ottawa, Bonn, Hoensbroek, Galway, Hong Kong, Hyderabad, Tokyo | contact page (raw HTML) |
| Parry Labs | 4: Huntsville, Plano, Marion IA, Columbia MD | locations page |
| WB Group | 3: Gdynia (AREX, RADMOR), Gliwice (Flytronic), Warsaw (MindMade) | contact page (raw HTML) |
| De Havilland Canada | 3: Victoria, Toronto, Athens | its 2022 and 2025 releases |
| Diehl Defence | 2: Röthenbach an der Pegnitz, Nonnweiler | German Wikipedia |
| Hyundai Rotem | Dangjin plant | domestic sites page |
| Subaru Aerospace | Handa plant | subaru.co.jp aerospace page and Japanese Wikipedia |
| Heckler & Koch | Columbus GA (H&K Inc.) | contact page's embedded data |
| Geespace | Taizhou (Zhejiang) | contact page |
| Contec | Haslet TX | location page |
| Spacebel | Hoeilaart | contact page |
| Zastava Arms | Belgrade | contact page |

## Reliability

- Firms' own contact, location and sites pages: high. ORBCOMM, SSC Space and WB Group give street addresses per office.
- De Havilland: the Victoria and Toronto sites come from a 2022 release, and Athens from a May 2025 release (a new subsidiary).
- Diehl Defence: from German Wikipedia only, because diehl.com bars us. Both sites make ammunition and fuzes.
- Census geocoder: street-and-number matches only. Lower Gwynedd (727 Norristown Rd) and Plano (3033 W President George Bush Hwy) missed and got city pins.

## Decisions for a human

1. **Diehl Defence munitions works.** Nonnweiler (Werk Mariahütte and Werk Maasberg) and Röthenbach are private factories, not bases, but they are ammunition plants. Drop them if the rule for munitions sites is stricter than for other factories.
2. **SSC Space ground stations.** Colina (Chile), Mingenew (Western Australia Space Centre), Si Racha (inside GISTDA's Space Krenovation Park) and the Stockholm teleport are ground stations or teleports, not launch or test sites. Esrange and the Kiruna office were left out.
3. **Lanteris Space Systems' website.** `https://www.lanteris.com` serves an unrelated Chinese page. The website field needs checking.
4. **IHI Aerospace HQ.** Japanese Wikipedia says the HQ moved from Tokyo (Toyosu) to Tomioka on 2024-04-01. Check which held office has `is_hq`.
5. **Hong Kong pin.** ORBCOMM's office is in Shatin. The pin is the English Wikipedia "Hong Kong" centre (22.3, 114.2).
6. **Stockholm vs Farsta.** SSC's teleport at Vidjavägen 15, Farsta, is pinned at Stockholm city centre.

## Blocked or not reached

- **Blocked:** Bombardier (Incapsula), TransDigm, HEICO, Parker, Honda Aircraft, Spacecom, Synspective and HawkEye 360 (403). Triumph, Pixxel and Ramon.Space have robots.txt bans. EHang, CAS Space, D-Orbit, i-Space and TCab gave no robots answer. Sierra Space and Tecnam returned 202 challenges. None were worked around.
- **Script-rendered, nothing in raw HTML:** Viasat, Eutelsat, FACC, KNDS and Kawasaki aerospace.
- **Not reached:** Teledyne, ST Engineering and DJI. Their sitemaps had no locations pages, and annual reports could be a next source. Big firms still at one site that a later round could try through their annual reports or Workday facets: Bombardier, TransDigm, HEICO, Triumph, Parker Aerospace, Héroux-Devtek (sitemap points to a `.local` host) and Sierra Space.
- The leads in `work/sitemaps.jsonl` for small firms (Kepler, Dawn, Saildrone, Boom, Exotrail and Aura Aero contact pages) had nothing in their HTML. Hyundai Rotem's rail branches and Oshkosh Defense's 2008-2012 offices were left out (`rejected.tsv`, 53 lines).

## Files

- `review.jsonl`, `rejected.tsv`, `NOTES.md`.
- `tools/`: `t.py` (unchanged), `sitemap.py`, `deep.py`, `raw.py`, `wikisec.py`, `build3.py`.
- `work/`: `sitemaps.jsonl`, `deep*.json`/`.out` (short extracts, no raw HTML), `raw*.json`, `wiki1.json`, `spec.json`, `wiki.json` (pin cache).
