# AI careers, wave 56 (careers_ai22), 2026-12-29/30 UTC

Started 23:15 UTC. The session stalled for about two hours between 23:21 and 01:30 UTC (machine pause), so the
work stopped well past the 00:05 deadline; both background scans (PIDs 2333 site scan, 2479 board fetch) were
stopped by PID at 01:30 and this was written straight after. No web searches, no sub-agents. Every request went
through tools/t.py get() (barred_hosts.txt, refused_hosts.txt, robots per RFC 9309, no automatic redirects;
scripts/scan.py follows at most 3 hops, each re-checked by get(); tested on two firms first).

## Method
- scripts/scan.py: careers page (or homepage) of each non-barred target, regex for ATS links (log scan.jsonl;
  164 of 221 firms reached before the stall).
- scripts/boards.py refresh+guess 160: re-read the 160 biggest firms' Ashby/Greenhouse/Lever boards in
  careers_current.jsonl whose line was checked before 2026-12-27, then guessed slugs for 'no count' targets
  (log boards.jsonl; 517 of 1,024 requests done).
- scripts/mk.py refresh: a refreshed line repeats every existing field (programs, students_url, careers_url, ...)
  and replaces jobs_total, jobs_early, jobs_by_city (top 10, every listed location), checked (2026-12-29) and appends
  to evidence. Postings first published before 2025-12-29 and talent-pool postings are left out (counts noted in
  evidence). A line whose old jobs_by_city was null (country-level board) keeps it null.
- scripts/filt.py: drops refreshed lines for firms whose own website is on barred_hosts.txt or that the BRIEF bars by
  name (24 dropped: Wayve, ANYbotics, Tenstorrent, Helsing, Lovable, Turing.com, HappyRobot, Unconventional AI,
  Cosine, Reflection AI, Perplexity, Modal, Dust, Factory, Physical Intelligence, Gamma, Ideogram, Midjourney,
  Fluidstack, Town, Agon, Delos Data, Parallel Web Systems, Reliable Robotics). Only the ATS API hosts were
  contacted for them, never their sites. They are in rejected.tsv.

## Results
- careers.jsonl: 128 refreshed lines (existing firms, ATS API counts as of 2026-12-29). No new firms.
- review.jsonl: 0 records (no office comparison was reached); check.py: 0 issues.
- rejected.tsv: 35 rows.

## For a human
- Large swings to check: GMI Cloud 14 -> 60, Endra 20 -> 7, DataSnipper 38 -> 22, Reliable Robotics dropped (barred).
- Firms whose careers_url is jobs.ashbyhq.com (barred host) kept their existing careers_url in the repeated line;
  that page was not contacted (only api.ashbyhq.com).
- Site-scan leads not finished: Moonvalley (Ashby 'moonvalley-ai'), EvenUp (Ashby 'evenup'), Letter AI (Ashby
  'letterai', now linked from its site), SiMa.ai (Jobvite 'simaai'), Noxtua and Quibim (Personio HTML pages; Personio
  /xml feeds are barred), Huma (careers.huma.com), Moonshot AI (careers.kimi.com). Essential AI's linked Ashby slug
  'essentialai' and Instabase's linked Greenhouse slug 'instabase' answered 404 on the APIs.
- Same-name traps seen: Greenhouse 'essential', 'moonshot', 'vast'.

## Not reached
- 57 targets' site scans, about half of the guessed slugs, all office comparisons from new boards (review.jsonl),
  Chinese ATSs (zhiye, Moka, Feishu: script-rendered, need tokens), and refresh of the refreshed firms' on-site
  cities against ai_offices.csv (refresh_onsite.json holds them).
- Raw board JSON deleted (dl/boards removed).
