# ai_cov6, wave 19 (2026-12-19, 07:48-07:53 UTC; deadline moved from 08:14 to 07:57)

Output: `raw.jsonl` (1 record: TwelveLabs), `rejected.tsv` (7 lines). Script `work/s1.py` (firm home pages via t.get: JSON-LD +
keyword lines; robots and per-host delay obeyed). Web searches used: 3 of 4 (Netic funding, Monaco funding, TwelveLabs funding), with
barred/blocked domains excluded. No barred or blocked hosts fetched; no raw pages saved.

## Sources and reliability
- Firm home pages (netic.ai, monaco.com, fortell.com, letta.com, ello.com, undermind.ai): all 200, robots allowed;
  none states a funding total or headcount.
- Netic: several news items (techfundingnews.com, aibusinessweekly.net) agree on $23M Series B 2025-11 and ~$43M total.
- Monaco: GlobeNewswire release 2026-02-11 (firm's own) gives $35M total. One aggregator-style profile claimed a
  $50M Series B in 2026-05 (Benchmark) bringing total above $85M; unconfirmed, so not used.

## Calls for a human
- TwelveLabs (new record): found by a held-name sweep; earlier rejected only as "out of segment, hand to a US agent"
  (data/ai/rejected/apac_americas.tsv) and never added. Facts from the firm: JSON-LD (founded 2021, HQ 55 Green Street
  SF), careers page office list (SF, Seoul, New York, London, Pangyo/Seongnam), Series B blog 2026-07-01 ($100M; Jae
  Lee "CEO and Co-founder"). funding_usd_bn left null: totals in coverage disagree (~$150M, ~$167M, $207M+); the $50M
  Series A in 2024 is from techfundingnews.com. Other co-founders not read, hence "and others". City pins from
  known_pins.tsv (region-matched; Seoul row has an empty region, used with region null); street addresses kept in
  `address`, not geocoded (no time). Employees not read.
- Monaco may now clear USD 50m if the reported 2026-05 Series B is real; check solid news.
- Fortell (AI hearing aids, NYC; clinics Boston, Greenwich, New York, Palm Beach Gardens) and Ello (AI reading tutor)
  were not checked against news for funding totals.

## Not reached
- Handshake AI scope; the a16z names after "Inductive Bio" (no list file present); Index, Khosla, General Catalyst
  and Air Street portfolio pages; follow-up of other unheld names from the sweep (work/held.py output), e.g. Browserbase, Listen Labs, Mytra, Clay, Basis; several (Distyl, Replit, Cursor, Character.AI, Speechmatics, Graphite) were already rejected in data/ai/rejected/.
