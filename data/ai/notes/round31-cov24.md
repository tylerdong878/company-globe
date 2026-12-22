# ai_cov24 (wave 28): vertical AI coverage, continuation — notes

## Output
- raw.jsonl: 3 records (Crosby, Definely, Sola Security). check_raw_ai.py: 0 issues.
- rejected.tsv: 3 rows (Synthflow, Marveri, Zelros: zelros.com now redirects to Earnix).
- Web searches used: 0 of 4. All facts from the firms' own pages via tools/t.py (robots-checked).

## Sources and reliability
- Crosby (crosby.ai, own journal posts): "Series B and planting our flag" 2026-03-31 ("Our $60 million Series B was led by Lux and Index, with participation from Sequoia, Elad Gil, 01 Advisors and Bain Capital Ventures"); "Series A and Smarter Agreements, Faster" 2025-10-08 ("$20m in new funding from Index, Bain Capital Ventures and Elad Gil"); launch post ("raised $5.8m from Sequoia Capital, Bain Capital Ventures"; "We work in-person in New York City"). No total stated, so funding_usd_bn is null (rounds not added). Founders signed only as "John and Ryan": founders left empty. No street address found; New York pin is the city centre.
- Definely (definely.com/about, read 2026-12-20): "$30m Series B funding", "120 Global employees" (also JSON-LD numberOfEmployees 120), "Definely was founded by Feargus MacDaeid and Nnamdi Emelifeonwu". HQ London from the terms-of-use notice address (Defeyene Legal Solutions Limited, 19 Edenvale Road, Mitcham, London CR4 2DP); that address looks like a registered/notice address, possibly residential, so it was NOT put in the record; pin is London city centre.
- Sola Security (sola.security/company/, read 2026-12-20): "2024 Founded", "$67M Seed + Series A", "50 Employees"; co-founders Guy Flechter (CEO) and Ron Peled (COO); press list shows the $35M Series A on 2025-09-04. Office: two on-site hybrid postings in "Ramat Gan (Bursa)" (sola.security/careers/91.67C/, /A1.371/); a third posting is remote US East Coast (no office). Pin: Ramat Gan city centre from en.wikipedia.org/wiki/Ramat_Gan (32.07, 34.8236), precision city.
- Synthflow (rejected under this TASK's bar of a stated USD 50m+ total or 50+ staff): own blog states "total funding to date $9.1m" (2024-06 seed post) and a "$20M Series A, led by Accel" (2025-06). No newer total or headcount on its pages.
- Marveri: marveri.com home page states no funding or headcount (only the home page was read).

## For a human to check
- Synthflow: its $20M Series A meets the SCHEMA's "notable round USD 20M+" bar, though not this TASK's stricter $50m-total bar. Re-add if the schema bar should govern.
- Definely: AI-native is borderline. It began as a defined-terms/accessibility drafting tool; its own JSON-LD now says "our product suite, powered by AI". Founded year not stated on its pages.
- Crosby: describes itself as an AI-native law firm ("hybrid law firm" with lawyers-in-the-loop); founders' full names not on the pages read.
- Sola Security founders: the page names two co-founders; it may have more not shown.

## Blocked / dead ends
- VUNO: DART search list (dart.fss.or.kr/dsab007/detailSearch.ax) works and shows business reports (rcpNo 20260318000614 for FY2025), but the report viewer dsaf001/main.do is robots-denied, so no headcount. vunohire.career.greetinghr.com is robots-denied. vuno.co/en/about gives founded December 2014 and KOSDAQ listing February 2021; HQ 9F Sinnonhyeon Tower, 479 Gangnam-daero, Seocho-gu, Seoul. No headcount found, so not added (still HOLD).
- en.wikipedia.org/wiki/VUNO is 404; ko.wikipedia 뷰노 page has no infobox figures.
- VinAI: vinai.io home page renders almost nothing (780 chars); not resolved.
- Hyperscience (not held, not rejected before): own site gives only a 201-500 employee range in JSON-LD and no funding figure on /about-us/ or /newsroom/. Not added, not rejected.

## Not reached
- Concentric AI (concentric.ai/about-us/ 404; not held, not rejected), VinAI, VUNO headcount (needs a non-robots-denied filing copy or VUNO IR page), Hyperscience funding/headcount, Juro (juro.com/about 404), investor portfolio pages.
- Netic skipped (rejected before at $43M; no newer total checked).
