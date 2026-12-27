# AI careers, wave 41 (careers_ai10), 2026-12-24 UTC

Started 16:01 UTC, deadline 16:40. No web searches. Every request through tools/t.py (robots-aware, 1.1 s per host,
User-Agent company-globe-research/0.1), wrapped in work/board41.py's G() (wave 40's board38.py with the wave-41
refusal list added): per-host refusal memory in work/refused.txt (a host's first 403, 429, 430, bot-check page or
empty 202 stops all further requests to it), skips hosts with a crawl delay over 10 s, and skips every host BRIEF.md
bars (waves 26-41 lists, including jobs.ashbyhq.com and www.hidreamai.com; only api.ashbyhq.com was used for Ashby).

## Sweep (work/run41.py, launched once at 16:02 UTC from this folder, python PID 1465 under bash PID 1464)
- One process, 6 threads, STOP 16:26. Three task sets:
  (a) the three guessed board matches wave 40 left unchecked (Rowspace, Reach Security, SuperAnnotate): homepage and
      up to two same-site careers links scanned for board links, and the guessed board re-read;
  (b) the rest of the name-guessing sweep: Greenhouse/Ashby/Lever slug guesses (domain stem, name joined, name
      hyphenated) for the 10 target firms neither wave 38 nor wave 40 guessed, leaving out Chinese/Japanese/Korean
      sites, divisions with parent boards (Google DeepMind, Microsoft Research and the like), and firms whose prior
      rows show a robots bar or refusal;
  (c) no-line firms: homepage plus up to two same-site careers links scanned for job-board links (27 firms with no
      prior homepage dead end, no robots bar and no refusal on record).
- The sweep finished on its own at 16:03:43 UTC (all 40 tasks done); no copy left running. Follow-up probes
  (work/probe41*.py, one run each, foreground) read Rowspace/SuperAnnotate careers paths, Zipher's and MindRank's
  own job lists, Polyphron's Greenhouse page, Sensi.AI's Tel Aviv postings, Orca AI's Comeet page, Jobvite
  ('simaai', 'saama'), Homerun feeds (Kyutai, Gradium) and Lyte's careers page. Stopped at 16:08 on the
  coordinator's wrap-up call. Nothing raw was saved to disk (pages parsed in memory).

## Results (2026-12-24)
- careers.jsonl: 27 lines.
  - The three wave-40 leads: Rowspace 19 (ashby 'rowspace'; 19/19 postings name the firm; site is an app shell, so
    careers_url is the /careers path, as wave 40 did for Netomi), Reach Security 6 (ashby 'reach', embedded on
    reach.security/company/open-positions, linked from the homepage; board gives regions, so jobs_by_city null),
    SuperAnnotate 1 (lever 'superannotate', linked from superannotate.com/careers).
  - New no-line firms with counts: Daylight 34 (greenhouse 'daylightsecurity'), Sensi.AI 20 (ashby 'sensi-ai'),
    Method Security 16 (ashby 'method.security'), Harmonic Security 13 (ashby 'harmonic-security-inc'), Polyphron 9
    (greenhouse 'polyphron'), Zipher 7 (own careers page list), Kindo 1 (ashby 'kindo'), BenchSci 0 (ashby), Healx 0
    (lever). All boards are linked from the firms' own pages.
  - No-line firms with a careers link only (no readable board): Quibim (Personio), Modular (links Qualcomm's careers
    site; Modular's parent is Qualcomm), Smartex, Aureka Biotechnologies, CLARA Analytics, Deploy, DentalMonitoring,
    Healthee, JLK, MindRank, Ushur.
  - No-count firms now counted: Gradium 5 and Kyutai 1 (Homerun Atom feeds), Orca AI 6 (Comeet), Saama 4 (Jobvite).
- review.jsonl: 1 record (Sensi.AI adds Tel Aviv: 5 hybrid postings; city pin from known_pins.tsv). check.py: 0 issues.
  Other on-site cities seen were already in ai_offices.csv (Daylight Tel Aviv/New York, Harmonic London/SF, Method
  New York/Washington, Polyphron New York, Rowspace SF/New York, Kindo Venice, Orca AI Tel Aviv, Gradium/Kyutai Paris).
- rejected.tsv: 15 rows.

## Refusals met (this wave)
- None. No 403, 429, 430, bot-check page or empty 202 from any host; work/refusals.log stayed empty. jobs.ashbyhq.com
  and every BRIEF.md-listed host were never contacted (Kindo's careers_url is its jobs.ashbyhq.com link, not loaded,
  so its careers_status is null).

## For a human
- Rowspace: board not linked from static HTML (client-rendered site); kept on the 60% rule (19/19 name the firm).
- Saama: jobvite 'saama' not linked by id from saama.com; kept because every posting page is headed 'Saama
  Technologies Inc Careers'. Only 4 postings, which looks low for the firm's size.
- Gradium: the 'General applications' feed entry was not counted. Zipher: the count is the 7 posting pages its
  own careers page links. BenchSci and Healx boards answered with 0 postings (written as 0, as for SSI).
- Method Security: every posting lists both New York and Washington, so jobs_by_city sums to 32 for 16 postings.
- MindRank's careers page (Hangzhou tab) links 3 posting pages; not written as a count because other city tabs may exist.

## Not reached
- Primer (HiBob board primertechnology.careers.hibob.com), Resemble AI (Dover), Daytona (Notion), Lyte (Rippling slug
  not in static HTML), RBC Borealis (parent's Workday), AIQ (Phenom), Core42 (SuccessFactors): no public JSON read.
- EvenUp and Essential AI (need jobs.ashbyhq.com pages, which are on the refusal list).
- The 144 no-count firms whose careers pages name no board (scanned in waves 38/40), Chinese ATS firms (Moka,
  Feishu, Zhiye, Hotjob), divisions with parent boards, and every barred or robots-refusing firm (skipped by design).
- Sensi.AI-style office checks for the guess-sweep firms beyond those listed above were not needed; no others had
  2+ on-site postings in a city we lack.
