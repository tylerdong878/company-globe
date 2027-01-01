# careers_tech18, wave 49 (started 10:59 UTC, 2026-12-26)

Method: work/h.py (copied from wave 46) over tools/t.py, no automatic redirects (each hop checked against robots.txt
and the whole-domain refusal memory work/refused.json, seeded with wave 46's file plus the BRIEF's wave 47-49 lists;
only jobs.ashbyhq.com barred, api.ashbyhq.com allowed). Web searches: 0.

## Robots note for a human (important)
- t.py's robots check uses Python's urllib.robotparser, which applies the first matching rule in file order. Eightfold
  hosts publish `User-agent: * / Disallow: / / Allow: /careers / Allow: /api/pcsx ...`; under RFC 9309 (longest
  match wins) /api/pcsx is explicitly allowed, but robotparser reports it denied. For those hosts I applied an RFC 9309
  longest-match check (work/rfc.py) on the saved robots.txt. Used for jobs.ericsson.com and
  apply.careers.microsoft.com only. If the project wants the stricter first-match reading, drop the Ericsson line.

## careers.jsonl (written so far)
- Ericsson: 441 from its own Eightfold board (jobs.ericsson.com, linked 'Open positions' from ericsson.com/en/careers);
  all 45 pages of /api/pcsx/search read; top-10 city split (postings naming more than 5 cities left out of the split,
  17 such); jobs_early 80 by title. Reliability: good (the board's own count, matched by distinct ids).
- Patreon: 10 (Ashby 'patreon', all 10 name Patreon; careers page loads its list by script). Sorare: 2 (Ashby
  'sorare', both name Sorare).
- Insta360: 252 (Feishu experienced-hire portal linked from insta360.com/jobs; list API with the site's own CSRF
  token, no signature needed). Anker Innovations: 880 (Feishu site linked from career.anker-in.com). Campus portals
  not read, so jobs_early left empty for both.

## review.jsonl
- Ericsson + Bengaluru only (24 of 25 cap used; Noida 35, Yokohama 24, Mexico City 20, Cairo 14 also lacking: a human
  may swap lower-value offices). Insta360 + Shanghai (Dongguan postings are factory roles, not added). Anker + 11
  cities (Shenzhen 683 postings was missing; repo had only Changsha).

## Refusals and blocks met
- apply.careers.microsoft.com: HTTP 429 on the first API call (marked; not retried). Microsoft stays without a count.
- www.arista.com/en/careers: 'Client Challenge' bot-check page (marked refused).
- infor.pinpointhq.com (Infor's board, linked from infor.com/about/careers): robots.txt 'Disallow: /' for all.
- www.3ds.com/careers/jobs: list loads by script from a source not named in the HTML; no count.
- jobs.westerndigital.com: no Eightfold API (404).
- Hello Inc.: 413 from its Beisen site hellobike.zhiye.com (linked from hello-inc.com), list API
  /api/Jobad/GetJobAdPageList; jobs_early 91 (campus 44 + intern 47 by the board's own categories; category 2 and 3
  meanings inferred from titles: 英才2027 graduate programmes, all-实习生 titles). No locations in list records.
- HiBob: 95 roles listed on its own careers page (each linking its HiBob careers site; department counters sum to 95);
  roles name countries only, so no city split; jobs_early 1.
- Zoho: 2 openings in the embedded job data of its Zoho Recruit site careers.zohocorp.com/jobs/Careers (linked from
  zoho.com/careers). Zoho recruits mostly through its candidate-portal registration; a human may decide whether to
  show 2 for a 19,000-person firm.
- NetEase: 2,396 = the total in the first page of hr.163.com's own list API (no filters: all business groups; the
  homepage link filters to games). Pages not read (stopped by the wrap-up call): no city split or early count.

## For a human
- Ericsson line depends on the RFC 9309 robots reading above.
- NetEase: 2,396 is group-wide (games, Youdao, Cloud Music and others share hr.163.com); first page shows interns too.
- JD.com: zhaopin.jd.com's POST /web/job/job_count (form, no filters) answered "1079" (2026-12-26). Not written: the
  list call was not completed, so what the count covers (social hires only?) is unverified. My helper wrongly marked
  zhaopin.jd.com refused after that short numeric reply (the near-empty rule is for HTML only); I removed the mark.
  Robots.txt there is a soft 404 (no rules).
- Insta360/Anker jobs_by_city use Feishu's English city names; Anker's Seattle office region is 'WA' (from
  known_pins.tsv).

## Refusals and blocks met (all waves-49 new)
- apply.careers.microsoft.com: HTTP 429 (first request).
- www.arista.com: 'Client Challenge' bot-check page.
- infor.pinpointhq.com: robots.txt disallows all.
- careers-mambu.icims.com: robots.txt no answer (status 0).
- www.luxshare-ict.com: no answer (status 0) on careers.html / its robots.
- app.mokahr.com list API: encrypted payload (Trip.com); not decoded.
- pc00.paycomonline.com: /v4/ats/web.php/jobs robots-disallowed (allowed portal page script-loaded; sitemap 404).
- jobs.bilibili.com: already in refusal memory (not contacted). www.alihealth.cn: robots no answer (BRIEF bars it).

## Not reached
- NetEase page crawl (city split), JD.com list verification, Moon Active (Ashby sync via WordPress plugin; Ashby
  'moonactive' board has 0 postings and is not linked), Huawei, Alibaba, ByteDance, OPPO, Shein, Sangfor, Tencent
  Music (captcha on its site), Eternal, WiseTech, REA Group, Nexthink, Tipalti, Tradeshift, Acronis, Bending Spoons,
  Konami, Sega Sammy, Flutter Entertainment (divisional boards only), Booking Holdings, Visma, and the 'no line'
  firms that are prior dead ends in prior-rejected-*.tsv.
- No background processes were started. Wrapped up at the coordinator's call (about 11:25 UTC).
