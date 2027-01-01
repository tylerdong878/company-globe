# Aero round 5, boards3: open-role counts behind enterprise portals, missing careers links, offices from postings (2026-12-09)

No web searches. Every request went through `tools/t.py` (robots.txt for ClaudeBot, anthropic-ai, Claude-Web and `*` before any
other request to a host, Crawl-delay, 1.1 s per host), driven by `tools/run.py` (8 threads, a per-host lock and a global lock around
robots checks). Pages were parsed in memory and never saved; `dl/robots/` (the robots cache) was deleted at the end. `work/` holds
compact per-firm extracts (`res_counts.jsonl`, `res_nocareers.jsonl`: trace of URLs and statuses, portals found, counts and facet
values), `hand.json` (manual decisions) and the request logs. `tools/assemble.py` builds the outputs from them.

## Outputs

- `careers.jsonl`: 58 complete lines, `checked: "2026-12-09"`.
  - 50 replace existing lines (old `careers_url`, `students_url` and `evidence` carried over; new evidence appended).
    - **42 firms got an open-role count** (19,269 postings in all): Workday 15, SuccessFactors/jobs2web 9, Rippling 5,
      Radancy 2 (Boeing 1,082, L3Harris 2,179), Phenom 2 (Thales 3,562, Virgin Galactic 65), Oracle HCM 2 (Honeywell Aerospace 827,
      Howmet 820), HRMOS 2, BambooHR 1, Breezy 1 (Zeno Power), Paylocity 1 (Fortem), plus two firms' own pages: Saab (own job
      list, "Listing 566 job openings") and TKMS (Talentlink portal, "284 Jobs gefunden"). 22 have `jobs_by_city`, 16 `jobs_early`.
    - 8 got a note explaining why the count stays null (see "Partial boards" below).
  - 8 are new lines for `targets_no_careers.tsv` firms: Dassault Aviation, Turkish Aerospace, Baykar, Makine ve Kimya Endüstrisi,
    CETC (hotjob campus board), Navantia and PLD Space (both from a `/en/careers` path, the homepage has no link), MBDA (homepage
    links MBDA Italy's Workday site; count left null).
- `unresolved.jsonl`: 91 lines for the other `targets_no_careers.tsv` firms, reason in `evidence` (with the paths tried).
- `review.jsonl`: 2 records, 14 `add_offices` (city pins from English Wikipedia). `python ../check.py review.jsonl aero`: 0 issues.
  - Howmet Aerospace (we hold Pittsburgh only): Whitehall MI 128, Dover NJ 80, Hampton VA 74 postings on its Oracle site.
  - AeroVironment (defense_prime; we hold Arlington and Ostfildern; now 13 offices): Albuquerque 79, Simi Valley 71, Huntsville 41,
    Moorpark 38, Germantown MD 36, Petaluma 33, San Diego 29, Sunrise FL 21, Melbourne FL 17, Pottstown 17, Centreville VA 15.

## Method and how reliable each source was

- **Workday** (`t.workday`, POST to `/wday/cxs/<tenant>/<site>/jobs`): reliable. Airbus hit the 2,000 cap: its count (2,869) is the
  sum of the single-choice `FullPartTime` facet. `jobs_early` = student/intern/trainee values of `workerSubType` (apprentice and
  alternance values excluded); null where a board has no such facet (Curtiss-Wright, Daher). `jobs_by_city` from the `locations`
  facet, labels normalised (prefixes like "US-PA-", "GB - ", " Area" and parentheses dropped, Italian names in English). Daher's board
  has only a country facet, so no cities.
- **Oracle HCM** `recruitingCEJobRequisitions` (TotalJobsCount, locations facet; only city-level facet entries kept).
- **Radancy** `search-jobs` page (`data-total-results`, city facet `data-count`). **Phenom** `search-results` page (`totalHits` in
  `phApp.ddo`). **jobs2web** `/search/?q=` page ("Results 1 – 25 of N" / "Showing 1 to 25 of N"); no city facet read.
- **Rippling**: `totalItems` of the board's main job list in `__NEXT_DATA__` (the first try counted only the 20 shown per page;
  fixed and re-read).
- Boeing: the main careers site jobs.boeing.com (Radancy) gives 1,082; its Workday site EXTERNAL_CAREERS (also linked) gives 774.
  The Radancy figure is used and both are in `evidence`. GE Aerospace: Workday 577 used (Phenom search page says 579).
- Wisk Aero's Workday board answered with 0 postings (HTTP 200); written as 0.

## Partial boards: count left null (decisions a human may revisit)

Astrobotic (parent Voyager's Greenhouse board), Oshkosh Defense (parent Oshkosh Corporation's Workday, 515), Mitsubishi Heavy Industries
Aircraft, Defense & Space (MHI's mhicareers.com, 355), HII (jobs.hii-tsd.com is Mission Technologies only, 636), John Cockerill Defense
(group board, 186), MBDA (MBDA Italy's Workday only, 312), Embraer (Breezy board, 51 postings, all US), KNDS (KNDS UK's Teamtailor, 13),
Chemring (one of several per-subsidiary Paylocity boards, 32). The numbers are in each line's `evidence`.

## Blocked or not fetched

- **Board or careers host refuses us:** RTX's Phenom search page (403); Lockheed Martin's `lockheedmartin.eightfold.ai` (robots.txt
  disallows); Leidos careers page (403); CSG (`csg.jobs.cz` robots); MDA Space (`recruiting.ultipro.ca` robots); York Space
  (`/careers` redirects to recruitingbypaycor.com, robots); Innospace (`greetinghr.com` robots); EDGE Group careers (403).
  Robots also refused boards of AM General, Globalstar, Relativity Space, De Havilland Canada, Continental Aerospace, Robinson,
  Williams International.
- **Homepages of `targets_no_careers.tsv` firms:** robots.txt disallows us or does not answer for 32 (CSSC, CASIC, Northrop Grumman,
  PGZ, Rocket Lab, Hexcel, Triumph, Isar Aerospace, Pixxel, Diehl via new.diehl.com, and Chinese state firms among them); 403/202/429
  for 16 (BAE Systems, Safran, Melrose, Leonardo DRS, Iridium, TransDigm, Honda Aircraft, Blue Origin 429 on every retry, Sierra
  Space, HEICO, Vertical Aerospace, Tecnam ...); HTTP 247 for IAI and Rafael, no answer from Israel Shipyards, redirect loops for
  Intuitive Machines and Gilat; Helsing is barred. Eight firms have no website in our data.
- No workaround was tried for any of these (no guessed hosts for firms whose own site refuses us).

## Not reached

- 168 `targets_counts.tsv` firms still have no count. 124 show no board in their careers page HTML (JS-rendered lists or the firm's
  own listings: General Dynamics (links each business's site), Rheinmetall, Rolls-Royce, Fincantieri, Elbit, Naval Group, MTU
  (d.vinci widget), QinetiQ, Kongsberg ...). Others sit on portals without a public count read here: Teamtailor 5, ADP 5, iCIMS 4,
  CSOD 4, SuccessFactors without jobs2web 4, JS-only jobs2web (ST Engineering, ITP Aero, Bombardier, FN Herstal), Taleo (Textron),
  BrassRing (General Atomics), SmartRecruiters (Senior plc; API refused in round 4), Dayforce, Workable.
- Teledyne's careers URL (`teledyne.com/careers`) now answers 404; its line was not changed.
- Step 3 covered only thin-office firms whose board has a city facet (Howmet, AeroVironment, Fortem, Axiom, Zeno Power). Zeno's
  "Washington" (7) is ambiguous (state or DC) and was not added. No military bases, ranges, test sites or government facilities were
  pinned; labels such as Vandenberg are dropped from `jobs_by_city` too.
