# ai_cov8, wave 21 (2026-12-19, 08:07-08:10 UTC; deadline 08:15)

Output: `raw.jsonl` (2 records: Monaco, Campfire), `rejected.tsv` (6 lines: Hebbia, Rogo, Tennr, Rillet, Juicebox
already in known_ai.tsv; Netic rechecked, still below the bar). Scripts in `work/` (m*.py Monaco, c*.py Campfire,
n.py Netic, w*.py record writers); every fetch went through tools/t.py (robots obeyed). Web searches: 1 of 3 (Monaco
founders, with barred and blocked domains excluded). No barred or blocked hosts fetched; no raw pages kept.
`python ../check_raw_ai.py raw.jsonl`: 0 issues.

## Sources and reliability
- Monaco: home page JSON-LD (Organization "Monaco", description); /company page lists co-founders Sam Blond (CEO),
  Brian Blond, Malay Desai (CTO), Shek Viswanathan (CPO). Its Ashby board (slug monaco, 18 jobs, all on-site San
  Francisco) carries the line "We've raised $85M in our Series B from Founders Fund, Benchmark, and Human Capital"
  (read 2026-12-19). I read that as $85M raised in total through the Series B, which matches outside reports of a
  $50M Benchmark-led Series B (2026-05) after a $35M seed+A (dealroom news feed); funding_usd_bn 0.085. The $50M
  round size and the May 2026 date in funding_note come from the prior wave's notes and search results, not from a
  page I read. GlobeNewswire launch release (2026-02-11) answered 403, so I did not use it. Founded year was not settled
  (aggregators say 2024 or 2025), so null; employees not found. An aggregator's HQ address (353 Sacramento St) was
  not used. Office pin: SF from known_pins.
- Campfire: home page JSON-LD (legalName Campfire Software, Inc.; foundingDate 2023; "AI-native ERP"); home page
  names John Glasgow "CEO & Founder". Ashby board (slug campfire, 42 jobs, names the firm in "About Campfire"): San
  Francisco 26, New York 10, London 4 (on-site), Remote 2. A posting says "We came out of Y Combinator (S'23) and
  raised a $65M Series B led by Accel and Ribbit Capital". No total stated, so funding_usd_bn null.

## Calls for a human
- Monaco total: the firm's phrase "raised $85M in our Series B" could be misread as the round size; outside reports
  say $50M round and "over $85M" total. Check it against an allowed news page if you can.
- Campfire: only John Glasgow is named as founder (other co-founders not read). HQ = San Francisco is taken from
  its biggest posting city, not from an address. Its total funding is not shown (the Series A + B add up to about
  $100M, but rounds are not added).
- Campfire scope: an AI-native accounting ERP. Rillet, a close peer, is already in known_ai, so I kept it in ai.

## Not reached
- Founders Fund lead Enter; EloElo Group; a16z names after "Inductive Bio"; Letta, Ello, Undermind, Scite, Handshake AI;
  Index, Khosla, General Catalyst and Air Street portfolio pages; DualEntry, Unify, Rox (from held.py list); Mytra
  and Clay; Monaco and Campfire employee counts.
