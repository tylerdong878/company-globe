# AI careers, wave 46 (careers_ai15), 2026-12-26 UTC

Started 09:23 UTC. No web searches, no sub-agents. All requests go through tools/t.py via work/b46.py (wave 45's b45.py with
paths changed, the wave-46 BRIEF bars added, redirects checked hop by hop, and a near-empty-200 refusal rule).

## Method
- work/jl46.py: the scan wave 45 planned (jl45, never run). It loads each "no count" careers page in targets.tsv (skipping
  firms already in prior outputs, firms with prior refusals, the TASK's script-rendered out-list, big-parent divisions and
  Moka/Feishu/Zhiye/Hotjob/NAVER/greetinghr/nodi/WTTJ hosts), then looks for JSON-LD JobPosting blocks, gh_jid/ashby_jid
  links, links to Greenhouse/Lever/Ashby/Workable/Recruitee/SmartRecruiters/BambooHR boards, and inline job links; it reads
  any board found through its public API (Ashby only via api.ashbyhq.com). Output: work/jl46.jsonl (one line per firm).

## What happened
- The coordinator asked for wrap-up at about 09:29 UTC, four minutes into the scan. I stopped the scan (background task
  bcy8ijhu3) at once and sent no more web requests. No copy of jl46.py is still running: I checked the process list for it.
- The scan finished 12 firms in the order of targets.tsv: SenseTime, Superhuman, NEURA Robotics, Moore Threads, XtalPi,
  MetaX, Biren Technology, SoundHound AI, Axera, 4Paradigm, Lightricks and MiniMax.
  - 11 careers pages loaded (HTTP 200). None had JSON-LD JobPosting blocks, gh_jid or ashby_jid links, inline job links,
    or a job-board link whose API gave a count.
  - Superhuman's careers page (superhuman.com/company/careers) links the Greenhouse board 'grammarly', but read_board got
    no postings list back from the API. No count was written.
  - MetaX was not fetched: metax-tech.com is on the BRIEF barred list.

## Results
- careers.jsonl: 0 lines. review.jsonl: 0 records (check.py run on the empty file). rejected.tsv: 12 rows, one for each
  scanned firm.

## For a human
- Superhuman: recheck boards-api.greenhouse.io/v1/boards/grammarly/jobs. The firm's own careers page links this board, so
  a count from it would qualify. The board name is Grammarly's, the firm's former name.
- Under the wave-46 TASK rule "a firm-linked board that shows no openings gets jobs_total 0", these firms could get a
  0 line once their APIs are reread. Earlier waves found 0 postings on each: Jasper (Ashby 'Jasper AI'), Definely (Ashby
  'definelycareers'), Deep Genomics (Lever 'deepgenomics') and Fathom (Ashby 'fathom.video'). Fiddler AI also has an
  Ashby board on record. I did not reread any of them this wave.

## Refusals met
- None. work/refusals.log and work/redirects.log stayed empty. The only skip was MetaX, which is barred by the BRIEF.

## Not reached
- The rest of the jl46 scan: about 140 "no count" careers pages after MiniMax in targets.tsv. To resume, rerun
  work/jl46.py. It skips firms already in work/jl46.jsonl.
- The firm-linked zero-posting boards listed above.
- All 107 "no line" rows of targets.tsv.
- Still out: firms with prior refusals, Moka, Feishu, Zhiye and Hotjob boards, NAVER, big-parent divisions, and the
  script-rendered lists the TASK names.
