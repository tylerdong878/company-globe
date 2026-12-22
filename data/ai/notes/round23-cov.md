# ai_cov7, wave 20 (2026-12-19, 07:54-07:58 UTC; deadline moved from 08:08 to 08:00)

Output: `raw.jsonl` (2 records: Browserbase, Listen Labs), `rejected.tsv` (4 lines: Basis, Monaco, Mytra, Clay).
Scripts in `work/` (s1.py home-page JSON-LD/keyword reader, jb.py Ashby/Greenhouse board counter, g.py/g2.py keyword
grep, w.py record writer); all fetches through tools/t.py (robots obeyed). Web searches used: 3 of 4 (Listen Labs,
Browserbase, Monaco funding), barred/blocked domains excluded. No barred or blocked hosts fetched; no raw pages kept.
`python ../check_raw_ai.py raw.jsonl`: 0 issues.

## Sources and reliability
- Browserbase: home page JSON-LD (legal name Browserbase, Inc.; 1 Post Street, Floor 15, San Francisco CA 94104);
  firm blog 2025-06-18 ($40M Series B led by Notable Capital; no total); TechIntelPro article states "bringing total
  funding to $67.5M in 16 months" (used for funding_usd_bn 0.0675; a mid-tier trade site, hence confidence medium);
  aimmediahouse.com says founded "16 months ago" by Paul Klein IV in June 2025, so founded 2024 is derived. Employees
  not found (search snippets disagree: 25/30/~50; none used).
- Listen Labs: firm's PR Newswire release 2026-01-14 ("To date, Listen has raised $100 million in total equity
  financing"; Alfred Wahlforss co-founder and CEO; dateline San Francisco). AI Magazine 2026-11-09 names Florian
  Juengermann as co-founder and reports Salesforce agreed to acquire Listen Labs in October 2026 (~US$2bn, citing
  Business Insider). Offices from its Ashby board (slug listenlabs, 38 jobs): San Francisco 17, New York 14, London 5,
  Austin 3 (on-site). City pins from ../known_pins.tsv, region-matched. Founded year and employees not read.

## Calls for a human
- Listen Labs: if the Salesforce deal has closed and the brand is folded in, the record should move under Salesforce
  (in known_tech) or get `parent: "Salesforce"`; I left parent null because only one source covers the deal and
  listenlabs.ai still runs under its own brand (2026-12-19).
- Browserbase total rests on one trade article; confirm with stronger news if possible.
- Monaco likely clears the bar now (see rejected.tsv); worth a full record next wave.

## Not reached
- Monaco full record; Mytra and Clay scope/facts; re-run of held.py for more unheld names (its candidate list
  includes e.g. Hebbia, Rogo, Tennr, Rillet, Campfire, DualEntry, Juicebox, Unify, Rox not checked here against
  known_ai); Index, Khosla, General Catalyst and Air Street portfolio pages; Handshake AI scope.
- A background fetch (task bz5sdrrcn: Monaco pages + Ashby slug monaco) was still running at wrap-up; its results
  were not used.
