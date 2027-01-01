# profiles_aero_tech (wave 13): founders, products, founded for aero and tech targets

## Method
- `work/run.py` then `work/run2.py` (same logic plus a Products-section parser; run.py was stopped at 14:07 UTC after
  ~93 targets and run2.py continued from there and re-read the pages of targets still missing products): for each
  row of `targets.tsv` in order (skipping the robots-barred firms named in TASK.md), English Wikipedia `/wiki/<name>`,
  then `<name> (company)` and up to two of our aliases, through `tools/t.py` (robots-aware, one request per >=1.2 s,
  back-off 10/20 s on 429). A page counted only if its infobox website had our registered domain or brand label.
  Parsed: infobox Founded / Founder(s) / Products / Brands; "founded ... by" / "co-founder" sentences anywhere in the
  body (History sections included, which wave 11 did not mine); h3-h5 headings and list items under h2 sections whose
  id names products, brands, aircraft, platforms, software, services, launch vehicles, satellites or games.
- In parallel (6 threads, different hosts): each firm's own site robots.txt via t.robots (firm skipped if it bars
  us or is unreachable), then home, /about, /about-us, /company for JSON-LD `founder`/`foundingDate` and
  "founded by / co-founder / founded in" sentences.
- No web searches. No barred or blocking sites touched. Pages were parsed in memory; nothing but robots files saved.
- Every accepted value was checked by hand (`work/accept.jsonl`); `work/mk.py` writes the review files and rejected.tsv.

## Results (wrapped up at 14:10 UTC on the coordinator's usage-cap order)
- review_tech.jsonl: 1 record (Trip.com Group founders). review_aero.jsonl: none (no record passed hand check).
- rejected.tsv: every other target row; ~43 carry a specific reason, the rest the default "not reached / nothing usable".
- About 150 of 413 target rows had their Wikipedia page read (cand.jsonl 246 lines + cand2.jsonl 110 lines, incl.
  site/JSON-LD rows) before both runs were stopped by PID (1870, then 2769) at the wrap-up order.

## Sources and reliability
- English Wikipedia infoboxes: Founded reliable; Founder(s) mostly absent for primes/state groups or name
  predecessors' founders; Products almost always generic categories (same finding as wave 11).
- Firm-site JSON-LD (Nokia, Zebra, Check Point, Wix, Comarch, Ciena, SailPoint, Veeam, Zendesk, Adyen, Infor,
  Broadridge, Honeywell Aerospace, SNC, Everpure): reliable, but these firms already hold founders/founded; they
  need products, which JSON-LD does not give.

## Borderline for a human
- Trip.com Group: founders taken from the article's navbox ("James Liang (Co-founder) Neil Shen (Co-founder)"),
  not the infobox; Ctrip's other co-founders (not named on the page) are covered by "and others".
- RTX and Thales left out: infobox founders belong to predecessor companies.
- Robots unreachable (status 0) for CSSC, CASIC, GIDS, Roketsan; 503 for Sega Sammy: left out, not retried.

## Not reached
- Products for all 266 product-missing targets: the Products-section parser (cand2.jsonl `psec`) ran but its output
  was not reviewed before wrap-up; a next round can review `work/cand2.jsonl` psec items without refetching.
- Wikipedia pages for roughly targets 150-413 (mid-size aero firms, most tech startups) and site JSON-LD for the
  targets after ~#130.
- Founded for the 71 targets missing it (Odoo, Carta, Manhattan Associates, Pleo, Fivetran, Doctolib, Faire,
  Checkr, Highspot, BlackSky, INVISIO, Karman, Beyond Gravity, ...): mostly below the cut-off reached.
