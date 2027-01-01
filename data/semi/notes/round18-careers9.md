# Semi careers, wave 22 (careers_semi9), 2026-12-19 UTC

No web searches; every request through tools/t.py (robots.txt checked first). Started 11:26 UTC; deadline moved to 11:35, so short.
Scripts: work/p1.py (careers page -> board links), work/p2.py (count patterns), work/av.py (Avature pager), work/an1.py.

## careers.jsonl (1 line)
- TSMC 804 open roles: tsmc.com careers page links TSMC's own Avature portal careers.tsmc.com; SearchJobs showed "1-10 of 804 results"
  (2026-12-19). jobs_early and jobs_by_city left null. av.py's jobRecordsPerPage=100 was ignored (10 per page), so stepping by 100 read
  only 84 postings. Next round: rerun av.py with per=10 (about 81 pages). Those 84 postings give locations as country or state labels
  (Taiwan, USA-Arizona, USA-Washington, USA-California, Japan-Yokohama, Germany-Dresden, Japan-Kumamoto), and employment types include 'Intern'.

## Found but not counted (next round)
- Sandisk: careers page links Avature avature.sandisk.com/Careers (SearchJobs at /Careers/SearchJobs); same pager should work (use per=10).
- UTAC: Dayforce jobs.dayforcehcm.com/en-US/utac/CANDIDATEPORTAL loads (200, Next.js); its __NEXT_DATA__ dehydratedState held no count. Try the Dayforce search API after a robots check.
- Powertech: pti.com.tw/en/hr/job links its own eservice.pti.com.tw/NewEmpReg/JobList.aspx (ASP.NET, list not in static HTML) and a 104.com.tw company page (not read).
- Amkor: amkor.com/careers has per-country pages (/careers/china/, /korea/, /malaysia/, /philippines/ ...); not opened.

## For a human
- TSMC's 804 is Avature's total for careers.tsmc.com. It includes Taiwan, US (Arizona/Washington/California), Japan and Dresden postings.
  ESMC's separate Personio board is not added.

## Not reached
- Qualcomm, ASML, Infineon (earlier rounds: Eightfold API or site robots-barred), Shin-Etsu, Rohm, Tokyo Electron, and every other no-count/no-line firm in targets.tsv.
