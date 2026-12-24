# ai_cov56, wave 39 (2026-12-22; 13:02-13:20 UTC)

## Outcome
- `raw.jsonl`: 3 records (BenchSci, Healx, ExaWizards). `python -I ../check_raw_ai.py raw.jsonl` -> 0 issues.
- `rejected.tsv`: see line count in the final reply; 36 rows plus header, including 4 HELD for a human (CHARM Therapeutics, FRONTEO, Rapyuta Robotics, Proscia).
- Web searches used: 0 of 2. No barred host fetched; no archive or cache used. `dl/` holds only robots files (pages parsed in memory).
- Scripts in `work/`: scr.py (name screen; run with `python -X utf8 -I`), rd.py (keyword windows), wk.py (rd.py with a 3.2 s
  sleep, for Wikipedia), ln.py (link lister), cmp.py (home page -> company/about page -> keyword windows), tx.py (plain-text slice),
  fs.py (FinSMEs REST excerpts), jb.py (Ashby/Greenhouse/Lever), geo.py (NRCan + postcodes.io), gsi.py (Japan GSI), wr1.py/wr2.py
  (record writers). Outputs r*.txt, l*.txt, c*.txt, f1.txt, w*.txt, t1.txt, j1.txt.

## Slice (wave 38's batch 3)
- Vuno: site read (founded Dec 2014, KOSDAQ Feb 2021, Seoul HQ address) but no firm-stated headcount; DART not read. Rejected (bar not shown).
- HEROZ: company page read (founded April 2009, Minato-ku HQ, co-CEOs in Japanese script); no headcount on company/IR index pages;
  IR filings (PDF) not read. Rejected (bar not shown). ja/en Wikipedia pages "HEROZ"/"Heroz" are 404.
- Scatter Lab, Mostly AI, Coreline Soft: robots.txt bars us. Synthesis AI, Datagen: robots.txt gave no answer (stayed away).
- Wysa, Niramai, Valo Health, Cellarity, Absci: sites read, no headcount and no qualifying round: rejected.

## Sources and reliability
- BenchSci: benchsci.com/company (founded 2015 at the Creative Destruction Lab, U of Toronto; four co-founders: Tom [Leung], David Chen,
  Elvis Wianda, Liran Belenzon; product EMET), /contact (559 College St. Suite 201, Toronto M6G 1A9), FinSMEs REST ($70M Series D
  2023-05-25, $22M Series B 2020-02-04). Geocoded with NRCan (street-and-number, INTERPOLATED_POSITION). No Ashby/Greenhouse/Lever board.
- Healx: healx.ai (about-us redirects to the home page): co-founders Tim Guilliams and Dave Brown, "team of 50+", Charter House, 66-68
  Hills Rd, Cambridge CB2 1LA; FinSMEs REST ($47M Series C 2024-08-02, $56M Series B 2019-10-16). Founding year not found (en Wikipedia
  has no page). City pin used (postcodes.io gives only a postcode centroid, not a street-and-number match).
- ExaWizards: exawizards.com/en/company (founded February 2016; 659 employees as of June 2026; HQ 5F Sumitomo Fudosan Mita First
  Building, 4-2-8 Shibaura, Minato-ku). Geocoded with Japan GSI, which matched 芝浦四丁目2番 (block level, not the building number).
- FinSMEs REST and firm company-profile pages (Japanese 会社概要 style) were reliable; Korean and Japanese startup pages rarely state headcounts.

## Borderline calls for a human
- ExaWizards: founders left empty (no source read names them); funding_note null because the TSE listing was not confirmed from a page
  read this wave (it has an Investor Relations section). GSI pin is block-level (4-2), marked precision "address": downgrade to city if
  block-level is not acceptable.
- Healx: listed as applied_ai (AI drug discovery for rare disease); the site names two co-founders only.
- BenchSci: "Tom" in the founding story is Tom Leung (Chief Science Officer on the same page); funding total not stated, so null.
- HELD: CHARM Therapeutics (now presents as a clinical-stage menin-inhibitor company; AI may no longer be core), FRONTEO (eDiscovery firm
  from 2003 with AI added; 272 employees), Rapyuta Robotics (robotics business; "270+" employees is a floor), Proscia
  ($50M 2025 round, digital-pathology platform with AI: scope).

## Blocks this wave
- robots.txt bars: scatterlab.co.kr, mostly.ai, corelinesoft.com. No robots answer: synthesis.ai, datagen.tech. No 403/429 met.

## Not reached
- HEROZ and Vuno headcounts from filings (HEROZ IR PDFs, Korea DART).
- Neural Pocket (neural-group.com), Stradvision (JS-only home), Selvas AI, maum.ai (Mind's Lab), Neosapience: no company page found by the
  link scan. Also unscreened-by-fetch NEW names: Flawless AI, Typecast, Testworks, Morai, Bitsensing, Neubility, Kotoba Technologies,
  Mantra, GITAI, Laboro.AI, Nexus Science, PostEra, Achira, Variational AI, Convai, Kindo, Flawless AI (FinSMEs had no posts for
  Flawless AI, PostEra, Achira, Convai; 'Kaiko' hits were a crypto-data firm and a maritime firm, not the pathology AI firm).
- Healx founding year; ExaWizards founders and listing.
