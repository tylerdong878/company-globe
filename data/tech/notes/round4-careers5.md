# Wave 10 tech_careers5: careers counts for tech firms still missing one (2026-12-16 UTC)

Web searches: 0. Every request through `tools/t.py` (robots.txt for ClaudeBot, anthropic-ai, Claude-Web and `*` first, 1.1 s
per host, one lock per host across threads). Time available: about 28 minutes (started 04:01 UTC, deadline 04:30).

Method: the three earlier rounds (prior-notes-round3-careers*.md and their rejected lists / guess files in r9*, read-only)
had already crawled every target's careers page and tried 429 Greenhouse/Lever/Ashby/SmartRecruiters slugs. This round only
tried guesses none of them had made: Greenhouse/Lever/Ashby slugs for 22 firms and Workday tenants (wd1/wd3/wd5/wd12, 8 site
names each) for 26 firms, in `tools/probe10.py` (run once, 330 s limit, results in `work/probe10.jsonl`). Each firm's own site
robots.txt was checked first; firms it bars were skipped. A board is kept only if 60%+ of its postings (Greenhouse/Lever/Ashby:
all postings; Workday: 5 sampled posting details) name the firm. `tools/assemble10.py` builds careers.jsonl and rejected.tsv.
The probe (PID 32440, launched once) finished on its own at 04:06 UTC ("DONE"); nothing needed stopping. `tools/check10.py`
(one run) read the SoFi and Adyen Greenhouse titles for the office candidates and three Wikipedia city pages for pins; a
second short inline run re-read the five Greenhouse boards' full location lists (`work/gh_full.jsonl`), because the probe
had kept only the top 15 location strings. No raw pages kept.

## Outputs

- `careers.jsonl`: 10 lines (`checked` 2026-12-16), 1,678 open roles, 10 early-career, all 10 with `jobs_by_city`.
  - Greenhouse (5; every posting on each board names the firm): Toast 306 (`toast`), Adyen 230 (`adyen`), Block 174 (`block`),
    Chime 76 (`chime`), SoFi 61 (`sofi`).
  - Workday (5; 5 of 5 sampled posting details name the firm; no total near the 2,000 cap, each equals its timeType sum):
    Cohesity 163 (`cohesity/wd5/cohesity_Careers`, early 4; from the second batch), CoStar Group 408 (`costar/wd1/CostarCareers`), Guidewire Software 135 (`guidewire/wd5/External`, early 4), FICO 73
    (`fico/wd1/External`), DraftKings 52 (`draftkings/wd1/draftkings`).
  - SoFi, Block, Toast and Adyen had a line with a link but no count: their lines repeat every existing field (careers_url,
    students_url, careers_status) and append to `evidence`. Chime, CoStar, FICO, Guidewire and DraftKings are new lines (as is Cohesity) whose
    careers_url is the board itself (careers_status 200 = the board's API answered; the board page itself was not loaded).
  - `jobs_early` = Greenhouse titles matching intern/new grad/graduate/apprentice etc.; Workday = workerSubType values
    matching intern/apprentice/student/trainee. `jobs_by_city` = postings per city (a multi-city posting counts in each city);
    Workday cities come from the locations facet; country-only, remote and 'Work from Home' values are dropped.
- `review.jsonl`: 2 records, 3 city-precision offices from Greenhouse cities with 2+ postings not marked remote that we lack:
  SoFi Cottonwood Heights, UT (20 postings, data/engineering/finance) and Jacksonville, FL (10, operations/fraud/invest);
  Adyen São José dos Campos, Brazil (3 engineering postings). Pins are city centres from English Wikipedia.
  `python ../check.py review.jsonl tech`: 0 issues.
- `rejected.tsv`: 35 rows (firms whose guesses found no board naming them; each row lists the slugs/tenants tried, so they
  need not be retried).

## Borderline calls for a human

- None of the 10 boards was found as a link on the firm's own pages (earlier rounds found those pages JS-rendered); all are
  kept on the 60%+ name rule (100% for each Greenhouse board, 5/5 for each Workday board).
- Toast: careers.toasttab.com (a Jibe site) disallows its own `/api/jobs` in robots.txt (round 2's dead end); the count here is
  Toast's Greenhouse board on boards-api.greenhouse.io, whose robots.txt allows us, and pos.toasttab.com's robots.txt allows
  us. Many Toast location strings are single US towns (territory sales), so no Toast offices were proposed (Monterey,
  Sacramento, Omaha, Syracuse etc. have 2 postings each, mostly account executives).
- Block's `block` board names the firm in every posting (Block/Square/Cash App); its largest location is 'Bay Area' (kept as
  the board writes it).
- Guidewire: www.guidewire.com's robots.txt answered 429 (a 4xx, so treated as no rules, per the brief); round 3 saw 429 on
  the homepage too. CoStar, Chime, DraftKings, Akamai, NetApp, Supermicro and Roper answered 403 to robots.txt (no rules).
- CoStar's Workday board covers the whole group (Homes.com, Apartments.com, LoopNet, Land.com and others are its brands).
- DraftKings' and FICO's Workday counts are the main external sites found; other sites (internal, regional) may exist.
- Workday gives no on-site flag, so no offices were taken from the Workday boards (as in earlier rounds): e.g. DraftKings
  Plovdiv (5) and Sofia (2), Guidewire Krakow (8), Exton (4), Mississauga (4) are cities a human may want to check.

## Not reached / dead ends (do not retry)

- Slugs (Greenhouse, Lever, Ashby; all 404 or no postings naming the firm): wix, wixcom, unitytechnologies, arista,
  aristanetworks, nutanix, zalando, netapp, costar (Greenhouse 'costar' lists 5 postings of another firm), costargroup, fico,
  supermicro, infor, akamai, ssctech, bookingholdings, worldline, tylertech, checkpointsoftware, paycom, square, blockinc,
  toasttab. Lever and Ashby also missed for adyen, sofi, chime, toast, block.
- Workday tenants with no site among External, Careers, <tenant>, <Tenant>, <Tenant>Careers, <tenant>_Careers,
  External_Careers, ExternalCareers on wd1/wd3/wd5/wd12: block, squareup, arista, unity, netapp, supermicro, infor, akamai,
  ssctech, ssc, ifs, veeam, bookingholdings, bkng, worldline, amadeus, tylertech, checkpoint, klarna, paycom, wayfair,
  roper, ropertech.
- Not tried this round: the firms earlier rounds found robots-barred or dead (Microsoft, Huawei, ByteDance, Apple, Lenovo,
  Ericsson, Mercado Libre, SAP, Canva and the rest), SmartRecruiters firms (its API's robots.txt bars us), and most Chinese,
  Japanese and Indian targets (own job systems).

## Second batch (`tools/probe10b.py`, PID 35260, run once 04:09-04:10 UTC, `work/probe10b.jsonl`)

Workday tenants on wd1/wd3/wd5/wd12 with 10 site names each (the 8 above plus `jobs` and `Ext`) for 16 firms that earlier
rounds had tried with one site name at most: one hit, Cohesity (`cohesity/wd5/cohesity_Careers`, 163). No site found for
nutanix, dynatrace, procore, experian, sage, hexagon, entain, softwareag, bookingcom, booking, nexthink, dassaultsystemes,
3ds, interactivebrokers, ibkr, wisetechglobal, wisetech, reagroup, rea, taketwo, take2 (all in rejected.tsv). Cohesity's
www.cohesity.com robots.txt answered 403 (no rules); the board has a remoteType facet (50 postings typed) that was not used.
