# ai_cov26 (wave 29): vertical AI coverage, continuation — notes

## Output
- raw.jsonl: 4 records (Replit, Covariant, Majestic Labs, Synthflow), the four project-decision firms. check_raw_ai.py: 0 issues.
- rejected.tsv: 1 row (Juro).
- Web searches used: 0 of 4. All pages fetched through tools/t.py (robots-checked); no raw downloads kept.

## Sources and reliability
- Replit: en.wikipedia.org/wiki/Replit infobox (founded 2016 in San Francisco; founders Amjad Masad, Faris Masad, Haya Odeh; HQ Foster City, California). replit.com/about names Amjad Masad and Haya Odeh as co-founders (Faris not listed there). No headcount or stated funding total found on pages read, so both null. Foster City pin = city centre from its Wikipedia page.
- Covariant: en.wikipedia.org/wiki/Covariant_(company) (founded 2017 as Embodied Intelligence; founders Abbeel, Chen, Duan, Zhang; HQ Emeryville; "$75 million, bringing its total funding to $222 million" on 2023-04-04; Amazon licensing/hiring deal announced 2024-08-30). covariant.ai home renders ~50 chars and /about is 404. Category set to embodied_ai (robot-picking models). Emeryville pin = city centre.
- Majestic Labs: majestic-labs.ai/contact (Silicon Valley office 175 S. San Antonio Road Suite 200, Los Altos 94022; Tel Aviv office HaPnina 7, Building C, Ra'anana 4321547), /team (co-founders Ofer Shacham CEO, Sha Rabii President, Masumi Reynders COO), /careers (Silicon Valley and Tel Aviv teams). Los Altos geocoded by US Census (street match). Ra'anana = city centre from Wikipedia. Founded year not stated. Funding left null: the only total seen was a CNBC headline ($100M, 2025-11-10) listed on the firm's news page, and CNBC is barred.
- Synthflow: synthflow.ai/company (read 2026-12-20): founded in Berlin in 2023; "70 Employees"; "$30M Total Funding Raised"; $20 million Series A led by Accel in 2025; co-founders Hakob Astabatsyan, Albert Astabatsyan, Sassun Mirzakhan-Saky. Berlin pin = city centre. High confidence.
- Juro: juro.com/about-us states 2016 founding and $38.5m venture funding; HQ UK/London hub. Rejected (below bar, no headcount).

## For a human to check
- Majestic Labs HQ: contact page lists the Silicon Valley (Los Altos) office first; Israeli press calls it an Israeli startup. HQ set to Los Altos. The Ra'anana address includes "Apt. 115"; it is listed by the firm as its Tel Aviv office, kept in `address` with a city-centre pin. No founded year or sourced funding total.
- Majestic Labs notability: kept per the project decision; on our own sources it has neither a stated headcount nor a non-barred funding total.
- Covariant: Wikipedia describes it as a post-Amazon-deal "zombie company"; whether it is still active should be judged against the schema's "active firm" rule.
- Replit founders: Wikipedia lists three, the firm's page shows two co-founders among current leaders.

## Blocked / dead ends
- covariant.ai/about, synthflow.ai/about, /imprint, /legal/imprint, juro.com/company, concentric.ai/about/ are 404.
- en.wikipedia.org/wiki/Hyperscience is 404. hyperscience.ai/company/ lists board members only (no funding or headcount).
- vinai.io/about-us/ and /our-story/: "VinAI (under Vingroup)", HQ Hanoi with presence in Ho Chi Minh City; no founded year, headcount or funding.
- concentric.ai home and /company/ state no funding or headcount.

## Not reached
- VinAI (needs founded/headcount source; it is a Vingroup unit, parent field would be Vingroup), Hyperscience (funding total from a non-barred news page), Concentric AI (funding/headcount), VUNO headcount, investor portfolio pages.

## Addendum (07:53 UTC)
- Web searches used: 1 of 4 ("Hyperscience raises bringing total funding"). Results were aggregator pages (Tracxn, Latka, startupfundraising, quantlogix) plus a Built In NYC article on an $80M Series D; the latest reported round is a Series E in Dec 2021. No round since 2023 and no stated headcount, so Hyperscience moved to rejected.tsv. A human could re-add it if a firm-stated headcount of 50+ turns up.
