# hqaddr_multi (wave 15): HQ street addresses for tech, AI, quantum and semiconductor firms, 2026-12-18

Stopped at the coordinator's wrap-up call (about 11:00 UTC). No web searches were used.

## Output
- review_tech.jsonl 16, review_ai.jsonl 27, review_quantum.jsonl 3, review_semi.jsonl 14: 60 records, one set_coords each.
  32 have precision "address": 30 US Census street-and-number matches within 30 km of the pin, plus 2 more (HiBob London through
  the postcodes.io full postcode, and one other through geo2). 28 have precision "city": the pin is kept and the address recorded
  (CN 20, TW, IT, SG, DE x2, IL, BE, CH, plus US ServiceTitan and Apple ML Research where Census gave no usable match).
  check.py reports 0 issues on all four files.
- rejected.tsv: every other target row, with a reason.

## Method
- tools/crawl.py (wave 14's crawler, patched: hq_city column, US ZIP rule, Chinese/Korean/Taiwanese city aliases, time cap). It
  read each firm's home page and up to 5 linked contact/legal/about pages through tools/t.py (robots.txt obeyed for ClaudeBot,
  anthropic-ai, Claude-Web and *; 1.1 s per host; Crawl-delay honoured). PID 342; I stopped it by PID at 10:56 once it had
  stalled on a few crawl-delay hosts (its crawl.jsonl holds only 23 firms; the saved page texts held the rest).
- tools/crawl2.py (PID 1557, ended by itself): /privacy, /privacy-policy and /terms for firms with no address yet. This tripled the
  US yield (privacy notices give a mailing address).
- tools/us.py: regex for "number street [suite], City, ST ZIP" with the target HQ city, then the Census batch geocoder
  (Public_AR_Current, then ACS2026 and Census2020). Mail drops (2261 Market St, 548 Market St, PMB, P.O. Box) are skipped.
- tools/cn.py: Chinese "City市...号" addresses (city precision; no official geocoder for CN). tools/extract3.py + filt.py + geo2.py
  (wave 14) for other countries. tools/build.py writes the review files and rejected.tsv. Page texts in dl/pages were deleted.
- Fixed by hand: ZuriQ, Spott and Celonis address strings trimmed to the street part; Firmus dropped (GPO Box only).

## For a human to check
- Positron (1695 Meadow Wood Lane #228, Reno) and DeepInfra (2625 Middlefield Road #460, Palo Alto): the "#" units could be
  mailbox suites rather than offices.
- Apple Machine Learning Research: the address is Apple Inc.'s (One Apple Park Way) from apple.com's legal page.
- HiSilicon: 前海深港合作区前湾一路1号 is a Qianhai address that is often a registered seat, not the operating HQ.
- Tipalti's address came from a /company/reviews page; Path Robotics' from its accessibility page ("Postal address").
- Chinese addresses were picked automatically (most frequent, preferring ones after 地址/总部); only short extracts were viewed.
- No HQ-city conflicts were detected automatically (the extractors only look for the target HQ city), so none were noted.

## Not reached
- About 600 target rows (see rejected.tsv). Most US/AI sites are script-rendered or show no address in HTML; the crawl gave
  no address for 263 of 283 US rows. Korea (33), Israel (27), UK (23), France, Germany, Netherlands and Japan rows mostly gave
  nothing the strict extractor accepted. JSON-LD addresses captured in memory by crawl.py were lost when it was stopped.
- Skipped per TASK.md (robots bars ClaudeBot): Amazon, HPE, FIS, eBay, Netflix, Instacart, Pinterest, Reddit, Figma, Airbnb,
  SumUp, Vinted, ServiceNow, Nintendo, PsiQuantum, Q.ANT, May Mobility, SAP; plus wave 14's large-firm skip list (IBM, Samsung,
  Microsoft, Oracle, Tencent, onsemi, DJI ...). Sites whose robots.txt did not answer were left alone.
- Next round: run the second pass (privacy/terms pages) first for all rows, read JSON-LD from page texts on disk, and add Korean
  (로/길 + number) and Hebrew/English Israeli street patterns.
