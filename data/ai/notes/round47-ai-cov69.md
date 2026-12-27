# ai_cov69, wave 45 (2026-12-26, 08:59-09:12 UTC; stopped on the coordinator's wrap-up order)

## Outcome
- `raw.jsonl`: 2 records (Atomicwork, Selector). `python -I ../check_raw_ai.py raw.jsonl` -> 0 issues.
- `review.jsonl`: 1 update (Sardine: founders, funding total). `python -I ../check.py review.jsonl ai` -> 0 issues.
- `rejected.tsv`: 27 rows plus header.
- Web searches: 0 of 2. No barred hosts, no archives, no keys. Pages parsed in memory; only robots files saved (dl/robots).
- Scripts in `work/`: f.py (fetch wrapper: refusal memory by whole domain, barred list, and no automatic redirects:
  each redirect hop is checked against refusal memory, barred list and robots before it is followed), fin4.py
  (FinSMEs WP REST, Q4 2024), scr_q1.py (screen against ../known_*.tsv and all prior/own rejected files), sm.py
  (sitemap URL filter), kx.py/ax.py/bx.py (keyword and JSON-LD extracts), geo.py (Census geocoder), w_*.py (writers).
  Data: work/fin.jsonl (wave-43 Q1 2025 file), work/fin4.jsonl (3,144 Q4 2024 posts from searches "AI" and "raised").
- Background processes: fin4.py PIDs 2925 and 4344, bx.py PIDs 5605 and 5606, plus one harness background task
  (bhpixz829). All had exited by 09:12 UTC; nothing was left running and nothing was killed.

## Refusals met
- galileo.ai: /about answered HTTP 403 (the home page had answered 200). Domain put in work/refused.txt; nothing more sent.
- sana.ai: robots.txt bars us (ROBOTS_DENY on / and /about). No data.
- getliner.com answered HTTP 410 on every page tried (gone, not a bot check). No data.
- No other refusals.

## Sources and reliability
- Firms' own sites (read 2026-12-26): reliable for founders, offices and firm-stated totals and headcounts.
- FinSMEs WP REST titles and excerpts: round size, date, HQ city.
- Epoch all_ai_models.csv (3,746 rows, read 2026-12-26): none of this wave's candidates is credited with a model.
- US Census geocoder (Public_AR_Current): matched 720 University Ave, Palo Alto (Atomicwork).
- Atomicwork: about page (co-founders Vijay Rayapati, Kiran Darisi, Parsuram Vijayshankar; "Universal Agent"); contact
  page (offices Palo Alto 720 University Ave Suite 204, Bengaluru Ecospace Bellandur, Sydney 1 Macquarie Place; "hubs in
  San Francisco and Bengaluru"); blog 2025-12-23 "we grew from 15 to 100 people" (employees 100); Series A post
  2025-01-28 "over $25 million"; safe-round post "total seed funding to $14 million".
- Selector: Series B release on selector.ai: "brings Selector's total funding to more than $66 million"; "Founded by
  Juniper Networks executives Kannan Kothandaraman and Nitin Kumar"; "Founded in 2019"; JSON-LD address 3979 Freedom
  Circle, Suite 610, Santa Clara (not geocoded because of the wrap-up; city pin from ../known_pins.tsv).
- Sardine: sardine.ai/about lists "Soups Ranjan CEO, Co-Founder" and "Adi Goel Co-founder" and says "We've raised $170
  million" (newer than the $145M in its Series C post of February 2025).

## Borderline calls for a human
- Atomicwork, HQ: written as Palo Alto (the firm's only US address on its contact page). The firm calls its hub "San
  Francisco" and FinSMEs (2025-01-28) says "San Francisco, CA-based". Please choose. Founded year not found (null).
  Employees 100 comes from a narrative line in a year-end blog post ("we grew from 15 to 100 people").
- Atomicwork, scope: AI-native agentic ITSM platform (founded as Gen-AI ITSM per its 2023 seed post); written as applied_ai.
- Selector, scope: AIOps/network observability built on ML since 2019; written as applied_ai. Funding total is a floor
  ("more than $66 million"), so funding_usd_bn is null and the figure sits in funding_note. Please confirm scope.
- Sardine: funding set to $170M from the about page, which gives no date for the figure.
- Earlier dates: wave-44 notes give the Sardine Series C post as 2026-02-11, but FinSMEs and the merged note date the
  round to February 2025.

## Not reached
- Q4 2024 AI rounds of USD 20-50m (outside this slice; started): Globality, Concentric AI, TruVideo, Urbint, Selector
  (done), Relyance AI, Neara, Qantev, Reflexivity (fka Toggle AI), Tuskira, Range, Osigu, Fixify, Robin AI, Pantheon AI,
  Vizit, VISO TRUST, PlayAI, boon AI, carbmee, Revv, EvoluteIQ were not checked. Many are AI layered on existing
  software and may fail scope.
- Q1 2025 non-"Raises" titles below USD 20m were not screened.
- Atomicwork founding year; Selector street geocode (Census) and other offices.
