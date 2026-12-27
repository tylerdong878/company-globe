# ai_cov60, wave 41 (2026-12-24, 16:01-16:09 UTC; stopped early on the coordinator's wrap-up order)

## Outcome
- `raw.jsonl`: 8 records (Forus, Alice, Skan AI, Capacity, Omilia, InstaLILY, Gradial, Flourish).
  `python -I ../check_raw_ai.py raw.jsonl` -> 0 issues.
- `rejected.tsv`: 64 rows (FinSMEs-screened names that miss the AI bar or the project decisions, plus refusals).
- Web searches: 1 of 2 (Flourish's round, to find its founders/site). No barred hosts, no archives, no keys.
- Pages were parsed in memory; only robots files were saved (dl/robots). `work/fin.jsonl` holds FinSMEs REST titles and
  short excerpts for 2026-06-01 to 2026-08-11 (1,300 posts, search=AI); Aug 11 - Oct 20 came from wave 40's file
  (`work/prior_fin.jsonl`). Scripts in `work/`: f.py (refusal memory in work/refused.txt, checked before every request;
  bot-check test now only flags short pages), fin2.py (REST paging with after/before), screen2.py, g.py, geo.py
  (Census), wlib.py and w_*.py (writers).

## Refusals met
- www.superluminalrx.com: HTTP 403 on the homepage (Superluminal Medicines) -> no further contact.
- www.trase.ai: HTTP 429 on the homepage (Trase) -> no further contact.
- go.ai and www.collate.com: robots.txt bars us (not fetched beyond robots).
- en.wikipedia.org was briefly logged as a refusal by the old bot-check regex (a full 200 article that mentions
  "captcha" in a script); per the wave-41 rule that is not a refusal, so it was removed from the list and the test fixed.

## Sources and reliability
- FinSMEs WP REST (titles/excerpts only): reliable for round size, date and HQ city; article pages not opened.
- Firms' own sites (2026-12-24): Forus privacy policy (73 Spring St., #3A, New York 10012) and /company ("based in New
  York ... SoHo"); Skan AI about page (timeline from 2018, founders Avinash Misra and Manish Garg, $14M A 2021, $40M B
  2022) and privacy policy (101 Jefferson Dr, Menlo Park); Capacity about page ("Founded in 2017 by David Karandish and
  Chris Sims ... headquartered in St. Louis") and privacy policy (6665 Delmar Blvd., Suite 300, St. Louis 63130);
  Omilia company and contact pages (founded 2002, Dimitris Vassos "CEO & Co-Founder", HQ Larnaca, delivery centre
  Marousi); InstaLILY JSON-LD (foundingDate 2023), /about (NY, SF, London addresses) and /team (Amit Shah Founder & CEO,
  Sumantro Das Co-Founder & COO); Alice careers page (postings in Ramat Gan, London x3, New York).
- Wikipedia: Alice_(company) infobox (founded 2018, four founders, HQ New York City; "250+" employees left null as a
  floor); Larnaca article for its city pin.
- Census geocoder street matches: 73 Spring St, 455 Broadway (NY), 101 Jefferson Dr (Menlo Park), 6665 Delmar Blvd.
  365 Toni Stone Crossing, San Francisco missed on all three benchmarks -> city pin with the address kept.
- Pulse 2.0 article 2026-06-06 (via the one web search): Flourish founders Rob Williams and Thomas Reardon, $500M at a
  reported $2.5B valuation.

## Borderline calls for a human
- Alice (formerly ActiveFence): Wikipedia lists its industry as cybersecurity; included as ai_infra because it now sells
  red-teaming and guardrails for generative AI (peers HiddenLayer, Noma, Gray Swan are in known_ai). Its older
  trust-and-safety work for user-generated content is still part of the business.
- Skan AI: process intelligence built on computer vision; included as applied_ai, a human may read it as analytics with
  an AI layer. FinSMEs says San Jose; its own privacy policy says Menlo Park (used). Founded 2018 from its timeline's
  first entry ("2018 Two childhood friends ... second-time founders").
- Capacity: founded 2017 as an AI support platform, treated as AI-native; the Delmar Blvd address geocodes in ZIP 63130
  (University City area) though the firm calls it St. Louis.
- Forus: AI prior-authorization and medication-access network; founders and founding year not on its site.
- Flourish: no website could be confirmed (flourish.ai is a "coming soon" page with no company detail; other Flourish
  domains are different firms), so `website` is null; HQ New York from FinSMEs only; no product yet (criterion 3).
  The $500M is the round, not a stated total, so funding_usd_bn is null.
- Gradial: thin record (Seattle city pin from FinSMEs; no founders, address or founding year found on its site).
- Omilia: founders end with "and others" because the site calls Vassos a co-founder without naming the rest. Larnaca
  street address kept with a city pin (no allowed Cypriot geocoder).
- InstaLILY: JSON-LD gives 101-250 employees (a range, so employees null). Toronto is "coming soon", left out.
- Leads for other datasets: Cathedral (AI cyber-warfare, defence), Mueon (semiconductor), EquiLibre Technologies (quant).

## Not reached
- Not written though probably in scope (homepages fetched 200 at the stop, not parsed): Quantifind, Candid Health,
  8090 Labs (8090.ai), TJM Labs (tjmlabs.com), Linq (linqapp.com; scope question in rejected.tsv).
- Unchecked FinSMEs candidates from this slice: Enigma ($71M seed, physical AI, SF), Poetic ($50M, fka Forge), Flagler
  Health ($50M, MSK AI), Partly ($50M, automotive parts foundation models), Hypha ($50M seed), Xellar Biosystems
  ($50M), Collate-like doc AI firms, Cathedral.
- Wave-40 leftovers still unchecked: &Truth ($70M seed), Pulley ($64M; same-name trap with pulley.com), Aries Global
  ($500M, London, unclear business), AIVC ($112M, company builder: likely out), Manifest ($60M seed, Harbor Hub).
- FinSMEs REST only searched with search=AI; rounds whose title/excerpt lack "AI" are not covered.
- Wave-15 leftovers in TASK.md (Netic, Fortell, Monaco, Enter, a16z names after "Inductive Bio", Letta, Ello,
  Undermind, Scite, Handshake AI, Index/Khosla/General Catalyst/Air Street portfolio pages).
