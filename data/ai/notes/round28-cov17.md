# ai_cov17 (wave 25): vertical AI coverage — notes

## Output
- raw.jsonl: 6 records — Hyro (health), Daloopa (finance data), Trunk Tools (construction), Dropzone AI (security), Sixfold (insurance), Tabs (finance/revenue).
- rejected.tsv: 1 (Cleerly: notability not established from reachable pages this round).
- Checker: `python ../check_raw_ai.py raw.jsonl` -> 0 issues.

## Sources and reliability
- Firms' own sites via tools/t.py (robots checked): trunktools.com (JSON-LD founder/foundingDate/locality; about page "2021 Company founded", "100+ U.S. team members", "Over $70M raised"), dropzone.ai/company ("$57.4M total funding", timeline, founder Edward Wu), sixfold.ai/about-us (office list: 121 E 24th Street NYC; Lloyd's of London), daloopa.com (footer address 122 East 42nd St; about page "over $100 million in funding"; product nav), hyro.ai/about-us (founders, 2018, "$95M in funding"), tabs.com/about (three co-founders, newsroom list).
- News: MedCity News 2025-10-21 (Hyro, total $95M, New York City-based); SecurityWeek 2025-07-29 (Dropzone total >$57M); Coverager (Sixfold: >$50M total, "team of 57", founded 2023, 2026-01); FinTech Global 2025-09-17 (Tabs: >$91M total, New York-based, AI-native, founded 2023).
- Geocoder: US Census for 121 E 24th St (Sixfold) and 122 E 42nd St (Daloopa), street-and-number matches. Other pins are Wikipedia city centres (precision city).
- Job boards: Sixfold Greenhouse (New York 2, London 2); Tabs Ashby (28 postings, all New York City; descriptions name Tabs); Dropzone Greenhouse (remote only); Cleerly Greenhouse "cleerlyhealth" (mostly single US-city/remote field roles).
- Web searches used: 4 of 4 (Dropzone HQ/total, Hyro round, Sixfold total, Tabs total). Becker's Hospital Review returned 403 (not retried).

## For a human to check
- Dropzone AI HQ = Seattle rests on a Built In Seattle article and the search summary; no fetched page said "Seattle-based" in its text. Confidence set to medium. Founding year left null (site: founded "three months after" ChatGPT's Nov 2022 beta, listed under 2022).
- Sixfold founders: only Alex Schmelkin's full name appears on a fetched page (blog byline); the about page names co-founders "Jane" (COO) and "Brian" (CTO) by first name only, so the list ends "and others". Employees 57 from Coverager (Jan 2026).
- Daloopa: founding year not found; team has an India presence ("Head of India") but no city was stated, so no India office added. Category applied_ai rests on the firm's "AI data infrastructure" wording.
- Trunk Tools: employees left null ("100+ U.S. team members" is a lower bound); funding 0.07 is the firm's "Over $70M".
- Hyro: Tel Aviv R&D presence is reported only by aggregators (not used); only the New York HQ is recorded.

## Not reached (leads)
- DeepJudge (legal AI, Zurich HQ, Militärstrasse 36, 8004 per JSON-LD; Ashby board "deepjudge" 11 Zurich HQ postings; founders Paulina and Kevin, first names only): notability (>=$50M total or 50+ staff) not confirmed from a stated figure. Not added to rejected.tsv so a later round can finish it.
- Cleerly: re-check with a press release stating total funding (Series C 2024) or a headcount; offices New York, Denver, Lisbon per cleerly.com/contact.
- Prophet Security, Synthflow, Crosby, Marveri, Thoughtful AI: not checked (likely below the $50M bar; need a stated total or 50+ staff).
- Investor portfolio pages (a16z, Sequoia, etc.) were not crawled this round for lack of time.
