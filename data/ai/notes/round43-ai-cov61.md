# ai_cov61, wave 41 (2026-12-24, 16:01-16:09 UTC; stopped early on the coordinator's wrap-up order)

## Outcome
- `raw.jsonl`: 3 records (Code Metal, Adaption Labs, Surf AI). `python -I ../check_raw_ai.py raw.jsonl` -> 0 issues.
- `rejected.tsv`: 48 rows (screened from FinSMEs REST titles and excerpts against the AI bar and project decisions).
- Web searches: 0 of 2. No barred hosts, no archives, no keys. Pages parsed in memory; only robots files saved
  (dl/robots, kept by t.py). `work/fin.jsonl` holds FinSMEs REST titles and short excerpts (parsed extract, no raw pages).
- Scripts in `work/`: f.py (wave-40 wrapper over t.get with per-host refusal file `work/refused.txt` checked before every
  request), fin2.py (FinSMEs WP REST paging with `search=funding&after=2026-01-01&before=2026-06-01`), screen.py
  (>= $50M filter, screened against ../known_*.tsv and prior-rejected), g.py and tx.py (page grep and text extracts),
  w.py and w_a.py (record and rejected-row writers).
- Background process: one fin2.py run (PID 2144, pages 19-25). It finished by itself (page 22 was the last, 2026-01-01);
  nothing left running.

## Refusals met
- None. Every host answered 200 (www.finsmes.com REST, codemetal.ai, adaptionlabs.ai, novee.security, www.surf.ai,
  tesseralabs.ai, www.armada.ai, entire.io, www.fieldguide.io, www.axiamatic.com, geocoding.geo.census.gov);
  `work/refused.txt` was never written.
- Robots bar (not a refusal): www.synthbee.ai's robots.txt denies our crawler (t.get returned ROBOTS_DENY); SynthBee
  rejected on that ground, no data used.

## Sources and reliability
- FinSMEs WP REST (titles and excerpts only, 2026-12-24): 22 pages, 2026-01-01 to 2026-05-31 fully paged with
  `search=funding`. Reliable for round size, date and HQ city. Titles not in the "X Raises/Secures/Closes..." form were
  scanned separately (found 9fin, Lunar Energy; Novee, already known).
- Code Metal (codemetal.ai, 2026-12-24): company page names "Peter Morales Co-Founder & CEO" and "Alex Showalter-Bucher
  Co-Founder & SVP of Technology"; privacy policy "Code Metal, Inc. ... located at 201 Washington St, Suite 1700,
  Boston, MA 02108-4414" (Census Public_AR_Current street match 42.358182, -71.057912). $125M Series B at $1.25B
  valuation per FinSMEs REST 2026-02-23. Bar: criterion 3.
- Adaption Labs (adaptionlabs.ai, 2026-12-24): JSON-LD Organization "Adaption", foundingDate 2025, founders Sara Hooker
  (Co-founder and CEO) and Sudip Roy (Co-founder and CTO). San Francisco and the $50M seed from FinSMEs REST
  2026-02-06. City pin from ../known_pins.tsv (San Francisco/CA).
- Surf AI (www.surf.ai/about, 2026-12-24): agentic security operations platform; two on-site Tel Aviv engineering
  postings on the about page (Tel Aviv office). New York HQ and $57M from FinSMEs REST 2026-03-17. Pins from
  ../known_pins.tsv (New York/NY, Tel Aviv/Tel Aviv District).

## Borderline calls for a human
- Adaption Labs: the bar rests on one $50M seed round (criterion 3, "at least USD 50m in total"); funding_usd_bn left
  null because no source states a total. Category model_builder ("adaptive AI that continuously learns"); no address
  found, city pin only.
- Surf AI: AI-native security agents; wave 40 rejected Aikido as security software with AI features, so a human may
  apply the same line here. Founders left empty: the site says "founded by repeat entrepreneurs" but lists executives
  (Yair Grindlinger CEO, Elad Horn CPO, Roie Cohen Duwek CTO) without founder titles.
- Code Metal: the company page also calls Peter Morales "Founder and CEO" in prose; the role labels say "Co-Founder",
  and both co-founders are named, so no "and others". Founded year not found (null).
- Fieldguide (rejected): its about page states "$125M Total funding raised" and names co-founders Jin Chang and Chris
  Szymansky; rejected as audit software that added AI agents, a human may count it AI-native.
- Axiamatic, JuliaHub, Torq (rejected): borderline AI-as-a-layer calls.
- Manifest OS ($60M Series A, NYC, AI-native law firm, FinSMEs REST 2026-04-30) not checked: wave 40 listed a
  "Manifest" lead that ai_cov60 owns; it may be the same firm.

## Not reached
- Tessera Labs ($60M, FinSMEs REST 2026-05-06): tesseralabs.ai/about says "San Jose Office (HQ)" and "AI-powered,
  multi-agent platform" for ERP transformation, but it also calls itself an integrator; founders, founded year and
  scope call not finished.
- Entire ($60M seed at $300M valuation, FinSMEs REST 2026-02-10, "remote-first"): entire.io (now entire.com) is "The Git
  forge for agent-human collaboration"; company page, founders and an HQ city not fetched.
- Armada ($230M Series B, San Francisco, FinSMEs REST 2026-05-19): full-stack edge computing with modular data centres
  (JSON-LD alternateName "Armada SI"/"Armada AI"); scope call (AI infra vs general edge/data-centre) and details not
  finished.
- The other screened May-January rounds under $50M were not looked at; non-AI rows of the screen were not written to
  rejected.tsv (only the AI-flavoured ones).
- Wave-15 leftovers in TASK.md: Netic, Fortell, Monaco, Enter, the a16z names after "Inductive Bio", Letta, Ello,
  Undermind, Scite, Handshake AI, and the Index, Khosla, General Catalyst and Air Street portfolio pages.
