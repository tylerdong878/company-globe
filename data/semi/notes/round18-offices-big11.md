# Wave 22, offices_big_semi10 (2026-12-19, 11:26-11:31 UTC; the deadline moved from 12:05 to 11:35)

Semi only. No web searches. Every request went through tools/t.py, which reads robots.txt first. Scripts are in work/.

## Records (review_semi.jsonl; checker: 0 issues)
- Renesas Electronics +6 (15 held -> 21): Düsseldorf (Europe HQ), Beijing (China HQ, design and manufacturing subsidiaries), Suzhou (plant), Ho Chi Minh City (design), Ottawa (Kanata office), Goleta (Transphorm).
  - Source: www.renesas.com/en/about/profile/global ("Global Operations", dated December 4, 2026; read 2026-12-19). This page replaces the global-network URL that gave 404 in wave 20. Reliability: high (the firm's own page).
  - Goleta got a US Census street-and-number pin; the others got city pins from known_pins.tsv.
- SMIC +3 (4 held -> 7): San Jose (Americas, US Census street pin), Milan (Europe), Tokyo (Japan).
  - Source: www.smics.com/en/site/about_contact (read 2026-12-19). Reliability: high. The Hong Kong and Taiwan tabs give no address.

## For a human
- Renesas Goleta is Transphorm, Inc., which the page lists under "Others" (a subsidiary); please confirm it counts as a Renesas site.
- Kanata is filed under the city Ottawa.

## Blocked / dead ends (2026-12-19)
- kla.com/company/locations: the 250 KB HTML is a script bot-check interstitial (localStorage payload plus XHR), not data. I did not try to get past it. KLA's Workday board (kla.wd1.myworkdayjobs.com/Search) was queried, but the output was lost to a cp1252 write error before I could read it.
- t.wiki() returned no coordinates for Yonezawa, Nakatsu (Ōita), Kai (Yamanashi) or Nishiki (Kumamoto), so those 4 Renesas factories were left out. I did not debug why.

## Not reached
- Renesas: 4 more factories with addresses on the same page (Yonezawa, Oita/Nakatsu, Kofu/Kai, Nishiki), which need Wikipedia city pins. Also Renesas Semiconductor KL (Telok Panglima Garang MY) and Dialog (Bourne End GB). That is up to 4 more under the 25 cap.
- Applied Materials: the Workday board amat.wd1.myworkdayjobs.com/External answers 200 (2,000+ postings; facets Country, State_Region_Province, and locationMainGroup). City facets were not read. Rerun work/p5.py with utf-8 file writes.
- Microchip (Workday tenant microchiphr.wd5 not confirmed), KLA via Workday, ADI (robots not retried), and the rest of targets.tsv. All aero targets.
