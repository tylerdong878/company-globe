# Semi careers, wave 28 (careers_semi13), 2026-12-20 UTC

Started 07:35 UTC (deadline 07:47). No web searches; every request through tools/t.py (robots.txt checked first).
Scripts: work/a1-a4.py (Amkor, ASML, JCET pages), work/s1.py (bulk scan of targets.tsv "no count" careers pages for
Workday/Greenhouse/Lever/Ashby/SmartRecruiters links, then their public APIs; output work/scan.jsonl, one line per firm).

## Leads from wave 26
- Amkor: amkor.com/careers/ links 12 country pages (china, france, germany, japan, korea, malaysia, philippines, portugal,
  singapore, taiwan, united-states, vietnam). Only three link a job system: US -> career8.successfactors.com
  (company=amkor; robots.txt bars us), Korea -> amkor.recruiter.co.kr (Korean ATS, home page only, no list API seen),
  Japan -> job.mynavi.jp (graduate recruiting). No count. Dead end unless a human reads the boards in a browser.
- ASML: find-your-job is a Next.js/Sitecore page that loads jobs in the browser; __NEXT_DATA__ has no rows or count and
  the page links no outside ATS. The API is in the JS bundles (not read: time). Dead end for static reads.
- JCET: careers page links only LinkedIn China (barred). Dead end.

## Bulk scan (work/s1.py, one background run, stopped itself at its 300 s cap)
- Read the careers_url of the biggest "no count" firms in targets.tsv (skipping the 33 wave-26 rejects, Tokyo Electron,
  UTAC, Amkor, ASML, JCET): Shin-Etsu Chemical down to BE Semiconductor Industries (62 firms) (see work/scan.jsonl and rejected.tsv). None had a
  Workday, Greenhouse, Lever, Ashby or SmartRecruiters link in static HTML, so no counts were read.
- Robots: robots.txt gave no answer (status 0) for the careers hosts of the firms rejected with ROBOTS_DENY(0) in rejected.tsv (Yangtze Memory Technologies, United Nova Technology, Unigroup Guoxin, National Silicon Industry Group and any others listed there): stay away.
- Rohm: careers page links rohm-semiconductor.jobs.personio.de (ROHM Semiconductor GmbH, Europe only): a regional board,
  not a firm total, so not used (same rule as Tokyo Electron).
- Chipbond: jobs.chipbond.com.tw/ow/vacanciesList is a 2 KB script shell, no rows statically.

## Output
- careers.jsonl: 0 lines. review.jsonl: 0 lines. rejected.tsv: 65 rows (3 lead firms + 62 scanned firms).

## For a human
- Amkor: the US SuccessFactors board (robots-barred for us) and the Korea board amkor.recruiter.co.kr need a browser.
- ASML: the job search API sits in its JS bundles; a human could check whether it is a public, robots-allowed endpoint.

## Not reached
- every "no count" firm in targets.tsv after BE Semiconductor Industries, all 225 "no line" firms (STMicroelectronics first), UTAC, the
  Moka/Beisen endpoints (AMEC, Cambricon, Iluvatar, CXMT, SMIC). Most Asian firms here show no ATS link statically;
  a future pass should look for sites' own JSON job APIs instead.
