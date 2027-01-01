# Semi careers, wave 37 (careers_semi16), 2026-12-22 UTC

Started 12:03 UTC (after the usage reset; deadline 14:05). No web searches; requests through tools/t.py, and for the
RFC 9309 reading of robots.txt through tools/rfc.py (my wrapper: groups chosen per RFC 9309, longest matching rule
wins, Allow wins ties; every one of ClaudeBot, anthropic-ai, Claude-Web and * must be allowed; t.py's robots cache and
1.1 s per-host wait).

## Eightfold boards (project decision: RFC 9309 reading)
- jobs.infineon.com, careers.qualcomm.com, careers.micron.com and micron.eightfold.ai all have the same robots.txt:
  `User-agent: *`, `Disallow: /`, `Allow: /$`, `Allow: /careers`, `Allow: /api/apply`, `Allow: /api/pcsx`, ... Under
  RFC 9309 /api/apply and /api/pcsx are allowed.
- Infineon: /api/apply/v2/jobs answered HTTP 403 with the JSON message 'Not authorized for PCSX' (the site has moved to
  Eightfold's PCSX search), so I read /api/pcsx/search?domain=infineon.com (also an explicit Allow line). Count 1315.
  Paged 10 per request at ~2.3 s; the host answered 429 at page 27 (start=260), so I stopped (no retry this wave).
  jobs_by_city is the board's own location-filter list (9 locations with counts; Dresden, a big site, is not in that
  list, so it is not a full top-cities list). jobs_early not counted.
  review.jsonl adds 18 on-site cities from the 260 newest postings (see below).
- Qualcomm and Micron: the first /api/pcsx request to each answered HTTP 429 ('Please try again later'), right after the
  Infineon request (likely one Eightfold rate limiter across hosts). Not retried this wave (wave-33 rule).

## Processes (wave 37)
- e3.py PID 4494 (Infineon pager, ended on 429); rb.py PID 5543 (robots re-check of earlier 'robots bars' rows under
  RFC 9309, output work/rb.jsonl); sd3.py PID 8529 (Sandisk Avature job pages); j2.py PID 9122 (no-count careers pages
  not reached by wave 36's j.py); zy5.py PID 10278 (Beisen zhiye job API for 8 firms) and a second zy5.py for Naura.

## RFC 9309 re-check of earlier robots denials (work/rb.jsonl)
- 14 hosts re-read: still barred under RFC 9309: jobs.vishay.com, www.sanan-e.com, www.sony-semicon.com, www.diodes.com,
  www.macom.com, recruiting(2).ultipro.com, www.winfoundry.com, www.hwatsing.com. 104.com.tw answers 403 on
  robots.txt (treated as a refusal, not used). www.nsig.com is allowed under RFC 9309 (it was denied by Python's
  first-match parser).
- career8.successfactors.com (Amkor's US board, career?company=amkor) is barred under both readings (`Disallow: /*company`).

## Other findings (wave 37)
- Sandisk: Avature site avature.sandisk.com/Careers (robots allows /Careers; only /Careers/*qtvc= is barred). Count is
  the distinct JobDetail pages in /Careers/sitemap.xml; job pages were read one by one (work/sd_jobs.jsonl) to check
  they are live and get City / Work Mode, stopped at wrap-up before all 559 were read, so no jobs_by_city or offices
  (the pages read show on-site roles in Batu Kawan, Penang, which our data lacks: next wave can add it).
- Beisen zhiye portals: the page's inline BSGlobal gives PortalId; POST /api/Jobad/GetJobAdPageList with PageIndex,
  PageSize 100, PortalId answers JSON with Count and items (LocNames, Category). Naura's career.naura.com is a zhiye
  portal too. Counts are all recruitment types on the portal (social + campus + intern).
- Ampleon 13 and ACM Research 5 from their own careers pages (ACM's list includes posts dated 2024-2025).
- Dayforce (UTAC, SkyWater): robots.txt at jobs.dayforcehcm.com has comments only (no rules); the app's search API is
  POST /api/geo/<clientNamespace>/jobposting/search (from its _app bundle); the request body was not worked out.
- Amkor: US page links career8.successfactors.com (barred: `Disallow: /*company`); Korea links amkor.recruiter.co.kr.
- Beisen's JS host tcdn.bstatics.com is barred by robots under RFC 9309.

## Outcome (wrap-up, 2026-12-22)
- careers.jsonl: Infineon 1315, Sandisk 559, Ampleon 13, ACM Research 5, plus the zhiye lines fin.py wrote (see final
  reply). review.jsonl: 1 record, Infineon, 18 on-site cities. rejected.tsv: Qualcomm, Micron (429).

## For a human
- /api/pcsx (not /api/apply) was used for Infineon because /api/apply answered 403 'Not authorized for PCSX'; both are
  explicit Allow lines. Confirm this fits the project decision.
- Infineon jobs_by_city is the board's 9-location filter list (Dresden missing), Malacca written as Melaka.
- Infineon offices from 260 of 1315 postings; borderline: Ipoh, Dallas, Livonia, Bangkok (2-4 postings each), Penang
  (board label is the state; pinned at George Town), Munich left out (HQ campus is in Neubiberg).
- Sandisk count is from the sitemap (all lastmod 2026-10-29); spot-checked pages were live.

## Not reached
- Qualcomm and Micron Eightfold boards (429; retry next wave, slowly); Infineon jobs_early and the other 1055 postings.
- Sandisk jobs_by_city and offices (job-page read stopped part way; resume work/sd3.py, it skips done ids).
- j2.py scan of no-count careers pages not reached by wave 36 stopped at wrap-up (work/j2.jsonl): Tazmo lists 7
  job-type pages (not counted). Dayforce (UTAC, SkyWater) search body; Zeiss widget; ASML (Sitecore search needs a key).
- Quantum targets (careers_quantum.jsonl not written). rejected.tsv does not list every firm scanned this wave.
