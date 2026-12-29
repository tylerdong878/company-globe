# offices_ai_e (wave 50) notes

Method: reused wave 49's tools (copied to tools/: s.py fetcher with no automatic redirects, robots.txt per hop,
BRIEF barred list (wave 50 additions added), whole-domain refusal memory in refused.txt, near-empty/bot-check
detection on HTML only; scan.py; view.py; mk.py) and wrote tools/guess3.py (wave 49 guess2.py reading a name list
and ../known_ai.tsv websites) and tools/look2.py (fetch + regex extracts).
Office rule: a city the firm's own page lists as an office, or 2+ on-site/hybrid postings in one city on a
firm-linked board (an unlinked slug-guess board counts only if nearly every posting names the firm).
Background workers, launched once each from this folder at 11:37 UTC (PIDs in pids.txt): scan.py (PID 2331, stops
12:02) over the 32 non-barred targets.tsv firms in no prior rejected file (order.txt); guess3.py v2 (PID 2333, stops
12:06) over 154 wave-49-rejected firms whose reasons name no job board (guess_cands.txt), with the slug variants
wave 49's guess2.py had not finished (domain label, name+"ai"/name minus "ai", name+"hq").
Barred firms among the targets (skipnames.txt) were not contacted.

## Results so far
- Scan of the 32 new firms (scan_0.jsonl, finished 11:41): nothing qualifying. Replit (1 London, 2 'Hybrid - Japan'),
  Inworld (1 Vancouver), Iambic (1 'Boston Office', 1 'UK Office'), Simbe (1 St. Louis, 1 Portland) are all under the
  2-posting bar. Chinese sites (DeepRoute.ai, Robotera, SUNMMIO) are JavaScript-only.
- Slug guesses (guess3.jsonl, 154 firms, all finished; guess_new.jsonl, 26 firms in 'all' mode, finished): no new
  office. Same-name boards rejected: 'sola' (a New York work-automation 'Sola', not Sola Security), 'patronus'
  (Berlin, no posting names Patronus AI), 'abacus' (no posting names Abacus.AI), 'ultra' (Lexington/NYC, no posting
  names Ultra), 'double' (doubleAI not named), 'si' (Standard Intelligence not named).
- Moore Threads (written): its careers page (mthreads.com/jobs) says nine offices and links mthreads.zhiye.com/social
  (Beisen). The portal's public job-list endpoint (POST /api/Jobad/GetJobAdPageList with the PortalId printed in the
  page's own config; no key) returned all 322 postings with work cities: Shanghai, Chengdu, Shenzhen, Xi'an, Hangzhou,
  Wuxi, Wuhan added (each with 2+ single-city postings and many multi-city ones); Beijing is the HQ.
- Pibit.ai (written): its own jobs page lists 16 'Bengaluru, India' roles; one posting says fully onsite in Bengaluru.
- Board-link sweep of 34 East Asian targets (tools/boards.py, boards.jsonl): portals found for Astribot and Galbot
  (Moka: its API answers with encrypted data, not decoded), ShengShu (Feishu: needs a session token, not read), PKSHA
  and ABEJA (HRMOS), AI inside (HERP, JavaScript-only), Konan (barred greetinghr host, not contacted).
- Guessed zhiye.com portals for 30 Chinese targets: only xverse.zhiye.com exists (portal titled 元象XVERSE): 7
  postings, all Shenzhen (the HQ). Guessed HRMOS pages for Japanese targets: all 404.

- Careers-page city sweep (tools/cities.py, 3 workers launched once at ~11:58 UTC, PIDs 8266/8268/8270; 8266 and
  8270 finished on their own, 8268 stopped by PID at wrap-up; cities_0-2.jsonl, 249 targets.tsv firms read): counts
  major-city names on each firm's own careers pages. Written from it: Chemify (San Francisco: careers page 'OUR SITES
  Glasgow. San Francisco.'). Checked and rejected: Vahan (third-party job marketplace), Draftwise, LiveKit, Norm Ai,
  Kalepa (offsite destinations), Enter (hires' former cities), Aureka, Mithril, Arize, Dream Labs, Trunk Tools (wave
  49 already judged its Austin mentions remote time-zone options).

## Final results (wrapped up on coordinator's order, ~12:02 UTC)
- review.jsonl: 3 records, 9 added offices (checker: 0 issues): Moore Threads (Shanghai, Shenzhen, Chengdu, Xi'an,
  Hangzhou, Wuxi, Wuhan), Pibit.ai (Bengaluru), Chemify (San Francisco). All city-centre pins from known_pins.tsv.
- rejected.tsv: 187 firms checked and left out (scanned new firms, slug-guess candidates, East Asian board sweep,
  sweep leads that failed review).
- Background processes: scan.py (2331), guess3.py v2 (2333) and guess3.py all (4237) finished on their own; city
  sweep as above. One zhiye probe and one sleep/view command ran as harness background tasks and finished.

## For a human to check
- Moore Threads: offices rest on its firm-linked Beisen portal's job list (work cities per posting); the careers page
  itself only says "nine offices". Nanjing and Zhuhai (1 posting each) and "全国" were not added.
- Pibit.ai Bengaluru: 16 Bengaluru roles on its own jobs page, but most say "no longer accepting applications"; 2
  are shown as open (Chief of Staff, Director of Sales) and a closed one states fully onsite in Bengaluru. Its
  careers page also says "Remote-first culture".
- Iambic: its Ashby board labels locations 'Boston Office' and 'UK Office' (1 posting each): under the bar, not added.
- Aureka's careers filter lists Pudong (Shanghai) and Irvine; only 1 posting was visible. Not added.
- PKSHA Technology's HRMOS board lists Sendai, Fukuoka, Nagoya, Osaka, Sapporo roles, but they belong to group
  companies (BizFreak, PKSHA Infinity, Circulation): not pinned as PKSHA offices.
- Unverified sweep leads (not opened before wrap-up): Volantis (careers page mentions Austin 15x and Boston 15x;
  our HQ San Francisco), Straiker (careers/events pages mention San Francisco, Chicago, New York, London), Watney
  Robotics (Zurich 2x), Nuance Labs ('Washington' 3x, likely the state). DatologyAI's careers page mentioned London 3x
  but its domain was blocked by my own bug (see refusals) before I could read it.

## Refusals met
- galaxea-ai.com: HTTP 0 (no answer) on /zh/contact.html at ~11:42 UTC; domain left alone afterwards.
- replit.com: HTTP 403 on a /signup?goto=... link the city sweep followed (~12:01 UTC); domain blocked afterwards.
  The earlier Replit pages (home, careers, about) answered 200.
- datologyai.com: logged as HTTP 0, but the cause was my script requesting a URL with a trailing space (curl error),
  not the site. I still left the domain alone; a human may drop this entry.
- Robots denials on single paths only: a LiveKit Slack-invite link. Barred hosts never contacted: jobs.ashbyhq.com
  (Krea careers redirect), konantec.career.greetinghr.com (Konan), and every barred firm in skipnames.txt.
- api.lever.co answered normally throughout (no repeat of wave 49's timeout).
- app.mokahr.com answered 200 but with encrypted job data (Astribot, Galbot); I did not try to decode it.
  shengshu.jobs.feishu.cn (Feishu) needs a session token; not read.

## Not reached
- Volantis, Straiker, Watney Robotics, Nuance Labs and DatologyAI sweep leads (above).
- The city sweep stopped at 249 of about 270 non-barred targets.tsv firms (the rest of worker 1's slice).
- Moka/Feishu/HERP boards (Astribot, Galbot, ShengShu, AI inside, Fourier) and JavaScript-only Chinese sites
  (DeepRoute.ai, Robotera, SUNMMIO) need another method.
- Coco Robotics, AMP and the BRIEF holds were not touched.
