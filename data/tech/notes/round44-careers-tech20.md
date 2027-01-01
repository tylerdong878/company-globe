# careers_tech20, wave 51 (started 12:18 UTC, 2026-12-27; deadline 12:40)

Method: tools/t.py only (barred_hosts.txt check, no automatic redirects, RFC 9309 robots). Small scripts in work/
(s1.py finds board links on careers pages, following redirects one hop at a time through t.get, so each hop gets the
bar and robots checks; s2.py reads Workday, Ashby, Greenhouse and Phenom boards; s4.py reads Workday posting
locations; write.py writes the records). About 20 web-touching script runs, no web searches, no background
processes. No raw pages saved (scripts parse in memory; work/r*.jsonl hold parsed summaries only).

Choice made: with 22 minutes on the clock I started with the fresh targets.tsv firms no earlier wave had tried (WEX,
Teradata, Alteryx, Avalara, Cloudera, CloudWalk, Duck Creek, Instructure, Mimecast, New Relic, Pegasystems, Ping
Identity, Scopely, Weibo). They were not in any prior-rejected or prior-notes file, and most use standard boards. I
did not start on the wave-50 "Not reached" firms first (they are known hard cases); see below.

## careers.jsonl (10 lines, all new firms with no earlier line)
- Duck Creek Technologies: 51 (Workday duckcreek/wd1/duckcreekcareers, linked from duckcreek.com/careers/). Early 0
  (all Regular). City split from single-location postings only; 24 postings are '2 Locations'. Reliability: good.
- Alteryx: 47 (Workday alteryx/wd108/AlteryxCareers, linked from alteryx.com/about-us/careers). Early 0. City split
  has on-site single-location postings only (most others are US state-level remote). Reliability: good.
- Cloudera: 29 (Workday cloudera/wd5/External_Career, linked from cloudera.com/careers.html). Early 0. Good.
- Avalara: 50 (Workday avalara/wd1/avalara_careers; careers.avalara.com, linked from avalara.com, also says "of 50
  jobs"). City split maps the board's codes (PUN, DUR, BRI, SEA, LON, MAN) to Pune, Durham, Brighton, Seattle,
  London, Manchester: a human may want to confirm DUR = Durham NC and BRI = Brighton UK (the repo has both offices).
- Instructure: 45 (Ashby 'instructure' via api.ashbyhq.com; careers page links it). Mostly remote. Good.
- Ping Identity: 62 (Greenhouse 'pingidentity', used by its careers-listings page; all 62 name Ping Identity). Good.
- New Relic: 33 (Greenhouse 'newrelic'). Its careers page loads listings by script, so no link was seen in the
  HTML; kept under the 60% rule because all 33 postings carry company name New Relic and name it in their text.
  City split excludes 9 postings that list several cities as choices. Reliability: good, board-link not confirmed.
- WEX: 85 (Phenom site careers.wexinc.com, where wexinc.com/careers/ redirects; totalHits on its search-results
  page). jobs_by_city is the site's city facet, which counts multi-location postings in each city (sums to 125) and
  includes "Remote" 59. jobs_early not read. Reliability: fair (facet, not per-posting).
- Scopely: 158 (Phenom site careers.scopely.com, where scopely.com/careers redirects). No jobs_by_city (facets give
  countries only). jobs_early not read.
- CloudWalk: 3 (its own page lp.cloudwalk.io/jobs, linked from cloudwalk.io: "Showing 4 positions", one a standing
  talent-pool sign-up). Low for the firm, but it is its whole list today. Note cloudwalk.cn (barred) is a different
  Chinese firm; our CloudWalk is the Brazilian fintech at cloudwalk.io.

## review.jsonl (5 records, 8 offices; checker: 0 issues)
- Duck Creek Technologies + Bengaluru (3 single-location postings), Mumbai (2), London (4).
- Alteryx + Bengaluru ('Bangalore, India' 8), Sydney (2).
- Cloudera + Singapore (4 'Singapore > Singapore'; 2 more are Singapore-Remote).
- Ping Identity + Sydney (3, not remote-tagged).
- Instructure + Budapest (5 hybrid postings).
- City-centre coordinates from ../known_pins.tsv. WEX's facet cities were not used for offices (facet does not say
  on-site vs remote).

## rejected.tsv (4 rows)
- Pegasystems: own list shows 30 postings with "Load More" to ?page=1, which pega.com's robots.txt disallows: partial.
- Teradata: gr8people site renders by script; no public API found.
- Mimecast: careers URLs 404 and no careers link in homepage HTML.
- Advance Intelligence Group: open roles go only to LinkedIn (blocking us).

## For a human
- Alibaba Group: not contacted. TASK.md says talent.alibaba.com may be read, but ../barred_hosts.txt lists
  alibabagroup.com as "firm barred by name: Alibaba", and wave 50's rule says a firm-name entry bars that firm's own
  domains. The two conflict; I stayed out. Decide which governs.
- Avalara location-code mapping (above); New Relic's board link not seen on its site (above).
- WEX's city counts are a facet with multi-location double counting.

## Not reached
- Wave-50 carry-overs: Sangfor, Tencent Music, Alibaba Group (see above), Konami and Sega Sammy (group-wide board
  question) — not attempted this wave.
- Weibo (careers host unknown; IR site only in targets.tsv) and jobs_early for WEX and Scopely.
- Everything else in targets.tsv is a prior dead end listed in prior-rejected-*.tsv.
