# pins_jp, wave 23: notes

Japan only (208 JP rows of targets.tsv). Script: `work/jp.py`; merge of per-office lines into one line per firm: `work/merge.py`.

## Method and sources
- Japan Post postcode files (robots.txt allows): the old URLs under /zipcode/dl/ now 404; the files moved to
  `https://www.post.japanpost.jp/service/search/zipcode/download/roman/KEN_ALL_ROME.zip` and
  `.../download/office/zip/jigyosyo.zip`. Downloads deleted after use.
- A romanised address with a postcode is turned into kanji prefecture + city + town from KEN_ALL_ROME (only when the
  postcode maps to one town; building postcodes' "town + building" strings are cut at the full-width space), with
  the chome-ban-go numbers taken from the romanised text. A large-office postcode (e.g. 100-8332) found in
  JIGYOSYO.CSV gives the full kanji address of that business directly. Addresses already in Japanese go to GSI as is.
- Geocoder: GSI `msearch.gsi.go.jp/address-search/AddressSearch` (robots: 404, i.e. no restrictions). Accepted only
  when the GSI title starts with the same prefecture+city+town, has at least chome and block (番) numbers, and those
  numbers equal the address's numbers (title may stop at the block, never at the chome), and the point is within
  30 km of the current pin. All accepted rows have precision "address" (GSI gives block-level points).
- Not used: Nominatim, Photon or any other geocoder.

## Limits
- Rows with no postcode and no kanji (e.g. "Otemachi, Tokyo", "Kamakura Works", plant names) were not converted.
- Rural lot addresses (番地 only, no chome) need two numbers in the GSI title, so most were rejected conservatively.
- Romanised addresses without a postcode were not converted (no reliable romaji-to-kanji step without a postcode).

## Results (run finished 11:51 UTC; all 208 JP targets processed)
- 50 offices matched: review_semi.jsonl 19 firms / 24 offices, review_tech.jsonl 14 / 19, review_aero.jsonl 5 / 5,
  review_ai.jsonl 2 / 2. No quant or quantum matches. All four files pass check.py with 0 issues.
- rejected.tsv: 158 rows: 86 not convertible (no postcode and no kanji, or a postcode shared by several towns),
  72 with no block-level GSI match. None rejected for distance.

## For a human to check
- Micron Technology Hiroshima: matched 広島県東広島市吉川工業団地７番１０号, 20.8 km from the old pin (inside 30 km;
  the old pin was probably Hiroshima city, the fab is in Higashi-Hiroshima).
- Matches from JIGYOSYO (large-office postcodes) use Japan Post's registered address for that postcode, which can
  differ from the romanised address's building; the numbers were still checked against GSI.
- Several GSI titles stop at the block (e.g. 丸の内三丁目２番 for 3-2-3); the pin is that block's point.

## Not reached / next steps
- The 86 unconverted rows: add a romaji town lookup (KEN_ALL_ROME romaji columns) for addresses without a postcode,
  matched on city + town romaji; and plant/works names need the firm's own site for a street address first.
- The 72 GSI misses include rural lot addresses (番地) and 3-number romanised forms where the town needs a chome
  that the romanised text omits.
