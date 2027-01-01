# Wave 19: offices for large tech firms held with few (round 7), offices_big_tech7

Checked 2026-12-19, 07:48-07:53 UTC (deadline moved from 08:14 to 08:00, then to 07:57). No web searches. Scripts in
`work/`: `f.py` (page text), `links.py` (keyword link finder), copied from wave 18 with the tools path changed; `rk.py` (fetches
each Rakuten office page and prints the text around "Location :"); `build_rk.py` (writes the record, with pins from known_pins.tsv).
Nothing was saved to disk except robots files.

## Added (review_tech.jsonl, 1 record, 11 offices; checker: 0 issues)
- Rakuten Group +11 from its own Office Locations pages (global.rakuten.com/corp/about/map/search.html links one page per
  office, each with a street address). We already held Tokyo, Osaka, Nagoya, Fukuoka, Sapporo, Sendai, Kyoto, Kobe, Yokohama and Singapore.
  Added: San Mateo (Rakuten USA, Crimson House West), San Francisco (Rakuten Rewards), Toronto (Rakuten Kobo), Bengaluru
  (Rakuten India), Taipei (Taiwan Rakuten Ichiba), Barcelona (Rakuten TV Europe), Paris (Rakuten France), Luxembourg
  (Rakuten Europe), Hiroshima, Saitama, Matsumoto. Reliable source. All pins are city centres from known_pins.tsv.

## Borderline for a human
- Some addresses were cut short when printed: Toronto ends at "M5V", San Francisco at "CA", and the endings of Barcelona
  ("08005 Barc...") and Paris ("75002 P...") were completed by hand. Luxembourg's address reads "2, Rue du Fosse, L-1536" and
  the agent added "Luxembourg". Saitama's "Omiya-ku" was inferred from the Sakuragi-cho, Omiya address (the page was
  cut at "O..."). Please check these against the pages listed in sources.
- Not added because known_pins.tsv has no pin for them and there was no time to read Wikipedia: Niigata, Shizuoka,
  Kanazawa, Kagoshima, Matsuyama and Naha (Rakuten branch offices; the addresses are on the jp_jp_<city>.html pages). Doing so would bring Rakuten to 27, over the 25 cap, so pick two.
- Rakuten Tokyo satellite offices (Crimson House Aoyama, NBF Shinagawa Tower, Shinjuku East Side Square, Futako Tamagawa Rise) are all in Tokyo, which is held.

## Checked, nothing new (rejected.tsv)
- Swiggy: the contact page lists only the Bengaluru corporate office, which is held.
- Naver: the contact page shows HQ and divisions all in Seongnam, which is held.

## Not reached
The Chinese firms' annual reports on their investor sites (JD, Xiaomi, Meituan, Baidu, Tencent, NetEase, Kuaishou, PDD,
Trip.com), and the rest of targets.tsv. Swiggy's careers site (careers.swiggy.com, a hash-routed SPA) was not tried.
