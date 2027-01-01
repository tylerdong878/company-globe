# Wave 38: tech_cov_k (continuation of wv37/tech_cov_j)

## Outcome
- raw.jsonl: 2 records, Zeta and TOTVS (checker: 0 issues).
- rejected.tsv: 14 lines (Bandai Namco out of scope; Musinsa and Unico refuse us; the rest not settled or under the bars).
- review.jsonl: none. Web searches used: 2 (GCash/Mynt listing market cap; Musinsa valuation).

## Sources and reliability
- Zeta: own site www.zeta.tech (About Us: HQ 2603 Camino Ramon, Suite 415, San Ramon, CA 94582; '1700+ employees'; 'most recently valued at $2 billion'; product suites). Moneycontrol 11 Feb 2025 article (read directly; '$50 million at a valuation of $2 billion', 'around 1,700 employees', founded 2015 by Turakhia and Gaddipati). Offices from the Lever board api.lever.co/v0/postings/zeta, which the own careers page script (us-careers.js) calls: Hyderabad 8, Bangalore 8, Mumbai 5, Basking Ridge NJ 3. Dubai from Wikipedia ('offices in India and Dubai') plus the own site's 'locations in the US, Middle East, and Asia'. HQ pin: US Census geocoder street-and-number match (2603 CAM RAMON, SAN RAMON, CA 94583). Good.
- TOTVS: own totvs.com/sobre/ JSON-LD (foundingDate 1983, numberOfEmployees '10000+'); English Wikipedia infobox (founders, HQ São Paulo, B3 TOTS3, ERP). companiesmarketcap gives $4.49bn end-2025, so it qualifies on headcount only.
- Bandai Namco: own FY2026.3 Financial Highlights PDF (13 May 2026), parsed with pdftotext and deleted.
- companiesmarketcap.com for MakeMyTrip, Krafton and TOTVS; KED Global and Korea Times article pages for Musinsa and the Korean unicorns.

## Blocked or refused
- www.musinsa.com robots.txt bars us (corp.musinsa.com allows): Musinsa left out.
- unico.io answered 403: not retried.
- koreajoongangdaily.com robots.txt bars us.

## Borderline calls for a human
- Bandai Namco Holdings rejected as out of scope: the PDF table came out jumbled, but 1H 317,830 + 2H 356,138 = 673,968 million yen for Toys and Hobby (plan FY2027.3 690,000 = 102.4%), about half of 1,348,246 million yen group sales, so Toys and Hobby is its largest segment.
- Zeta: HQ taken from its own site (San Ramon); Wikipedia says San Francisco. employees 1,700 from Moneycontrol's 'around 1,700' (Feb 2025), not the own site's '1700+'. funding_usd_bn left null: Moneycontrol says 'Zeta has raised $340 million', but it is unclear whether that includes the $50m round. Basking Ridge office rests on 3 Lever postings (the board has 3 remote roles, which may be among them). Category fintech (banking software); enterprise_software would also fit.
- TOTVS: employees null because its own figure is a floor ('10000+'), but that floor clears the 5,000 bar. HQ street address not read (city pin). Offices other than HQ not read.
- GCash (Mynt): listed on the PSE on 20 Oct 2026 at about 441.5bn pesos (about $7bn, search results); while private it was valued at $5bn (Aug 2024). Whether a pre-IPO valuation counts for a now-listed firm is your call.
- Musinsa would qualify (3-3.5 trillion won 2023 Series C) but its main site bars us.

## Not reached
- Urban Company, Akulaku, Loft, Advance Intelligence Group; valuation sources for Nium, CloudWalk, Karrot, Sky Mavis, Yanolja, Kakao Mobility (own facts gathered for Nium and CloudWalk are in rejected.tsv); PB Fintech headcount (Policybazaar Wikipedia has none); Info Edge market cap (companiesmarketcap slug unknown); MakeMyTrip dated 2025 cap.
- Further offices for TOTVS.

## Files
- scripts/w.py, ws.py (Wikipedia 3 s spacing), raw.py, pdf.py, pdf2.py, lev.py, wr1.py (Zeta), wr2.py (TOTVS). w*.out are fetch extracts. No raw downloads kept.
