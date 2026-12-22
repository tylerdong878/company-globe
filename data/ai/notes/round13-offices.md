# Wave 10, ai_offices2: offices for AI firms held at one site (2026-12-16)

Output: `review.jsonl` has 3 update records adding 4 offices; `python ../check.py review.jsonl ai` reports 0 issues.
`rejected.tsv` lists 28 leads checked and left out. Web searches: 0. About 30 tool calls.

| Firm | Added | Evidence (all read 2026-12-16) |
|---|---|---|
| Abnormal AI | Bengaluru (city pin) | abnormal.ai/careers/open-roles: 6 engineering postings "Bengaluru, India - Hybrid" |
| Qodo | New York, Boston (city pins) | qodo.ai/company-information ("headquartered in Tel Aviv with teams in New York and Boston") and qodo.ai/careers (2 non-remote postings in each city) |
| PKSHA Technology | Sendai (address, Japan GSI exact match) | HRMOS board hrmos.co/pages/pkshatech (linked from the pkshatech.com homepage): 6 full-time postings of subsidiary BizFreak at 宮城県仙台市青葉区一番町3丁目3-20 |

## Method (new angles versus rounds 7, 10, 11 and wave 9)

1. `work/boards10.py`: refreshed the known Greenhouse/Ashby/Lever boards and tried name slugs for firms with no
   known board. No new 2+ on-site city came out (details in rejected.tsv).
2. `work/smap10.py`: read each target's `/sitemap.xml` (robots first, via t.py), kept location/contact/about/careers
   URLs (up to 5 per firm, or guessed paths when there is no sitemap) and listed city names we don't hold, from the
   city list of all our office tables plus a small CJK map. Extracts in `work/smap10.jsonl`.
3. Hand checks of the hits (`work/look10.py`, `work/ctx10.py`, `work/ats10.py`, `work/href10.py`): careers pages,
   Abnormal's JS-free open-roles page, PKSHA's HRMOS board. No pages saved.

## Sources and reliability

- Firms' own careers pages (Abnormal, Qodo): high; posting labels say Hybrid or name the city without "Remote".
- PKSHA HRMOS board: high for the address; the office belongs to subsidiary BizFreak (postings name PKSHA as parent).
- Japan GSI address search: exact street-and-number match for the Sendai address.

## Decisions for a human

- PKSHA Technology Sendai is a subsidiary's (BizFreak) office; keep only if the record covers the PKSHA group.
  The same board shows PKSHA Infinity in Fukuoka (1 on-site posting only) and サーキュレーション branches in Osaka and
  Fukuoka (consulting/staffing, not added).
- Abnormal AI has 3 hybrid postings in "Bay Area, CA"; no source read here names San Francisco, so not added.
- NestAI's careers page lists 8 Nordic/Baltic location filters with 0 jobs each; not added.

## Blocked or not reached

- Robots: May Mobility's site bars us (left out). Telexistence and Saltlux robots.txt gave no answer (stayed away).
- Standard AI answers 202 to everything; Konan Technology, PKSHA and AI inside have no sitemap.xml.
- Not reached: annual-report/securities-report office lists for listed JP/KR firms (PKSHA, AI inside, ABEJA, Konan),
  and the JS-rendered careers pages of Augment Code, Preferred Networks and Sanctuary AI.
