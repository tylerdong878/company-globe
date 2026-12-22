# ai_cov20, wave 26 (2026-12-20, 03:19-03:25 UTC)

Output: `raw.jsonl` (3 records: Mintlify, Ambient.ai, Protege), `rejected.tsv` (14 lines plus header). `python -I ../check_raw_ai.py
raw.jsonl` -> 0 issues. Scripts in `work/` (a-h.py = robots-aware page fetch through tools/t.py + regex extracts, Ashby/
Greenhouse board reads; w*.py = record writers). Web searches: 4 of 4 (Mintlify Series B, Ambient.ai funding, V7 funding,
General Reasoning funding). No barred hosts used; no raw pages kept.

## Sources and reliability
- mintlify.com/blog/series-b (firm, 2026-04-14): "$45M Series B ... bringing our total funding to $67M"; "fully in-person in
  San Francisco". gunder.com (deal counsel) confirms $67M total. Good.
- securityinfowatch.com (2026-10, Allegion-led Series C): Ambient "Based in Redwood City, California", "Founded in 2017 by CEO
  Shikhar Shrestha and Chief Technology Officer Vikesh Khanna", "takes our total funding past $100 million". ambient.ai footer
  gives a Redwood City suite and a Bengaluru office (IndiQube Aura). Good.
- withprotege.ai news pages (firm, 2026-01-08): "$30M ... brings total funding to $65 million since the company's founding in
  2024"; founders named in the Series A release; footer address 169 Madison Ave STE 38206, New York. Good.
- Ashby boards: netic (still states $43M total), monaco ("We've raised $85M in our Series B"), fortell, letta, protege.

## Borderline calls for a human
- Mintlify: documentation platform repositioned as "knowledge infrastructure for AI" (Autopilot self-updating docs, docs read
  by agents). Written as applied_ai; check against the "software companies that added AI features" exclusion. Founders: only
  Han Wang is named (as co-founder) on the source, so ["Han Wang", "and others"]; founding year not sourced.
- Ambient.ai: funding_usd_bn null because the source says only "past $100 million"; the note carries that wording. Bengaluru
  office comes from the site footer only (no board). Also note the unrelated crypto "Ambient" ($74M, 2025) in search results.
- Protege: total $65M stated by the firm; HQ suite number "STE 38206" looks like a virtual mailbox; pinned at city level.
  Board is mostly remote (22 remote, 1 NYC), so no other offices added.
- Monaco: already merged earlier (prior-output), so not rewritten; its Ashby text now says "We've raised $85M in our Series
  B" (could feed a review update of funding).

## Not reached
- Founders Fund lead Enter is already in known_ai.tsv (skipped). Ello, Scite, EloElo Group, Handshake AI (prior human call).
- a16z names after "Inductive Bio" not probed: Jarvie AI, Keycard, Larridin, Lightfield, Longeye, Mirelo AI, Oboe, Phota
  Labs, PilotGPT, Preference Model, Pug.AI, QuiverAI, Raspberry AI, Relace, Rollup AI, Salt AI, Shizuku AI, Sloyd,
  Supersonik, Tacit Labs, Telepatia AI, Tenex AI, WaveForms AI, XDOF. Probed and rejected (bar not confirmed): Prepared,
  Zencoder, Udio, Viggle, Runloop, Vals AI, Kaedim.
- Index, Khosla, General Catalyst and Air Street portfolio pages: not started.
