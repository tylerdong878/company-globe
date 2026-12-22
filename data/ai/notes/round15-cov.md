# ai_cov, wave 12: AI companies from VC portfolio pages (2026-12-17, stopped early on the coordinator's wrap-up call)

Output: `raw.jsonl` (3 records, 6 offices; `python ../check_raw_ai.py raw.jsonl` reports 0 issues), `rejected.tsv`
(12 lines, 9 of them HOLDs). Scripts are in `work/`: `p1.py` fetches 18 VC portfolio pages and checks the names against
every `known_*.tsv` and `rejected_before.tsv`; `s1.py`/`s2.py` read firm sites; `f1.py` queries FinSMEs REST excerpts;
`build.py` writes the outputs. Portfolio HTML for a16z, KP, Index, GC and Khosla is saved in `dl/pf/` (parsed, never
opened in a browser; delete it when done). No web searches, no barred hosts.

## Sources and reliability

- **a16z.com/portfolio**: the page carries a JSON list of about 900 companies, each with web, overview and exit/acquirer
  fields. This is the best bulk source: 102 unheld names have AI words in their overview (list in `work/p2.json`). Most
  are small (under $50m raised).
- **kleinerperkins.com/partnerships**: each row has a `data-column` JSON with a sector field. 55 unheld rows are tagged
  "AI".
- **indexventures.com/companies**: a JSON-LD ItemList of 335 names, with no sector field. Sequoia, GC, Khosla, Founders
  Fund, Northzone, P72 and Air Street give name lists only, and those lists are noisy.
- **Blocked or no use:** accel.com and greylock.com robots.txt disallow us. lsvp.com, thrivecap.com, conviction.com and
  balderton.com portfolio URLs answered 404. atomico.com answered 429. radical.vc renders its list with JS.
- **Firm sites read:** intenseye.com/about-us (milestones, "140+ AI & EHS professionals" in 2025, three offices with
  addresses), causaly.com/about ("$93M raised", founded 2018, founders, London HQ, offices in New York and Greece),
  traversal.com (JSON-LD address; blog post "We've Raised $120M...", dated 2026-11-03).

## Per-record sources and calls for a human

- **Intenseye**: founded 2018; employees 140 from "2025: 140+ AI & EHS professionals across three hubs"; rounds of $4M
  (2020), $25M (2021) and $64M Series B (2024), all from intenseye.com/about-us (read 2026-12-17). No total stated, so
  funding is null. Founders aren't named on the page. Category `applied_ai` (computer-vision safety).
- **Causaly**: total of $93M per causaly.com/about (read 2026-12-17). **Not verified: whether one of its rounds is from
  2023 or later**, which criterion 3 requires (the FinSMEs check was cut off). Employees aren't stated. The Greece office
  has no city, so it was not added.
- **Traversal**: the raise comes from its own blog listing, "We've Raised $120M..." (2026-11-03). It's not clear whether
  $120M is one round or the total, so funding is null. The post itself wasn't opened (the guessed URL was a 404).
  Founders not read.
- **City pins** (New York 40.7128,-74.0061; London 51.507222,-0.1275; Istanbul 41.013611,28.955; Berlin 52.52,13.405)
  are English-Wikipedia city-centre values, but they were not re-read this round. Please check them. Street addresses
  are kept in `address` and were not geocoded.

## Not reached

- A FinSMEs REST query for Causaly, Intenseye, Traversal, Behavox, Limbic, Slingshot AI, Reevo, Profound, Chef Robotics,
  Rasa, AKASA and Kayrros was still running at wrap-up (background task bg0vpqes3, results in `work/f1_*.json` if it
  finished). It would settle most of the HOLDs.
- The rest of the a16z AI list (`work/p2.json`) and the KP AI rows: Slingshot AI, AKASA, Rasa, Reevo, Profound, Chef
  Robotics, Poetic, Lotus Health AI, NewLimit (scope), Freenome and KoBold Metals (both scope calls).
- Index unheld names not checked: /dev/agents, Behavox, Kayrros, Resistant AI, ArthurAI, nexos.ai, DeepScribe, EthonAI.
  Khosla: Bunkerhill Health, Sagence AI, Limbic, Curai, Reflex Robotics, Vayu Robotics. P72: Nexusflow, Brightwave,
  Distributional, ValidMind. GC: Percepta, Autoscience, Arphie, 1001 AI. Air Street: V7, General Reasoning, Samaya AI.
- Y Combinator directory and the Wikipedia unicorn list: not reached this round.

## Second pass (11:30-11:37 UTC, stopped on the second wrap-up call)

- **FinSMEs REST excerpts** (search API only; no article pages opened) settled the HOLDs:
  - **Causaly keeps its record.** FinSMEs dates its $60M Series B to 2023-07-13 (finsmes.com/2023/07/causaly-raises-60m-in-series-b-funding.html), so criterion 3 is met. The same excerpt calls it "London, UK- and Athens, Greece-based": Athens is an office that hasn't been added yet (a review record should add it).
  - Intenseye's $64M Series B (FinSMEs 2024-02-27) and Traversal's $120M round at a $1B valuation (FinSMEs 2026-11-04) are confirmed.
  - **New records:**
    - **Profound**: NYC; $180M Series D at $1.8B, FinSMEs 2026-09-16.
    - **Reevo**: Santa Clara; $80M, FinSMEs 2025-11-06. The founders David Zhu, Cindy Hao, Clement Fang and Curtis Tan are each labelled "Co-Founder" on reevo.ai/about (read 2026-12-17).
  - Rejected: Slingshot AI (~$30M seed is the only round found), Chef Robotics ($20.6M equity), AKASA and Behavox (no round since 2023), Kayrros, Limbic. Rasa stays a HOLD (last round found is from 2020).
- **a16z/KP leads screened:** Protege (HOLD, no stated total), Poetic (HOLD, scope), Lightfield, Pearl Health, Gensyn, NewLimit (all out). Pearl (dental AI) is already held.
- **Pins to check:** Santa Clara (37.354444, -121.969167) is an English-Wikipedia city-centre value that wasn't re-read this round, like the other pins.
- **Not reached:** the rest of `work/p2.json` and the KP AI rows: Dyno Therapeutics, Deepcell, Viggle, Coactive, Keycard, Relace, Valar Labs, Conway, Toma, Lotus Health AI, Maxima, Roadrunner, Assured, Convoke and Summation. Lotus Health returned no FinSMEs match.
