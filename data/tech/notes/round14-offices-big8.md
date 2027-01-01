# Wave 20: offices for large tech firms held with few (round 8), offices_big_tech8

Checked 2026-12-19, 07:54-07:59 UTC (deadline moved from 08:08 to 08:00). No web searches. Scripts in `work/`:
`rk.py` (prints the text after "Location :" on each Rakuten office page), `pins.py` (Wikipedia city pins plus the US Census
and IGN geocoders), `build_rk.py` (writes the two records), and `links.py`/`f.py` copied from wave 19 with the tools path changed.
Nothing saved to disk except robots files.

## Added (review_tech.jsonl, 2 records; checker: 0 issues)
- Rakuten Group +4 offices: Niigata, Shizuoka, Kanazawa, Kagoshima, with full street addresses from each office's page
  (global.rakuten.com/corp/about/map/jp_jp_<city>.html). City-centre pins from each city's English Wikipedia page
  (Niigata_(city), Shizuoka_(city), Kanazawa, Kagoshima). That brings Rakuten to 25 (the cap). Matsuyama and Naha were left out because of the cap.
- Rakuten Group set_coords record: full addresses re-read in full (not cut short this time) for Barcelona, Paris, Toronto,
  San Francisco, Luxembourg and Saitama. Paris was pinned to the street with France IGN Geoplateforme (house-number match,
  score 0.97). San Francisco was pinned with the US Census geocoder (matched 300 MISSION ST, CA 94105; the page says 94111).
  The other four keep their city pins, with only the address set.

## Borderline for a human
- set_coords entries carry an `address` key, and four of them have no lat/lng. Please check that the merge applies an address-only set_coords.
- San Francisco ZIP: the Census match gives 94105 and Rakuten's page gives 94111. Street and number match. The address keeps the page's text.

## Not reached
The Chinese firms' annual reports on their investor sites (JD, Xiaomi, Meituan, Baidu, Tencent, NetEase, Kuaishou, PDD,
Trip.com), Swiggy's careers site, and the rest of targets.tsv. I had started a link probe of transsion.com/en and dahuatech.com
when the deadline moved. Its result was not used.
Note: targets.tsv looks stale for some firms (Grab and Sage were already extended in earlier rounds). Check known_tech.tsv office counts before you pick targets.
