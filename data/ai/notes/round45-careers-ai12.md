# AI careers, wave 43 (careers_ai12), 2026-12-25 UTC

I started at 08:13 UTC. The coordinator asked for wrap-up at about 08:17 UTC. Nothing was sent after that.

## Method
- No web searches were made, and no background processes were started.
- Every request went through tools/t.py (robots-aware, 1.1 s per host, User-Agent company-globe-research/0.1), wrapped in work/board43.py's G().
- board43.py is wave 42's board42.py with these changes:
  - It adds the whole wave-43 BRIEF list (melexis.com, ats.rippling.com, app.dover.com, poetic.ai and the others).
  - Its refusal memory blocks the whole domain.
  - It treats any HTTP 202 as a refusal.
- Ashby boards were read only through api.ashbyhq.com.
- Scripts:
  - work/run43.py (foreground, 08:14:50-08:15:34) scanned the homepages of 13 no-line firms and the careers pages of 11 no-count firms. It added patterns for HRMOS, HERP, Talentio, GreetingHR and Ninehire.
  - work/probe43.py and probe43b.py (foreground, once each) read:
    - the 8090 and Numeric Ashby boards
    - AI inside's HERP list
    - the Talentio pages of Preferred Networks and SB Intuitions
    - the NAVER Cloud and NAVER LABS lists
    - Partly's open-roles page
- Pages were parsed in memory, and no raw pages were saved.
- work/build43.py was written to re-read six boards but was never run because of the wrap-up. careers.jsonl was built from the counts already read.

## Results (2026-12-25)
careers.jsonl has 7 lines. Six firms had no line before:
- **8090: 10.** Ashby '8090 Solutions Inc', linked from 8090.ai/careers. Redwood City 6, Remote 4, Toronto 2.
- **Numeric: 25.** Ashby 'numeric', linked from numeric.io/careers. San Francisco 18, New York 16, London 1.
- **Federato: 6.** Greenhouse 'federato', linked from the homepage. All 6 are Remote.
- **Eve Legal: 14.** Greenhouse 'eve', linked from eve.legal/careers. Remote 7, San Francisco 7, San Mateo 4.
- **PermitFlow: 25.** Ashby 'permitflow', linked from the homepage. 2 early roles. New York 18, Remote 3, San Francisco 1.
- **Augment Technologies: 18.** Ashby 'go-augment', linked from goaugment.com/careers. jobs_by_city is null because the board gives only countries.

AI inside already had a line with no count:
- **AI inside: 7.** HERP board 'aiinside', linked from inside.ai/career/. The board gives no locations, so jobs_by_city is null. The line repeats its existing fields.

review.jsonl has 1 record, and check.py reports 0 issues:
- **8090 adds Redwood City and Toronto.** Redwood City has 6 on-site postings and Toronto 2. The pins are city centres from known_pins.tsv.
- Our only 8090 office is the Menlo Park HQ.

The other boards' on-site cities are already in ai_offices.csv:
- Numeric: SF, New York, London
- Eve Legal: San Francisco, San Mateo
- PermitFlow: New York

rejected.tsv has 17 rows.

## For a human
- **PermitFlow:** jobs_by_city comes from the first scan's top-10 city tally plus its on-site tally. It leaves out locations that name only a state or country (USA 3, California 2, Canada 1, and single US states). It has not been re-read.
- **Eve Legal:** the Greenhouse slug is the generic 'eve'. All 14 postings describe the legal-tech firm, and the board is linked from eve.legal/careers.
- **8090:** the board's Redwood City cluster may mean the HQ has moved from Menlo Park. HQ was not changed.
- **AI inside:** the HERP category counts shown were 4 + 1 + 1, but the list has 7 numbered postings (01-07). 7 is used.
- **Augment Technologies:** 'named' matched the stem 'augment', and the strict name match was 0. The board is kept because the firm's own careers page links it.

## Refusals met
- No host sent a 403, 429, 430, bot check or 202, and work/refused.txt stayed empty.
- **robots.txt:**
  - telexistence.com gave no usable answer (ROBOTS_DENY(0)), so nothing was fetched.
  - deepx.career.greetinghr.com disallows us (ROBOTS_DENY(200)).
- **x2robot.com** gave no answer (status 0).

## Not reached
- **Konan Technology:** its GreetingHR board was not read, and GreetingHR robots barred DEEPX's host.
- **Preferred Networks and SB Intuitions:** their Talentio lists are script-rendered.
- **NAVER Cloud and NAVER LABS:** their lists come from a paged script call (loadJobList.do).
- **No ATS link found:** Partly, Motion, Flagler Health, Airia, OnCorps AI, Saltlux, Lightblue, TwelveLabs, Wrtn.
- **Chinese ATS firms:** Moka, Feishu, Zhiye and Hotjob boards (ByteDance Seed, ShengShu, iFlytek, Cambricon and others).
- **World Labs:** listed on AMD's board.
- **ExaWizards.**
- Every target with a refusal or dead end in prior waves.
- The remaining about 300 targets.tsv rows.
