# careers_tech17, wave 46 (09:23-09:30 UTC, 2026-12-26)

Method: work/h.py (copied from wave 45) over tools/t.py, no automatic redirects (each hop checked against robots.txt
and the whole-domain refusal memory work/refused.json, seeded with the BRIEF's lists through wave 46), plus the
wave-46 rule that a near-empty HTTP 200 HTML page counts as a refusal. Web searches: 0. Stopped by the coordinator's
wrap-up call. No background processes started.

## careers.jsonl (5 lines)
- Lenovo: 1,094 from its own Avature board. Binary search on jobOffset: offset 1090 reads '1091-1094 of 1094 jobs'
  (offset 1100 empty; earlier pages show the '999+' floor; offset 3070 answered HTTP 500, treated as past the end).
  Reliability: good (the board's own legend). List pages carry no locations, so no city split; no jobs_early.
- Zalando: the 7 unread sitemap job pages read; all 144 pages now read (all HTTP 200). jobs_by_city top 10 of the
  offices named; jobs_early 2 ('Early Careers' entry levels). Total stays the sitemap count (144).
- Zeta: Lever board 'zeta' named in Zeta's own script (zeta.tech/in/.../work-with-us.js): 31 postings, all naming
  Zeta; 1 intern. Multi-city postings counted to each city; 'Bangalore - DD/EC' folded into Bangalore; 3
  remote 'East Coast' roles counted as Remote. Reliability: good.
- Compal Electronics: its own job list shows 10 postings with no paging; ?page=2 returns the same 10, so 10 is the
  whole list of its own board. Added students_url /careers/students/.
- Qihoo 360: hr.360.cn's own list API (POST /v2/index/getlistsearch, the call its page script makes, limit 10000)
  returned count 28 (social board only). The first POST without the page's X-Requested-With header answered HTTP 500
  with an empty body; the second, with the headers the page itself sends, answered 200.

## review.jsonl (0 records)
- No offices written: I could not tell from ../known_tech.tsv (counts only) which posting cities the repo lacks.

## For a human
- Compal: 10 roles for a 47k-employee firm. It is the full list of its own board, but Compal likely posts most roles
  on Taiwan's 104 job bank (refuses us). Decide whether to show 10.
- Qihoo 360: 28 is the social board only; the campus board (Beisen, 360campus.zhiye.com) was not read.
- Zalando ties at 3 postings beyond the top 10: Constance, Dortmund, Bydgoszcz. Giessen, Moenchengladbach, Lahr,
  Ansbach, Ludwigsfelde, Bydgoszcz and Nogarole Rocca look like logistics sites (no offices per SCHEMA). Bucharest
  (20 postings) may be a missing tech office: check against the repo.
- Zeta posting cities with 2+ on-site postings: Bangalore, Hyderabad, Mumbai, Basking Ridge NJ (3). Repo has 6 Zeta
  offices; add any missing (not written: city list not visible to me).
- Lenovo's 1,094 includes Chinese-language roles; no country split.

## Refusals and blocks met
- None new. open.talentio.com page is script-rendered (not a refusal). m3-inc.talentio.com: no robots answer (wrong
  host I guessed; not contacted further).

## Not reached
- Insta360 (Feishu, needs a session CSRF token; robots.txt 404), Luxshare (Hotjob list API; robots.txt 404),
  Qihoo 360's campus board, and everything else in targets.tsv (mostly prior dead ends in prior-rejected-*.tsv).
- Dead ends this wave (rejected.tsv): Seismic, Highspot, TOTVS (link only to barred LinkedIn/Glassdoor/Indeed), M3
  (engineering-only Talentio list).
