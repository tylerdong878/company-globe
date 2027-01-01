# careers_tech15, wave 44 (12:30-13:05 UTC, 2026-12-25)

Method: work/h.py (copy of wave 43's helper over tools/t.py: robots.txt obeyed, 1.1 s per host, whole-domain refusal
memory in work/refused.json, seeded with the BRIEF's wave 40-44 lists, checked before every request). Web searches: 0.
Raw pages were parsed in memory and not saved; dl/ holds only robots files.

## ADP offices (review.jsonl, 1 record, 24 offices)
- Source: wave 43's crawl of ADP's own job pages (prior-tools/wave43-work/jobs_jobs.adp.com.jsonl: 947 sitemap job
  pages read 2026-12-23 to 2026-12-25, 908 live with a JobPosting record). Repo ADP has only Roseland.
- Added the 24 on-site posting cities with 10+ postings, skipping TELECOMMUTE and '<state> Home Office' postings and
  cities where half or more of the titles are outside/field sales (Allentown, Coraopolis, Miami, Milford, Stamford,
  Tucson, Atlanta). Dallas (16, 44% field sales) was cut to keep ADP at 25 offices.
- Pins: known_pins.tsv, else the city's English Wikipedia page (read 2026-12-25; Makati, El Paso, Maitland, Augusta,
  Florham Park, Etobicoke, Parsippany-Troy Hills, Salem NH, Staines-upon-Thames, Cremorne VIC). All precision "city".

## careers.jsonl
- Meta: 1,490 from www.metacareers.com/jobsearch/sitemap.xml (named in metacareers.com robots.txt; www.meta.com/careers
  redirects there). All 1,490 lastmod 2026-12-25; 6 sampled job pages load with a JobPosting record. No titles or
  places in the sitemap, so jobs_early and jobs_by_city are empty. Reliability: good for a count; the sitemap may
  include a few closed roles (sampled datePosted values go back to 2024-10).
- Deel: 219 from the job list embedded in www.deel.com/careers/ itself (all is_listed; apply links go to
  jobs.deel.com/deel/job-details/...). Locations are countries only, so no jobs_by_city; jobs_early 0.

## For a human
- ADP's employees field is null in the repo, so the 25-office cap (for 10,000+ staff) was applied on the basis that
  ADP is a large listed employer; if the 15-office cap should apply, keep the first 14 offices in the record (they are
  in descending posting order).
- ADP offices are mostly service, implementation and inside-sales centres (Alpharetta, Tempe, Louisville, El Paso,
  Maitland, Augusta); engineering hubs on the board: Hyderabad, Porto Alegre (developer roles), Prague, Bucharest.
- 'Etobicoke' and 'Cremorne' are kept as the board names them (districts of Toronto and Melbourne). 'Salem' and
  'Louisville' were keyed by state (New Hampshire, Kentucky) before counting.
- Meta's count is a sitemap count, not a live search total.

## Refusals and blocks met
- careers.sea.com: robots.txt gave no answer (status 0); not contacted further.
- www.fanaticsinc.com robots.txt has a block naming ClaudeBot and anthropic-ai: not used.
- retool.com robots.txt explicitly allows ClaudeBot (noted for later waves).
- No 403, 429, 430, bot check or 202 from any host contacted.
- Shopify: 124 from www.shopify.com/careers/sitemap.xml (via the sitemaps_list.xml that robots.txt names); every one
  of the 124 job pages was read 2026-12-25 and loads with a '<role> - Shopify' title (work/shop2.py, background PID
  3858, ended by itself). No JobPosting locations on the pages, so no jobs_by_city; jobs_early 0.

## Not reached
- Every other targets.tsv firm is a prior dead end (prior-rejected-*.tsv). New angle tried this wave: sitemap files
  named in robots.txt. It worked for Meta and Shopify and failed for Paycom, Ubisoft, Rokt, Booking Holdings,
  Software AG, Tabby, PhonePe and Retool (rejected.tsv). Not tried: Meta per-page crawl for jobs_by_city (1,490 pages
  of ~630 KB each), Apple global count, Unity (careers.unity.com robots.txt redirects to unity.com/careers).
- Firms that bar us or refused us (BRIEF lists) were not contacted.

## Wrap-up additions (coordinator's wrap-up call, about 12:40 UTC)
- More refusals met: www.lycorp.co.jp robots.txt answered 403 (refusal, in work/refused.json); careers.ubisoft.com
  robots.txt gave no answer (status 0, stay away).
- robots.txt read but no job sitemap named: talent.alibaba.com (404, no rules), joinbytedance.com (404, no rules),
  jobs.westerndigital.com (404, no rules), career.huawei.com and career.meituan.com (redirect to script pages),
  jobs.dayforcehcm.com, careers.3ds.com (redirects to www.3ds.com/careers), careers.zohocorp.com.
- Not reached (sitemaps found but not read before the wrap-up): www.interactivebrokers.com/sitemap.xml,
  www.konami.com/sitemap.xml, flutter.com/careers/ (the only careers URL in flutter.com/sitemap.xml), and the
  sitemap.xml guesses for jobs.westerndigital.com, talent.alibaba.com and joinbytedance.com.
- Background process: work/shop2.py, PID 3858, launched once; it ended by itself before the wrap-up.
