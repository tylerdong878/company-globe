# ai_cov38, wave 33 (2026-12-20; 09:25-09:28 UTC, then 13:12-13:24 UTC after the limit reset)

Output: `raw.jsonl` (2 records: Albert Invent, Resistant AI), `rejected.tsv` (17 lines plus header).
`python -I ../check_raw_ai.py raw.jsonl` -> 0 issues. Web searches: 3 of 3 (Tessl funding, Resistant AI round,
DeepScribe round). No barred hosts fetched; search snippets from aggregators and Calcalist were not used.
Raw downloads deleted (two Companies House PDFs); `dl/` holds only robots files. Scripts in `work/`: p.py, md.py,
ts.py (pattern extracts with context), ix2.py (Index slug list flagged against known names and prior outputs),
bl.py, v.py (Lightspeed .md pages).

## Index Ventures portfolio (indexventures.com/companies/, 335 slugs)
Every slug was checked against known_*.tsv names/aliases and prior outputs/rejects; all slugs neither known nor
handled were then read through the Index page's meta description (about 60 slugs this round). Almost all are
fintech, consumer, security, data or devtools firms, not AI-native (e.g. Novus, Pepper, Quill, Cord, Gather,
Subset, ReadySet, Feathery, Apron, Xata, Hyperline, Linx, Otterize, PointFive, Sourceful, Nuvo, Matera, Plain,
Tema, Greg, Peanut, Sofia); these were not given rejected.tsv lines one by one. AI-looking ones got a line.
Index slug names differ from firm names, so name checks must use the firm name, not the slug (tesslio = Tessl,
already known; arcada = Intelligence, already rejected; gridai = Lightning AI, known; captions = Mirage, known).

## Sources and reliability
- Albert Invent: albertinvent.com press release "OAKLAND, Calif., Oct 13, 2026": "$55 million Series B led by TCV";
  /about names "Nick Talken, Co-founder and CEO" and "Zack Kisner, Co-founder", footer address 492 9th St, Suite 260,
  Oakland, CA 94607 (US Census geocoder street match, Public_AR_Current); /careers: "headquartered in Oakland, with
  teams across the US, Germany, India, and Japan" (no cities, so no extra offices). Founded year not stated.
- Resistant AI: securityweek.com (Oct 2025): "$25 million in Series B funding, bringing the total raised by the
  company to over $55 million", led by DTCP; "Founded in 2019, Prague"; "over 100 employees across offices in
  Prague, London, and New York". tech.eu 2025-10-13: "Martin Rehak, CEO and Founder". resistant.ai home: "9 PHD
  founders", locations New York, London, Prague. Pins from ../known_pins.tsv (Prague/Prague, London/England,
  New York/NY).

## Borderline calls for a human
- Resistant AI was rejected in wave 32 (no figures on its own site); this round's news check found the qualifying
  total, so the record supersedes that reject line. Employees left null: "over 100" comes from SecurityWeek, not the
  firm, register or YC. funding_usd_bn 0.055 is the stated lower bound ("over $55 million").
- Albert Invent: AI-native call. It sells "the first chemistry-native AI operating system for R&D" (AI/ML models on
  customer chemistry data), but it began as an R&D data platform built at Henkel; filed applied_ai. Funding note
  gives the single $55M round (no total stated); the round alone meets criterion 3.
- Ora (ora.ai): meets criterion 3 ($75M stated total, Dec 2 2026) but no HQ city found on any page read; held in
  rejected.tsv as a lead. Note: the Bethesda/New York/Portsmouth JSON-LD addresses seen in the probe belong to
  Arca (arcawealth.com), not Ora.
- Behavox: AI compliance platform, London HQ, 6 offices, founded 2014; no headcount on site, and its Companies
  House group accounts (09066452, year to 31 Dec 2025) are a scanned PDF with no text layer. A human reading that
  PDF could confirm 50+ employees; then the AI-native call (ML surveillance since 2014) is still borderline.
- DeepScribe: only aggregator figures found (Series B ~$24M, totals $37M-$64M); not used.

## Not reached
- Ora's HQ (try a news article on the Dec 2026 round, e.g. tech.eu/VentureBeat/Axios, or a job board linked later).
- Behavox headcount: the 2025 and 2024 group accounts PDFs are both scanned images with no text layer (both deleted); a human would need to read them.
- General Catalyst, Khosla and Bessemer portfolios (TASK's later leads).
