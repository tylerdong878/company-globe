# Semi careers, wave 42 (careers_semi20), 2026-12-25 UTC

Started 04:24 UTC; told to wrap up at about 04:31 UTC. No web searches. Requests went through tools/g.py (wave 41's
refusal-memory wrapper, with the wave 40-42 never-contact hosts added, plus app.mokahr.com skipped because its API is
encrypted) over tools/rfc.py and t.py. Refusal memory: dl/refused.json, checked before every request.

## careers.jsonl (3 lines)
- Nexchip: careers link redirects to Beisen portal nexchip.zhiye.com; API GetJobAdPageList Count 182, all read.
  Experienced 159, campus 23 (jobs_early 23). All 182 located in Hefei. Repeats the existing line's fields.
- StarPower Semiconductor (new line): own job lists. Experienced list join_58*.html (4 pages) 19 postings, campus list
  join_59.html 2 postings; all Jiaxing. jobs_total 21, jobs_early 2. Postings dated 2024-02-04 to 2025-07-08 (stale?).
- Chipmore Technology (new line, link only): join.html; its job page links 51job lists (third-party, not read).

## careers_quantum.jsonl (2 lines)
- ORCA Computing: the 12 role pages give locations: Central London 6, Austin TX 4, two remote-eligible sales roles left
  out. jobs_by_city {London 6, Austin 4}. Both offices already in the dataset.
- QuantumCTek: announcement 591.html table: 17 postings (27 openings): Hefei 13, Jinan 3, Shanghai 2 (one Hefei/Jinan
  posting counts in both). Early 0. The page shows no date.

## review_quantum.jsonl (1 record, check.py: 0 issues)
- QuantumCTek: Jinan (subsidiary QuantumCTek (Shandong), 2 Jinan-only postings) and Shanghai (QuantumCTek (Shanghai),
  2 postings). City pins from known_pins.tsv.
## review.jsonl: 0 records (check.py: 0 issues).

## Refusals met (no further requests sent to these hosts)
- HTTP 403: www.umc.com, toshiba.semicon-storage.com, www.hitachi-hightech.com, www.huahonggrace.com, www.kfmic.com
  (Konfoong), plus any others listed in dl/refused.json at stop time.
- HTTP 202: careers.ams-osram.com (treated as a refusal).
- robots.txt bars us: jobs.vishay.com, career15.sapsf.cn (JCET), www.jobs.atlascopcogroup.com /services/ (Edwards),
  Silan (www.silan.com.cn), Sanan Optoelectronics, Sony Semiconductor Solutions, Diodes, Ulvac's ulvac-recruit.jp,
  Wingtech (redirect), MACOM, V-Test, Formosa SUMCO, Union Semiconductor.
- No answer (status 0): United Nova Technology careers page, JoulWatt homepage, Yangtze Memory careers page.
  Amlogic homepage answered 500.

## For a human
- StarPower: all 21 postings are 2024-2025 dated but still listed; count may be stale.
- QuantumCTek: the announcement has no date; Jinan/Shanghai offices rest on it (subsidiaries' postings).
- Edwards Vacuum: group board is Atlas Copco's SuccessFactors site with an "Edwards" facet; API barred by robots.

## Not reached
- Siltronic's Softgarden board (siltronic.career.softgarden.de), Ultra Clean's UltiPro board (recruiting2.ultipro.com),
  Chipbond job-vacancies page, Disco /recruit/information/kyujin/, Forehope lists/27.html, Unisem, UTAC and SkyWater
  Dayforce, SiMa.ai Jobvite, Origin Quantum (script-rendered), SEEQC, Sparrow Quantum, Quantum Machines, Bose Quantum.
- The ATS scan (work/scan.py, PIDs 3636 and 3639, stopped by PID at wrap-up) covered about 49 no-count and 50 no-line
  firms in targets.tsv order; the rest of targets.tsv was not scanned. Results: work/scan_nc.jsonl, work/scan_nl.jsonl.
- Carried: Sandisk's last job pages, Infineon jobs_early, Tokyo Electron group count, Moka boards (encrypted),
  Qualcomm and Micron (skipped as told).
- Raw downloads: none saved; work/ holds parsed extracts only.
