# pins_jp2, wave 24: notes

Picks up from wave 23's 86 JP rows marked "no postcode/kanji+number to convert". Started 12:03 UTC with about 6 minutes left, so only those 86 rows were run. Script: `work/jp2.py`.

## Method and sources
- Japan Post `KEN_ALL_ROME.zip` (robots.txt allows; at /service/search/zipcode/download/roman/). Deleted after use.
- Romaji lookup: the address and KEN_ALL_ROME's romaji city and town columns are each reduced to A-Z only, with M before B/P/M changed to N (NIHOMBASHI becomes NIHONBASHI) and long vowels collapsed (OU/OO to O, UU to U). An entry matches when its town romaji (at least 4 letters) and all of its city words (shi/ku/gun/cho etc. dropped) are found in the address. Only the longest town match is used, and only if it gives one prefecture+city+town in kanji. Ambiguous matches were rejected.
- The chome and block numbers come from the romanised text ("N-chome" and/or "a-b-c"). At least 2 numbers are needed.
- GSI `msearch.gsi.go.jp/address-search/AddressSearch` used the same acceptance rules as wave 23: the title starts with the same prefecture+city+town, has at least 2 numbers, those numbers equal the address's leading numbers, and the point is within 30 km of the current pin. Precision is "address" (GSI gives block-level points). No other geocoder was used.
- Offices already pinned in prior-output-* were skipped (none of the 86 overlapped).

## Results (run 12:04:18-12:04:46 UTC)
- 5 offices matched, one line per firm: review_aero.jsonl 1 (Moog Hiratsuka), review_semi.jsonl 1 (Sony Semiconductor
  Solutions Atsugi), review_tech.jsonl 3 (Fanatics Tokyo, Konami Zama, Sega Sammy Holdings Tokyo). All pass check.py with 0 issues.
- rejected.tsv: 81 rows. 58 have fewer than 2 address numbers (e.g. "Otemachi, Tokyo", or only a chome). 7 have no
  KEN_ALL_ROME city+town match. 3 were ambiguous (Matsumoto, Tsukuba, Sumida). 13 had no block-level GSI match.
  None were rejected for distance.

## For a human to check
- Sega Sammy Holdings Tokyo: 東京都品川区西品川一丁目１番１号, 9.0 km from the old Tokyo pin.
- Fanatics Tokyo and Sony Atsugi: the GSI titles stop at the block (麻布台一丁目３番, 旭町四丁目１４番), so the pin is the block's point.

## Not reached
- Wave 23's 72 GSI misses were not retried. They already had kanji, so the romaji lookup does not help. They need
  rural 番地 (lot) handling, or a chome inferred for 3-number romanised forms.
- The 58 rows with too few numbers need a street address from the firm's own site first.
