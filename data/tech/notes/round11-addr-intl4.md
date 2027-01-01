# addr_intl4 (wave 17): street addresses for offices outside the US, round 4

## What was done
- Reused wave 13/14 tools (crawl.py, extract.py, extract3.py, filt.py, geo.py, geo2.py, build3.py) copied to tools/. crawl.py's skip list was extended
  with the TASK.md robots-barred firms (SAP, Genesys, Strava, SAS Institute, Diodes, Lam Research). tools/mkrun.py built targets_run.tsv: the rows of
  targets.tsv whose firm does not appear in prior-rejected*.tsv (413 rows, 192 firms), wave 13's named not-reached firms first.
- Crawler (PID 562, one copy, ended on its own) read 106 firm sites (home + up to 5 contact/location/imprint links), with robots.txt obeyed in code via t.get.
  Results: 87 home pages loaded, 5 HTTP 403, 3 no answer, 11 refused by robots.txt (ClaudeBot/anthropic-ai/Claude-Web/* rules, or robots 5xx/no answer).
- 71 of the 192 firms (including all 18 firms wave 13/14 named as not reached: Theon, Prometheus, Lapis, Escribano, H55, Stark, etc.) have no website in
  targets.tsv or known_*.tsv, so they were not crawled (no web searches this round). Most other rows in targets_run are wave-12-dead big firms
  (IBM, Samsung, Microsoft, Airbus, BAE, Safran, Thales, Tencent, Oracle...), skipped per TASK.md.
- Extraction: 9 automatic candidates (extract3.py); 7 more read by hand from crawler snippets (tools/manual.py): Rebellions, IXI Investments, Enter, Delair,
  FAdeA, Pipistrel, Ualá. Automatic texts were trimmed of phone/registration prefixes (SQM, Methodica, PL Capital, NICE P.O. Box).
- Geocoding: only IGN Géoplateforme was applicable (Delair, France): 676 Rue Max Planck 31670 Labège, score 0.71, 7.7 km from the Toulouse pin -> "address".
  Every other office is in a country without an allowed geocoder, so the current pin is kept at precision "city" with the street address recorded.
- A second pass over common contact paths (tools/pass2.py) was started but stopped by PID at the wrap-up order; its output was discarded.
- Raw page text (dl/pages) deleted after parsing.

## Output
- review_aero.jsonl 6 firms / 7 offices (1 address: Delair Toulouse), review_quant.jsonl 4 / 4, review_semi.jsonl 2 / 2, review_tech.jsonl 2 / 2,
  review_ai.jsonl 1 / 1. Total 15 firms, 16 offices, 1 at "address", 15 at "city". All pass check.py with 0 issues.
- rejected.tsv: robots/blocked firms, no-website firms, crawled firm/cities with no street address found, and hand rejections.

## For a human to check
- Delair "Toulouse" is in Labège (suburb ~8 km SE); pinned at the IGN match. Filt.py had flagged it as "names another city"; overridden by hand.
- Methodica Capital Partners Copenhagen is a c/o address (NOHO ApS, Flæsketorvet 68). PL Capital AQUA Mumbai is the parent's registered office.
- Enter São Paulo: privacy policy gives a garbled CEP ("54.08-000"); left out of the address.
- TKMS Itajaí, ASMAR Valparaíso and FAdeA Córdoba are defence-related: city precision only, nothing pinned at street level.
- Rejected by hand: Flutterwave Cairo (address found was the National Bank of Egypt's HQ), Eltican Capital Road Town (registered office only),
  Coupang Seoul (cities only).
- Not reached: the 71 no-website firms; the second-pass paths for the 80 crawled-but-empty firms.
