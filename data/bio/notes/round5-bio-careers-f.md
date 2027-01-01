# wave 57 bio_careers_f: notes

Checked 2026-12-30 from 05:36 UTC, finished about 05:52 UTC (deadline 06:45). Every request went through `tools/t.py`
(get, post_json). No web searches, no sub-agents, no package installs.

## Outputs
- `careers.jsonl`: 7 lines. 5 replace existing URL-only lines (Orion, Agios, Intellia, Xenon, Ultragenyx); each repeats the
  existing fields and adds the count. 2 are new lines for firms that had none (Kiniksa, Vimian Group). All 7 have `jobs_total`;
  4 have `jobs_early` and 4 have `jobs_by_city`.
- `review.jsonl`: 1 record (Orion) with 4 offices from its Oracle board: Turku, Hamburg, Cambridge (UK) and Mumbai. City
  precision, centres from `../known_pins.tsv`. `python ../check.py review.jsonl bio`: 0 issues.
- `rejected.tsv`: the other 222 targets, each with its reason: barred, HQ-only, re-read this wave with what was found, or not
  retried, with the earlier finding.

## Method
- `scripts/probe.py` is adapted from wave 56's `disc.py` and `count.py`. It has the same counters, and its paths point only at
  this folder; grep shows no other wave's folder. It reads each careers page and up to two "open jobs" links, matches about 40
  job-board patterns, and reads counts from Greenhouse, Lever, Ashby, Workday, SuccessFactors and other boards. For US and EU
  biotechs it also guesses Greenhouse, Lever and Ashby slugs (full name, first word, domain label). A guessed board was used only
  when every posting names the firm and the titles and cities fit.
- It ran on 90 targets (`in1.jsonl`, `in2.jsonl`). It skipped barred firms, HQ-only firms and firms whose earlier dead end was
  a barred or robots-denied board.
- `scripts/hand3.py` to `hand12.py` are hand reads: Orion's Oracle REST, the Agios Taleo TBE search results, Intellia's filter
  counts, Kiniksa's join-us page, the Vimian Getro page data, and dead-end checks. `scripts/make.py` writes the outputs.

## Sources and reliability
- Orion 41: Oracle Recruiting REST (`recruitingCEJobRequisitions`, site OrionCareers), linked from orionpharma.com. Reliable.
  jobs_by_city uses primary locations.
- Agios 11: the Taleo Business Edition search page ("Positions Matched 11"), linked from agios.com/careers. Reliable. There is
  no city split, because every label reads "Agios Pharmaceuticals HQ".
- Intellia 7: the Job Openings filter counts on its own join-us page. No API was found behind the page, so this is a
  page-text count.
- Kiniksa 49: the Greenhouse board linked from kiniksa.com/join-us. Reliable.
- Xenon 47 and Ultragenyx 6: guessed boards (Ashby `xenon`, Greenhouse `ultragenyxpharmaceutical`). Neither is in the HTML of
  the firm's careers page, which renders by script, so they are used under the 90% name rule: 100% of postings name the firm.
- Vimian 12: a Getro group board on careers.vimian.com, linked from the homepage. The page data total is 12.

## For a human to check
- **Ultragenyx 6** is low for about 1,371 staff. The board's name is "Ultragenyx Pharmaceutical" and all postings name the firm,
  but the board may be partial (the careers page loads its list by script).
- **Xenon 47**: the Ashby API marks every posting `isRemote`, yet lists Boston (27) and Vancouver (4). No offices were added:
  Boston is probably the existing Needham office and Vancouver the Burnaby HQ.
- **Orion offices**: Cambridge, UK has 2 on-site scientist postings (Computational Biophysics, Protein Design). Check that it is
  an Orion research site. Hanko (4 on-site postings, Fermion's plant town) was not added, because the English Wikipedia page's
  coordinates could not be parsed. Arques, France (6) and Arendonk, Belgium (3) look like animal-health sites. They were left
  out of offices and out of jobs_by_city until their type is checked.
- **Vimian 12** is the Getro aggregate of its businesses' boards (Movora, Bova Aus, VetFamily, Vimian), so it may miss
  businesses Getro does not index. It has no jobs_by_city because it is an animal-health group.
- **Intellia 7** comes from filter counts on the page, not from a board API.
- **QuidelOrtho** (Workday orthoclinical/Search, 18, all US) and **Zoetis** (Workday zoetis, 153, all US, linked as
  "U.S. Careers") stay held as partial boards.
- **Same-name traps rejected**: Greenhouse `protagonist` (a social-science analytics firm, not Protagonist Therapeutics), Ashby
  `solstice` (ad tech, not Solstice Oncology) and Ashby `apollo` (Apollo.io, not Apollo Therapeutics).

## Refusals and bars
- `www.daiichisankyo.co.th` answered a 0-character page when probe.py's SuccessFactors reader hit it. t.py marked the domain
  refused. The request came from following the Daiichi careers page's Thailand link.
- Robots-denied: the SuccessFactors `/services/recruiting/v1/jobs` API on careers.kedrion.com and careers.bauschhealth.com,
  app.workspacerecruit.com (Camurus), app.trinethire.com (Dren Bio) and money.usnews.com.
- Never-contact hosts seen and not contacted: darwinbox.in (Sai Life, Zydus), workforcenow.adp.com (Frontage, Arcutis,
  Precigen) and recruiting.paylocity.com links on vimian.com (not followed).

## Not reached
- Japanese and Chinese firms with script-rendered or regional recruit sites stay without counts: Sysmex, Chugai, Shionogi,
  Kyowa Kirin, PeptiDream, WuXi AppTec, Hansoh, Sino Biopharm and others (see rejected.tsv).
- "No line" firms whose wave 55 dead end was "no careers link on the homepage" were not retried (Eisai, Tsumura, JEOL, Ono,
  Sawai, Rovi and others), except the small ones in `in1.jsonl` and `in2.jsonl`.
- Hanko coordinates for the Orion office (see above).

## Follow-up: quant job counts (careers_quant.jsonl), 05:53 to 06:00 UTC
- I re-read the boards of the 105 firms in `quant_careers_current.jsonl` with `scripts/quant.py`. Each read went through
  t.py to boards-api.greenhouse.io, api.lever.co or api.ashbyhq.com, never jobs.ashbyhq.com. `scripts/qmake.py` wrote
  `careers_quant.jsonl`: **90 lines**. Each line repeats every field of the existing line and changes only jobs_total,
  jobs_early, jobs_by_city, checked (2026-12-30) and evidence. I checked this with a field-by-field diff. No offices added.
- How postings were counted:
  - Left out: talent-pool or general-application titles, and postings over a year old. On Greenhouse "over a year old" means
    `updated_at` before 2025-12-30, the same field the earlier count used. On Lever it means `createdAt`, on Ashby
    `publishedAt`, since those boards have no other date.
  - On Greenhouse, evergreen postings (first published over a year ago but updated since) are still counted. Evidence gives how
    many there are.
  - jobs_early counts titles with intern, graduate, new-grad, campus, early career, summer analyst or associate, apprentice,
    co-op or placement.
  - jobs_by_city uses the first part of each location label.
- Cubist (Point72 board filtered by /\bCubist\b/) and Jump Crypto (crypto filter) use the same filters as before, applied to
  title and description (`scripts/qfilter.py`).
- Skipped (15), with the existing lines left as they are:
  - Greenhouse EU boards (boards-api.eu.greenhouse.io is on the never-contact list): Man Group, Man AHL, Man Numeric,
    Winton, Quantbox Research, ISAM, B2C2.
  - Own site bars us: GSR (no robots.txt answer) and Wintermute (robots.txt bars us).
  - Board answers 404:
    - Verition: its careers page shows no board.
    - Quadrature: its site now links Greenhouse `quadraturecapital`.
    - Walleye: its site now links Greenhouse `walleyecapital-external-fulltime` and `walleyecapital-external-students`.
    - Radix: its careers URL job-boards.greenhouse.io/radixuniversity loads, but the stored slug's API answers 404.
    - These need a slug change at merge, which this task did not allow me to make.
  - Board empty and not confirmed as still linked: Marshall Wace (mwam.com/join-us no longer links it) and Presto Labs (its
    careers URL is on jobs.lever.co, which robots.txt denies us).
- Empty boards that the firm's site still links get jobs_total 0: TGS Management (Lever `tgsmc`) and APT Portfolio
  (Greenhouse `aptportfolio`).
- QRT: www.qube-rt.com's robots.txt answered HTTP 202 with a captcha page. I added qube-rt.com to refused_hosts.txt by hand.
  Its line stays because 203 of its 204 Greenhouse postings name QRT or Qube (the 90% rule).
- Big swings:
  - Tanius 8 to 0: all 8 postings were last updated over a year ago.
  - Old Mission 37 to 21: 15 Ashby postings were published over a year ago.
  - Ansatz 5 to 0: all 5 Lever postings were created over a year ago.
  - Aquatic 12 to 5.
  - IMC 151 to 139, but its early count fell from 34 to 14. HRT's early count fell from 13 to 5. These may partly reflect a
    different title rule from the earlier one.
  - Overall, the 90 firms went from 2,030 to 1,886 postings.
