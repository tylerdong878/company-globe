# Semi careers, wave 36 (careers_semi15), 2026-12-21 UTC

Started 09:23 UTC (deadline 10:10). No web searches; every request through tools/t.py (robots.txt checked first).
Static homepage/careers-page scanning was exhausted by wave 34, so this wave tried new routes:

1. work/g.py: board-slug guesses (domain name, firm name, firm name without generic words) on the public APIs of
   Greenhouse (board name must match the firm), Lever and Ashby (60%+ of posting texts must name the firm), one
   background process per ATS host (PIDs 3649 gh, 3651 lv, 3652 ab; stop time 09:57). Output work/g_*.jsonl.
2. work/r.py (PID 5323): for no-count firms whose careers link is on its own careers host, read <host>/sitemap.xml and
   keep it if it is a SuccessFactors-style RSS job feed (<item> with g:employer). Output work/r.jsonl.
3. work/j.py (PID 6062): load each no-count careers page once and count schema.org JobPosting blocks and links that
   look like single postings. Output work/j.jsonl.

## Findings
- Skyworks Solutions: careers.skyworksinc.com/sitemap.xml is the career site's RSS job feed: 424 postings, all employer
  'Skyworks', 184 intern/co-op titles. Counted line written; review.jsonl adds 17 on-site posting cities we lack
  (Austin 26, Bengaluru 24, San Jose 21, Apopka 14, Mexicali 11, Andover 9, Chelmsford 8, Ottawa 7, Cedar Rapids 5,
  Chandler 4, Taipei 4, Milpitas 4, Fort Lauderdale 4, Hanoi 3, Barcelona 3, Nashua 3, Reading 2).
- Horiba: the int careers page lists 38 postings (no pagination); counted line; review.jsonl adds Reno 6, Darmstadt 3,
  Austin 2, Leichlingen 2, Piscataway 2 (Montpellier left out: the page maps it to the Grabels office we have).
- Oracle Recruiting Cloud public API (`/hcmRestApi/resources/latest/recruitingCEJobRequisitions?...finder=findReqs;siteNumber=CX_n`)
  works and robots allows it: Kulicke & Soffa (careers.kns.com is a vanity domain; its page's data-apibaseurl names
  etyy.fa.ap2.oraclecloud.com, site CX_1) 94 postings, review adds Kaohsiung 4 and Hsinchu City 2; Mattson Technology
  (eidg.fa.us6, CX_2, linked from its homepage) 48 postings. Mattson's 3 Taylor, TX postings are all Field Service
  Engineers (likely at a customer fab), so no office added.
- SuccessFactors career sites: the search page states "Showing 1 to 15 of N Jobs" and /sitemap.xml lists the job
  pages. AT&S (career.ats.net, 'Job Portal' on ats.net) 106 postings + 1 speculative application; review adds Pune
  (3 postings and an 'IT SSC Pune' speculative application; one mentions a hybrid option: human check).
- d.vinci: SUSS MicroTec's career.suss.com/sitemap.xml lists 111 distinct job ids (3 sampled pages live with apply
  links), so wave 34's dead end is solved through the sitemap.
- Own-site lists: Raith 16 (raith.com/company/career/jobs/, 18 /openpositions/ links less 2 open applications),
  BE Semiconductor Industries 26 vacancy PDFs (Singapore 15, Netherlands 6, Switzerland 4, USA 1 folders), Aixtron 110
  distinct postings on its stellenangebote page, Valens 2, Kalray 12 (8 internships), Weebit Nano 6, Axiro 13,
  Kaynes Semicon 10, Global Communication Semiconductors 4 (job-description PDFs), iPronics 25 (Sesame HR board
  app.sesametime.com/jobs/ipronicsprogrammablephotonicssl linked from ipronics.com/careers; Valencia 15, Santa Clara 2,
  6 listings say only 'Taiwan'), EFFECT Photonics 4 (from its WordPress career-sitemap.xml, lastmod 2026-12-21).
- work/s2.py (PID 8947) followed j.py and read each careers host's /sitemap.xml for job sub-sitemaps; that is how
  Valens, EFFECT Photonics, SUSS and the Kaynes/iPronics checks were found.
- Slug guessing (work/g.py) found no new real board: every name match was a same-name trap (Greenhouse 'taiwan' and
  'korea' = Sony SIE boards, 'disco' = DISCO legal tech, Ashby 'psi', 'alt' (collectibles), Lever 'horizon'). Large
  Asian firms don't use these ATSs; keep the board-name / posting-text checks if this is rerun.
- Quantum (work/gq.py, same slug scan on targets_quantum.tsv): no usable board. ID Quantique's Greenhouse board
  'idquantique' (board name ID Quantique) has 0 jobs; 'orca' boards are ORCA Service Technologies (Greenhouse) and an
  Ashby board with one 'Open Application'; Project Eleven's Ashby board exists but the firm's robots.txt bars us, so
  no line; Xanadu and Diraq use HiBob career sites (script apps, no public count API found). careers_quantum.jsonl
  was not written.

## Output (2026-12-21, 09:58 UTC)
- careers.jsonl 19 lines, all with counts: Skyworks 424, SUSS MicroTec 111, Aixtron 110, AT&S 106, Kulicke & Soffa 94,
  Mattson 48, Horiba 38, BESI 26, iPronics 25, Raith 16, Axiro 13, Kalray 12, Kaynes Semicon 10, Silicon Craft 7,
  Weebit Nano 6, EFFECT Photonics 4, Global Communication Semiconductors 4, Silanna 3, Valens 2. New-firm lines (no
  earlier line): Kulicke & Soffa, Mattson, AT&S, Raith; the rest repeat the current line's fields and add the count.
- review.jsonl 4 records, 25 offices (Skyworks 17, Horiba 5, K&S 2, AT&S 1); checker 0 issues.
- rejected.tsv: every scanned target with no line (scan results per firm), quantum rows prefixed.
- careers_quantum.jsonl: none.

## Dead ends (don't repeat)
- SmartRecruiters' API host (api.smartrecruiters.com) robots.txt: `User-agent: * / Disallow: /` (only LinkedInBot is
  allowed): no SmartRecruiters counts. work/g_sr.jsonl is all robots denials.
- UltiPro/UKG (recruiting*.ultipro.com): robots.txt disallows */JobBoardView, which holds the search API (Siltronic
  SIL1005SILT, Ultra Clean ULT1005UCH boards found from their careers pages; not read).
- Skyworks' search page (/search/) loads results from /services/ (robots-disallowed); the sitemap.xml feed is the way.
- NXP Workday guess nxp.wd1/wd3/wd5 site 'careers' answered 422 (wrong tenant/site); no NXP board found.
- Edwards Vacuum's join-us page links no job board in static HTML; ASML's find-your-job page has no count in static HTML.
- Rohm's careers page links a Personio board (rohm-semiconductor.jobs.personio.de): a regional (Germany) subsidiary
  board, not the group, so not used as a group count.

## For a human
- Eightfold career sites (jobs.infineon.com for Infineon, careers.qualcomm.com for Qualcomm) have robots.txt
  `User-agent: *`, `Disallow: /`, then `Allow: /careers`, `Allow: /api/apply`, `Allow: /api/pcsx`. Under RFC 9309
  (longest match wins, as Google reads it) the job API is allowed; Python's robotparser (first match, used by t.py)
  denies it. Not fetched. If the owner accepts the RFC reading, `/api/apply/v2/jobs?domain=<firm>.com` would give
  counts for both (Infineon 57k and Qualcomm 52k employees).
- Skyworks: Apopka, Chandler and Fort Lauderdale (and Greensboro/Richardson/Hillsboro already in the data) look like
  former Qorvo sites; the feed lists them as employer 'Skyworks', and our data has no separate Qorvo.
- Horiba: Japanese recruiting is not on the int careers page, so 38 understates the group.
- Counts read from a site's sitemap (SUSS 111, AT&S cross-checked with its search page's 'of 107 Jobs', EFFECT
  Photonics 4) assume the sitemap lists only live postings; SUSS was spot-checked (3 of 3 live).
- Aixtron 110 and BESI 26 are page-link counts with no pagination seen; EV Group's 12 links were not counted (may be a
  teaser list). Imagination Technologies uses a PageUp widget loaded by script (no instance id in HTML): not counted.
- AT&S Pune office: 3 postings plus an 'IT SSC Pune' speculative application; one mentions a hybrid option.

## Not reached / left
- Eightfold boards (Infineon, Qualcomm, Micron) pending the robots.txt reading above; iCIMS boards (MaxLinear, PDF
  Solutions) and careers.amd.com gave no robots answer; HiBob (Xanadu, Diraq) and PageUp (Imagination) need a browser.
- j.py/s2.py stopped at 09:55/09:57 before the last no-count firms (careers hosts different from the firm's site are
  last in their order); Lever slug scan stopped at 09:57 before the end of the list (see work/g_lv.jsonl line count).
