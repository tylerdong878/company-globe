# ai_cov21, wave 27 (2026-12-20, 03:34-03:38 UTC)

Output: `raw.jsonl` (2 records: TENEX.AI, Lightfield), `rejected.tsv` (18 lines plus header). `python -I ../check_raw_ai.py
raw.jsonl` -> 0 issues. Scripts in `work/` (a.py/b.py = robots-aware page fetch through tools/t.py + regex extracts and Ashby
board summaries; c.py/d.py = targeted reads; e.py = bulk Ashby probe; w.py = record writer). Web searches: 0 of 4. No barred
hosts used; no raw pages kept.

## Sources and reliability
- tenex.ai/news/series-b (firm press release, 2026-03-31): "$250M Series B round led by Crosspoint Capital Partners";
  "headquartered in Sarasota, FL with offices in Overland Park, San Jose, and Phoenix". tenex.ai/company names Eric Foster
  (Founder & CEO) and co-founders Ryan Shreve, Venkata Koppaka, Edwin Solis. Good.
- lightfield.com/blog/our-series-a (firm, Keith Peiris, 2026-09-09): "$47M Series A led by Andreessen Horowitz"; Lightfield's
  Ashby board: "We've raised more than $70M from Andreessen Horowitz, Coatue, Maverick Ventures, and Greylock", all 12 roles
  "HQ: San Francisco"; a posting names "Ves Stoyanov, co-founder and Chief AI Officer". Good.
- Ashby boards (larridin, mirelo, preference-model, raspberry) gave stated rounds used for the rejections.

## Borderline calls for a human
- TENEX.AI: AI-native MDR with human analysts ("AI SOC company"); written as applied_ai, check against the "IT services that
  sell AI services" exclusion. funding_usd_bn null because no total is stated (only the $250M Series B and $27M Series A).
  Founded year not sourced (the company page text "a16z, seed 2025" is ambiguous). Overland Park pin (38.9822, -94.6708) is
  the Wikipedia city centre typed from memory, not from known_pins (not there): verify.
- Lightfield: AI-native CRM built for agents (made by the former Tome team, not sourced here); check against the "software
  companies that added AI features" exclusion. funding_usd_bn null because the firm says only "more than $70M". Founders:
  only Ves Stoyanov is named as co-founder on a source, so ["Ves Stoyanov", "and others"]; Keith Peiris wrote the Series A
  post but is not called founder there. Founded year not sourced (product launched Nov 2025).
- Tacit Labs: Ashby board 'tacit' (10 San Francisco roles, hardware/signal-processing) may be another company; not used.
- Telepatia AI: Ashby board 'telepatia' exists with 0 jobs; not probed further.

## Not reached
- a16z names: Jarvie AI, Phota Labs, PilotGPT, Pug.AI, Shizuku AI, Tacit Labs (no Ashby board found; own sites not probed).
- EloElo Group, Handshake AI (prior human call), Undermind.
- Index, Khosla, General Catalyst and Air Street portfolio pages: not started.
