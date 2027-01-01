# careers_tech16, wave 45 (08:59-09:12 UTC, 2026-12-26)

Method: work/h.py over tools/t.py with automatic redirects turned off (each hop checked against the refusal memory
and robots.txt), whole-domain refusal memory in work/refused.json seeded with the BRIEF's lists (waves 40-45).
Web searches: 0. Stopped early by the coordinator's wrap-up call (about 09:12 UTC).

## careers.jsonl (3 lines)
- Apple: 6,783 from https://jobs.apple.com/en-us/search?location= (location filter cleared: totalRecords with no
  country filter). The plain search URL redirects to ?location=united-states-USA (4,834, US only). jobs.apple.com
  robots.txt answers 404 (no rules). Reliability: good; it is the site's own live total. No titles/cities paged.
- Experian: 363 from its own site https://jobs.experian.com/jobs ('363 Jobs'); brand facet Experian 202, Serasa
  Experian 152, PagueVeloz 8, MOVA 1; job-type facet 'Intern' 1 (jobs_early 1); jobs_by_city = top 10 of the
  location facet. vacanciessitemap.xml (named in robots.txt) has 364 job pages; 44 sampled pages all live with a
  JobPosting record. Reliability: good.
- Zalando: 144 from jobs.zalando.com/sitemap.xml (named in robots.txt); 137 of 144 pages read, all HTTP 200 with titles.
  Sitemap count, not a live search total. jobs_by_city/jobs_early left empty (7 pages unread).
- No line for Interactive Brokers, Konami, Flutter, Western Digital, Alibaba, ByteDance, Amadeus, Traveloka, Lenovo (rejected.tsv, 9 rows).

## review.jsonl (1 record, 23 offices)
- Experian: 23 posting cities with 2+ postings from the location facet of jobs.experian.com/jobs (repo has only
  Dublin). Pins from ../known_pins.tsv, or English Wikipedia (Blumenau, Sao Carlos, Southbank, Victoria; read
  2026-12-26). Checker: 0 issues.

## For a human
- Experian: the facet says 'Sydney' (6) but two sampled JobPosting records say 'North Sydney'; pinned at Sydney.
  The facet's 'Sao Carlo' is Sao Carlos. US has 47 roles but only 16 carry a state/city in the facet (the rest are
  'United States' only). Many Brazil roles are Serasa Experian (Experian's Brazilian business).
- Zalando partial tallies from 137 read pages (not written): Berlin 44, Bucharest 20, Giessen 11,
  Moenchengladbach 9, Lahr 9, Ansbach 6, Ludwigsfelde 6, Remote 6, Dusseldorf 3, Bielefeld 3, Constance 3,
  Dortmund 3, Hamburg 2, Nogarole Rocca 2, Dublin 2; entry levels: Early Careers 2. Giessen, Moenchengladbach, Lahr,
  Ansbach, Ludwigsfelde and Nogarole Rocca look like logistics/fulfilment sites (no offices written).
- Apple's 6,783 includes retail roles; it is the site total with no location filter.

## Refusals and blocks met
- jobs.dayforcehcm.com: POST /api/geo/ibgllc/jobposting/search answered 403 (whole dayforcehcm.com domain now in
  refusal memory). This repeated a wave-25-era dead end (Dayforce's mydayforce search API 403, 2026-12-19).
- jobs.amadeus.com: robots.txt answered an Incapsula bot-check page: refusal, not contacted further.
- hire-r1.mokahr.com: redirect loop to /m/ (not a refusal, just unreadable without cookies).

## Not reached
- Lenovo: Avature paging got to offset 140 ('of 999+' floor) before the wrap-up; resume work/len_crawl.py
  (appends to work/len_pages.jsonl) to reach the last page, whose legend upper bound is the total.
- Zalando: 7 unread job pages (rerun work/zal_crawl.py, which skips read ones) for jobs_by_city/jobs_early.
- Not tried: Insta360 (Feishu, needs a CSRF token), Zeta, Seismic/Highspot, Compal, M3, Luxshare (Hotjob), Qihoo 360,
  TOTVS; all other targets.tsv firms are prior dead ends (prior-rejected-*.tsv).
- Background processes: work/exp_crawl.py (PID 4882, stopped by me once the facet gave the cities),
  work/zal_crawl.py (PID 5041) and work/len_crawl.py (PID 6054), both stopped by PID at the wrap-up. No others.
