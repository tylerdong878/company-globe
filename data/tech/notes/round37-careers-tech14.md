# careers_tech14, wave 43 (08:13-08:18 UTC, 2026-12-25; stopped early on the coordinator's wrap-up call)

Method: work/h.py wraps tools/t.py (robots.txt obeyed, 1.1 s per host) with a refusal memory (work/refused.json,
seeded with the BRIEF's wave 40-43 lists) that now blocks whole domains (www.x.com and x.com match), treats any
HTTP 202 as a refusal, and is checked before every request. work/crawl.py finished wave 42's ADP job-page crawl
(the 111 unread pages only; background PID 1354, which ended by itself). work/fetch.py and work/links.py read careers
pages. Web searches: 0. Raw pages deleted after parsing; dl/ holds only robots files.

## Written: careers.jsonl 2 lines, review.jsonl 0 (checker: 0 issues), rejected.tsv 6 rows
- ADP: jobs_total 908, jobs_early 10, jobs_by_city 142 cities. The sitemap listed 947 job pages when read
  2026-12-23. All 947 were read 2026-12-23 to 2026-12-25: 908 load with a JobPosting record and 'Apply Now',
  38 return 404 and 1 did not load. jobs_by_city uses each posting's JobPosting addressLocality. A posting that
  lists several cities counts once in each. 38 TELECOMMUTE (remote) postings and 77 cities with a single posting are
  left out.
- M3 (link-only): careers_url https://corporate.m3.com/recruit/, students_url https://fresh.m3recruit.com/. Only the
  engineering group has a readable list (Talentio), so there is no company-wide count.

## For a human
- ADP jobs_by_city merges cities only by name: 'Salem', 'Columbia', 'Richmond', 'Arlington' and 'Ontario' could be
  in more than one state or country. 'Etobicoke', 'Westchester', 'Queens', 'Bronx', 'Brooklyn', 'Minato-Ku' and
  'Milano' are kept as the board names them. The 'Prague - River Garden' site is cut to Prague. The two Barcelona
  region spellings are merged.
- ADP's previous line had 942 from the 2026-12-22 sitemap. The new 908 counts only pages that still loaded; some
  datePosted values go back to 2024-01-12.
- 199 ADP postings list more than one city, which makes the city counts add up to more than 908.
- ADP offices for review.jsonl (on-site cities with 2+ postings that the dataset lacks) were not compared against
  the repo's office list before the wrap-up.

## Refusals and blocks met
- static.toss.im: robots.txt denies our user agents (ROBOTS_DENY). No data was taken from it.
- No 403, 429, 430, bot check or 202 from: jobs.adp.com, www.pinelabs.com, toss.im, corporate.m3.com, jobs.m3.com,
  open.talentio.com, www.honor.com, ir.lufaxholding.com.
- The refusal memory still carries the wave 40-41 entries (careers.procore.com, www.canva.com, www.transsion.com,
  careers.infoedge.com) and the BRIEF lists. None of these were contacted.

## Not reached
- ADP review.jsonl offices: the city list is in work/jobs_jobs.adp.com.jsonl. It still needs a comparison with
  ADP's offices in the repo and city-centre pins from ../known_pins.tsv.
- Traveloka (Moka), Insta360 (Feishu) and Luxshare (Hotjob) are out per TASK.md. Compal, Zeta, Seismic, TOTVS,
  Qihoo 360 and Advance Intelligence Group are prior dead ends that were not retried.
- Quanta Computer and Wistron refuse us (BRIEF), so they were not contacted.
- Every other firm in targets.tsv is a prior dead end listed in prior-rejected-*.tsv.
