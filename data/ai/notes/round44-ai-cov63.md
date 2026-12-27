# ai_cov63, wave 42 (2026-12-25, 04:24-04:32 UTC; stopped early on the coordinator's wrap-up order)

## Outcome
- `raw.jsonl`: 6 records (Airia, Motion, PassiveLogic, Valence, Eve Legal, Augment Technologies).
  `python -I ../check_raw_ai.py raw.jsonl` -> 0 issues.
- `rejected.tsv`: 26 rows (header plus 26), AI-flavoured rounds of $50M+ screened from FinSMEs REST titles and excerpts.
- Web searches: 1 of 2 (5C Group scope). No barred hosts, no archives, no keys. Pages parsed in memory; only robots
  files saved (dl/robots, kept by t.py). `work/fin.jsonl` holds FinSMEs REST titles and short excerpts for
  2025-07-01 to 2025-09-30 (1,229 posts, `search=funding`, 13 pages, fully paged).
- Scripts in `work/` (copied from wave 41): f.py (fetch wrapper with per-host refusal file `work/refused.txt`, checked
  before every request), fin2.py (dates changed to my slice), screen.py, screen_k.py (lists rounds the screen marked
  known), g.py, tx.py, ld.py (JSON-LD Organization fields), w.py, w1-w4.py (writers).
- No background processes were started.

## Refusals met
- www.blinkops.com: HTTP 403 (home page). BlinkOps rejected, no data used.
- www.celestial.ai redirected to www.marvell.com/ai.html, which answered HTTP 403. Celestial AI rejected (now Marvell).
- False positive fixed: f.py's bot-check regex flagged en.wikipedia.org on a plain 404 (/wiki/PassiveLogic does not
  exist). I removed it from refused.txt and changed f.py to skip the regex on 404s and on full pages (20 KB or more).
  No other Wikipedia request was made.

## Sources and reliability
- FinSMEs WP REST (titles and excerpts, 2026-12-25): reliable for round size, date and HQ city.
- Airia (airia.com/about, 2026-12-25): JSON-LD legalName "Airia LLC"; "Connect with us" lists Atlanta, Miami, London,
  Sofia, Bangalore, Melbourne, Singapore. Atlanta HQ and $100M from FinSMEs 2025-09-17. City pins from ../known_pins.tsv.
- Motion (usemotion.com/about): "a rapidly-growing YC startup ... uses artificial intelligence to plan your day";
  $60M across Series B/C/C2 at $550M from FinSMEs 2025-09-09. Founders from ycombinator.com/companies/motion.
- PassiveLogic (passivelogic.com/footer/contact-us): HQ 6510 Millrock Drive, Suite 350, Salt Lake City, UT 84121
  (Census Public_AR_Current street match 40.634354, -111.801887); Amsterdam (Strawinskylaan 4117) and New Delhi
  (DLF Tower B, Jasola Vihar) offices on city pins (no allowed Dutch or Indian geocoder). $74M Series C, FinSMEs 2025-09-17.
- Valence (valence.co/about): JSON-LD founder "Parker Mitchell, Founder & CEO"; NYC and $50M Series B from FinSMEs 2025-09-26.
- Eve Legal (eve.legal, eve.legal/company): JSON-LD name "Eve Legal", foundingDate 2023, alternateNames incl. EveOS.
  $103M Series B at $1B+ from FinSMEs 2025-09-30, which places it in San Francisco.
- Augment Technologies (goaugment.com, /about): JSON-LD "Augment Technologies, Inc."; home page states "$210M Total
  funding raised"; flagship product Augie. San Francisco and the $85M Series A from FinSMEs 2025-09-05.
- 5C Group: web search (Osler, Lexpert, The Logic, Mila) shows the $835M funds a Columbus, Ohio data-centre campus;
  5C is Hypertec's data-centre arm -> general data-centre developer, rejected.

## Borderline calls for a human
- Motion: ycombinator.com/companies/motion now shows "Wonderly" (Founded 2025, Winter 2020 batch, team size 75,
  "Funded by Motion's $20M/year in free cashflow and $60M+ raised"). The founders listed there (Harry Qi "Founder",
  Omid Rooholfada "Co-Founder", Ethan Yu "Founder/COO") are described as founding Motion, so I used them; employees left
  null because the YC team size now belongs to the Wonderly entry. Please confirm the founder list.
- PassiveLogic: scope call. Building-autonomy platform built on its own physics-based world models, plus connected
  hardware; written as applied_ai, but a human may see it as building automation with AI (project decision).
  Founders and founded year not found on its site (null/empty).
- Valence: began as a team-development platform; its product is now Nadia, an AI coach. Written as applied_ai;
  a human may treat it as software that added AI. Founded year not found.
- Eve Legal: JSON-LD gives "foundingLocation" 71 East 3rd Avenue, San Mateo, CA 94401 (Census match 37.563947,
  -122.324751), but that is a founding place, not a stated current office, so the record uses a San Francisco city pin
  per FinSMEs. Employees given only as a range (100-250) -> null. Founders not found (empty).
- Augment Technologies: named so because known_ai.tsv has Augment Code with alias "Augment Inc."; the screen marked
  this logistics firm "known" by that alias collision. The about page says "160+ talented builders" (a floor -> null)
  and has a founding story "By Harish Abbott, CEO" without a founder title, so founders are empty.
- Eve was also hidden by an alias collision (Eve Air Mobility's alias "Eve"). Other "known" hits in the screen were
  checked by hand against known_*.tsv and are true matches.
- Rejected but arguable: Omnea (says it is "the agentic operating system for procurement", $75M raised per its own
  page), Saphyre, RealSense, Gupshup, Attio.
- Armada ($131M, FinSMEs 2025-07-24) skipped: it is a wave-41 candidate that ai_cov62 owns.

## Not reached
- I wrote no records for rounds under $50M. AI firms there could still qualify on criterion 2 (50+ staff stated by the
  firm or its YC profile) or on a stated total of $50M or more. Examples I saw: Atolio, Cline, Fiveonefour, Vultron,
  Sundial, Anything, Runloop.
- I did not scan posts whose titles do not follow the "X Raises/Secures/Closes ..." form ("Extends", "Exceeds",
  "Valued at"). Shop Circle and Figure turned up this way and were handled; I did not look for others.
- The non-AI rounds in the screen were not written to rejected.tsv (only the AI-flavoured ones).
- Still open from TASK.md (wave 15): Netic, Fortell, Monaco, Enter, the a16z names after "Inductive Bio", Letta,
  Ello, Undermind, Scite, Handshake AI, and the Index, Khosla, General Catalyst and Air Street portfolio pages.
- Still open from wave 41: Tessera Labs, Entire (these belong to ai_cov62's wave-41 candidate list).
