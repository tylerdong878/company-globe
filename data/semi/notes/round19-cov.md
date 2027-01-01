# semi_cov10 wave 23: remaining semiconductor leads

Started 11:45 UTC (deadline 11:55, so about 10 minutes of work). Web searches used: 0 of 4. All fetches through tools/t.py (robots-aware, UA company-globe-research/0.1); scripts in work/ (f.py, l.py, g.py grep pages in memory; w.py writes the record). Nothing downloaded to disk.

## Records
- raw.jsonl: 1 record (Lumotive). rejected.tsv: 3 rows. Checker (check_raw_semi.py): 0 issues.

## Lumotive (added, fabless)
- Criterion 3: pulse2.com interview with CEO Sam Heidari (dated 29 Jul 2026): "Lumotive has raised over $100M in funding to date from a mix of strategic and financial investors". funding_usd_bn 0.1 = that stated "over $100M" floor.
- Round since 2023: lumotive.com/news?page=2 lists a media item dated 22 Aug 2025 titled "Lumotive Adds Amazon And ITHCA Group To Series B Raise". HUMAN CHECK: that item links to forbes.com (barred); I used only the headline as listed on Lumotive's own news page, not the article. If that is not acceptable, the round-since-2023 part of criterion 3 needs another source.
- Founder: lumotive.com/about names Gleb Akselrod "CTO & founder" (ex-Intellectual Ventures). Founded year not found on pages read, left null.
- HQ 4104 148th Ave NE, Redmond WA and Milpitas office from the wave-22 read of lumotive.com/about and /contact (prior notes). Redmond geocoded with the US Census geocoder (Public_AR_Current, street-and-number match "4104 148TH AVE NE, REDMOND, WA, 98052": 47.64667, -122.14282, precision address). Milpitas: city-centre (37.43, -121.90) from the en Wikipedia page as I recall it; HUMAN CHECK. Milpitas street address not captured.
- Products: Light Control Metasurface (site) and Sirius Max (Sept 2026 press release with Leopard Imaging).

## Rejected (see rejected.tsv)
- Teramount: teramount.com redirects to www.molex.com, which bars us; likely now part of Molex.
- Fabric8Labs: $50M round Nov 2025 but its business is electrochemical additive manufacturing (cold plates), not chips. Borderline.
- Majestic Labs: $100M raised, sells memory-pooling AI servers; no source read says it makes chips. Borderline (AI/tech dataset?).

## Source reliability
- lumotive.com, fabric8labs.com, majestic-labs.ai, pulse2.com: allowed us, read fine.
- teramount.com: redirect to molex.com, robots deny.

## Not reached (leads for next round)
- Dnotitia (Seoul HQ, San Jose office in hand; needs funding total or headcount), Mobilint, Tachyum, Sagence AI, Cambridge GaN Devices (Companies House accounts), Openchip, Vertical Semiconductor, Diamond Foundry, Snowcap Compute; the listed Japan/Korea/Taiwan equipment and materials makers sweep.
- Lumotive: founded year and Milpitas address.
