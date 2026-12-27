# AI careers, wave 49 (careers_ai18), 2026-12-26 UTC

Started 10:59 UTC. No web searches, no sub-agents. All requests through tools/t.py via work/b49.py (wave 48's b48.py with
paths changed: robots obeyed, refusal memory per domain, redirects checked hop by hop, jobs.ashbyhq.com barred and only
api.ashbyhq.com used).

## Method (append as I go)
- work/jl49.py = wave 48's jl48.py pointed at this folder (52 "no count" rows left), plus the wave-49 held names skipped.
- Its first run (6 threads, background task bmr8b8el2) stalled at 11:01: no firm finished in 4 minutes and two curl children
  (acrab.ai, avicena.tech) stayed alive past --max-time. Stopped by task ID; its curls were gone afterwards. The same stall
  stopped wave 48's jl48. Cause found on the sequential rerun (work/jl49b.py, task bjgnhnix6): with no child process
  running, python itself hung on Aurascape's careers page (a regex in the page parser that never finishes holds the GIL,
  so with threads the curl pipes are never read). Stopped by task ID.
- work/jl49c.py runs each firm in its own python subprocess with an 80-second limit (1.3 s gap between firms), skips
  Aurascape, and treats acrab.ai and avicena.tech as no-answer hosts.
- Follow-ups done by hand (work/fu.py, mv.py, sh*.py, hp.py, aw.py, ut.py), each fetch through the same b49 G():
  Moonvalley, Superhuman, Atomicwork and HPC-AI Tech (the only two "no line" rows no earlier wave had checked), and
  Unitree Robotics (wave 47 saw inline job links on its own page).
- Root cause of the hang: the Recruitee and BambooHR slug patterns `([A-Za-z0-9-]+)\.recruitee\.com` are quadratic on long
  alphanumeric runs (inline base64 in a 711 KB page). work/au2.py and work/lv2.py use bounded patterns with a lookbehind;
  copied scripts should do the same. Aurascape's page scanned that way showed no board.
- work/lv2.py: second-level pass over the 39 scanned careers pages that showed no board: follows up to 2 same-site links
  named like "open roles / view jobs / positions", looks for boards, iframes and other ATS hosts, each firm in its own
  subprocess (75 s limit).
- work/js.py: for 25 firms whose careers page and second-level pages showed no board, scans up to 14 of the page's own
  script files (same domain, Webflow or Framer CDN) for board addresses (the method that found Superhuman's board).

## Findings by firm (sources dated 2026-12-26 unless stated)
- Superhuman: board found. The jobs page's script chunk embeds `jobs.ashbyhq.com/Superhuman Platform Inc/embed`; the
  posting API for 'Superhuman Platform Inc' gives 69 postings, all naming Superhuman (GPTZero roles included: the postings
  call GPTZero a Superhuman product). Line written; 4 hub offices (Seattle, Toronto, Berlin, Porto) to review.jsonl.
- Emergent: careers page iframes https://jobboard-ui.emergent.host/, whose script reads Greenhouse 'emergentlabsinc'
  (22 postings, company 'Emergent Labs': Bengaluru 20, San Francisco 2). Line written; Bengaluru office to review.jsonl.
- Nscale: open-positions page plus 9 team pages on its own site list 175 postings linking to its EU Greenhouse board
  'nscaleoperationsukltd'. boards-api.eu.greenhouse.io's robots.txt gave no answer (status 0), so per the brief I stayed
  away from that host and counted from the firm's pages. Line written; 6 offices to review.jsonl.
- Fiddler AI: page still links Ashby 'fiddler-ai'; API shows 0 postings -> jobs_total 0 (TASK rule).
- Counts read from the firm's own page (precedent: Neo, Infermedica): Atomicwork 7 (no line before), Unitree Robotics 26
  (all Hangzhou), iPronics 28 (Sesame HR links; Taiwan 6 and Thailand 1 are country-only), ForSight Robotics 5, Gausium 4
  (all remote).
- Moonvalley: page links jobs.ashbyhq.com/moonvalley-ai, but the posting API answers 404 (also for 'moonvalley' and
  'Moonvalley'). No line. Essential AI: same pattern ('essentialai' -> 404). No line.
- RBC Borealis: its careers page points to RBC's jobs site page 'rbc-borealis', whose 12 hits are mostly RBC Commercial
  Banking student roles on RBC's Workday boards: parent's board, not counted.
- Preferred Networks: inline /careers/ links are interview articles, not postings. HPC-AI Tech: no careers link.
  Aurascape: no board found, even with the bounded patterns.

## Results
- careers.jsonl: 9 lines (Superhuman 69, Nscale 175, Emergent 22, iPronics 28, Unitree Robotics 26, Atomicwork 7,
  ForSight Robotics 5, Gausium 4, Fiddler AI 0).
- review.jsonl: 3 records with 11 offices (Superhuman 4, Emergent 1, Nscale 6). check.py: 0 issues.
- rejected.tsv: 49 rows.

## For a human
- Nscale: the count comes from the firm's own team pages, because the EU Greenhouse API host gave no robots answer. Fornebu
  postings are titled for Narvik and Stavanger operations, so Fornebu may be a hiring location rather than an office.
  Check before merging.
- Superhuman Toronto office: those roles are GPTZero roles (one says "our downtown Toronto office"). The postings call
  GPTZero a Superhuman product.
- iPronics: 6 Taiwan postings name no city, so no office was added. Unitree: all 26 postings say 杭州市 (Hangzhou).

## Refusals and no-answer hosts met
- acrab.ai and avicena.tech: curl hung past --max-time inside the threaded run. I treated them as no answer and did not
  contact them again.
- boards-api.eu.greenhouse.io: robots.txt gave no answer (status 0). Not contacted after that.
- superhumanstatic.com: flagged by the near-empty rule on a 91-character JS manifest. That is a false positive (the rule
  covers HTML only), but I sent nothing more there.
- ROBOTS_DENY: chatgpt.com (a link on Augment Code's page), revolutpeople.com (Biorce's board) and
  xcena.career.greetinghr.com (XCENA's board).
- No 403, 429 or bot-check pages. Barred hosts skipped by the BRIEF: hidreamai.com, manus.im, stockmark.co.jp,
  jobs.ashbyhq.com, linkedin.

## Not reached
- The JS-bundle scan (work/js.py, task bb5gbhqmu) was stopped by task ID at wrap-up after 3 of 25 firms (Zipline,
  Augment Code, Gatik: nothing found). Not scanned: Einride, SiMa.ai, Contextual AI, Daytona, Wrtn Technologies, Ultromics,
  Straiker, Sublime Security, Chai AI, Bria, Corma, Dream Labs, Taalas, Tala Health, Robovision, Instinct, SolveAI, Euclyd,
  Biorce, PixVerse, Video Rebirth and Skywork AI. Resume with `python -I work/js.py <HH:MM>`; it skips firms in work/js.jsonl.
- Forterra uses a Rippling embed (ats.rippling.com is barred). PaXini and QCraft use Feishu forms and Zhiye. LimX uses its own
  Chinese portal. None of these were read.
- Every other "no line" row in targets.tsv was already rejected in earlier waves. No processes of mine are still running.
