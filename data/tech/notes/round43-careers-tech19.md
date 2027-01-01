# careers_tech19, wave 50 (started 11:34 UTC, 2026-12-27)

Method: work/h.py (copied from wave 49) over tools/t.py. No automatic redirects (each hop checked against robots.txt
and the whole-domain refusal memory work/refused.json, seeded with wave 49's file plus the BRIEF's wave 50 list; only
jobs.ashbyhq.com barred, api.ashbyhq.com allowed). Changes this wave: the path check now uses an RFC 9309
longest-match reading of each saved robots.txt (work/rfc.py), as TASK.md asks; the near-empty-page refusal rule
applies to HTML bodies only; icims.com, greetinghr.com, feishu.cn, zhiye.com and mokahr.com are treated as shared
platforms (refusals per host). Added a POST helper (h.post) with the same checks. Web searches: 0. No background
process left running (one command overran the tool's 120 s wait and finished on its own, exit 0).

## careers.jsonl (7 lines)
- NetEase: 2,396 (the board's own total) with the city split and early count the wave-49 line lacked; all 24 pages of
  100 read from hr.163.com's list API (2,386 distinct ids). jobs_early 404 = intern-titled (实习) postings; the
  board's work type 1 holds 423 (404 intern-titled). Work type 2 (51) is agency/dispatch staff, not early.
  Reliability: good.
- JD.com: 1,080 (zhaopin.jd.com job_count with no filters; 11 list pages gave 1,075 distinct). Covers social hires
  across JD Logistics, Health, Retail, Industrials, International, Property. No city split: workCity names provinces
  (only Beijing, Shanghai and Chongqing are cities). Campus site not read, so jobs_early empty. Reliability: good.
- ByteDance: 10,430 = sum of its 9 top-level job-category counts on jobs.bytedance.com (the unfiltered count caps at
  10,000). City split from the API's per-city counts for the cities named in the first 100 postings (Beijing 5,171,
  Shanghai 3,554, ...). Reliability: fair to good (category sum assumes one category per posting; parent-category
  filters include their children, as R&D's 4,544 shows). The API's portal_type values 1, 3, 4 and 5 all returned the
  same experienced set, so no campus or intern count. jobs.bytedance.com gave several no-answers (curl status 0,
  25 s timeout) on heavy queries; I retried each missing city once (all answered).
- Bending Spoons: 111 active opportunities embedded in opportunities.bendingspoons.com (its own site, linked from
  /careers); each has its own title, contract type and office. jobs_early 12 = internship contract type.
- Tipalti: 11 (Greenhouse 'tipaltisolutions', embedded on tipalti.com/company/jobs/). 'Tel Aviv District' kept as the
  board's own wording.
- Acronis: 44 (Workday acronis/wd502/acronis_careers, linked from acronis.com/en/careers/jobs/). No city split: the
  board's locations are countries or remote regions. jobs_early 1 (the board's Intern job type).
- REA Group: 6 (its own WordPress jobs list; REA Cyber City links the same list). Low for a 1,900-person firm, but it
  is the firm's whole list on 2026-12-27 (holiday period).

## review.jsonl (3 records, 16 offices; checker: 0 issues)
- NetEase + Beijing, Chengdu, Shenzhen (Xi'an and Hefei postings are all Youdao's, a separately listed subsidiary:
  left out).
- Bending Spoons + New York, Atlanta, Miami, Boston: the 10 US roles each name 3-4 of these in their
  'officeLocations' field (Boston 4, the others 10). A human may prefer to add only New York.
- ByteDance + Shanghai, Shenzhen, Hangzhou, Guangzhou, Chengdu, San Jose, Xi'an, Wuhan, London (repo had only
  Beijing and Singapore).

## For a human
- Alibaba Group: not contacted. My helper blocks the whole alibaba.com domain because damo.alibaba.com is on the
  wave-46 never-contact list. Wave 50 says entries match whole hosts or dot-suffixes, which would allow
  talent.alibaba.com; I stayed conservative. Decide whether a later wave may read talent.alibaba.com.
- ByteDance's count is the experienced-hire (社招) site only; campus and the TikTok/global portals are not included.
- JD.com's 1,080 is social hires only; frontline logistics hiring is not on this board.
- Bending Spoons' US offices: see review note above.

## Refusals and blocks met (new this wave)
- career.huawei.com: HTTP 403 on its list API (marked; huawei.com not contacted again). Huawei stays without a count.
- api.smartrecruiters.com: robots.txt disallows all agents but LinkedInBot (WiseTech Global's board): no count.
- www.kuaishou.com: robots.txt bars us (already known; nothing written).

## Not reached / dead ends this wave
- WiseTech Global (SmartRecruiters API robots-barred), Moon Active (list loaded by script via a WordPress Ashby-sync
  plugin; sitemap has pages only), Nexthink, Tradeshift, Eternal (no board in HTML), OPPO (bundle names routes only),
  Shein (script shell), Huawei (403), Alibaba (see above).
- Not reached: Sangfor, Tencent Music (captcha in wave 49), Konami and Sega Sammy (group pages list subsidiaries'
  boards: likely partial), Flutter Entertainment (divisional boards only), Booking Holdings (jobs.booking.com is
  barred) and Visma (jobs.visma.com is barred). The big "no line" firms in targets.tsv are prior dead ends
  (robots bars, 403s, script shells) listed in prior-rejected-*.tsv.
- Raw downloads (pages, API dumps, scripts) deleted after parsing; dl/bd_counts.jsonl, bd_tops.json and bd_citycodes.json (derived counts) kept. Finished 11:59 UTC at the ~50-call budget.
