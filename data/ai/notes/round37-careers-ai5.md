# AI careers, wave 34 (careers_ai5), 2026-12-21 UTC

Started 05:14 UTC, deadline 05:50. No web searches. All requests through tools/t.py (robots-aware).
Scope: even-numbered data rows of targets.tsv (178 rows). 116 of them were already scanned by waves 22-24
(prior-tools/*/res.jsonl) and were skipped as known dead ends or done work; the other 62 were scanned, plus Bear Robotics
and Draftwise again because their earlier scans had seen a Breezy and a Dover link that the old scanner skipped.

## Method
- work/scan.py: the wave-24 scanner with paths changed, even-row filter, skip of earlier waves' firms, the brief's
  barred names, and two new readers: Breezy (`<slug>.breezy.hr/json`) and Workday (via t.workday; no Workday board turned up).
  Raw per-firm output: work/res.jsonl; build: work/build.py (dates and labels changed to wave34) -> careers.jsonl and
  rejected.tsv; per-firm summary: work/notes_auto.txt.
- jobs_by_city keys were tidied after the build ("India (Bengaluru)" -> Bengaluru, "Berlin Office" -> Berlin,
  "HQ: San Francisco" -> San Francisco, NYC / New York City -> New York, Bangalore -> Bengaluru).
- Second pass (work/probe2-6.py) on rejected firms' own careers pages: found a Gem board (Chef Robotics), Comeet
  boards (ThetaRay, Majestic Labs: positions data on the public comeet.com page), a Factorial embed (Theker) and
  positions listed on the firm's own page (Darrow, Hyro, Noma Security, Flexion Robotics, Volantis, Sea AI Lab).
- Firms that already had a line (Fathom, Safe Superintelligence, Deep Genomics, Jasper, Sea AI Lab, Noma Security,
  Volantis, Theker): the new line copies every existing field and only changes the counts, `ats*`, `checked` and
  appends to `evidence`.

## Results
- careers.jsonl: 41 lines. review.jsonl: 3 records, 6 offices (checker: 0 issues). rejected.tsv: 23 rows.
- Offices added: Cognite (Bengaluru 13, Phoenix 8, Abu Dhabi 5 on-site Greenhouse postings), Bear Robotics (Seoul 31,
  Tokyo 3, Breezy), Noma Security (Tel Aviv, 14 positions on its own careers page). City-centre pins from known_pins.tsv.

## Source reliability
- Greenhouse, Ashby, Lever, Breezy, Gem APIs: reliable. An Ashby slug that doesn't exist answers 404, so a 200 with
  0 jobs is a real empty board (Definely, Fathom, Fiddler AI, Safe Superintelligence, Deep Genomics, Jasper).
- Counts read off a firm's own careers page (Darrow, Hyro, Noma, Flexion, Volantis, Sea AI Lab) are less sure: the
  page could omit roles. Noma's section headers give counts that don't match its position links (e.g. "G&A 2 open
  positions" with no links); I counted the 24 links.
- Workable answered HTTP 429 ("too many requests for resources that do not exist") after my slug guesses: not retried.

## For a human
- Zero-count lines: Definely (ashby 'definelycareers'), Fathom ('fathom.video'), Fiddler AI ('fiddler-ai'), SSI,
  Deep Genomics, Jasper ('Jasper AI'). The boards are linked from the firms' pages but empty; for firms with 100+
  staff (Definely, Fiddler AI, Jasper) the link may be stale and the firm may hire elsewhere.
- Zest AI: guessed Greenhouse slug 'zestai' with 1 posting (names the firm). Small sample.
- Sola Security: guessed Ashby 'sola' (10 postings) names a different firm; not written.
- Office calls left out: Cognite "Norway (Oslo)" 11 postings (we have Fornebu, its HQ next to Oslo) and 2 postings
  that each list Mexico City, Monterrey and Tijuana; Taktile "Dublin" appears only as a secondary location on 6
  Berlin-based hybrid roles; ThetaRay 2 hybrid "Account Executive - LATAM" roles in Mexico City; Coram AI Scottsdale (5;
  we have Phoenix), Ketryx Boston (17; we have Cambridge), AppZen San Jose (2; we have Santa Clara). These may be the
  same offices under other names: please check.
- Osmo: 42 postings in Elizabeth (NJ), which we have; all of Osmo's board is there.
- World Labs' existing line points to careers.amd.com with a "division/subsidiary of AMD" note in targets.tsv. That
  looks wrong for worldlabs.ai (Fei-Fei Li's startup); not touched.
- Bear Robotics uses `ats: "breezy"`, a new value; Darrow, Hyro, Noma, Flexion, Volantis and Sea AI Lab use
  `ats: "other", ats_name: "careers page"` (counts from the firm's own page).

## Not reached
- Odd rows (the other agent's). Even-row firms still without a count: Albert Invent (Rippling embed, no slug in HTML),
  Saama (Jobvite iframe), Trax (Comeet widget shows 2 roles only), SkillCorner (Welcome to the Jungle), Nixtla
  (unverified Workable 'nixtla', 62 postings), Synthflow (Deel board, no job links in HTML), Draftwise (Dover), Taalas,
  Straiker, Ultromics, Resistant AI, Yellow.ai, SUNMMIO, PharMolix, SoundAI (no job system in the page HTML).
- Robots-barred or unreachable: Prewave (robots 503), Reactor, rinna, West Lake Xinchen, X Square Robot.
- Chinese ATS hosts (ShengShu's Feishu board) skipped as before.
