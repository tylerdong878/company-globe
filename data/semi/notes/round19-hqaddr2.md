- 11:45 UTC: started scripts/crawl.py (wave-22 crawl changed to append each firm; US targets only, 2 linked pages per firm, 150 s cap).
- 11:48 UTC: US (33) and JP/CH/GB/CA/FR/HK (13) crawled; 2 records written (Cornelis Networks address-level, Nuvacore city-level). Now crawling TW/IL/SG/NL/NO/MY/DE/BE/AU/AT.
- 11:50 UTC: TW/IL/SG/NL/NO/MY/DE/BE/AU/AT targets (33) crawled; no HQ street address was read clearly enough to record.

## Method and sources
- scripts/crawl.py: the wave-22 crawl changed to append each firm to dl/crawl.jsonl as it finishes, filtered by country
  (env CC), homepage plus up to 2 contact/about links, robots-aware tools/t.py. 79 of 145 targets crawled in three runs.
- Geocoder: US Census only (Public_AR_Current, then ACS2026 and Census2020 benchmarks). Reliable when it matches.
- Firm sites: Cornelis Networks gives its HQ in homepage JSON-LD and on /contact (consistent). Nuvacore /contact.

## Result
- review_semi.jsonl: 2 records (Cornelis Networks: precision "address", Census match 1500 LIBERTY RIDGE DR, WAYNE,
  PA 19087, about 7 km from the old pin; Nuvacore: address recorded, precision "city" because Census found no
  match for 5201 Great America Parkway in any benchmark). check.py: 0 issues.
- rejected.tsv: 77 rows (every crawled target with no usable address, with the reason).

## Blocked
- robots.txt bans us on: Cadence, Diodes, MACOM, Impinj, Pixelworks, Unconventional AI (unconv.ai). No robots answer
  (stay away): Analog Devices, STMicroelectronics, EM Microelectronic. HTTP 403 on homepage: Microchip, Silicon Labs,
  Lam Research, Applied Materials, Altera. Amlogic 500.

## For a human
- Nuvacore: Census misses 5201 Great America Pkwy, Santa Clara 95054 (a real business-park address); a human could
  confirm the coordinates another official way.
- EdgeCortix (Tokyo HQ): homepage lists US (Arlington VA) and India offices; the Tokyo address was not in the extract.
- Kalray (FR): contact extract showed Kalray Inc. USA and Sophia-Antipolis, not the Montbonnot-Saint-Martin HQ.
- Mobileye: contact page lists many offices; the Jerusalem HQ line was not captured by the snippet patterns.

## Not reached
- The 39 CN and 26 KR targets were not crawled (no time; they would get precision "city" anyway).
- Firms crawled but with only homepage-level reading: a second pass that fetches /contact, /about/locations and
  imprint pages directly (and prints full page text around "Headquarters") would likely find more, e.g. Qualcomm,
  KLA, Broadcom, Groq, Aehr, Ayar Labs, Eliyan, Monolithic Power, Sandisk, Atomera, Inficon, Edwards, Pragmatic,
  Mobileye, Weebit Nano, RS Technologies, EdgeCortix.
- Targets with no website (Lapis, Tekscend Photomask, Celero, Ceres, Halo Industries, Polaris Electro-Optics and the
  wave-22 list) need a website first.
