# ai_cov62, wave 42 (2026-12-25, 04:24-04:32 UTC; stopped early on the coordinator's wrap-up order)

## Outcome
- `raw.jsonl`: 9 records (Flagler Health, 8090, Partly, TJM Labs, Federato, PermitFlow, Numeric, OnCorps AI, UnifyApps).
  `python -I ../check_raw_ai.py raw.jsonl` -> 0 issues.
- `rejected.tsv`: 25 rows (wave-41 leftovers settled as out, Q4-2025 FinSMEs names that miss the bar, already-known names).
- Web searches: 2 of 2 (&Truth and Enigma, to find founders/HQ; neither record written because no own website was confirmed
  before the wrap-up order). Results pointed at barred hosts too (TechCrunch, Calcalist, teamblind); nothing taken from them.
- Background process: one FinSMEs REST fetch (PID 2206), finished on its own before wrap-up.
- Only robots files saved (dl/robots); pages parsed in memory. `work/fin.jsonl` holds FinSMEs REST titles/excerpts for
  2025-10-01 to 2025-12-31 (1,200 posts; WP search=AI matches nearly every funding post because "raised" contains "ai").
  Scripts in `work/`: f.py (refusal memory checked before every request), probe.py, g.py, g2.py, art.py, jb.py
  (job-board counts), fin2.py, screen2.py, w1.py, w2.py (writers).

## Refusals met
- None by HTTP status (no 403/429/430/bot check/empty 202; work/refused.txt is empty).
- poetic.ai: robots.txt bars us (ROBOTS_DENY) -> not fetched beyond robots.

## Sources and reliability
- FinSMEs WP REST (titles/excerpts only): round size, date, HQ city. Each record cites a per-firm REST search URL.
- Own sites, read 2026-12-25: flagler.com JSON-LD (foundingDate 2023, New York) and /about (co-founders Albert Katz,
  Leon Anijar, Will Hu); 8090.ai/company (Chamath Palihapitiya co-founder & CEO, Sina Sojoodi co-founder & CTO);
  partly.com/us/about (offices Austin, San Francisco, London, Christchurch, Auckland; "220+" staff left null as a floor);
  tjmlabs.com/about-us (Jonathan Adly Founder & CEO, "June 2024 TJM Labs Founded", "155 people ... 155 Team members",
  "backed by $100M raised"); federato.ai/about (co-founders Will Ross, William Steenbergen, met at Stanford in 2020);
  permitflow.com/about-us ("founded in 2021"); numeric.io/about (co-founders Parker Gilbert, Anthony Alvernaz;
  SF/NYC/LDN); oncorps.ai/about/company (Bob Suh, Founder and Chairman); unifyapps.com/about-us (nine people titled
  co-founder).
- Job boards (API): Ashby numeric (16 San Francisco, 8 New York, 1 London on-site), Ashby permitflow (18 New York City,
  flagged remote), Greenhouse federato (all remote, so no office added).
- Wikipedia Wilmington,_Delaware for the city pin (39.74583, -75.54667). Other pins from ../known_pins.tsv.
- Pulse 2.0 articles (read, not used in records): &Truth founded early 2026, PBC, US HQ Palo Alto, international HQ
  Singapore; Enigma founded by Jonathan Jacobi and Gal Niv, robots.online demo.

## Borderline calls for a human
- TJM Labs: HQ Wilmington, DE comes only from FinSMEs; the firm says it is remote-first, and Wilmington may be a
  registration address. City pin only. funding_usd_bn 0.1 from the firm's own "$100M raised" (a stated total).
- 8090: named "8090" (its own site's name) with aliases 8090 Labs / 8090 Solutions; HQ Menlo Park from FinSMEs only.
- Partly: HQ Austin from FinSMEs (the firm began in New Zealand); founders and founding year not found.
- UnifyApps (confidence low): integration platform pitched as an "enterprise operating system for AI"; a human may read it
  as software that added AI. Founders list is the nine people the about page titles co-founder.
- Federato, PermitFlow, Numeric, OnCorps AI: vertical software that calls itself AI-native (insurance underwriting,
  permitting, accounting close, fund operations); kept as applied_ai, a human may drop them as with Skan AI.
- Rejected but arguable: Candid Health (RCM billing), Aily Labs (decision intelligence = analytics; Munich HQ per its
  register, FinSMEs says NYC), Linq, Quantifind, Armada (edge data-centre hardware).
- Leads for other datasets: Empower Semiconductor (semi, $140M D, 2025-10-01), Amperesand (power for AI data centres),
  Armada (edge/defence compute).

## Not reached
- &Truth ($70M seed, Palo Alto + Singapore, founded 2026): own website not confirmed (andtruth.ai / andtruth.com not tried).
- Enigma ($71M seed, SF physical AI, founders Jonathan Jacobi, Gal Niv): own website not confirmed (robots.online not tried).
- Hypha (hypha.ai answered 200 but no matching text; may be another firm), Pulley (same-name trap with pulley.com),
  Manifest (Harbor Hub), Aries Global, Tessera Labs, Entire (entire.io answered 200, no text parsed): unsettled.
- Wave-15 leftovers in TASK.md (Netic, Fortell, Monaco, Enter, a16z names after "Inductive Bio", Letta, Ello, Undermind,
  Scite, Handshake AI, Index/Khosla/General Catalyst/Air Street portfolio pages).
- Q4-2025 FinSMEs screen covered only rounds of $50M+ whose titles match "Raises/Secures/..."; Arbiter ($52M care
  orchestration) not checked.
