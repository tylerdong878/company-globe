# careers_aero12, wave 44 (2026-12-25)

Started 12:30 UTC; the coordinator called wrap-up at about 12:39 UTC, after which no web requests were sent. Every fetch went through work/f.py (wraps tools/t.py, which obeys robots.txt) with a domain-level refusal memory (work/refused.json; nothing was added to it this wave) plus the BRIEF bar list. No web searches, no sub-agents, no geocoders, no Wikipedia requests. Raw page extracts in work/ were deleted after parsing. The one background scan (task bxu4q0xec) ended on its own (timeout, no output) before wrap-up; nothing is left running.

## Outcome
- careers.jsonl: 8 lines (all firms that had no line, except Astronics, which had a link but no count)
  - KP Labs: 5 (Gliwice 4, Remote 1), own site /career, jobs_early 0.
  - Comrod: 3 (Asker 3), own site table "Current opportunities", jobs_early 0.
  - Kongsberg Satellite Services: 7 (Tromsø 4, Oslo 2, Svalbard 1), SuccessFactors careers.ksat.no "Showing 1 to 7 of 7 Jobs" (server-rendered), linked from karriere.ksat.no.
  - PZL Mielec: 1 (Mielec), one role under "Obecnie szukamy"; three general "Wyślij CV" forms not counted.
  - Astronics: 94 = US Greenhouse 86 + Canada 0 ("no open positions") + France 8 (francejobs.astronics.com "8 offre(s)"); jobs_early 2; jobs_by_city US only.
  - Link only, count null: Embention (Spain/HQ Odoo list robots-barred at embention.net; US and UAE lists readable), Norsk Titanium (US PrevueAPS list loads by script; Norway FINN.no shows 1), Radionor Communications (no list; FINN.no search robots-barred).
- review.jsonl: 1 record (Comrod, add office Asker, city pin from known_pins.tsv). check.py: 0 issues.
- rejected.tsv: 4 rows (Eldis Pardubice, ST Engineering, ITP Aero, Cohort plc).

## Sources and reliability
- Firms' own pages (KP Labs, Comrod, PZL Mielec, Astronics' Canada page): server-rendered, reliable.
- KSAT's SuccessFactors search page printed its own total; reliable.
- Greenhouse API (Astronics): reliable. Astronics France board (Talent-soft-style .aspx) printed "résultats : 8 offre(s)", matching 8 offer links.

## Human checks
- Astronics: the France list and Canada page are linked from the careers page next to the US board, so I summed all three (94). Greenhouse locations do not say on-site vs remote, so I added no offices; US cities in jobs_by_city that may be new offices (Redmond, Clackamas, Orlando, Kent, Waukegan, Kirkland, Lebanon, Irvine) were not checked against our office list (wrap-up).
- KP Labs: the "Head of Sales" role says "Gliwice (remote)"; I keyed it as Remote.
- KSAT: "Svalbard" is the board's location label (postcode 9171, Longyearbyen); it is a count key only, no pin.
- Comrod Asker: the 3 postings name "Comrod AS - Divisjon Power, Asker", none marked remote.
- Embention/Norsk Titanium: partial national boards left uncounted per the TASK rule.

## Refused or blocked (met this wave)
- embention.net /es_ES/jobs: robots.txt bars our agent (ROBOTS_DENY).
- www.finn.no /job/search: robots.txt bars our agent (the /pw/search/ and /pw/ad/ paths were allowed).
- No 403/429/bot-check pages met.

## Not reached
- ELAC SONAR /career/alle-stellen (Cohort): not fetched.
- Astronics office additions (see Human checks).
- Wisk Aero recheck, Kela Technologies (Comeet), Optics11, Nilesat, Volant Aerotech (earlier waves: script-only or no list).
- Carried over: Magellan Europe page 2, Creotech multi-city postings, ELT per-city counts (blocked host), Eldis Pardubice.
- The other ~140 link-but-no-count firms: most were rejected by earlier waves (script-only boards, robots bars, partial national boards); not retried.
