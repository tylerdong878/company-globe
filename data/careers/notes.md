# Careers links, open roles and posted pay: notes

Checked 2026-11-30. Covers the 260 firms in `careers_firms.tsv`, in that order. In every record `match` is the firm's own
name, because the list comes from known_firms.tsv.

## Files

- `careers.jsonl`: one line per firm (260). It has the requested fields plus `ats_name` (the actual system, such as
  icims, moka or workable, when `ats` is `other`), `careers_status` (HTTP status we got for `careers_url`) and
  `kadoa_early`.
- `pay.jsonl`: 113 posted ranges for US intern and new-grad roles. It has the requested fields plus `ats`, `period`
  (year|hour|week|month|unspecified), `period_from` (how the period was known), `basis` (base|total) and `raw` (the
  posting's own words). Weekly, monthly and total-comp figures go in `other_low_usd`/`other_high_usd`, so the base and
  hourly fields only ever hold base pay.
- `kadoa_map.json`: each Kadoa firm name mapped to our name, with job counts.
- `careers.py`: the bulk script. It is re-runnable from the cache in `dl/cache` and spaces requests 0.7 s per host.
  `summarize.py` prints coverage. `patch*.py` are the edits I applied to `careers.py`; you can ignore them.
- `dl/`: downloads (untrusted), `crawl.jsonl` (per-firm crawl trace), `debug.jsonl` (boards that failed).

## Method

1. **Careers page.** The script fetches each homepage and scores its links (link text like Careers / Join us / Jobs /
   加入我们, and paths like /careers). It follows the best link and records the HTTP status. From there it looks for a
   students page (student, campus, intern, graduate, early careers, 校园, 实习) and for ATS links in the HTML. If the
   careers page shows no ATS link, it follows one "open positions" link. If the homepage has no careers link, it tries
   common paths (/careers, /join-us, /jobs …) and rejects soft-404s that just echo the homepage.
2. **ATS slugs.**
   - Most come from links on the firm's pages.
   - 12 come from the URLs of Kadoa postings: Qube, Brevan Howard, Marshall Wace, Bridgewater, ExodusPoint,
     Arrowstreet, Engineers Gate, Winton, Quadrature, Voloridge, Grasshopper and Stevens.
   - The rest were guessed from the firm's name or domain and checked against the Greenhouse, Lever and Ashby APIs. A
     guess counts only if the board's name matches the firm, the firm is named in its postings, and the offices fit.
     This was not done for mainland-China firms, which don't use these boards.
3. **Counts.** These come from the public board APIs: Greenhouse (`boards-api.greenhouse.io …?content=true`), Lever,
   Ashby (`includeCompensation=true`), SmartRecruiters, Workable and Personio. Two other sources are endpoints the
   firms' own careers pages load:
   - Workday: the careers site's own JSON endpoint (`/wday/cxs/…/jobs`). Totals come from the API; cities are counted
     from the first 200 postings only.
   - Jane Street: `janestreet.com/jobs/main.json`.
4. **Early roles.** A role counts as early when its title matches intern(ship), graduate, new grad, campus, early
   career, a year from 2025 to 2029, university, student, co-op, summer, placement or undergrad. Recruiter titles
   ("Campus Recruitment Specialist", "Campus Talent Associate") are excluded. For Jane Street, its `availability` field
   (Summer Internship / Full-Time: New Grad) is also used.
5. **Pay.** Only US early roles are covered. Sources, in order:
   - Greenhouse `pay_input_ranges` (fetched per job with `?pay_transparency=true`), then the posting text
     ("$X – $Y", "$X/hr to $Y/hr", "base salary is $X").
   - Lever `salaryRange`.
   - Ashby `compensation.summaryComponents` (Salary only).
   - Jane Street's `min_salary`/`max_salary` fields.

   Bonus, sign-on, relocation and housing amounts are skipped, and so are non-USD figures. When a posting gives one
   figure as a minimum ("starts at", "minimum"), `base_high_usd` is null.
6. **Kadoa.** I downloaded `public/data/jobs.json` once and counted rows per `firmName`. Firm names were mapped through
   known_firms names and aliases, plus a hand map for short names ("Susquehanna (SIG)", "Qube RT (QRT)", "IMC",
   "Tower Research" …).

## Kadoa dataset

- Repo: https://github.com/kadoa-org/quant-jobs. License: MIT (LICENSE file and GitHub API).
- Commit: `6f2595e82cb55b30f93ec64f1da2e8850fadcd68`, "Daily refresh: 2026-11-27".
- File: `public/data/jobs.json`. It has 4,484 postings from 89 firms.
- The README says the postings are scraped daily from public careers pages and "provided for research".
- It counts every role at a firm, not only quant roles. T. Rowe Price, PIMCO and Wellington, for example, include sales
  roles.
- 74 of our 260 firms appear in it. Where we also have an ATS count (54 firms), 49 agree within 10%. The rest differ
  because we combine two boards: Verition 21 vs 13, Arrowstreet 20 vs 14, DV Trading 70 vs 48, Walleye 14 vs 9,
  Quantbox 7 vs 3.
- Firms in Kadoa but not in our 260:
  - In known_firms: Wintermute (18), Geneva Trading (12), Group One Trading (11), Valkyrie Trading (5), B2C2 (5).
  - Not in known_firms: BlackRock (287, the parent firm), PIMCO, T. Rowe Price, Brookfield, Wellington, GAM, NBIM,
    Spark IM, Archimed, Marquette. Most are not quant firms; Marquette and Spark IM might be worth checking.

## Coverage (of 260 firms)

| field | firms |
|---|---|
| careers_url | 180 (171 loaded with HTTP 200) |
| students_url | 34 |
| ATS identified (`ats` != unknown) | 107: greenhouse 61, ashby 6, workday 5, lever 4, other 31 (moka 8, icims 2, successfactors 2, pinpoint 2, bamboohr 2, workable 2, eightfold, smartrecruiters, personio, teamtailor, taleo, jobvite, comeet, hibob, oracle, feishu, breezy, adp, Jane Street's own feed) |
| ats_slug with a working API | 81 |
| jobs_total / jobs_early / jobs_by_city | 80 / 80 / 76 (76 have >0 jobs; 57 have >0 early roles) |
| kadoa_jobs | 74 |
| any live count (jobs_total or kadoa_jobs) | 100 |
| pay.jsonl | 113 rows from 29 firms: 76 intern, 37 new_grad; 88 annual base, 12 hourly, 5 weekly, 2 monthly, 5 total-comp, 1 unspecified |

- Of the 82 currently tiered firms in this list, 69 have a careers URL and 57 have a live count.
- The open-role totals add up to 2,267, of which 390 are early-career roles.
- 14 firms have no website in our dataset.
- Most firms with nothing found are smaller Chinese private funds. Their sites have no careers page we could read, or
  they use Moka or Feishu, which have no public count API.

## Reliability and caveats

- **Careers URLs:**
  - 155 are homepage links; these are the strongest. 4 of them are weak matches: Arrowstreet, Evolution Labs, Mathisys
    and Wenbo.
  - 12 come from path probes and need a spot check: Bridgewater, GTS, Old Mission, PICTON, Quoniam, ISAM, Quantedge,
    Xuanyuan, ReadyState, Xitai, Universa and AlphaSimplex.
  - 3 were taken from Kadoa posting URLs because the homepage blocked us with a 403: Citadel, Citadel Securities and
    HRT. These are real paths but could not be loaded by our client.
  - 10 are the public ATS board URL, used because no careers link was found on the homepage: Qube, Winton,
    Squarepoint, Engineers Gate, Stevens, ExodusPoint, Aquatic, Radix, Edgestream and BlackEdge.
  - Two were fixed by hand: D. E. Shaw (the crawler had picked a sub-page) and Arrowstreet (its homepage links only a
    student page, so `careers_url` is its Workday board).
- **Dead or broken links:**
  - Parallax: its Greenhouse board is gone (404).
  - Prime Trading: the "Join Us" link on its homepage returns 404.
  - Barak Capital: the careers domain doesn't resolve.
  - Abama: the Moka link answers with a 302.
- **Probe matches:**
  - Accepted (board name and offices match): Point72, WorldQuant, HRT (`wehrtyou`), Squarepoint, IMC, Magnetar,
    Crabel, Wincent, Flowdesk, Edgestream.
  - Rejected because they belong to other companies:
    - ashby `dimensional`: Shenzhen and San Francisco postings.
    - greenhouse `lighthouse`: Barcelona and Ghent.
    - ashby `fulcrum`: Sydney and Canberra.
  - Not used: the empty Greenhouse board `optiver` (Optiver posts on its own site, so only the Kadoa count is filled).
  - Skipped: Marshall Wace's `mwamevents` board, which lists student events, not jobs. Marshall Wace's real board has 0
    open roles today (Kadoa has 1).
- **Units of a parent firm:**
  - Man AHL and Man Numeric are Man Group's Greenhouse board filtered by /AHL/ and /Numeric/ in the title, department
    or description. This is rough.
  - Cubist is Point72's board filtered by "Cubist".
  - Counts are null for BlackRock Systematic, PGIM QS, Schroders QEP, AllianzGI Systematic Equity, Federated Hermes
    MDT, Mackenzie GQE, O'Shaughnessy, Maverick Quantitative and AlphaSimplex (Virtus's Workday board).
- **Cities:** `jobs_by_city` counts a multi-location posting once in each of its cities, so the sum can be larger than
  `jobs_total`. City names are only lightly normalised (NYC→New York, LDN→London, HKG→Hong Kong …). A few region names
  remain, such as "Massachusetts" and "Europe", and "(multiple)" marks Workday's "N Locations".
- **Students URLs:** links that were single postings, news stories, awards or blog posts were dropped (17 of them),
  which leaves 34. Spot-check WizardQuant-style "career/<role>" pages if you want more.
- **Pay:** numbers are copied as the boards state them. Many intern figures are annualized base rates, for example:
  - Jane Street $300,000 (its `min_salary`/`max_salary` fields)
  - Five Rings "Annual Base Salary: $300,000"
  - IMC $250,000, PDT $225,000
  - Point72 $90k–$300k "prorated"
  - Squarepoint: minimum base "if located in New York"

  `period_from` says whether the period was stated or inferred from the size of the number. 41 rows rely on the
  number's size. Most are Greenhouse `pay_input_ranges` whose label has no period word: for example, "US Pay Range:
  50-60 USD" is read as hourly and "Salary Range: 250,000-300,000" as annual. Maven's and Bridgewater's ranges are total compensation (`basis: total`), not base. Acadian posts
  $50/hr (Master's) or $65/hr (PhD); only $50 is recorded as the low.
- `checked` is 2026-11-30 for every row. Pay `date` is the posting's updated or published date from the board.

## Blocked or unreachable (not worked around)

- HTTP 403 on the homepage: Hudson River Trading, Qube, Citadel, Citadel Securities, Da Vinci, Mackenzie.
- TLS certificate failures: careers.point72.com, Mingshi, Micro Trading, HBK, AllianzGI. CTS Global timed out during the
  TLS handshake.
- DNS failures: Hantak, barakmarketmaking.com. Innovation AM refused the connection.

## Candidates to add to known_firms

- Marquette Partners: Kadoa's `firmType` is "proprietary"; 3 open roles.
- Spark IM: Kadoa's `firmType` is "hedge_fund"; 5 open roles. Archimed is private equity, so leave it out.
- Wintermute, Geneva Trading, Group One Trading, Valkyrie Trading and B2C2 are already in known_firms but not in the
  careers list. They have live Kadoa counts and could be added to the next careers pass.
