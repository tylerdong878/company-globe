# ai_cov18 (wave 26): vertical AI coverage, continuation — notes

## Output
- raw.jsonl: 1 record (Cleerly). Checker `python ../check_raw_ai.py raw.jsonl` -> 0 issues.
- rejected.tsv: 2 (Prophet Security, Thoughtful AI: below the $50M-total / 50-staff bar on stated figures).

## Sources and reliability
- cleerly.com/press/cleerly-closes-series-c-funding-round (firm's own, dated 2022-07-25, updated 2022-07-28): "$223 million" Series C, "brings the total raised ... to $279 million"; dateline New York; "James Min ... CEO and founder"; "AI-enabled" CT angiogram analysis.
- cleerly.com/contact: "Cleerly Teams can be found in: New York, NY | Denver, CO | Lisbon, Portugal | Remotely".
- cardiacvascularnews.com (2024-12-04): $106M Series C extension led by Insight Partners, joined by Battery Ventures (round since 2023, so the bar's "round since 2023" holds).
- startupticker.ch (DeepJudge $41.2M Series A, Felicis; founders Paulina Grnarova, Kevin Roth, Yannic Kilcher), deeptechnation.ch ($10.7M seed, June 2024). Neither states a total; zuerich.ai refuses us by robots.txt.
- prophetsecurity.ai blog (Series A, CEO Kamal Shah); VentureBeat answered 429 (not retried).
- Geocoder: geo.admin.ch matched Militärstrasse 36, 8004 Zürich at 47.377251, 8.532125 (DeepJudge, for a later round). Cleerly pins are city centres (precision city).
- Web searches used: 4 of 4 (DeepJudge funding, Prophet funding, Cleerly total, Thoughtful AI funding).

## For a human to check
- Cleerly funding_usd_bn 0.279 is the last total the firm stated (2022). A $106M extension followed in December 2024; search summaries gave a running total of about $386M, but no fetched page stated it, so 0.279 understates current funding. Founded year not found on a fetched page (left null); founders list has only James Min (the release calls him "CEO and founder"; it names no co-founders).
- Cleerly HQ = New York rests on the press-release dateline and the contact page's first-listed city.

## Not reached / unresolved (leads)
- DeepJudge: stated rounds are $10.7M seed (2024) and $41.2M Series A (Nov 2025); no fetched source states a total of $50M+ or a 50+ headcount (rounds may not be added up). Careers page lists Zurich HQ, New York, London, Boston, Washington DC roles. HQ address geocoded above. Not put in rejected.tsv so a later round can finish it if a total appears.
- Synthflow, Crosby, Marveri: homepages show no funding or headcount figures; not resolved, not rejected.
- Thoughtful AI is rejected on SiliconANGLE's $35M total (2024); recheck if a later round or a firm-stated headcount appears.
- Investor portfolio pages (a16z, Sequoia, Index, Accel, etc.) still not crawled.
