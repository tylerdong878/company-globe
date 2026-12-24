# ai_cov59, wave 40 (2026-12-23, 07:56-08:05 UTC; stopped early on the coordinator's wrap-up order)

## Outcome
- `raw.jsonl`: 4 records (Polyphron, Elucid, Zipher, Spines). `python -I ../check_raw_ai.py raw.jsonl` -> 0 issues.
- `rejected.tsv`: 27 rows (screened from FinSMEs REST titles/excerpts against the AI bar and project decisions).
- Web searches: 0 of 2. No barred hosts, no archives, no keys. Pages parsed in memory; only robots files saved
  (dl/robots). `work/fin.jsonl` holds FinSMEs REST titles + short excerpts (parsed extract, not raw pages).
- Scripts in `work/`: f.py (wrapper over t.get with a persistent per-host refusal file `work/refused.txt` checked before
  every request, plus a barred-host list), fin.py (FinSMEs WP REST paging), screen.py (amount >= $50M filter, screened
  against ../known_*.tsv names/aliases and prior-rejected files), g.py (multi-URL grep), w1.py (record writer).

## Refusals met
- None. Every request (finsmes.com REST, polyphron.com, elucid.com, spines.com, zipher.ai, geocoding.geo.census.gov)
  answered 200; `work/refused.txt` is empty.
- A second FinSMEs paging run (pages 13-45, to reach Jan-Oct 2026) was started in the background and stopped by its
  task id on the wrap-up order; any lines it appended to work/fin.jsonl were not screened.

## Sources and reliability
- FinSMEs WP REST (`/wp-json/wp/v2/posts?search=AI&after=2026-01-01`, titles and excerpts only, 2026-12-23): first 1,200
  hits cover only 2026-10-21 to 2026-12-22. Reliable for round size/date/HQ city; article pages not opened (barred).
- Polyphron (polyphron.com, 2026-12-23): news post 2026-12-16 "$82M Series A led by Oak HC/FT ... bringing our total
  funding to $101m"; privacy policy "Polyphron, Inc is headquartered in 231 Clermont Ave, Brooklyn, NY 11205" (Census
  street match). Bar: criterion 3.
- Elucid (elucid.com, 2026-12-23): JSON-LD address 399 Boylston Street, Suite 400, Boston, MA 02116 (Census match);
  products PlaqueIQ and FFR-IQ (FDA 510(k) K262015 cited on the home page). $80M Series D per FinSMEs REST 2026-12-15.
  Bar: criterion 3.
- Zipher (zipher.ai/about, 2026-12-23): "Founded in 2024, Zipher is headquartered in New York with offices in Tel
  Aviv"; "Dan Coster CEO and Co-Founder", "Ben Ephraim CTO and Co-Founder". $53M across seed and Series A per FinSMEs
  REST 2026-11-24. City pins from ../known_pins.tsv (New York/NY, Tel Aviv/Tel Aviv District).
- Spines (spines.com, 2026-12-23): contact page "1500 Gateway Blvd STE 220 Boynton Beach, FL 33426" (Census2020
  benchmark street-range match; default and ACS2026 missed); about page names Yehuda Niv (Founder & CEO), Lev David,
  Nir Kenner, Niv Ovdat (Co-Founders); "We use AI to empower authors". $64M per FinSMEs REST 2026-11-09.

## Borderline calls for a human
- Spines: a publishing-services platform ("team of editors, designers") that FinSMEs calls an "agentic AI publishing
  platform"; included as applied_ai, a human may judge it AI-as-a-layer. Founded year and headcount on its about page
  are JS counters (render as 0), so left null.
- Zipher: category set to ai_infra (agents that run enterprise data workloads); could be read as applied_ai.
  funding_usd_bn left null because "$53M across its Seed and Series A" is not worded as a total.
- Elucid: alias "Elucid Bioimaging" comes from its own sameAs YouTube handle (@elucidbioimaging). Founders and founded
  not on its site (leadership only), left empty. funding_usd_bn null (no stated total).
- Polyphron: founders left empty; the site calls CEO Matt Osman a "2x exited AI founder" but never a Polyphron founder.
  Office pinned as city "New York" with the Brooklyn street address.
- Aikido Security ($370M, Ghent) rejected as security software with AI features; a human may count it AI-native.
- Amca ($960M Series C) may be an aero-dataset lead.

## Not reached
- FinSMEs 2026 posts before 2026-10-21 (REST pages 13+), so Jan-Oct 2026 rounds are unscreened.
- Unchecked 2026 candidates from the screen: &Truth ($70M seed, provably safe code, Palo Alto), Linq ($90M, infra for
  AI agents, SF), Pulley ($64M, AI permitting, SF; same-name trap with the cap-table firm at pulley.com), NexGen Cloud
  (GPU cloud, London; the $106M is a term loan), Aries Global ($500M, London, unclear business), AIVC ($112M, NYC,
  company builder), Manifest ($60M seed, SF).
- Cyngn's firm-stated headcount; TigerBot skipped as instructed.
- Wave-15 leftovers in TASK.md: Netic, Fortell, Monaco, Enter, the a16z names after "Inductive Bio", Letta, Ello,
  Undermind, Scite, Handshake AI, and the Index, Khosla, General Catalyst and Air Street portfolio pages.
