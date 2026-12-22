# ai_cov12, wave 23 (2026-12-19, 11:45-11:50 UTC; started with only 10 minutes left before the 11:55 deadline)

Output: `raw.jsonl` (1 record: Tractable), `rejected.tsv` (2 lines: Character.AI, Cursor/Anysphere). Scripts are in `work/`
(c.py/a.py/b.py/r.py read Wikipedia infoboxes and sentences, Ashby boards and the Census geocoder). Every fetch went through
tools/t.py, which obeys robots.txt. Web searches: 0. No barred hosts used. No raw pages were kept.

## What was done
- Checked the biggest, best-known AI-native names in `prior-data/p_out.txt` against all `known_*.tsv` files.
  Character.AI, Cursor/Anysphere, Replit, Replicate, Adept, Tractable, V7, Covariant, Humanloop, Distyl, Abacus.ai,
  Adaptive ML, Anyscale, Descript, Mintlify, Cluely, Insitro, Ambient.ai, Tolan, Terra AI, Ndea, General Reasoning,
  Samaya AI, Slingshot AI, WaveForms AI, Comma.ai, Tenex AI, Relace, PromptFoo, Vals AI, Rasa and Zencoder are
  all unheld. Udio's one hit is a substring match, so check it before relying on it.
- Character.AI: rejected. Per en.wikipedia.org/wiki/Character.ai (read 2026-12-19) it filed for Chapter 11 on
  2026-10-12, and Disney acquired its assets and acqui-hired its staff.
- Cursor (Anysphere, Inc.): rejected. Per en.wikipedia.org/wiki/Anysphere (now the "Cursor (company)" page, read
  2026-12-19), SpaceX's purchase closed in 2026-08, Cursor was folded into SpaceXAI, and the app was renamed
  Grok Build on 2026-11-30. Under the schema it belongs to the held SpaceX Super Intelligence. Its 33 New Montgomery
  St HQ could be an office there; a human should decide.

## Tractable (record written)
- Source is en.wikipedia.org/wiki/Tractable_(company) (read 2026-12-19). It gives: founded 2014; founders Alex Dalyac, Razvan Ranca and Adrien Cohen;
  HQ New York, NY; "In July 2023, the company received a $65 million investment from SoftBank Group, through its Vision
  Fund 2"; the UK's 100th unicorn. That clears bar criterion 3 (a round of 50m USD or more since 2023). funding_usd_bn
  is null because no source states a total.
  The New York pin comes from known_pins (city precision). Ashby board (slug tractable, names the firm): only 2 postings,
  both "United States", so no office was added from it.
- For a human: products is empty (the infobox lists none). London (its origin and likely office) was not added, for
  lack of a source. Employees not found. The HQ follows the infobox (New York), although the firm is often described as
  London-based.

## Lead started, not finished: Replit
- From en.wikipedia.org/wiki/Replit (read 2026-12-19): founded 2016 in San Francisco; founders Amjad Masad, Faris
  Masad and Haya Odeh; HQ Foster City, CA; Replit Agent (2024-09) made it an "AI-powered software creation
  ecosystem". Its Ashby board (slug replit, 33 jobs, names the firm) has 28 hybrid postings in Foster City, CA, plus
  one each in London Office and Hybrid - Japan.
- Not written, because there is no sourced notability figure yet. The Wikipedia page gives no total funding or
  headcount, replit.com/about renders with JavaScript (no facts in the HTML), and blog.replit.com's robots.txt
  answered 5xx (stay away).
- Scope call for a human: is Replit AI-native now, or an established IDE that added AI?

## Not reached
- Wikipedia /wiki/ returned 404 for Descript, Anyscale and Insitro (try other titles such as Insitro_(company)).
  The Comma.ai page parse picked up a navbox (wrong founders), so it was not used.
- The rest of p_out.txt (Index 348, Khosla 160, General Catalyst 100, Air Street 56 and a16z 805 unheld names).
  Good next picks: Replicate, Anyscale, Descript, Mintlify, Tractable, V7, Distyl, Adaptive ML, Abacus.ai, Ambient.ai,
  Slingshot AI, General Reasoning, Insitro. Adept and Covariant were largely acqui-hired (Amazon in 2024), so check
  them before writing records.
- Employee counts for Monaco, Campfire and DualEntry. Unify co-founder Connor's surname.
