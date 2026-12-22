# AI careers, wave 34 (careers_ai4), 2026-12-21 UTC

Started 05:14 UTC (deadline 05:50). Odd rows of targets.tsv only (178 firms). No web searches. Every request went
through tools/t.py (robots-aware, 1.1 s per host).

## Method
- Pass 1 (work/scan.py, a copy of wave 24's with Workday support added): the 65 odd-row firms that no earlier wave had
  scanned. Homepage -> careers link -> Greenhouse/Lever/Ashby/Workable/Recruitee/SmartRecruiters/Personio/BambooHR
  board; slug guesses (60%+ of postings must name the firm) when nothing is linked. Raw: work/res.jsonl.
- Pass 2 (work/scan2.py): the 28 odd-row "no line" firms earlier waves left as dead ends. Re-loaded the careers link
  the 2026-12-19 scan had seen, or tried path /careers when the homepage had none. Raw: work/res2.jsonl.
- Probes (work/probe.py): path /careers for pass-1 firms with no careers link, and for four guessed boards with no
  careers URL (Solve Intelligence, Replit, Tacto, Appen). Solve, Replit and Tacto's careers pages link their Ashby
  boards, so those boards count as linked. Raw: work/probe.jsonl.
- Teamtailor RSS (Aqemia) and Rippling's public board API (Daloopa, LegalOn) were read for boards the scan only saw
  as links. Raw: work/ats_extra.jsonl.
- Pass 3 (work/scan3.py): more slug variants (hyphenated, +ai, +inc, host forms) for odd-row firms still without a
  board; written only when 60%+ of postings name the firm by whole word and either the firm's host appears or there
  are 3+ postings. Raw: work/res3g.jsonl, decisions in work/notes3.txt.
- work/build34.py, work/finalize.py and work/add3.py turn the raw files into careers.jsonl, rejected.tsv and
  work/notes_auto.txt. Run order: build34 -> finalize -> add3, then append work/rej_extra.tsv to rejected.tsv.

## Link-only lines
- For "no line" firms with no readable board, I wrote a line with only careers_url (homepage link or path /careers
  that answered 200 with careers text). jobs_total is null on these.
- Path /careers pages that answered 200 but held no careers text (app shells or 404 pages) were rejected: Alibaba DAMO
  Academy, Lingxin AI, DeepRoute.ai and Qwen (Tongyi Lab). Neolix, Noetix Robotics and Robotera's /careers pages were
  also shells and got no line.

## For a human
- Primer: ashby 'primer' (slug guess) is Primer, the school company (Teacher, Admissions Representative; Alabama and
  Florida). It is a same-name trap and was not used. Primer got a careers-link-only line.
- Appen: greenhouse 'appen' is not linked from appen.com/careers. All 19 postings give company_name 'Appen', but 16
  of the 19 are remote. Kept as a slug-guess count.
- Zero-posting boards linked from the firm's own pages: Daydream (ashby daydream-ai, 0) and Arcee AI (greenhouse
  arceeai, 0). Written with jobs_total 0.
- TENEX.AI: the board shows Kansas City 13 (+ "Kansas City Metro" 9) and Scottsdale 7. We have Overland Park and
  Phoenix, which may be the same offices, so I added none.
- Emerald AI: "Bay Area" 9 on-site postings (no city). Gurugram was added on exactly 2 postings.
- Snowflake AI Research's careers link is Snowflake's own careers site (the division page links to it).
- jobs_early is a title keyword match. Ashby secondary locations are counted, so city counts can add up to more than
  the total. Location labels such as "Hybrid", "London Office" and "SF" are copied as the boards give them.

## Blocked or dead
- G42 and Apollo Go: robots.txt gave no answer (status 0), so I stayed away. Xiaoduo AI: no answer. Wabi:
  robots.txt bars us.
- Sony AI and Samsung Research: the parents' Workday boards, searched for the division name, return other units' roles.
  No count. SiMa.ai's Jobvite board redirects to an iframe page with no readable list.

## Results (05:37 UTC)
- careers.jsonl: 41 lines, 39 for "no line" firms and 2 for "no count" firms (Tutor Intelligence: ashby 'tutor-intelligence'
  now linked, 67 postings; Arcee AI: 0). 24 lines carry an open-role count and 17 are careers-link-only.
- Counts: Avathon 52, DualEntry 64, Tutor Intelligence 67, TENEX.AI 45, Replit 33, Tacto 30, Tabs 28, Crosby 24,
  Appen 19, Solve Intelligence 19, Chalk 18, Shift Technology 16, Unify 13, Daloopa 13, Emerald AI 12, Cleerly 11,
  Aqemia 11, Patlytics 9, Sixfold 8, Sycamore 8, Mintlify 6, LegalOn 5, Daydream 0, Arcee AI 0.
- Slug-guessed boards (not linked from the firm's pages; 60%+ of postings name the firm, checked by word match on
  2026-12-21): Appen, Avathon, Mintlify, Sycamore, Tabs, TENEX.AI.
- review.jsonl: 4 records, 6 offices (Solve Intelligence: New York, Munich; Emerald AI: Boston, Gurugram; Sycamore:
  New York; LegalOn Technologies: Singapore). All city-level pins from known_pins.tsv. check.py: 0 issues.
- rejected.tsv: 56 rows.
- Pass 3 (extra slug variants) checked 80 firms and found no board at all.
- Raw page bodies (Teamtailor RSS, Rippling JSON, Workday and Jobvite replies) were deleted after parsing, so
  finalize.py can't be rerun without re-fetching work/ats_extra.jsonl.

## Not reached
- Pass 3 stopped at 05:35. Up to 32 odd-row firms got no extra slug guesses, among them Cambricon, Black Sesame, SmartMore,
  DEEPX, Galbot, Nscale, Skild AI, Skywork AI, Stockmark, Sublime Security, Tala Health, Trillion Labs, Wrtn,
  ZeroEyes and Nimble. Earlier waves' standard guesses had found nothing for them either.
- Careers pages that render postings in script only, so no board shows in the HTML: Kognic (page text "0 open roles
  right now", not used), Tractian (careers.tractian.com/jobs), Blue River (open-positions page), Trunk Tools, Kensho,
  Neurotechnology. Primer's open roles are on HiBob (primertechnology.careers.hibob.com), which has no public count API
  that I used.
- Chinese ATS hosts (zhiye, mokahr, feishu, hotjob) were skipped, as in earlier rounds.
