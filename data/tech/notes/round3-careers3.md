# Wave 9b tech_careers3: careers counts for tech firms (new firms and Asia), 2026-12-15

Web searches: 0. Every request through `tools/t.py` (robots.txt for ClaudeBot, anthropic-ai, Claude-Web and `*` first,
1.1 s per host, one lock per host across threads). Script: `tools/crawl.py` (PID 49256, launched once, 780 s time limit):
for each target with no careers line plus the Asian and mid-size "no count" targets, it checks the firm's own robots.txt,
loads its homepage, follows careers/jobs/recruit links (and one level of job-search links), finds Greenhouse, Lever, Ashby,
Workday or SmartRecruiters board URLs in those pages and reads each board's public API. Compact results only in
`work/res.jsonl`; no raw pages kept.

Rule for keeping a board: the board URL appears on the firm's own careers page (so it is linked from the firm's site).
Other scripts, each run once to completion: `tools/guess.py` (PID 53464; Greenhouse/Lever/Ashby slug guesses for 55 firms,
kept only if 60%+ of postings name the firm, `work/guess.jsonl`), `tools/probe3.py` (Sony's Workday, Kakao, Naver, Jibe
`/api/jobs` guesses, `work/probe3.jsonl`), an inline Rakuten Workday/Grab probe (`work/probe4.jsonl`), `tools/assemble.py`
(careers.jsonl + rejected.tsv), `tools/offices.py` (review.jsonl). The crawl (PID 49256) was stopped by PID at 07:34 UTC
while it waited on Dahua's robots.txt Crawl-delay of 100 s; every other target in its list had finished.

## Outputs

- `careers.jsonl`: 29 lines (`checked` 2026-12-15), 5,625 open roles, 71 early-career, 25 with `jobs_by_city`. 4 firms had
  a line (Rakuten Group, Faire, Kakao, Naver: the line repeats their fields and appends to `evidence`); 25 are new lines.
  - Board linked from the firm's own careers page (14): Snowflake 403 (Ashby; an earlier round skipped it as a dead end, but
    careers.snowflake.com now links the board), Motorola Solutions 869, Broadridge 301, F5 264, Zebra 254, Trimble 177,
    Ciena 171, Corpay 168, Advantech 156, SailPoint 105, Bentley 83, Manhattan Associates 39 (Workday); Ubiquiti 159,
    Verisign 16 (Greenhouse). No Workday total reached the 2,000 cap.
  - Slug guesses, every posting names the firm (10): Everpure 449 (Greenhouse `purestorage`), SentinelOne 180
    (`sentinellabs`), The Trade Desk 147, JFrog 88, Roku 86, Faire 70, Trade Republic 36 (`traderepublicbank`), Trendyol 28
    (Lever), miHoYo 24 (Ashby `hoyoverse`), Animoca Brands 13 (Lever; 11 of 13 name it).
  - Own systems / other (5): Rakuten Group 731 (Workday site `RakutenInc` in Rakuten's tenant; hiringCompany facet 'Rakuten
    Group, Inc.' on all 731), Garmin 418 (Jibe careers.garmin.com totalCount), Sony Group 131 (Workday `sonyglobal`),
    Kakao 36 (careers.kakao.com job-list API, company=ALL), Naver 23 (recruit.navercorp.com loadJobList totalSize).
- `review.jsonl`: 3 records, 6 city-precision offices: Ubiquiti Pilsen (6 postings) and Kaunas (5) (Wikipedia city
  centres), Roku Hsinchu (3; pin reused from FuriosaAI in the AI data), miHoYo Los Angeles, Tokyo, Mountain View (Ashby
  on-site postings; pins reused from our data). `check.py review.jsonl tech`: 0 issues.
- `rejected.tsv`: 140 rows (26 robots-barred own sites, homepages answering 403/429/500, careers pages with no board link).

## Borderline calls for a human

- Sony Group: www.sony.com answers 403 to our client (robots.txt also 403 = no rules), so the `sonyglobal` Workday board is
  kept on the name rule (5/5 posting details; every Company-facet value is a Sony company). It covers Sony's roles outside
  Japan's own recruiting sites, so 131 understates the group. careers_url is the Workday board.
- Rakuten Group: the `RakutenInc` site was found by guessing a site name in the tenant the careers page links; all postings
  carry hiringCompany 'Rakuten Group, Inc.'. Its jobs_by_city mixes cities and prefectures (Hokkaido, Aichi...) as listed.
- Kakao's `company=ALL` may include Kakao affiliates; Naver's site lists Team Naver roles. Both counts are small (36, 23).
- miHoYo's count is the HoYoverse global Ashby board only (no China roles). Trade Republic's board puts 26 roles at
  'Headquarter', so its jobs_by_city is null.
- SentinelOne's careers page answered 429 and Trendyol's/Animoca's had no readable link, so their careers_url is the board
  itself with careers_status null.
- Garmin's careers.garmin.com is not confirmed as linked from garmin.com (the careers page loaded but names no board);
  kept on the name rule (100 of 100 sampled postings name Garmin).
- JFrog: 23 postings at 'Tel Aviv/ Netanya, Israel' and we hold no Israel office for JFrog; not added (two cities named).
- Advantech's 'Linkou' (90) is a district of New Taipei, as the board names it.

## Blocked or not reached

- Own site bars us: Mercado Libre, SAP, Nintendo, Canva, Amazon, Baidu, Airbnb, Netflix, eBay, Fortinet, Pinterest, Acer,
  Figma, Reddit, SumUp, HPE, Century Huatong, Instacart, Kuaishou, FIS and others (rejected.tsv).
- No board found (JS-rendered careers pages or own systems): JD.com, Oracle (homepage 403), Zoho, Xiaomi, ZTE, Zalando,
  Amadeus, Infor, Ubisoft, Konami, Sega Sammy, LY Corporation, Eternal, NetEase, Meituan, Tencent Music, Grab, Sea, Shopify,
  Block, SoFi, Dynatrace, Bolt, Arista, Google, Meta and more. Procore's Jibe API is robots-disallowed; Jack Henry is Avature.
- Not tried: Microsoft, Huawei, ByteDance, Ericsson, Lenovo and the other firms earlier rounds already found dead.
- Dahua Technology not reached (Crawl-delay 100).
