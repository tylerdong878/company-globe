# Wave 23, offices_big_semi11 (2026-12-19, 11:45-11:49 UTC; started 11:45, deadline 11:55)

Semi only. No web searches. Every request went through tools/t.py, which reads robots.txt first. Scripts are in work/.

## Records (review_semi.jsonl; checker: 0 issues, 2 records, 10 offices)
- Renesas Electronics +4 (21 held -> 25, the cap): the factories at Yonezawa, Kai (Kofu Factory), Nakatsu (Oita Factory) and Nishiki.
  - Source: www.renesas.com/en/about/profile/global ("Global Operations", dated December 4, 2026; read 2026-12-19). Reliability: high (the firm's own page).
  - Pins: Yonezawa and Kai have GSI AddressSearch street-number matches (precision "address"). For Nakatsu and Nishiki, GSI matched only the town (伊藤田, 一武), so they got city-centre pins from English Wikipedia.
  - Wave 22 said t.wiki() found no coordinates for these titles. Plain t.get on /wiki/ pages returned `<span class="geo">` this time (titles "Nakatsu, Ōita", "Nishiki, Kumamoto").
- Applied Materials +6 (16 held -> 22): Xi'an (28 postings), Beijing (22), Tokyo (18), Kalispell MT (17), Treviso (19), Heimstetten (22).
  - Source: the Workday board amat.wd1.myworkdayjobs.com/External, "Locations" facet under locationMainGroup (read 2026-12-19). Pins are city centres from English Wikipedia. Addresses are empty because no firm page was read.
  - The full facet is saved in work/wd_amat.json.

## For a human
- Applied Materials: the Workday cities include many customer-fab service locations (for example Chandler, Kitakami, Kaohsiung, Linkou, Wuxi, Hefei, Pyeongtaek, Icheon). I left those out and picked the cities most likely to be Applied's own sites, but the facet alone does not prove a site is Applied's own. Please check Heimstetten and Treviso in particular (Applied Materials Italia is at Fagarè/San Biagio di Callalta near Treviso; the facet has a separate "Fagare,ITA=4").
- Renesas: I left out Renesas Semiconductor KL (Telok Panglima Garang; Wikipedia pin 2.917,101.467) and Dialog, Bourne End (postcodes.io SL8 5FH = 51.57705,-0.704987) because of the 25-site cap. A human may swap them in for lesser sites. Both are in rejected.tsv.

## Blocked / dead ends
- KLA Workday (kla.wd1.myworkdayjobs.com/Search, 1,247 postings): there is no city or locations facet, only Country and State_Province_Region, so it gives no city evidence. The facet is saved in work/wd_kla.json. kla.com/company/locations is a bot-check page (wave 22).
- python -I ignores PYTHONIOENCODING. Use sys.stdout.reconfigure(encoding="utf-8") when printing Workday facets.

## Not reached
- Applied Materials: 3 more slots under the cap. Candidates from the facet: Billerica MA 24, Chengdu 27, Dresden 15, Bernin 15, Benicia CA 18, Nishi Tokyo 16, Alzenau 4. Its locations page should be checked for street addresses.
- KLA (13 held): search its Workday board by state (Michigan, Hesse, Newport, Saxony, Thuringia), or read its locations elsewhere.
- Microchip (12 held; Workday tenant microchiphr.wd5 not confirmed), Analog Devices (15 held; robots not retried), the rest of targets.tsv, and all aero targets.
