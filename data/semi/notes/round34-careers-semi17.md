# Semi careers, wave 38 (careers_semi17), 2026-12-22 UTC

Started 12:31 UTC (deadline 13:00). No web searches. Requests through tools/t.py, with tools/rfc.py (copied from
wave 37: RFC 9309 reading of robots.txt, every one of ClaudeBot, anthropic-ai, Claude-Web and * must be allowed).

## Processes (wave 38)
- work/sd3.py PID 444 (Sandisk Avature job pages, resumes wave 37's work/sd_jobs.jsonl, stops 12:49 UTC).
- work/zy5.py PID 507 (Beisen zhiye job API: Awinic, Bestechnic, Bright Power, Kunlunxin; finished).
- work/zy5.py second launch (quantum: CIQTEK, SpinQ), PID in work/zyq.pid.

## Beisen zhiye portals (semi)
- POST /api/Jobad/GetJobAdPageList (PortalId from the page) answered for all four; every posting read (one page each).
  Awinic 60 (all social hires), Bestechnic 84, Bright Power 143, Kunlunxin 66. Counts are all recruitment types on
  the portal. jobs_early = campus (校园招聘) + intern (实习生招聘) postings. jobs_by_city counts postings per listed
  city (city taken from the 省·市 location label; a posting listing two cities counts in both; '全国' (nationwide)
  and '美国' (USA, Awinic 1) are left out of jobs_by_city).
- Offices (review.jsonl): only cities named by 2+ postings that list that city alone (single-city postings).
  Awinic: Shenzhen, Suzhou; Bestechnic: Chengdu, Hangzhou, Wuhan; Bright Power: Chengdu, Shenzhen, Hangzhou, Nanjing,
  Suzhou. City-centre pins from ../known_pins.tsv.
- Borderline, not added: Kunlunxin Hangzhou (29 postings, all multi-city 'Beijing/Shanghai/Shenzhen/Hangzhou' lists);
  Awinic Beijing 12, Chengdu 7, Xi'an 5, Wuxi 5, Harbin 4 (mostly multi-city postings, at most 1 single-city each).

## Quantum (careers_quantum.jsonl, review_quantum.jsonl)
- CIQTEK 76 and SpinQ 27 from their Beisen zhiye portals (same API). Offices: CIQTEK Wuxi (10), Guangzhou (4);
  SpinQ Chengdu (5) (single-city postings). CIQTEK's 1 Germany (德国) posting left out.
- HiBob boards: GET https://<sub>.careers.hibob.com/api/job-ad answers JSON when sent the header
  'companyidentifier: <sub>' (the board's own subdomain, which the page's script sends; not a key or token).
  Diraq 15 (wave 26 saw HTTP 401 without the header), Xanadu 82 (Toronto 68, 'United States' 13, Remote 1 as HiBob
  site labels). A human should confirm this header use is acceptable.
- ID Quantique: careers page links Greenhouse 'idquantique'; the API answered an empty job list -> 0.
- Archer Materials: own page says "We don't have any open roles right now" -> 0.
- Quantum Secure Encryption: own careers page lists 3 job pages -> 3.
- ZuriQ: new line, careers_url https://zuriq.com/team ('See openings'), no count.
- Diraq board sites Santa Monica (6 ads) vs our 'Los Angeles' office: not added (likely the same site). Xanadu has
  3 titles naming Santa Clara, CA under site 'United States': not added.

## Advanced Energy (new line)
- Homepage -> careers page -> SuccessFactors career site jobs.advanced-energy.com (robots allows /search/).
  'Showing 1 to 25 of 321 Jobs'; all 321 listings read (13 pages). review.jsonl adds Quezon City 40, Eden Prairie 12,
  Pune 11, Littlehampton 6, Redwood City 5, Hong Kong 4 (no remote flag on that site; listings by city).

## Seven semi targets with no earlier rejection row (work/q7.jsonl)
- Careers-URL lines (no count): CVD Equipment (/employment/), Global Standard Technology (m61.php), Mirae Corporation
  (/en/page/personnel), NextSilicon (/careers), PSK Holdings (/career/career.php). OXMIQ Labs: no careers link.
- Corintis: careers.corintis.com is a Teamtailor site; its /jobs page lists 15 distinct job pages (most in Lausanne,
  some remote). If Teamtailor paginates that page, 15 could be a first page only: a human may confirm.

## Sandisk (resumed wave 37's job-page read)
- work/sd3.py read job pages until 12:49 UTC: 533 of the 559 sitemap job pages (all HTTP 200, live with Apply).
  New careers line repeats wave 37's fields (559 total, 48 early) and adds jobs_by_city from the City field of the
  pages read (Bengaluru spelling variants merged), marked as partial in evidence (26 pages not read).
- review.jsonl: Sandisk adds Batu Kawan (143), Seoul (6) and Zhubei (2) from on-site or hybrid postings; Shinagawa (4, a Tokyo ward; Tokyo is listed) left out.

## Outcome (2026-12-22, ~12:51 UTC)
- careers.jsonl (semi): Awinic 60, Bestechnic 84, Bright Power 143, Kunlunxin 66, Advanced Energy 321 (new line),
  Corintis 15 (new line), careers-URL-only lines for CVD Equipment, Global Standard Technology, Mirae Corporation,
  NextSilicon, PSK Holdings; Sandisk jobs_by_city.
- careers_quantum.jsonl: CIQTEK 76, SpinQ 27, Diraq 15, Xanadu 82, ID Quantique 0, Archer Materials 0,
  Quantum Secure Encryption 3, ZuriQ (URL only).
- review.jsonl (semi, checker 0 issues): Awinic, Bestechnic, Bright Power, Advanced Energy, Sandisk.
  review_quantum.jsonl (quantum checker 0 issues): CIQTEK, SpinQ.
- All my processes (444, 507, the second zy5.py, q.py) ended on their own.

## For a human
- HiBob 'companyidentifier' header use (Diraq, Xanadu).
- Zhiye offices use single-city postings only; campus postings count as on-site.
- Advanced Energy offices: its site has no remote flag; Quezon City (40) looks like a shared-services site.
- Sandisk jobs_by_city is from 533 of 559 pages.
- Corintis 15 may be a first page of its Teamtailor list.

## Not reached
- Sandisk's last 26 job pages; Qualcomm and Micron (429 / robots, skipped as told); Infineon jobs_early.
- Quantum: Sparrow Quantum (Teamtailor by script), Quantum Machines (Comeet token), Qubit Pharmaceuticals,
  Quantum eMotion, ORCA, SEEQC, QNu Labs, Origin Quantum, Bose Quantum: no count read (see rejected.tsv).
- Edwards Vacuum (job-site host not found), Tokyo Electron group board, Dayforce (UTAC, SkyWater), SiMa.ai Jobvite.
