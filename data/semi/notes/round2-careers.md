# Semi round 2, careers: links, open-role counts and offices from job boards (2026-12-13)

No web searches. Every request went through `tools/t.py` (robots.txt for ClaudeBot, anthropic-ai, Claude-Web and `*` checked in code
before any other request to a host, Crawl-delay, 1.1 s per host), driven by `tools/semi.py` (all 381 `targets.tsv` firms, 10 threads,
per-host lock; reuses round 5's `run.py` readers). Pages were parsed in memory and never saved. `work/` keeps compact per-firm extracts
(`res.jsonl`: homepage/careers trace, portals found, counts and facet values; `probe_*.jsonl`; `extra.jsonl`; `hand.json` = manual
decisions; `office_cands.jsonl`; `offices_hand.json`). `tools/assemble_semi.py` builds the outputs. `dl/robots/` (robots cache) is still
there: the shell's safety check refused a wildcard delete, so a human may remove it.

## Outputs

- `careers.jsonl`: 247 lines (format of `ai_careers_format.jsonl`, `checked: "2026-12-13"`, all with `careers_status` 200).
  - 64 have an open-role count, 19,490 postings in all: Workday 23, Ashby 11, Greenhouse 10, SuccessFactors/jobs2web 5, Oracle HCM 3,
    BambooHR 3, Radancy 2, iCIMS 2, Teamtailor 2, HRMOS, Jobvite, Rippling, Recruitee 1 each. 48 have `jobs_early`, 51 `jobs_by_city`.
    Biggest: Nvidia 2,646, Applied Materials 2,230, KLA 1,210, Intel 914, GlobalFoundries 897, TI 850, Synopsys 822, ADI 759, Cadence 714.
  - 18 more name the job system seen on the page without a count (eightfold, avature, icims, jobs2web, dayforce, smartrecruiters ...).
  - 165 are careers links only (mostly East Asian firms' own recruit pages, and JS-rendered pages).
  - 64 have a `students_url` (students/graduates/campus/intern pages on the firm's own domain or its board; apprenticeship pages excluded).
- `unresolved.jsonl`: 134 firms with no usable careers link, reason in `evidence`: 45 no careers link on the homepage (paths `/careers`,
  `/en/careers`, `/company/careers`, `/about/careers` tried), 38 robots.txt disallows us (homepage or careers host: ST, ASML, ADI's
  homepage, Micron's careers.micron.com, Vishay's jobs host, CXMT ...), 26 answered 4xx (Intel/AMAT/Microchip/UMC homepages 403, NXP 404),
  25 other (no answer, 5xx, redirects such as MediaTek's 307).
- `review.jsonl`: 25 records, 108 `add_offices` (city pins from English Wikipedia). `python ../check.py review.jsonl semi`: 0 issues.

## Method and how reliable each source was

- **Workday** (`t.workday`): reliable. Applied Materials and Nvidia hit the 2,000 cap: their counts are the sum of a single-choice
  facet, which each line's `evidence` names. `jobs_early` = student/intern/trainee values of `workerSubType` (apprentice values excluded). Cities from the `locations` facet.
- **Greenhouse, Lever, Ashby, Recruitee, BambooHR**: public JSON APIs; early roles counted from posting titles (intern, new grad,
  student, co-op, graduate program ...).
- **Oracle HCM** `recruitingCEJobRequisitions` (TotalJobsCount), **Radancy** search page, **jobs2web** search page, **Jobvite** job
  list, **iCIMS** `/jobs/search` pages (robots allowed; ids counted over up to 6 pages), **Teamtailor** job list.
- Labels were normalised for `jobs_by_city` (country/state prefixes dropped, `Bangalore`->Bengaluru, `-si/-shi` suffix dropped,
  "Remote" kept as its own key, country-only and "Headquarters" labels dropped). Qnity's board spells Wilmington "Wimington"; shown as
  Wilmington.

## Borderline calls for a human

- **Boards found by name, not by link (21 firms).** When the homepage refused us or the careers page is JS-only, I tried the firm's own
  Workday tenant (`<firm>.wdN.myworkdayjobs.com`) and Greenhouse/Lever/Ashby slugs. A board was kept only if its tenant is the firm's or
  its board name / posting text names the firm. Evidence says "board found by its name" (11, careers page loaded, e.g. Broadcom,
  GlobalFoundries, ASM International, Tenstorrent, Astera Labs, Lightmatter, Graphcore) or "careers_url is the job board" (10: the
  homepage refused us, so `careers_url` is the board itself: Intel, Applied Materials, Analog Devices, Marvell, KLA, Cadence, Silicon
  Labs, Texas Instruments (Oracle HCM site edbz/CX) ...). The README rule allows a board whose postings clearly name the firm; a human may
  prefer to drop `careers_url` for those 10 and keep only the counts.
- **Rejected same-name boards:** Ashby `astera` (an Emeryville research institute, not Astera Labs), Ashby slug matched for Ultra Clean
  Holdings (New York/Lexington postings), Greenhouse `impinj` ("Impinj - DEV", 0 jobs), Greenhouse `st` ("Smarter Technologies"),
  Greenhouse `silicon` (Roivant), Lever `zeiss`, Ashby `qant`.
- **Partial boards, count left null:** Tokyo Electron (tel.com/careers links only TEL Taiwan's Workday, 50 postings); MaxLinear (two
  iCIMS boards, only the US one read: 40). Broadcom's `jobs_by_city` left null (street-level site labels).
- **Microchip:** its Workday board (wd5.myworkdaysite.com, tenant microchiphr, site External) answered with 536 postings, but my script
  loaded the wrong board page URL (404), so the firm sits in `unresolved.jsonl`. Correct URL:
  https://wd5.myworkdaysite.com/recruiting/microchiphr/External.

## Offices (step 2)

Firms with fewer than 15 sites, cities with 2+ postings we don't hold, from city-level board labels. Added: TI (Bengaluru), ADI (Milan,
Istanbul, Shanghai: kept to the 15-site cap), Synopsys (8), onsemi (Hopewell Junction, Carmona), GlobalFoundries (4), Cadence (7), Qnity
(9), Wolfspeed (Marcy, Ipoh, Fayetteville, Siler City), ASM International (Phoenix), Semtech (8), Silicon Labs (6), Onto (4), Entegris
(4), Astera Labs (4), Lattice (5), SiTime (6), Allegro (4), FormFactor (3), MKS (7), Power Integrations (2), SiFive (6), Tensordyne (2),
Kandou AI (3), EdgeCortix (2), Ambarella (3). Each record's `reason` lists the posting count and label per city.
- **Left out on purpose:** equipment firms' field-service cities near customer fabs (ASM's Hwaseong/Hillsboro/Chandler/Austin, Axcelis
  Korea, Nearfield's Pyeongtaek/Hwaseong/Portland, TEL Taiwan's offices); region-only labels (Gyeonggi-do, Haifa District, "SF Bay
  Area"); Singapore sub-areas (Woodlands, Science Park) where we hold Singapore; Stansted (ambiguous); Broadcom (street-level labels);
  cities with fewer postings beyond the top picks per firm. Entegris' "Kaohsiung City" duplicates our Kaohsiung and was removed.
- Not verified against the firms' own location pages: Richardson TX (GlobalFoundries, 53 postings), Alhambra CA (Semtech), Ipoh
  (Wolfspeed, Semtech) come only from the boards' location labels.

## Not reached

- Eightfold boards (Infineon, Qualcomm, Micron): robots.txt disallows the API or the host. Avature (Sandisk), Dayforce (SkyWater, UTAC),
  SmartRecruiters (Silvaco), UltiPro (Siltronic, UCT: robots), SuccessFactors without a readable count (Skyworks, Tower), Atlas Copco's
  group board (Edwards Vacuum) were not counted.
- Big firms with no board found: Samsung, SK hynix, TSMC, Micron, Qualcomm, AMD (careers page links only an internal iCIMS host), NXP,
  ST, ASML, Lam Research, Amkor, MediaTek, Renesas, Rohm, Kioxia. Guessed Workday tenants for Lam, onsemi (counted via Oracle from its own
  page instead), Skyworks, Qorvo, Teradyne (counted via jobs2web), Wolfspeed (found), Lattice (found), Synaptics, Coherent, ST, ASML,
  Amkor, MPS and Allegro (found) answered nothing under the names tried.
- Chinese, Japanese, Korean and Taiwanese firms mostly run their own recruit pages (zhiye, hotjob, HRMOS); only HRMOS was counted.
