# ai_cov25, wave 29 (2026-12-20, 07:49-07:53 UTC)

Output: `raw.jsonl` (1 record: Blue River Technology), `rejected.tsv` (16 lines plus header).
`python -I ../check_raw_ai.py raw.jsonl` -> 0 issues. Scripts in `work/` (a.py page fact extracts, d.py portfolio
external-domain diff against ../known_*.tsv -> work/cands.txt; both copied from prior-tools/wave28-work with the tools
path changed). Web searches: 0 of 4. No barred hosts; no raw pages kept (only robots files in dl/robots).

## Sources and reliability
- Air Street leads: home pages (and /about where it exists) of kradle.ai, lato.com (latolabs.io redirects there),
  macrodata.co, polarmist.ai, tachyonindustrial.com, perceptic.com, patinasystems.com, delfa.ai, onodrim.com, ndea.com
  (all read 2026-12-20): none states a funding total, headcount or Epoch model; all rejected as bar not confirmed.
  fern-labs.ai and cellvoyant.com robots.txt gave no answer: stayed away.
- Khosla: /category/fintech and /category/sustainability gave external links (diffed in work/cands.txt);
  /category/consumer, health, healthcare, consumer-tech, ai and bio all return 404.
- bluerivertechnology.com home (2026-12-20): "As a proud subsidiary of John Deere ... computer vision"; flagship
  "See & Spray ... uses computer vision and machine learning". /careers/open-positions/: Santa Clara, CA on-site
  postings (Mechatronics Engineer, Principal RL Engineer E2E Autonomy, others) -> Santa Clara office.
  en.wikipedia.org/wiki/Blue_River_Technology returns 404.
- terraai.com home: "We've raised $20M from Khosla Ventures and BHP Ventures" (Series A) -> below bar.
- glydways.com home: "Glydways Raises Oversubscribed $170M Series C ... April 14, 2026" (news link on its own site).

## Borderline calls for a human
- Blue River Technology: included as a `division` of Deere & Company under bar criterion 4 (a distinct, named AI unit
  of a large company that still operates as its own brand). HQ set to Santa Clara from careers postings only (the
  site does not say "headquarters"); city pin from known_pins (CA row), no street address. Founded, founders,
  employees left empty: the pages read do not state them (Wikipedia has no page under that title). If a human
  prefers subsidiaries of non-AI parents to be left out, drop it.
- Glydways (Khosla sustainability): its $170M Series C (2026-04) meets criterion 3, but glydways.com home and /about
  describe an autonomous transit system without mentioning AI or machine learning, so it was rejected; a human may
  judge its autonomous pods to be embodied_ai.

## Not reached
- Glydways was rejected (see Borderline): HQ/offices not checked.
- Other Khosla sustainability/fintech names in work/cands.txt not probed (enzymit.com home gave no bar facts; not
  rejected yet). Khosla consumer and health portfolios: no working category URL found.
- Index Ventures and General Catalyst portfolios (JS-built pages; need another route).
- gr.inc, jackandjill.ai, samaya.ai not re-probed (rejected before). EloElo and Handshake AI still human calls.
