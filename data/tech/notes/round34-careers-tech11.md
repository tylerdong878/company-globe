# careers_tech11, wave 40 (07:56-08:06 UTC, 2026-12-23; stopped early on the coordinator's wrap-up call)

Method: work/h.py wraps tools/t.py (robots.txt obeyed) with a per-host refusal memory (work/refused.json), checked
before every request. work/crawl.py read each job page listed in a careers sitemap and took the JobPosting JSON-LD
(these sites write the script type as `application/ld&#x2B;json`). work/wd.py read Workday boards via t.workday.
work/wk.py read Wikipedia city pages, 3 s apart (no 429). Web searches: 0. No raw pages kept (only extracts in work/).

## Written: careers.jsonl 4 lines, review.jsonl 2 records (32 offices), rejected.tsv 9 rows
- Procore 100 (early 1; jobs_by_city from the city-region-country slugs in the sitemap job URLs; 23 remote postings and
  one New-York-state-only posting left out). No new offices: every 2+ city is already one.
- Flex 641 (Workday flextronics/Careers, linked from flex.com/careers; early = 'Intern' job family, 8; 50 cities from the
  primaryLocation facet). review +16 offices (cities with 4+ postings; 8 -> 24).
- Jabil 2,326 (Workday jabil/Jabil_Careers, linked from careers.jabil.com; total capped at 2,000, so the sum of the
  single-choice timeType facet). review +16 offices (7 -> 23).
- Nutanix 241 (every job page read; all load with 'Apply Now'; cities from JSON-LD addressLocality).
- Rapyd: its 2+ posting cities (Tel Aviv, Bogotá) are already offices, so no review record.

## For a human
- Procore's sitemap now lists 100 job pages (wave 39 counted 105 on 2026-12-22).
- Flex jobs_by_city keeps 'Penang' and 'Johor' (Malaysian states) as the board names them; Kallang and Changi merged
  into Singapore. Flex cities with 2-3 postings not added as offices: Zhuhai, Pune, Aguascalientes, Tijuana, Oostrum,
  Timișoara, Hägglingen, Manchester (CT), Farmington Hills, Dallas, Althofen, Sorocaba, Gyál, Modiin, Tczew.
- Jabil jobs_by_city labels are the board's ('St. Petersburg/Tampa', 'Salt Lake City/Grantsville', 'Baja'); a posting
  can name several locations, so the city sum (2,532 before removals) exceeds the total. Not added as offices: Prince
  George, VA (35; Wikipedia gave only the county), Salt Lake City/Grantsville (48), Baja (20), Monument CO (19) and
  smaller sites. 'Guangzhou Juncheng' pinned at Guangzhou city centre; Nhơn Trạch at the district centre.
- Jabil jobs_early left empty: Workday's keyword search for 'intern' matches 1,663 (fuzzy), so not usable.
- Nutanix jobs_by_city has many US cities with 1-4 postings: multi-city field-sales postings. Vancouver (24) not added
  as an office (BC vs WA not checked).

## Refusals and blocks met
- careers.procore.com answered an empty HTTP 202 to a job page (8th request, 2026-12-23): sent nothing more. The
  sitemap had been read before that; Procore's line uses only the sitemap URLs.
- www.canva.com/careers/: robots.txt disallows our agents (not fetched).
- www.transsion.com: HTTP 500 on the homepage (stay away).
- en.wikipedia.org was briefly flagged by my own over-broad bot-check regex on a normal 200 article page (the word
  'captcha' in its page config); it was not a refusal, the check was narrowed to short pages, and the run continued.

## Not reached
- Grab jobs_by_city (213 of 414 job pages read before the wrap-up) and ADP jobs_by_city (251 of 947): partial, not
  written. Extracts are in work/jobs_www.grab.careers.jsonl and work/jobs_jobs.adp.com.jsonl, and crawl.py resumes
  where they stopped.
- Chinese recruiting sites: Kingdee (www.kingdee.com/global/careers/ is a WordPress page with paged listings, page/2,
  page/3, not counted), Sangfor (hr.sangfor.com is script-loaded), OPPO (careers.oppo.com points at
  career-origin-2a3867.oppo.com, not read), Bilibili (not contacted).
- Flipkart's TurboHire board (flipkart.turbohire.co, linked from flipkartcareers.com) not read.
- Remaining no-line targets after Flex/Jabil: Foxconn, Luxshare, KE Holdings, Compal, vivo, Entain, OfBusiness, Lufax,
  Kuaishou, Experian, M3, ASUS (careers URL redirected to /content/about-asus/), Zalando, Amadeus, Unisplendour,
  Revolut, Acer, Flink, Hundsun and the rest of targets.tsv.
