# Semi careers, wave 41 (careers_semi19), 2026-12-24 UTC

Started 16:01 UTC; told to wrap up at about 16:08 UTC. No web searches. Requests went through tools/g.py: a wrapper
around tools/rfc.py (RFC 9309 robots reading, copied from wave 40) and t.py. It checks a per-host refusal memory
(dl/refused.json) before every request and skips the BRIEF's never-contact hosts. After a host's first 403, 429, 430,
empty 202 or bot-check page, that host gets no more requests.

## careers.jsonl (10 lines)
- Eswin Material: Beisen portal eswin-si.zhiye.com, API GetJobAdPageList Count 78, all read. Campus 52, experienced 18,
  skilled trades 6, intern 2. jobs_early 54 (campus + intern). By city: Xi'an 31, Wuhan 19, Hefei 15, Beijing 13.
- Southchip (new line): www.southchip.com/recruitment -> nanxin.zhiye.com. Count 198, all read in 2 pages. Campus 115,
  experienced 82, intern 1, so jobs_early 116. By city (a multi-city posting counts in each city): Shanghai 177,
  Chengdu 54, Shenzhen 45, Beijing 27, Nanjing 20, Zhuhai 18, Xi'an 18, Hangzhou 14. Postings labelled only with a
  country (Korea 12, Germany 11) are left out.
- Zbit Semi (new line): the firm's own job table lists 7 postings, all dated 2025-01-21. Hefei 5, Shanghai 7.
- Link-only new lines (homepage -> careers page, HTTP 200):
  - MEMSensing: Join.html, plus Moka boards 45044 (experienced) and 45045 (campus). Moka's API is encrypted.
  - Orient Semiconductor Electronics: /about/careers. The scan's first link was broken.
  - Takatori: /recruit/index.html. It links takatori-recruit.com and Mynavi 2027 (students_url, not loaded).
  - Thinkon Semiconductor: /intro/9.html.
- Teamtailor RSS (/jobs.rss, HTTP 200) on the semi Teamtailor boards that had no city counts. Each line repeats the
  firm's existing fields:
  - Prophesee: 8 postings (was 9 on 12-13), all Paris, early 0.
  - SiPearl: 9 postings, including a spontaneous application. 4 internships, so early 4. By city: Maisons-Laffitte 5,
    Grenoble 4, Massy 3, Bologna 3, Castelldefels 2, Valbonne 1.
  - Dolphin Semiconductor: 5 postings, early 0, Meylan 3. Left out of jobs_by_city: 1 posting with no city and the
    Shanghai posting, which is fully remote.

## careers_quantum.jsonl (2 lines)
- QNu Labs: its own careers page lists 56 postings, all marked Onsite. Bengaluru 50, New Delhi 10. Early 0.
- ORCA Computing: its own careers page lists 12 'View role' entries. Early 0. Locations not read because the
  role-page fetch was stopped at wrap-up.

## review.jsonl (2 records, check.py: 0 issues)
- Southchip: Hangzhou office from 14 on-site postings. City pin from known_pins.tsv.
- Zbit Semi: Shanghai office from 7 postings, 2 of them Shanghai-only. Pin from known_pins.tsv.

## Refusals met
- None. dl/refused.json was never created: no 403, 429, 430, empty 202 or bot-check page.
- www.turingq.com: robots.txt gave no answer (status 0), so the site is treated as stay-away. Its /joinus page was not
  fetched.
- Walton: its careers link redirects to the homepage. Its only job link points at 104.com.tw, which refuses us, so it
  was not contacted.

## For a human
- Eswin Material: the board lists Wuhan 19, Hefei 15 and Beijing 13, but we have only the Xi'an office. The portal
  (eswin-si) may cover other ESWIN group units, so I added no offices. Please check.
- SiPearl: the board names Grenoble, Massy, Bologna, Valbonne and Castelldefels, which we lack. Only Grenoble has a
  posting that names that city alone, and only one, so I added no offices.
- Zbit Semi: its 7 postings are dated 2025-01-21 but still listed. The Shanghai office rests on them.
- SEEQC: its careers page lists jobs whose links go to LinkedIn (barred). Not counted.
- Sparrow Quantum: jobs load through the firm's own Cloudflare worker (teamtailor.sparrow-quantum.workers.dev). Not used.

## Not reached
- SEEQC count, ORCA role locations, Sparrow Quantum, Quantum eMotion (no openings found on its page), Origin Quantum,
  QuantumCTek, Bose Quantum (Moka), Quantum Machines (Comeet token).
- Quantum no-line firms: dead ends (Algorithmiq, EPB, SuperQ), barred or refusing (Project Eleven, Quantum Motion,
  Fujitsu), or skipped (Google Quantum AI, Microsoft Azure Quantum).
- All other semi no-count firms in targets.tsv beyond these; Naura (never contact); Changchuan and other custom-domain
  Beisen portals.
- Carried from earlier waves: Sandisk's last 26 job pages, Infineon jobs_early, Edwards Vacuum, Tokyo Electron, Dayforce
  boards (UTAC, SkyWater), SiMa.ai Jobvite. Qualcomm and Micron skipped as told.
- Background processes: work/scan.py (PID 1218) finished on its own. The q3 role-page fetch (task bp3t4xvyx) was
  stopped by its task ID at wrap-up.
- Raw downloads: none saved. dl/ holds only the robots cache. work/ holds parsed extracts.
