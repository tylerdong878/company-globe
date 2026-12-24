# AI careers, wave 40 (careers_ai9), 2026-12-23 UTC

Started 07:56 UTC, deadline 08:30. No web searches. Every request through tools/t.py (robots-aware, 1.1 s per host),
wrapped in work/board38.py's G() which now keeps a per-host refusal memory (work/refused.txt; a host's first 403, 429,
430, bot-check page or empty 202 stops all further requests to it), skips hosts with a crawl delay over 10 s, and skips
every host BRIEF.md bars (waves 26-40 lists).

## Sweep (work/run40.py, launched once at 07:57 UTC from this folder, PID 3438)
- One process, 8 threads, STOP 08:17. Three task sets: (a) re-read the 10 no-count firms whose board is a known
  Greenhouse/Ashby/Lever slug; (b) scan the 83 no-count careers pages wave 38 did not reach (its scan stalled) for job
  boards, reading any Greenhouse/Lever/Ashby/Workable/Recruitee/SmartRecruiters/BambooHR/Teamtailor board found;
  (c) name-guess Greenhouse/Ashby/Lever slugs (domain stem, name joined, name hyphenated) for the 66 firms wave 38's
  guess sweep did not reach.
- The first launch (PID 3438/3440) froze after 6 records: a careers page with a very long run of [a-z0-9-] characters
  sent the `[a-z0-9-]+\.homerun\.co`-style patterns (pats38.py EXTRA) into quadratic backtracking, and Python's re holds
  the GIL, so every thread stopped. This is almost certainly why wave 38's scan stalled too. I stopped my own PID and
  relaunched once (PID 4352) after stripping 300+-character tokens before matching; it then ran at normal speed. I
  stopped PID 4352 at 08:04 on the coordinator's wrap-up call (guess sweep 61 of 66 done, scan 83 of 83, re-reads 10 of 10).

## Results (2026-12-23)
- careers.jsonl: 5 lines, all firms with no line before:
  - Feedzai 9 (greenhouse 'feedzai'; careers.feedzai.com, linked from the homepage, lists gh_jid postings). Board names
    countries ('Portugal' 5, 'Global' 1, 'Remote' 3), so jobs_by_city is null.
  - Iambic Therapeutics 23 (ashby 'iambic-therapeutics', linked from iambic.ai/careers). 'San Diego HQ' -> San Diego,
    'Boston Office' -> Boston; 1 'UK Office' posting left out of jobs_by_city.
  - Inspiren 3 (ashby 'inspiren', linked from inspiren.com/careers).
  - Proxima 16 (ashby 'proxima', name guess; 15 of 16 postings say "Proxima (formerly VantAI)"; proximabio.com/careers
    static HTML names no board).
  - Netomi 18 (lever 'netomi', name guess; all 18 postings name Netomi; netomi.com/careers is an app shell, same bytes
    as the homepage).
- Re-read of the 10 no-count known boards (Jasper, Arcee AI, Deep Genomics, Safe Superintelligence, Fathom, Daydream,
  Definely, Fiddler AI, OpenHands, Tolan): every public API answered with 0 postings; no lines written (left no-count).
- Careers-page scan (83 pages): boards seen but not readable by a public JSON API: Gradium and Kyutai (Homerun), Orca AI
  (Comeet), Primer (HiBob), Resemble AI (Dover), Saama and SiMa.ai (Jobvite 'simaai'). Radical AI's nodi.global page
  matched 'lever.co/company' only (not a board).
- Same-name traps rejected: Fourier (ashby 'fourier' = a hydrogen-electrolyser firm), Harmonic Security (ashby
  'harmonic' = Harmonic, the Aristotle math-AI firm), Method Security (greenhouse 'method' = GlobalLogic's Method;
  ashby 'method' = fintech Method).
- review.jsonl: 0 records (no offices written; see leads below). check.py: 0 issues.
- rejected.tsv: 149 rows (re-read boards with 0 postings, scanned pages with no readable board, guessed slugs with no
  postings, same-name traps).

## Refusals met (this wave)
- www.hidreamai.com: its careers page (HTTP 200) matched my bot-check pattern at 08:00; treated as a refusal, not
  contacted again. It may have been a false positive (the pattern then included the bare word 'captcha').
- jobs.ashbyhq.com: flagged at 08:01:34 on a 200 page (EvenUp's board) that carried the full posting data and the word
  'captcha' in its config. I judged that a false positive of my own detector, cleared it once and tightened the
  detector; it was flagged again at 08:02:10 on https://jobs.ashbyhq.com/Jasper%20AI (HTTP 200, small page). I kept
  that refusal and sent jobs.ashbyhq.com nothing more. (api.ashbyhq.com, the posting API, was not affected.)
- No 403, 429, 430 or empty 202 from any host. Robots: api.ashbyhq.com/robots.txt answers 401 (no rules).

## For a human
- Netomi and Proxima boards are not linked from the firms' static pages (both sites render client-side); kept under
  the 60% rule (18/18 and 15/16 postings name the firm). Netomi's careers_url is the /careers path of an app shell.
- jobs.ashbyhq.com refusal call above: a human may decide whether a 200 page with a 'captcha' word counts as a bot check.
- Feedzai: jobs_by_city null because the board gives countries; Feedzai's own careers page tags postings 'portugal'.
- Office leads not written (no time to compare with ai_offices.csv): Proxima Boston (16 postings, on-site count in
  work/guess40.jsonl) and Zurich (2); Netomi San Mateo (4), Gurugram (3), Toronto (3); Iambic Boston (1, too few).

## Not reached
- 5 of the 66 name-guess firms (the sweep was stopped at 08:04; the done list is work/guess40.jsonl).
- EvenUp: careers page links jobs.ashbyhq.com/evenup; the posting API answers 404 but the board page embeds the
  postings (window.__appData.jobBoard.jobPostings). Not read because jobs.ashbyhq.com is in this wave's refusal memory.
- Essential AI: links jobs.ashbyhq.com/essentialai, which answers 404 (API and page).
- Jobvite (SiMa.ai), Homerun (Kyutai, Gradium), HiBob (Primer), Comeet (Orca AI), Dover (Resemble AI) boards.
- Chinese ATS firms, divisions with parent boards, and every firm on BRIEF.md's barred/refusing lists (skipped by design).
- Unverified name-guess hits (boards found after 08:03, not checked for same-name traps or linked pages; no lines
  written, rows in rejected.tsv): Rowspace (ashby 'rowspace', 19 postings, 19 match the firm's name), Reach Security
  (ashby 'reach', 6 postings, 6 match; 'reach' is a generic slug), SuperAnnotate (lever 'superannotate', 1 posting).
  Details in work/guess40.jsonl.
