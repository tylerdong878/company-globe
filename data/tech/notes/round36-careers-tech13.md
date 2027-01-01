# careers_tech13, wave 42 (04:24-04:32 UTC, 2026-12-25; stopped early on the coordinator's wrap-up call)

Method: work/h.py (wave 41's helper, repointed) wraps tools/t.py (robots.txt obeyed, 1.1 s per host) with a per-host
refusal memory (work/refused.json, seeded with the BRIEF's wave 40-42 refusal hosts) checked before every request.
work/crawl.py resumed wave 41's ADP job-page crawl (no page refetched); work/fetch.py read careers pages;
work/probe.py looked for careers links and board markers; work/boards.py tried Greenhouse/Lever/Ashby APIs;
t.workday read BrowserStack's board. Web searches: 0. Raw pages deleted after parsing (only extracts in work/).

## Written: careers.jsonl 12 lines (3 with counts, 9 link-only), review.jsonl 0, rejected.tsv 0 rows
- Creditas 8: Gupy page creditas.gupy.io (linked from creditas.com) embeds 8 postings: 7 hybrid in São Paulo,
  1 remote. jobs_by_city {São Paulo: 7}. jobs_early 0.
- BrowserStack 19: Workday browserstack.wd3/External (linked from browserstack.com/careers). 15 of 19 are remote
  (India Remote 13, NY/SF Bay remote); jobs_by_city counts only on-site labels: Mumbai 2, Dublin 1. jobs_early 0.
- Automattic 4: automattic.com/work-with-us/jobs/ embeds its Greenhouse job data inline (ghJobsData): 4 postings
  (one with 3 openings). No locations (remote company), so no jobs_by_city. Greenhouse API slug 'automattic' is 404.
- Link-only (careers page loads, no count readable): Traveloka (careers.traveloka.com; list from a Moka board
  hire-r1.mokahr.com/social-recruitment/traveloka/100008526, script-rendered), Insta360 (insta360.com/jobs ->
  Feishu arashivision.jobs.feishu.cn), Luxshare Precision (careers.html -> Hotjob wecruit.hotjob.cn), Zeta
  (zeta.tech/us/careers/; India job list script-rendered), Seismic (seismic.com/careers/, links only LinkedIn;
  Greenhouse/Lever/Ashby 'seismic' all 404), TOTVS (trabalhe-conosco links only Indeed/LinkedIn/Glassdoor),
  Compal Electronics (compal.com/careers/; its own list shows 10 postings with no total or paging), Qihoo 360
  (hr.360.cn/hr/, script shell; campus link to Beisen 360campus.zhiye.com as students_url), Advance Intelligence
  Group (advancegroup.com/career, LinkedIn job pages and an e-mail only).

## For a human
- Automattic's count is postings (4), not openings (6). Its board slug is unknown (left null).
- BrowserStack: 'Mumbai - WFO' and 'Mumbai - Work From Office' merged as Mumbai 2; remote labels left out.
- Creditas: Gupy pages normally embed the full list; 8 is small for a ~2,000-person firm but is what the page shows.
- Compal's 10 visible postings may be a first page of a longer list loaded some other way; no count written.

## Refusals and blocks met
- None this wave. No 403/429/430, bot check or empty 202 from: jobs.adp.com, creditas.gupy.io, careers.traveloka.com,
  www.insta360.com, arashivision.jobs.feishu.cn, www.zeta.tech, advancegroup.com, www.totvs.com, automattic.com,
  www.browserstack.com, browserstack.wd3.myworkdayjobs.com, www.seismic.com, ir.lufaxholding.com, www.compal.com,
  www.luxshare-ict.com, www.honor.com, www.360.cn, hr.360.cn, campus.360.cn, boards-api.greenhouse.io,
  api.lever.co, api.ashbyhq.com (404s for unknown slugs are not refusals).
- Refusal memory still carries wave 40-41 entries (careers.procore.com, www.canva.com, www.transsion.com,
  careers.infoedge.com) plus the BRIEF lists; none contacted.

## Not reached
- ADP: job-page crawl now 836 of 947 pages read (work/jobs_jobs.adp.com.jsonl; work/crawl.py resumes where it
  stopped; ADP's locs file is work/locs_jobs.adp.com.json). Stopped by its PID (2496) on the wrap-up call; nothing
  written for ADP (111 pages left, about 2.5 minutes of crawling).
- Pine Labs (pinelabs.com/careers) and Toss (toss.im/career; try Greenhouse slugs toss/vivarepublica) are the only
  fresh 'no count' targets not in any prior rejected file: not fetched.
- M3 (corporate.m3.com links fresh.m3recruit.com new-grad site and m3career.com, a doctor-recruiting service, not
  read), Honor (homepage has no careers link), Lufax (IR site has no careers link): no line written.
- Traveloka's Moka list, Insta360's Feishu list and Luxshare's Hotjob list need their script APIs (Moka/Feishu
  may need session tokens); not attempted.
- All other targets.tsv firms are prior dead ends listed in prior-rejected-*.tsv.
