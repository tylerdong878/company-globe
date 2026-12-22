# AI careers, wave 35 (careers_ai6), 2026-12-21 UTC

Started 05:48 UTC; paused by the usage limit at about 05:56 and resumed 09:21 (deadline moved to 09:55). No web
searches. Every request went through tools/t.py (robots-aware, 1.1 s per host; per-host locks in the threaded scripts).

## Method
- work/board.py is wave 34's board reader (scan.py lines 1-116) with this folder's paths and the wave-35 barred hosts.
- Pass A (work/scan35.py, raw work/res35.jsonl): the 116 "no count" firms whose ATS was unknown or blank (divisions
  and Chinese/Dover/Homerun/nodi/YC hosts left out). Loaded the careers URL, scanned its HTML with wave 34's ATS
  patterns plus Ashby/Greenhouse embed forms, Comeet, Homerun, Pinpoint, HiBob, Kula, Feishu and Dover; then one
  same-site "open roles" link; then up to 10 of the page's own JS bundles (same registrable domain, Framer or Webflow
  CDNs). A board named in the firm's own page or JS bundle counts as linked from the firm's site.
- Pass B (work/scan35b.py, raw work/res35b.jsonl): the same scan on the homepages of 98 "no line" firms (firms an
  earlier wave saw refuse us by robots.txt, bot checks or no answer were left out).
- Pass C (work/scan35c.py, raw work/res35c.jsonl): JS bundles 11-40 for the 68 firms whose first 10 bundles held
  nothing. Found only Comeet (Personetics, Nym: the Comeet API needs a token embedded in the page, which the brief
  bars) and a Feishu board (QCraft, skipped as in earlier rounds).
- Probes (work/probe35*.py, raw work/probe35*.jsonl): Phenom, Homerun, Kula, HERP, Wantedly, YC, Dover and Personio
  pages for firms whose ATS earlier rounds had seen but could not count.
- Pass D (work/scan35d.py, raw work/res35d.jsonl): careers paths (/careers/, /jobs, /join, /join-us,
  /company/careers, /about/careers, /en/careers, /careers.html) on "no line" homepages that answered 200 but held no
  careers link; a hit needs a 200 page on the firm's domain whose path names careers/jobs/join and whose text has
  careers wording.
- work/build35.py writes careers.jsonl lines from the scan files (last-wins: lines for "no count" firms repeat the
  current line's fields and append to its evidence).

- Pass D2 (work/scan35d2.py, raw work/res35d2.jsonl): more paths (/joinus.html, /join.html, /joinus, /recruit,
  /about/joinus, /en/joinus, /career, /en/about/careers) on the 65 "no line" firms pass D missed. Hits: Resistant AI
  and Yellow.ai (/career/). Pass E (work/scan35e*.py) then scanned every link-only hit's careers page with 40 JS
  bundles: nothing more.
- Slug guesses (work/guess35.py) only for the five firms whose linked board now answers 404 (Superhuman, Instabase,
  Moonvalley, Essential AI, EvenUp): all empty.
- work/rej35.py writes rejected.tsv from all the scan files.

## Final results (09:33)
- careers.jsonl: 26 lines. 18 for "no line" firms (8 with a count, 10 careers-link-only) and 8 for "no count"
  firms (all now with a count; each repeats its current line's fields and appends to its evidence).
- Counts: Skild AI 56, Aaru 38, Overjet 36, Sunday Robotics 35, Alaffia Health 16, Trajectory 14, Sanctuary AI 11,
  Liberate 10, Draftwise 8, Cinder 8, Squint 8, Domu 6, Recall.ai 6, New Lantern 4, CodaMetrix 3, Optimal Dynamics 2.
- Link-only: Subtle Medical, Hub Labs, Albert Invent, Onyx Security, Ora AI, TwelveLabs, Spot AI, Trax, Resistant AI,
  Yellow.ai (careers path that answered 200 with careers wording; jobs_total null).
- review.jsonl: 2 records, 4 offices (Skild AI: San Mateo, Bengaluru; Overjet: San Mateo, Salt Lake City), city
  centres from known_pins.tsv. check.py: 0 issues.
- rejected.tsv: 199 rows.

## For a human
- Non-standard counts: Sanctuary AI and Alaffia Health are counted from Kula board pages (careers.kula.ai), Draftwise
  from the list of Dover links on its own careers page, Domu from its YC company jobs page. ats values 'kula',
  'dover' and 'ycombinator' are new; check build_careers.py accepts them.
- Alaffia Health's 16 includes one "Alaffia Talent Pool" general application (listed under both New York City and
  Remote).
- Draftwise's cities come from posting titles ("- NYC", "- New York", "- London", "- West Palm Beach"); two titles name
  no city. Domu: one of the two São Paulo postings is labelled only "SP, BR / State of São Paulo, BR", so no São Paulo
  office was added; "Software Engineer Brazil" is listed at San Francisco.
- Overjet: Salt Lake City office rests on exactly 2 on-site postings. Lahore and Cairo postings are remote.
- Liberate: 7 postings say only "Hybrid" (no city), so no office.
- Albert Invent's /careers/ redirects to webflow.albertinvent.com/careers; the line keeps the www URL.
- Boards found in a firm's JS bundle (Skild AI, Aaru) count as linked from the firm's site; every posting on them
  names the firm.

## Blocked or dead
- DEEPX's GreetingHR board: robots.txt bars us. apply.workable.com answered 429 (Leena AI) and wantedly.com 503
  (Lightblue): not retried. Z.ai's site gave no answer.
- Comeet widgets (Personetics, Nym, Trax) need a token embedded in the page: not used.
- RBC Borealis's Phenom page (jobs.rbc.com/ca/en/rbc-borealis) mixes other RBC units' roles: no count.
- Boards the firms still link but whose APIs answer 404: Superhuman (greenhouse grammarly), Instabase (greenhouse
  instabase), Moonvalley (ashby moonvalley-ai), Essential AI (ashby essentialai), EvenUp (ashby evenup). Noxtua's
  Personio feeds 404 too.
- Script-only pages, no count: Kyutai and Gradium (Homerun), Stockmark (HERP), Einride, Resemble AI (Dover),
  Lightricks, SoundHound AI, NEURA Robotics, Huma, AIQ, Coveo (its Greenhouse-style ids are not on a public board).

## Not reached
- Chinese ATS hosts (zhiye, mokahr, feishu, hotjob) were skipped, as in earlier rounds: iFlytek, Horizon Robotics,
  Moore Threads, XtalPi, Cambricon, Black Sesame, Biren, Iluvatar CoreX, 4Paradigm, MiniMax, SmartMore, Unisound,
  UISEE, QCraft and others.
- Divisions with parent boards (Google DeepMind, Meta Superintelligence Labs, Amazon AGI, Microsoft AI and Research,
  ByteDance Seed, Kunlunxin, Core42, World Labs' AMD link) were left out of the scans.
- No new slug guesses beyond the five above; earlier rounds' guesses had found nothing for the rest.
- "No line" firms that earlier waves saw refuse us (robots, bot checks, no answer) were not retried, and 13 whose
  homepage answered non-200 in pass B got nothing more.

## Results so far (09:25, kept for the record)
- Skild AI: greenhouse 'skildai-careers' named in the careers page's JS bundle; 56 postings, all naming the firm.
  review.jsonl adds San Mateo (42 on-site postings) and Bengaluru (11, plus 2 labelled "Bangalore").
- Aaru (ashby 'aaru', in the homepage's JS bundle, 38 postings), Sunday Robotics (ashby 'sunday', homepage HTML, 35)
  and Trajectory (ashby 'trajectory', homepage HTML, 14): new lines for "no line" firms; careers_url is the public
  board page. Aaru's "NYC" 23 is our New York office, so no office added.
- Sanctuary AI: Kula board linked from sanctuary.ai/careers lists 11 postings, all Vancouver (our HQ).
- Draftwise: its own careers page lists 8 Dover postings; cities taken from the titles (New York 2, NYC 1, London 1,
  West Palm Beach 1, Remote 1, 2 with no city). One London posting is not enough for an office.
- Domu: YC jobs page (the homepage's Careers link) lists 6 postings: San Francisco 4, São Paulo 2.
