# Semi careers, wave 26 (careers_semi12), 2026-12-20 UTC

Started 03:19 UTC (deadline 03:30). No web searches; every request through tools/t.py (robots.txt checked first).
Scripts: work/p1.py (path probe /careers, /career, /recruit, /en/careers, /jobs, /careers/, /recruit/ over the 29
"no careers link in HTML" homepages; three background runs, PIDs 625-627, all finished), work/e1.py (Eightfold APIs,
PID 628, finished), work/w1.py + w2.py (Tokyo Electron Workday boards, Sandisk Avature), work/v1.py (check path hits).

## Output
- careers.jsonl: 1 line. Tokyo Electron: 80 open roles = sum of the five regional Workday boards that tel.com/careers
  links (tel.wd3: TET_Career Taiwan 52, TEE_Careers Europe 11, TES_Career China 8, TSI_Career Singapore 6, TMY_Career
  Malaysia 3), read 2026-12-20 via the cxs jobs API; jobs_by_city from the location facets; jobs_early null.
- review.jsonl: empty. Checker: 0 issues.
- rejected.tsv: 33 rows (29 path-probed firms + Infineon, Qualcomm, Micron, Sandisk).

## Dead ends (don't repeat)
- Eightfold job APIs (/api/apply/v2/jobs) are robots-barred on jobs.infineon.com, careers.qualcomm.com and micron.eightfold.ai.
- Sandisk Avature SearchJobs with jobOffset/jobRecordsPerPage: 200 but still no count or rows statically.
- Path probes answered 404 (or 403 for SK hynix, a 404.aspx page for Chipmore) at all 7 paths for 23 firms; JoulWatt's
  robots.txt gave no answer (stay away).
- Path hits that load 200 but are script shells with no careers text: Inficon /careers (410 bytes), SFA Semicon /careers
  (cookie challenge, ?ckattempt=1), OmniVision Group /careers, Hygon /careers, nepes ark /careers. Not written as lines.

## For a human
- Tokyo Electron's 80 covers only TEL's Taiwan, Europe, China, Singapore and Malaysia boards; Japan (home recruiting) and
  the US are not on them. The 2026-12-13 line left the count null for that reason; decide whether a regional sum belongs in
  jobs_total. City merges: Hsinchu = Workday labels Hsinchu 18 + HsinChu1 2 + HsinChu2 12; Kaohsiung = label "Sanmin".
- TEL board cities with 2+ postings that may be missing offices (not written to review.jsonl for lack of time): Hsinchu,
  Tainan, Linkou, Taichung, Fengyuan, Kaohsiung, Dresden, Maynooth, Vimercate, Singapore, Penang, Hefei, Shanghai, Shenzhen.
- Inficon, SFA Semicon, OmniVision, Hygon, nepes ark /careers paths exist (HTTP 200) but need a browser to confirm.

## Not reached
- Amkor per-country pages, ASML, JCET, UTAC (Dayforce), Moka/Beisen list endpoints (AMEC, Cambricon, Iluvatar, CXMT, SMIC),
  and every other no-count / no-line firm in targets.tsv after the 29 path-probe firms.
