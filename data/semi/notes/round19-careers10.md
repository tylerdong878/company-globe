# Semi careers, wave 23 (careers_semi10), 2026-12-19 UTC

Started 11:45 UTC (deadline 11:55), so very short. No web searches; all requests via tools/t.py (robots checked).
Scripts: work/s1.py, work/s2.py (count patterns), work/feed.py (Avature RSS pager), work/av.py (wave 22 pager, path fixed).

## Sandisk (not counted)
- avature.sandisk.com/Careers/SearchJobs returns 200 but the list is rendered by JS (portalpacks); static HTML has no
  <article> rows and no "N results" label. Its RSS feed /Careers/SearchJobs/feed/ gives only the 20 newest postings;
  jobRecordsPerPage and jobOffset are ignored on the feed. Next round: find the portal's JSON endpoint (look in the
  portalpacks JS bundle) or try /Careers/SearchJobs/?jobOffset=N&jobRecordsPerPage=10 with a browser-like Accept header.

## TSMC rerun
- Ran av.py at per=10 on careers.tsmc.com/en_US/careers/SearchJobs (see below for result).

## Amkor (not counted; no single board)
- amkor.com/careers/<country>/ pages (all 200, 2026-12-19) point to different systems: United States ->
  SuccessFactors career8.successfactors.com/career?company=amkor; Korea -> amkor.recruiter.co.kr; Taiwan ->
  careers.amkor.com.tw; Japan -> mynavi (job.mynavi.jp corp205279); Philippines, Malaysia, China, Vietnam, Portugal ->
  email only (mailto lists of open roles on the page itself). No company-wide count exists; a total would mean summing
  SuccessFactors (US) + recruiter.co.kr + careers.amkor.com.tw + the mailto role lists. Not attempted in this short round.
- Result: all 804 unique postings read (2026-12-19). First run stopped at offset 350 (page returned 0 rows once);
  resumed with work/av2.py from 350 and it ran to 804. careers.jsonl: TSMC line repeated with jobs_early 35
  (27 'Intern' type + 8 intern/graduate/trainee/student titles). jobs_by_city left null: locations are country/state
  labels (Taiwan 355, USA-Arizona 236, Japan-Kumamoto 70, USA-California 39, USA-Washington 37, Germany-Dresden 31,
  Japan-Yokohama 19, Germany-Munich 8, CA-Ontario 3, USA-Texas 3, Japan-Tsukuba 2, Korea 1). A human could map
  USA-Arizona -> Phoenix, Japan-Kumamoto -> Kikuyo/Kumamoto, Germany-Dresden -> Dresden, USA-Washington -> Camas.

## For a human
- TSMC jobs_by_city: decide whether to map Avature's state/country labels to cities (above). Taiwan's 355 cannot be split.
- Sandisk/Amkor: see above; no count written.

## Not reached
- UTAC (Dayforce search API), Powertech (eservice.pti.com.tw ASP.NET list, 104.com.tw page), Qualcomm, ASML, Infineon,
  Shin-Etsu, Rohm, Tokyo Electron, Resonac, JCET, SMIC, Kioxia, Ferrotec and the rest of targets.tsv.
