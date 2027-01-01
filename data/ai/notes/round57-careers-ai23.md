# AI careers, wave 57 (careers_ai23), 2026-12-30 UTC

Started 05:36 UTC. No web searches, no sub-agents. Every request went through tools/t.py get() (barred_hosts.txt,
refused_hosts.txt, robots per RFC 9309, no automatic redirects; scripts/peek.py and scripts/scan.py follow at most 3
hops, each re-checked by get()). Scripts copied from prior-tools into scripts/ with paths repointed to this folder
(grep shows no other wave's folder named).

## Method
- scripts/scan.py (background PID 7602): careers page (or homepage) of every non-barred target, regex for ATS links
  (scan.jsonl). It stalled after 162 of 221 firms: the copied ATS regex (`[\w.-]+\.myworkdayjobs\.com` and similar)
  is quadratic on pages with long base64 runs and pinned the CPU. Stopped by PID (7602, then 11836 for the first
  retry); scripts/scan2.py strips runs of 300+ URL-safe characters before matching and finished the other 59 firms
  (PID 12934) in under a minute. Wave 56's stall may have had the same cause.
- scripts/deep.py and scripts/jsscan.py: second looks at ~60 careers pages for embedded job systems (wider host
  list; own-site script bundles). Almost all remaining boards load by script with no public API (Comeet, HiBob,
  Talentio, Deel, job-shop, Teamtailor) and were left alone.
- scripts/boards.py guess (background PID 8716; 1,263 requests, done 05:52) and scripts/boards2.py guess (PID 15526,
  second variants: root.tld, name+ai, name-ai, name+hq, root+ai; Ashby and Greenhouse only): guessed Ashby/Greenhouse/Lever slugs for every 'no line' and
  'no count' target whose site is not barred (boards.jsonl); a guessed board is kept only if linked from the firm's
  site or 90%+ of postings name the firm.
- scripts/line.py: writes a careers line that repeats the firm's current line and sets the new fields.
- scripts/cmp.py: on-site posting cities vs. ai_offices.csv (read-only from the repo).

## Leads from wave 56
- Letter AI: Ashby 'letterai' linked from the homepage; 16 postings (all name the firm). Line written; review adds
  San Francisco (2 hybrid SF postings).
- SiMa.ai: Jobvite 'simaai' (iframe on sima.ai/careers); 29 postings on the listing page (16 San Jose, 13 Bengaluru;
  the listing shows no posting dates). Line written. Both cities already in our offices.
- Moonvalley ('moonvalley-ai') and EvenUp ('evenup'): both slugs are linked from the firms' careers pages, but
  api.ashbyhq.com answers 404 for both (posting API not published); no count written (404 is not 0 openings).
- Huma: careers.huma.com robots.txt denies us; nothing written.
- Moonshot AI: careers.kimi.ai is a Next.js app with no job data in the HTML (jobs load from a script API); not used.
- Quibim and Noxtua: Personio hosts are barred in t.py (whole host); nothing written.
- RBC Borealis: its 'View open roles' Phenom page on jobs.rbc.com lists 12 roles, most of them RBC Commercial Banking
  internships, so it is a parent board, not counted.
- AIQ links careers.g42.ai (barred); Core42's careers.core42.ai robots denies us; Primer's HiBob page and Spot AI's
  Teamtailor page give no readable listing (HiBob is script-only; Teamtailor robots denies us).

## Office comparison (prior-refresh_onsite.json vs ai_offices.csv)
- Only three gaps with 2+ on-site postings among non-barred firms: Harmony 'Israel' (a country, skipped), Salient
  'SF Headquarters' (= San Francisco, which we have), Mind Robotics 'Normal' (2 postings in Normal, Illinois: likely
  at Rivian's plant, a customer/parent site; not added, for a human to check).

## New counts and links (careers.jsonl)
- Slug guesses that passed the checks: microagi (Ashby 'microagi', 16 of 16 postings name MicroAGI; 2 'Speculative
  Application' postings left out -> 14), Flagler Health (Ashby 'flaglerhealth', 17 of 17 name the firm).
- Hand-picked slugs (not linked in the pages' HTML, which load listings by script; kept because every posting names
  the firm): Zipline (Greenhouse 'flyzipline', 243 after 2 old postings and the 'Zipline Africa Talent Community' pool),
  Collaborative Robotics (Ashby 'cobot', 21; 11 internships), TwelveLabs (Ashby 'twelve-labs', 9); from the second guess pass, Partly (Ashby 'partly.com', 23) and SolveAI (Ashby 'solve.ai', 6).
- Found on the firms' own pages: Coveo (job pages set greenhouseBoardName 'coveoen'; 42 after leaving out 4 old and
  3 'Future Opening(s)' pipeline postings; the French board 'coveofr' was not added), Pindrop (data-greenhouse-board
  'pindropsecurity', 16), Jump (Ashby 'jump-app' named in its careers script, 12; locations are Remote/Hybrid/country
  only, so no jobs_by_city), Ultra Robotics (Gem 'ultra' linked from ultra.tech/careers, 17), Elucid (JazzHR
  elucid.applytojob.com, 7), Fetcherr (own careers page: 16 positions across 42 position-location pages).
- Link-only lines for firms with no careers line: Synthflow (Deel board), Araya (recruit site), Learn Vector,
  Robbyant, Prewave (Personio board, barred for us).
- The pool filter in scripts/mk.py now also drops 'speculative' and 'future opening' titles.

## Rule problem found (for a human)
- manus.im is on the BRIEF's wave-45 never-contact list but is missing from ../barred_hosts.txt, so t.py let
  scripts/scan2.py fetch careers.manus.im three times (HTTP 200) at about 05:51 UTC. Nothing was written for Manus.
  rinna (barred by name in wave 37) is also missing from barred_hosts.txt; it was kept out by hand. I added
  manus.im and rinna.co.jp to this folder's refused_hosts.txt. barred_hosts.txt should get both.

## For a human
- Zipline: on-site postings in Dallas-Fort Worth (7), Atlanta (6), Esparto (5), Houston, Amarillo and Phoenix (2 each)
  are field operations, construction and delivery-site roles (depots, test sites, customer sites), so no offices were
  added; we already list South San Francisco, Abidjan, Ann Arbor, Kigali and Lagos. 'North Central, Nigeria' is a
  region.
- Euclyd: careers.euclyd.ai serves a WordPress login form, not a job list; nothing written.
- Fetcherr: its own careers page lists 6 Atlanta position pages (each paired with Miami) and Polish roles; we lack
  Atlanta, but the pages give no workplace type, so no office was added. Mind Robotics 'Normal' (see above).
- NEURA Robotics: jobs.neura-robotics.com embeds 230 offer links (one 'Send Us Your CV') while its label reads
  '42 / 42 jobs'; not written.
- SiMa.ai, Elucid and Fetcherr listings show no posting dates, so old postings could not be filtered.
- Letter AI, microagi: careers_url is the jobs.ashbyhq.com board page (linked from Letter AI's homepage; microagi's
  site links no careers page); that host is barred and was not loaded, so careers_status is null.
- Augment Code: its careers page script reads Greenhouse board augmentcomputing, which listed 0 postings on 2026-12-30;
  written as jobs_total 0 per the rule for a firm-linked empty board, but surprising for a firm of its size.
- Arintra: the existing careers_url https://www.arintra.com/careers now answers 404 (no line written; the build drops it).

## Results (06:15 UTC)
- careers.jsonl: 21 lines. 16 with an open-role count (SiMa.ai 29, Letter AI 16, microagi 14, Flagler Health 17,
  Fetcherr 16, Coveo 42, Pindrop 16, Jump 12, Ultra Robotics 17, Elucid 7, Collaborative Robotics 21, Zipline 243,
  TwelveLabs 9, Augment Code 0, Partly 23, SolveAI 6) and 5 link-only lines for firms that had no careers line
  (Synthflow, Araya, Learn Vector, Robbyant, Prewave). Letter AI, microagi, Fetcherr, Ultra Robotics and Elucid also
  had no careers line before. Every line repeats the firm's current fields (checked with a script: no keys dropped).
- review.jsonl: 1 record (Letter AI adds San Francisco); check.py: 0 issues.
- rejected.tsv: 290 rows (24 checked by hand, 266 generated by scripts/rej.py from the scan and guess logs: barred or
  refusing sites 59, no website in our data 26, barred by name 6, the rest scanned with no readable board).
- Guess passes: 1,263 + 1,586 requests to api.ashbyhq.com, boards-api.greenhouse.io and api.lever.co; usable new
  boards: microagi, Flagler Health, Partly, SolveAI (the rest were 404s, empty boards or same-name firms).
- Raw downloads deleted (dl/boards, dl/pages); dl/robots is t.py's robots cache.

## Not reached / left alone
- Chinese ATSs (zhiye, Moka, Feishu, hotjob): script-rendered and token-gated; about 25 targets.
- Parent-company boards (DeepMind, Meta, Microsoft AI/Research, Amazon AGI, Apple, Samsung, Sony AI, IBM, Snowflake,
  Kensho, Prescient Design, AMD Silo AI, Modular, World Labs, RBC Borealis).
- Script-only boards with no public API: Comeet (Lightricks, Personetics, Trax, Hailo, Qodo, CytoReason), HiBob
  (Primer), Talentio (Preferred Networks, SB Intuitions), Deel (Synthflow, DentalMonitoring), job-shop (NEURA),
  Nodi (Model ML, Radical AI), Welcome to the Jungle (barred), Personio (barred), Rippling (barred).
- Office checks for the new boards beyond the on-site cities noted above.
