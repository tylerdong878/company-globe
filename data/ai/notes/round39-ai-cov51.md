# ai_cov51, wave 37 (2026-12-22; 12:03-12:15 UTC, wrapped up early on the coordinator's request)

## Outcome
- `raw.jsonl`: 1 record (Smartex). `python -I ../check_raw_ai.py raw.jsonl` -> 0 issues.
- `rejected.tsv`: 43 lines plus header.
- Web searches: 1 of 3 (December 2026 AI rounds led by Kleiner Perkins, Index or Sequoia). Every name it gave was already in
  known_*.tsv or rejected earlier (Brain Co., Conduct, Ceres, LiteLLM, Tacit Labs). Astrocade is robots-barred. Petual
  ($25M) is below the bar.
- Raw portfolio downloads in `dl/pf/` deleted; `dl/robots/` holds only robots files. Scripts in `work/`: fpf.py (fetch
  pages), cand.py (portfolio parser that flags names against known_*.tsv, prior outputs and every sibling folder's raw and
  rejected files), vcp.py (VC company-page probe), chk.py (Lightspeed recent fundings and Sequoia partnering posts),
  p2.py and kw.py (site probes copied from wave 35). cand.tsv is the full candidate list with KNOWN/DONE/NEW flags.

## Sources and reliability
- Sequoia: sequoiacap.com/our-companies is Framer and serves only about 24 spotlight cards. sitemap.xml lists 441
  /companies/<slug> pages (220 not in our data or done) and about 120 "partnering-with-" posts. Company pages give a
  one-line description and the site link. Partnering posts give the round stage and sometimes the amount. Reliable.
- Index Ventures: indexventures.com/companies is server-rendered with data-sectors tags. 88 tagged aiml, 9 new plus
  Venice, which is not AI-native (rejected before). Company pages give a description and the site link.
- Lightspeed: lsvp.com/portfolio answers 404. lsvp.com/companies holds embedded JSON for every company (name, website,
  year, sector, founders, status). That gives 687 entries: 128 known, 128 done, 431 new. The new ones are mostly
  non-AI, older or acquired. lsvp.com/funding lists recent rounds; all 17 were already known or done.
- Kleiner Perkins: kleinerperkins.com/partnerships puts JSON in each row's data-column (sector, stage, since). 158
  AI-tagged rows; the new ones are mostly acquired (Alif, Fauna, Q, Bun, Moveworks) or not AI-native.
- Smartex: its own homepage JSON-LD (read 2026-12-22) gives foundingDate 2018, numberOfEmployees 70, the founders
  (Gilberto Loureiro, Antonio Rocha, Paulo Ribeiro) and the products Inspect Raw, Inspect Finished and IQ. /contact
  says "Headquartered in Porto, Portugal". Porto pin from known_pins.tsv (region Porto District).
- Bug fixed during the run: cand.py first loaded known_pins.tsv as company names, so city names (e.g. Sterling)
  showed as known. After the fix, only Sterling Labs ($30M seed, below the bar) and Venice changed status.

## Borderline calls for a human
- Smartex: AI-native call. Its core product is machine-vision defect detection for fabric ("AI trained on 50 billion
  images of real fabric"), filed applied_ai. It could instead count as an inspection-hardware firm with AI. Employees 70
  come from the firm's JSON-LD; funding is null (no stated total).
- Index's "Intelligence" (intelligence.ai, Design Arena) is listed on Index under the slug arcada.

## Blocked or stayed away
- robots.txt bars us: luel.ai, finaloop.com, 1autechnologies.com. gotelescope.ai's robots.txt gave no answer and
  usetola.com's answered 503, so I stayed away from both. originhq.com /about answers 403 (not retried).
- greylock and accel are robots-barred (per TASK); not fetched.

## Not reached
- The second and third web searches (Index-led and Lightspeed-led AI rounds in Oct-Dec 2026, to catch firms not yet on
  the portfolio pages).
- Re-checking firms rejected earlier for "bar not shown" that may now meet it: Eightfold, Aquant, Otter, Iambic
  Therapeutics (now public; needs a firm-stated headcount), Doctronic, Composio, TollBit, Tana, Paid, Valkai (Sequoia led
  seed and Series A; amounts not read), Rangeview and NUVACORE (Series A; amounts not read).
- Index portfolio names outside the aiml tag: my parser found none new, but the regex was not double-checked.
- Lightspeed older private names that might be AI-native (Mandl, RiverPool, Lunchclub) were not probed.
