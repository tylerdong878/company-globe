# Wave 37: tech_cov_i (continuing wave 36's tech_cov_h)

## Outcome
- raw.jsonl: 7 records: Jabil, Flex, Compal Electronics, Inventec, Luxshare Precision (contract manufacturers, per the project decision), Traveloka, Creditas. `python ../check_raw_tech.py raw.jsonl`: 0 issues.
- rejected.tsv: 5 lines (Pegatron, GetYourGuide, Udaan, Lazada Group, VNG Corporation; all 'not settled' or under the bars).
- review.jsonl: none. Web searches used: 0 of 3. Worked about 12:03-12:16 UTC; stopped early on the coordinator's wrap-up call.
- All 12 names were screened against ../known_*.tsv first; none was held.

## Sources and reliability
- Own sites (robots checked in code via tools/t.py): jabil.com about and regional location pages (140K+ employees, FY26, HQ address, JSON-LD founders); flex.com homepage and global-locations page (~150K employees, Austin corporate HQ, design centres); compal.com contact page (office list) and company-info; inventec.com/en (38000+ talents, offices, addresses); luxshare-ict.com company profile (EN and CN: founding date, R&D centre cities, A+H listing); traveloka.com careers and about pages (2,000+ employees, 10 office locations, Singapore global HQ); creditas.com JSON-LD (HQ address). Good.
- Wikipedia infoboxes (>=3.5 s apart, no 429s): founders, founding years, Luxshare's 232,585 employees (2023), and zh.wikipedia for Compal's 47,174 employees (2023). pt.wikipedia for Creditas (2,000 employees, 2024; source not read).
- companiesmarketcap.com (December 2026): Jabil $31.96bn, Flex $32.33bn, Luxshare $56.42bn, Pegatron $6.81bn.
- News: The Jakarta Post (21 Jan 2022) for Traveloka's $3bn valuation; Bloomberg Línea (bloomberglinea.com.br, 6 Dec 2025) for Creditas' $3.3bn Series G valuation. neofeed.com.br bars us in robots.txt.
- Geocoding: US Census street matches for Jabil HQ, Flex HQ (matched 12515 Research Blvd for '12515-8'), Compal/Auscom Austin and Inventec Katy. Łódź, Jundiaí and Ciudad Juárez pins from their English Wikipedia pages; the rest from ../known_pins.tsv.
- Blocked: getyourguide.com (Cloudflare 403, not retried); pegatroncorp.com is a JS shell; tech.eu's wp-json search answered 404.

## Borderline calls for a human
- Contract manufacturers are written as big_tech (tags devices) like wave 36's Foxconn/Quanta/Wistron. Luxshare's Wikipedia industry is 'Electronic connector manufacturing' (wave 36 rejected Amphenol/TE as component makers); it is written because it also assembles finished devices and the project decision named it.
- Flex: incorporated in Singapore, run from Austin; hq_city is Austin (its own page says 'Corporate Headquarters Austin'). Spin-off of Axiom was announced in 2026.
- Offices of the manufacturers are the firms' own named offices, design centres and some plants; no full plant lists were copied. Compal's Austin and Houston offices are its subsidiaries Auscom Engineering and Bizcom Electronics. Inventec's 'Houston' regional office is written as Katy (its address).
- Compal's employees (47,174, 2023) and Creditas' (2,000, 2024) come from zh/pt Wikipedia infoboxes whose cited sources were not read; confidence low/medium.
- Inventec founders are given on zh.wikipedia only in Chinese script, so founders are left empty (no romanisation).
- Traveloka offices in BSD City and Bali were not written (no pin source checked); Sydney was written only if ../known_pins.tsv had it (see the record).

## Not reached
- Udaan valuation source (a web search was planned); GetYourGuide valuation from a non-barred source; Pegatron dated headcount (its 2025 annual report via TWSE/MOPS); Lazada headcount or valuation.
- Creditas offices beyond São Paulo (Mexico, Spain); Traveloka BSD City and Bali pins; fuller plant/office lists for Jabil (120+ sites) and Flex (100+ facilities).
- Wave 36's open items (Toss, CRED, Zepto, Pine Labs, OYO, Cars24, ShareChat, Just Eat Takeaway.com, Chargebee offices/headcounts; CDK Global).

## Files
- w1.py-w11.py fetch scripts with extracts in w*.out; wr1.py, wr2.py record writers. No raw downloads saved (t.get keeps bodies in memory; dl/ holds robots files only).
