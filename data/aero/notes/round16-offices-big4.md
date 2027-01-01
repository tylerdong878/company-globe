# Wave 16, offices_big4 (2026-12-18, 11:07-11:11 UTC; deadline moved to 11:16)

No web searches, no geocoders. Every request through `tools/t.py` (robots.txt first, 1.1 s per host).
Scripts in `work/` (`probe.py` home-page link finder, `page.py` page-to-text, `build_leo.py` builds the Leonardo
record). Page text extracts deleted after parsing.

## Records
- review_aero.jsonl: 1 record, Leonardo +20 offices (held 5 -> 25, the cap for 10,000+ staff). Checker: 0 issues.
- review_semi.jsonl, review_tech.jsonl: none.

## Sources
- Leonardo's own "Global" page, https://www.leonardo.com/en/global (high): a where-we-are list by Italian region and
  country, each site with division and street address. Addresses copied as given (some give only a postcode and
  town). Pins are city centres (`precision: "city"`) from the city's English Wikipedia page (none were in
  known_pins.tsv with a matching region); Arlington pinned at Arlington County, Virginia.
- Added: Vergiate, Venegono Superiore, Nerviano, Brescia, Caselle Torinese, Genoa, Campi Bisenzio, Pomezia, Anagni,
  Frosinone, L'Aquila, Pomigliano d'Arco, Nola, Giugliano in Campania, Grottaglie, Foggia, Brindisi, Palermo,
  Świdnik (PZL-Świdnik plant), Arlington VA (Leonardo US office, 2345 Crystal Drive Suite 901).

## Decisions for a human
1. Left out: Novara-Cameri (Italian Air Force base, F-35 line), Caselle Nord, La Spezia (ex-OTO Melara naval guns)
   and Livorno (underwater systems/torpedoes) as weapons sites, the space sites (Gera Lario, Ortucchio, Basilicata
   Contrada Terlecchie), Tessera (Venice) and Taranto for the cap; Leonardo DRS addresses (we hold DRS separately).
2. Grottaglie and Brindisi plants sit beside airports that also host military air stations; pins are town centres,
   not the airfields. Check whether Grottaglie is acceptable.
3. Not added though listed: offices in Warsaw, Beijing, Shanghai (branch "in progress"), Tokyo, Ottawa, Nairobi,
   Neuss, Loriguilla (Valencia), Lisbon, Australian sites, Gulf offices; Leonardo UK sites (Yeovil, Southampton held).
   A later round could swap some Italian plants for these if a wider spread is wanted.
4. Italian addresses could be geocoded later only with an official Italian geocoder (none on our list).

## Blocked / dead ends
- www.lamresearch.com: 403 on the home page. Not retried.
- Shin-Etsu and JCET: their own location pages list only sites we already hold (see rejected.tsv).
- tataelectronics.com and hal-india.co.in home pages had no locations link; not followed further for time.

## Not reached
- Tata Electronics, HAL, Turkish Aerospace, Naval Group, the Chinese tech annual reports (JD, Xiaomi, Meituan, Baidu,
  Tencent, NetEase) and lower-ranked targets.
