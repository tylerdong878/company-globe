# Semi careers, wave 44 (careers_semi22), 2026-12-25 UTC

Started 12:30 UTC; told to wrap up at about 12:43 UTC, and no web requests were sent after that. No web searches.
All requests went through tools/g.py (wave 43's refusal-memory wrapper; wave 44 never-contact hosts added, plus
metax-tech.com, intest.com, stockmark.co.jp, justdial.com, theon.com from earlier BRIEF lists). Refusal memory:
dl/refused.json. Background processes: two runs of work/scan.py (wave 42's ATS scan), PIDs 1909 (no count) and 1911
(no line), 840 s cap; both had ended on their own by wrap-up (checked by PID). Parsed extracts are in work/.

## careers.jsonl (13 lines; lines for firms that had one repeat its fields)
- SiMa.ai: Jobvite board 'simaai' embedded on sima.ai/careers; jobs.jobvite.com/simaai/search?nl=1&fr=true lists
  28 postings: San Jose 15, Bengaluru 13; 1 intern. Both offices already in the dataset.
- Sandisk: the last 26 of the 559 Avature job pages (2026-12-22 sitemap list) read; all 559 live with Apply.
  jobs_by_city now covers all 559 (spelling variants merged); jobs_early 48.
- Silicon Motion: own list siliconmotion.com/company/careers/lists, 13 postings on one page (Milpitas 8,
  Taipei/Hsinchu 2, Hsinchu 1, Shenzhen 1, Pangyo/Hwaseong 1; board labels kept).
- Moore Threads: Beisen portal mthreads.zhiye.com (linked from mthreads.com/jobs), API Count 322, all read
  (social 229, campus 64, intern 29; jobs_early 93). Multi-city postings count in every city listed.
- Rapidus: own experienced-hire list, 27 pages, 268 distinct job pages. Locations are prefecture/overseas only,
  so jobs_by_city is null; new-grad hiring is separate, so jobs_early is null.
- Link-only new lines (homepage link loaded HTTP 200 by the scan; no board/count): Giantec Semiconductor, Gallant
  Micro Machining, Openchip, Oriental Semiconductor, ChipMOS Technologies, Grandit, Longtu Photomask, GigaVis.

## review.jsonl (2 records, 8 offices; check.py: 0 issues)
- Sandisk: Folsom, CA (5 job pages with Work Location 'Folsom Office').
- Moore Threads: Shanghai 23, Shenzhen 14, Wuxi 7, Hangzhou 6, Xi'an 3, Wuhan 2, Chengdu 2 (single-city postings
  only). City pins from known_pins.tsv.

## Refusals met (no more requests sent)
- HTTP 403: www.torexsemi.com, careers.synaptics.com, www.ememory.com.tw.
- Bot-check page: www.ncepower.com, www.emc.com.tw.
- robots.txt bars us: careers.airoha.com; plus the scan's ROBOTS_DENY_RFC rows (Hwatsing, Huafeng Test & Control,
  GRINM, Allwinner, Puya, EM Microelectronic, NSIG /job).
- No answer (status 0): Semitronix homepage, Maxscend job.html, Ingenic join page. Skyverse homepage answered 418.
- Mistake: the scan reached www.metax-tech.com/join2.html (on the BRIEF's wave-37 refusing list) before I added it
  to the refusal memory. One request; no data used; MetaX is in rejected.tsv.

## For a human
- Sandisk is not in targets.tsv (it already had a count); its line was written because TASK.md names Sandisk's last
  job pages as a carried item. Drop it at merge if only targets.tsv firms may get lines.
- Silicon Motion's 13 looks small for the firm (Taiwan roles may be on 104, which refuses us); its board labels
  'Taipei/Hsinchu' and 'Pangyo/Hwaseong' are two-city labels kept as given.
- Sandisk: the 559 page list is the 2026-12-22 sitemap; pages were read 12-22 to 12-25 and the sitemap was not re-read.
- Sandisk Rochester (2 pages, one says Minnesota with no location, one 'Rochester Office' with state California):
  not added. Minneapolis/Seattle/Miami/Washington pages are 'Remote Office' roles.
- Moore Threads: jobs_by_city counts multi-city postings in each city (Wuxi includes 6 'Wuxi/Suzhou' postings).

## Not reached
- Openchip's work-with-us page (labelled 'Open positions') was not parsed for a count (wrap-up came first).
- Giantec's '招聘岗位' sub-page, ChipMOS '熱門職缺', Longtu's job.html, Grandit's job_zh.html: not read.
- The ATS scan reached about 118 no-count and 104 no-line rows of targets.tsv in order (work/scan_nc.jsonl,
  work/scan_nl.jsonl); the rest was not scanned. Leads seen but not followed: NuFlare (nuflare.snar.jp), Toyo Gosei
  requirements page, Kokusai Electric (old URL 404), Tazmo career page, SK keyfoundry, Nepes, Goodix, SG Micro.
- Tokyo Electron group count (left for the human decision noted in wave 36), Infineon jobs_early, Origin Quantum,
  SEEQC, Sparrow Quantum, Quantum Machines, Bose Quantum. Qualcomm and Micron skipped as told.
