# semi_cov15 wave 30: remaining semiconductor leads

Worked 08:06-08:14 UTC (deadline 08:22). Web searches used: 2 of 4. Page fetches through tools/t.py (robots-aware, UA company-globe-research/0.1); one PDF (Sumitomo Bakelite H1 results) fetched with curl after t.get had read sumibe.co.jp robots.txt, converted with pdftotext and deleted. dl/ holds only robots files; work/ holds my scripts.

## Records
- raw.jsonl: 2 records (Sagence AI, Sumitomo Bakelite). check_raw_semi.py: 0 issues.
- rejected.tsv: 9 lines (Snowcap Compute; Hansol Chemical HELD; Cambridge Mechatronics HELD; Osaka Organic Chemical, SmartKem, Semron, Pulsic left out for robots/captcha; CG Semi, Openchip, Racyics already held).

## Sagence AI
- sagence-ai.com about-us (Vishal Sarin "Founder, President & CEO"), contact-us (2350 Mission College Blvd, Suite 500, Santa Clara, CA 95054; Census street match) and the 2024-11-19 stealth-exit release ("US $58M in funding from strategic and venture investors"; "headquartered in Santa Clara, CA").
- HUMAN CHECK (criterion 3): the release names seed, Series A and Series B investors but gives no round dates. A web search found only trackers (Caplight, computecompass) placing the Series B in 2023 or at 2024-11-19; not used as sources. If the bar needs a dated round since 2023 from a solid source, this record is borderline. No founding year or headcount found; products left empty (the site names its architecture, not product lines).

## Sumitomo Bakelite
- Segment test passed: H1 FY2026 results summary (sumibe.co.jp/english/ir/library/result/files/2026/1104_01.pdf, dated 2026-11-04), revenue to external customers for the half to 2026-09-30: Semiconductor materials JPY 70,592m, High-performance plastics 63,327m, Quality of life products 57,751m. HUMAN CHECK: in the prior-year half (to 2025-09-30) Quality of life (53,787m) was ahead of Semiconductor materials (51,256m), so the lead is recent; full-year FY2025 split not read.
- Company outline (sumibe.co.jp/english/company/outline/, read 2026-12-20): head office 5-8 Higashi-Shinagawa 2-chome, Shinagawa-ku, Tokyo (Japan GSI street-and-number match), established 1932-01-25, 7,524 consolidated employees at 2026-03-31, branch offices Osaka and Nagoya, research labs Kobe/Amagasaki/Kanuma/Fujieda/Utsunomiya/Nogata, plants Amagasaki/Kanuma/Fujieda/Utsunomiya. Japanese sites pinned at city centres (Amagasaki, Kanuma, Fujieda from en.wikipedia; Kobe, Utsunomiya, Osaka, Nagoya from known_pins.tsv). Overseas subsidiaries and Nogata not added (time). Market cap USD 4.26B and ticker 4203 come from the wave-29 companiesmarketcap read.
- native_name left null (not read from a page this round).

## Source reliability / blocks
- sagence-ai.com, sumibe.co.jp, hansolchemical.com, cambridgemechatronics.com, racyics.de, openchip.com: robots allowed.
- ooc.co.jp (Osaka Organic Chemical) and pulsic.com: robots.txt no answer (status 0): stayed away.
- semron.ai: robots.txt bars us.
- smartkem.com: SiteGround captcha (HTTP 202) on every request: not worked around.
- hansolchemical.com/en/ir-info is 404; /en/financial-info has no segment split.

## Not reached (leads for next round)
- Hansol Chemical: sales split by product line (Fine Chemicals incl. hydrogen peroxide / Display / Semiconductor precursors / LiB binders); locations already read (see rejected.tsv) so a record is quick once the split is settled.
- Cambridge Mechatronics: human scope call (SMA actuator IP plus one driver IC).
- Sumitomo Bakelite overseas plants (group companies overseas page /english/company/ not read).
- Simmtech, Duksan, Foosung, Mitsui High-tec, Kinik (market cap still unconfirmed; try companiesmarketcap Taiwan pages and the firms' IR pages); Daeduck call stays with a human.
- Openchip (held): about page states "Over 200 professionals" (2025) for its existing record.
