# Semi round 3, careers: counts and links still missing (2026-12-14)

No web searches. Every request went through `tools/t.py` (robots.txt for ClaudeBot, anthropic-ai, Claude-Web and `*` checked in
code first, Crawl-delay, 1.1 s per host), driven by `tools/probe3.py` (reuses round 2's `run.py` readers, copied to `tools/`), plus
two small follow-up scripts (`tools/f3.py`, `tools/f4.py`). Pages were parsed in memory and never saved. `work/` keeps compact
extracts: `r3_targets.jsonl` (182 of the 183 count targets explored up to 6 pages deep with extra detectors: Comeet, Personio,
SmartRecruiters, Gem, Recruitee, Workable, Attrax, 104, Saramin, mynavi, zhiye, Moka, hotjob; MegaChips' host hung and that
process was stopped by PID), `r3_unres.jsonl` (all 134 unresolved firms: homepage links re-read, 16 common careers paths tried),
`r3_guess.jsonl` / `r3_wdguess.jsonl` (Greenhouse/Lever/Ashby/SmartRecruiters/Personio/Recruitee/Workable slugs for ~60 firms and
Workday tenants for ~45), `f4.json`, `hand3.json` (manual decisions). `tools/build3.py` + `tools/assemble3.py` build `careers.jsonl`;
`tools/offices3.py` builds `review.jsonl`.

## Outputs

- `careers.jsonl`: 27 lines (`ai_careers_format.jsonl` shape, `checked: "2026-12-14"`, all `careers_status` 200; lines for firms that
  already had one repeat their round-2 fields and append to `evidence`).
  - **Counts added for 14 firms, 2,175 postings:** Renesas 578 (careers site job search, Attrax), Microchip 537 (Workday
    microchiphr/wd5/External), Nexperia 260 (Workday), Altera 204 (Workday), Mobileye 166 (Lever EU), SambaNova 96 (Greenhouse),
    MaxLinear 77 (two iCIMS boards, 40 + 37), Tower 67 (own careers search page), FuriosaAI 46 (Greenhouse), X-FAB 40 (own job
    list), Positron 32 (Rippling links on its careers page), Groq 31 (Gem API), Salience Labs 21 (Ashby), Fractile 20 (Ashby).
    10 have `jobs_by_city`, 10 have `jobs_early`.
  - **17 firms from `unresolved_round2.jsonl` now have a careers link:** the 4 boards above (Microchip, Altera, Nexperia, Fractile)
    and 13 links without a count: Micron (micron.com/about/careers, with its university-recruiting page as `students_url`), Disco,
    Rockchip (campus page), Piotech, DB HiTek (DB Group recruiting site), Qualitas, ASE, Empyrean, Inari Amertron, Magnachip,
    Unisem, Leeno, Nextchip (its Saramin company page, linked from its homepage; robots.txt allows it). 117 firms stay unresolved.
  - 173 of the 183 count targets still have no count (reasons per firm in `rejected.tsv`).
- `review.jsonl`: 7 records, 40 `add_offices` (city pins from English Wikipedia, `precision: "city"`), from board labels with 2+
  postings in cities we don't hold: Renesas 11 (to the 15-site cap), Nexperia 10, Altera 7, Mobileye 6, Microchip 2, Groq 3,
  FuriosaAI 1. `python ../check.py review.jsonl semi`: 0 issues.
- `rejected.tsv`: boards and pages checked and left out, with reasons.

## Sources and reliability

- **Workday public search endpoint:** reliable. Microchip's board (the URL in the task) answered 537; its early count (9) is the
  'Student/Intern' value of its career-level facet, and its street-level site labels ('East Cheyenne Mountain Blvd', '3850 N. First
  St', 'Park Centre', 'Mphil 1', 'Beverly ...') were left out of `jobs_by_city`.
- **Greenhouse / Ashby / Lever / Gem APIs:** reliable; early roles from posting titles. Mobileye's careers page says 180 results,
  its Lever EU API 166: the line uses the API's 166.
- **Own careers sites:** Renesas (jobs.renesas.com, Attrax CMS) prints "578 result(s)" with Brand, Type and Location filters
  (`jobs_early` 23 = 'New Graduate Flag: Yes'; 3 more are typed 'Intern'; the 578 include 7 Altium-brand postings). Tower's search
  page prints "67 positions"; X-FAB's job list "40 Results". These are page totals, not API counts.
- **MaxLinear / Positron:** counted unique job ids on the pages (iCIMS search pages over all result pages; Rippling links on
  positron.ai/careers).

## Borderline calls for a human

- **Boards found by name, not by link** (README allows a board whose tenant is the firm's or whose postings name the firm):
  Altera (`altera` tenant; homepage 403), Nexperia (`nexperia` tenant; homepage 403), SambaNova (board name 'SambaNova'),
  FuriosaAI (board name 'FuriosaAI'), Fractile (postings start 'About Fractile'; we hold no website for it). For Microchip, Altera,
  Nexperia and Fractile `careers_url` is the board itself because no firm page loaded.
- **DB HiTek's** link is the DB Group recruiting site (linked from DB HiTek's homepage as 'DB채용 페이지'); its own
  dbhitek-recruit.com gives no robots answer.
- **Nextchip's** link is a Saramin company page (firm-linked, robots allowed); a human may prefer to drop it.
- **Paths-found links:** Disco, Qualitas, Empyrean, Inari, Magnachip, Unisem and Leeno were reached by trying common careers paths,
  not from a homepage link we could read; each page's title or text names careers/recruiting (Leeno's page is titled 'Career five').
- **SambaNova's** 36 postings list both Austin and San Jose; `jobs_by_city` counts them under each city.
- **Offices:** Penang labels (Altera 'Penang 15', Microchip 'Penang') name the state, so no Penang pin was added; Nexperia's
  'Manchester' (30) was skipped because we hold Stockport for its Manchester-area fab. Kodaira (Renesas, 48) is a separate city in
  Tokyo Metropolis and was added beside our Tokyo pin. Not checked against the firms' own location pages: Altera Marlow/Toronto,
  Nexperia Dallas/Budapest, Mobileye Koblenz/Detroit, Groq Dallas.

## Blocked or not reached

- **104 (Taiwan):** robots.txt answers 403 (no rules), but its company job-list endpoint answers with a Cloudflare challenge; not
  worked around. Eleven Taiwanese firms link 104 pages (Novatek, Alchip, ASMedia, Andes, Chipbond, GlobalWafers, Himax, ITE, M31,
  Powertech, Nuvoton).
- **Chinese boards:** zhiye (Beisen) pages are JS-rendered; Moka's job API answers in encrypted form; hotjob not read.
- **Robots.txt disallows:** iCIMS for PDF Solutions, SmartRecruiters API (Silvaco), UltiPro (Siltronic, UCT), greetinghr (Qualitas,
  DEEPX, S&S Tech), Eightfold (Micron, Infineon, Qualcomm), careers.micron.com.
- **Japanese and Korean recruit pages** (Shin-Etsu, SUMCO, Screen, Kokusai, Shinko, Tokyo Seimitsu, Lasertec, Hanmi, Jusung, SEMES
  ...) list jobs on their own pages with no total or board; mynavi/rikunabi links are new-grad pages, not counts. Not counted.
- Workday tenant guesses for ~40 more firms found nothing (list in `rejected.tsv`); the guesser's first pass skipped every tenant
  because the Workday root answered 406, so it was rerun on the search endpoint directly.
- `dl/robots/` (robots cache) is still in the folder.
