# careers_tech12, wave 41 (16:01-16:09 UTC, 2026-12-24; stopped early on the coordinator's wrap-up call)

Method: work/h.py (copied from wave 40, repointed) wraps tools/t.py (robots.txt obeyed, 1.1 s per host) with a
per-host refusal memory (work/refused.json, pre-seeded with the BRIEF's wave-40/41 refusal hosts), checked before
every request. work/crawl.py resumed wave 40's Grab and ADP job-page crawls from its extracts (no page refetched).
work/boards.py read Lever/Greenhouse/Ashby APIs; work/probe.py looked for careers links and board markers on
homepages; work/wk.py read two Wikipedia city pages (3 s apart, no 429). Web searches: 0. Raw pages deleted after
parsing (only extracts in work/).

## Written: careers.jsonl 4 lines, review.jsonl 2 records (5 offices), rejected.tsv 9 rows
- Grab 412 (was 414 from the sitemap): all 414 sitemap job pages now read (213 in wave 40, 201 today); 412 load with
  'Apply Now', 2 answer 404. jobs_early 12 (JSON-LD titles), jobs_by_city from JSON-LD addressLocality (30 places).
  review +4 offices: Shanghai (4 robotics/DevOps engineering postings), Medan, Palembang, Batam (2 each).
- Kingdee 11: its global careers page and /page/2/, /page/3/ list 11 openings (5+5+1, published 17 Jul 2025 to
  26 May 2026). Countries only, so no jobs_by_city. jobs_early 0.
- Nium 39 (new line): Lever board nium, linked from nium.com/careers; 38 of 39 postings name Nium. jobs_early 0.
  review +1 office: Bengaluru (6 Bangalore postings, on-site/hybrid).
- PayPay 88 (new line): Greenhouse board paypay, linked from about.paypay.ne.jp/career/. 85 postings say only
  'Hybrid', so no jobs_by_city. jobs_early 0.

## For a human
- Kingdee's 11 is the overseas (global) careers list only; Kingdee's China hiring site was not found or read. Several
  postings date from July 2025 and may be stale even though the page still lists them.
- Grab jobs_by_city keeps board labels ('Pasig City', 'Bangalore', 'BSD, Tangerang', 'Bali'); 'HCMC' written as
  Ho Chi Minh City and 'Cluj Napoca' as Cluj-Napoca. Not added as offices: BSD/Tangerang (BSD City is in South
  Tangerang, not Tangerang; 3 postings across both labels, fleet roles) and Bali (an island/province, 2 postings).
  Medan/Palembang/Batam postings are local operations roles (city partnerships, merchant, community, one intern);
  drop them if regional ops offices should not count.
- Nium jobs_by_city keeps the board's 'Malta' (country label; our office is Valletta) and 'Mexico'.
- PayPay's two postings naming Fukuoka and Sapporo are already offices.

## Refusals and blocks met
- careers.infoedge.com answered HTTP 403 (2026-12-24, linked from infoedge.in): recorded as a refusal, nothing more sent.
- flipkartcareers.com: robots.txt gave no answer (status 0): stayed away. flipkart.turbohire.co: robots.txt bars our
  agents. So Flipkart has no line.
- api.ashbyhq.com answered 404 for slug 'retool' (not a refusal; no board under that slug).
- No 429s or bot checks from en.wikipedia.org, www.grab.careers, jobs.adp.com, www.kingdee.com, api.lever.co or
  boards-api.greenhouse.io.

## Not reached
- ADP jobs_by_city: 540 of 947 job pages read (work/jobs_jobs.adp.com.jsonl; crawl.py resumes where it stopped). The
  crawl was stopped by its PID on the wrap-up call; nothing written for ADP.
- Creditas: creditas.com links a Gupy board (creditas.gupy.io, HTTP 200); its job list was not parsed.
- TOTVS (www.totvs.com/trabalhe-conosco/ loads, no board marker found yet), Traveloka (careers page redirects to
  careers.traveloka.com, not inspected), Insta360 (/jobs loads, 230 KB, not parsed), Zeta (zeta.tech/us/careers/,
  no marker), Advance Intelligence Group (advancegroup.com/career, no marker), M3 (links Japanese recruiting sites
  fresh.m3recruit.com and m3career.com, not read), Retool (no board found).
- Not probed: Honor, Qihoo 360, Lufax, Compal, Luxshare, Hexagon AB and the rest of targets.tsv not named above; most
  other no-line/no-count targets are prior dead ends listed in prior-rejected-*.tsv.
