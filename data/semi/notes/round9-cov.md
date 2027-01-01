# semi_cov3 wave 13: listed firms in Asia and Europe, then startups

Pages read 2026-12-17, 14:02-14:16 UTC. No web searches used (0 of 5). Wrapped up early on the coordinator's order (usage cap).
`raw.jsonl`: 1 record (`check_raw_semi.py`: 0 issues). `rejected.tsv`: 34 lines.

## Record
- **Dolphin Semiconductor** (eda_ip): en Wikipedia's "Dolphin Design" page now covers Dolphin Semiconductor: founded 2024 from Dolphin Design's power management and signal processing IP activities, HQ Meylan, a Montreal site, owners Jolt Capital and Vertex, "160, including 130 engineers" (undated, so employees null). The site says "more than 132 employees" (dolphin-semiconductor.com/about-us, read 2026-12-17), enough for criterion 2. Addresses from /contact/. Both offices pinned at the city centre (en Wikipedia Meylan and Montreal); no French IGN geocode done. Products are the site's IP lines. A human may check whether the Soitec-owned remainder of Dolphin Design is held elsewhere (Les Echos 2024-11-11, cited on Wikipedia: Jolt Capital bought part of Dolphin from Soitec).

## Sources and reliability
- companiesmarketcap.com's semiconductor category (2 pages, 168 firms; page 3 is 404): every firm but Lite-On Technology is already held. Exhausted as a lead source.
- en Wikipedia "Semiconductor companies of <country>" categories (Japan, Korea, Taiwan, China, Germany, France, UK, Netherlands, Switzerland, Sweden, Israel, India, Singapore, Austria, Norway): only 9 names not held (AAC Technologies, ATP Electronics, Alpes Lasers, BroadLight, CSR plc, China Electronics Corporation, Conemtech, DI Corporation, Energy Micro); most are acquired or not chip firms (not checked one by one). Italy, Finland, Belgium and Ireland pages are 404; Spain and ja Category:日本の半導体メーカー returned 429.
- A 200-name check of listed Japanese, Korean, Taiwanese, Chinese and European chip firms against known_*.tsv found almost all held. New: DI Corporation, Mipox, Osaka Organic Chemical, Toyo Gosei; Europe: SmartKem, Dolphin (Semiconductor), Racyics, Semron, Pulsic, Topsil (GlobalWafers), Sinano and others (mostly acquired or not chip firms).
- Scripts in `scripts/`: `known.py` (name check against every known_*.tsv and rejected_before.tsv), `site.py` (parallel homepage + about/contact sweep), `pg.py` (targeted page regexes), `cmc.py`, `cat.py`, `wk.py`. `dl/*.out` hold parsed extracts only.
- rejected_before.tsv held Eles, 4DS Memory, Syntiant, Neuchips, Openchip, Cornami and Ceremorphic, but TASK.md asked for them first, so they were re-tried; 4DS (429), Syntiant (202 empty) and Neuchips (403) still fail.

## Borderline calls for a human
- Mipox rejected: polishing films for hard disks, optical fibres, semiconductors and general industry; a segment table could show semiconductors as the largest line.
- Ignitarium rejected as a design-services firm.
- DI Corporation was written, then removed because no city coordinates had been fetched (Wikipedia 429) before wrap-up; see below.

## Not reached
- **DI Corporation** (ready apart from coordinates): en Wikipedia: KRX 003160, founded 1955-06-10, HQ Gangnam District, Seoul, burn-in testers and wafer test boards, listed 1996, 107 employees (undated). di.co.kr robots.txt gave no answer, so its site was not read. Needs Gangnam District coordinates from en Wikipedia.
- **Toyo Gosei** (photoresist photosensitive materials and ultrapure chemicals): toyogosei.co.jp/english/company/ gives 972 employees (as of 2026-03-31), established 1954. HQ address, plants and listing not read yet (Base introduction and IR links).
- **Openchip**: offices read (Barcelona HQ at Jordi Girona 29 3rd floor, Gran Via L'Hospitalet, Madrid, Rome, Poland, Limerick), founded 2021; needs a headcount or funding total.
- Osaka Organic Chemical (site robots gave no answer; try ja Wikipedia), SmartKem (Nasdaq-listed organic semiconductors; site 202), Racyics, Semron, Pulsic, Sinano.
- Startups still unchecked: Cambridge Mechatronics, CG Semi, Hyperlume, Lace Lithography, Inversion/Vertical/Ideal Semiconductor, Sahasra, Atombeam, Nubis, Ventana, Ommic. Startups whose sites were read but state no headcount or funding total (Rain AI, Extropic, femtoAI, Lemurian Labs, Ambient Scientific, Ceremorphic, Skymizer, Skorpios and others) need a news source with a funding total; FinSMEs REST excerpts are the likely route.
