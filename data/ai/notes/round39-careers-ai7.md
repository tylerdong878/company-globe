# AI careers, wave 37 (careers_ai7), 2026-12-22 UTC

Started 10:11 UTC, paused by the usage limit, resumed 12:03 (deadline 14:05). No web searches. Every request went through
tools/t.py (robots-aware, 1.1 s per host; per-host locks in the threaded scan).

## Method
- work/board.py is wave 35's board reader with this folder's paths, the wave-37 barred hosts added, and Personio reading
  switched off (Personio /xml feeds are barred this wave).
- work/scan37.py: per firm, load the homepage, scan its HTML for job boards (wave 35's patterns plus Comeet, Homerun,
  Pinpoint, HiBob, Kula, Feishu, Dover, YC), follow the homepage's careers link (anchor text Careers/Jobs/Join us and
  CJK/other-language equivalents, or a /careers-style path on the same domain, or a job-board host), scan that page, one
  "open roles" link and up to 15 of its own JS bundles; with no careers link, try nine careers paths; then up to 10
  homepage JS bundles. Raw results: work/res37.jsonl (24 "no line" firms new since wave 35), work/res37b.jsonl (63 "no
  line" firms earlier waves rejected for "no careers link", excluding every firm that refused us before).
- Wave 35's homepage scan never followed a plain "Careers" anchor (only "open roles"-style links), so the 63 were
  rescanned with the link-following scan.
- work/build37.py writes careers.jsonl lines (scan results, then work/extra37.json for hand-read sources).
- Offices: an office goes to review.jsonl only when 2+ non-remote postings name the city and at least one names it alone
  (or carries that city as its address); cities that appear only in multi-city postings are listed below for a human.

## Results so far (12:10)
- 17 new lines from res37.jsonl: Commure 66, Dataiku 34, Edison Scientific 28, Stuut 25, RobCo 24, Watney Robotics 24,
  Axion 23, Standard Bots 23, AIUC 20, Ellipsis Health 19, Simbe Robotics 17, OpusClip 13, Pylon 12, SuperDial 9,
  Intrinsic 7, Rasa 2, OpenHands 0.
- Hand-read: Summize 5 and Aiforia 5 (Teamtailor career sites' public jobs.rss feeds), Infermedica 2 (its own careers
  page, "Open roles (2)"), Neo 20 (its own careers page lists 20 postings; its header says "22 open roles"), Chemify 21
  (its careers page lists 21 PeopleHR openings, no locations), Leena AI 8 (Workable widget API, retried once after
  wave 35's 429; repeats the current line's fields), Outmarket AI link only.
- review.jsonl: 7 records, 8 offices (Pylon New York; Axion San Francisco; Commure New York; Edison Scientific New
  York; Stuut San Francisco; SuperDial New York, Burlingame; Summize Boston). City centres from known_pins.tsv.
  check.py: 0 issues.

## Chinese ATS hosts (checked 12:10)
- app.mokahr.com's robots.txt allows us, but its jobs endpoint (POST /api/outer/ats-apply/website/jobs/v2, tried once for
  Cambricon) returns an encrypted `data` blob; decoding it would need a key from the site's JavaScript, which the brief
  bars. Moka firms (Cambricon, Iluvatar CoreX, SmartMore, ...) stay without a count.
- Zhiye (Beisen) and hotjob boards need page-specific portal ids from their single-page apps; not attempted.

## Rescan of 63 older "no line" firms (12:13)
- New lines: Artera (lever 'artera', 5 postings, all remote), Tolan (ashby 'tolan', 0 postings), Xelix (Teamtailor
  career site careers.xelix.com, 20 postings via jobs.rss, all hybrid in London), Saama (careers page link only; Jobvite
  iframe with no board id).
- Everything else: still no careers link or board (rows in rejected.tsv).

## Outcome (wrap-up 12:14 UTC)
- careers.jsonl: 28 lines. 26 for "no line" firms (22 with a count, incl. 3 with 0 postings: OpenHands, Tolan;
  plus link-only Outmarket AI and Saama) and Leena AI (a "no count" firm, now 8 via Workable; repeats its current line).
  Counts: Commure 66, Dataiku 34, Edison Scientific 28, Stuut 25, RobCo 24, Watney Robotics 24, Axion 23, Standard Bots 23,
  Chemify 21, AIUC 20, Neo 20, Xelix 20, Ellipsis Health 19, Simbe Robotics 17, OpusClip 13, Pylon 12, SuperDial 9,
  Leena AI 8, Intrinsic 7, Artera 5, Summize 5, Aiforia 5, Infermedica 2, Rasa 2, OpenHands 0, Tolan 0.
- review.jsonl: 7 records, 8 offices; check.py 0 issues.
- rejected.tsv: every rescanned firm left out, plus CassetteAI and Lyte.

## For a human
- Dataiku's Greenhouse locations are countries ("United States", "France", ...), so jobs_by_city holds country names.
- Neo's count (20) is the postings its careers page lists; the page header says "22 open roles". Chemify's 21 come from
  its careers page's PeopleHR links (no locations). Infermedica's 2 are from its own page.
- Simbe Robotics' Lever board: 9 of 17 postings name the firm, kept because the firm's careers page links it.
- Intrinsic (parent Alphabet) has its own Greenhouse board 'intrinsicrobotics' linked from intrinsic.ai/careers, so kept.
- Offices not added (only in multi-city postings or too thin): Commure San Francisco (19) and Los Angeles (13); Edison
  Scientific Boston (20, all multi-city); Stuut London (2, one also open to remote); Ellipsis Health New York (board
  summary said 4 on-site, a per-posting check found none).
- Leena AI: Workable answered 200 this time (429 in wave 35); one request only.
- New ats value used: teamtailor (exists), other (Qure-style own pages).

## Not reached
- Qure.ai: career.qure.ai (Zoho Recruit on the firm's domain) embeds 12-13 postings in its page; parsed but the line
  was not written before the wrap-up.
- The 200 "no count" firms beyond Leena AI were not rescanned (earlier waves' boards were empty, 404, Chinese ATS or
  script-only); Moka's jobs endpoint is encrypted (see above); Zhiye/hotjob/Feishu not attempted; Primer's HiBob board
  not attempted.
- Firms that refused us before (robots, 403, 202, 429, no answer) were not retried.
