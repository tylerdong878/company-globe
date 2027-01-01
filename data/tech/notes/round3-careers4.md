# Wave 9c tech_careers4: careers counts for tech firms added this morning (2026-12-15)

Web searches: 0. Every request through `tools/t.py` (robots.txt for ClaudeBot, anthropic-ai, Claude-Web and `*` first, 1.1 s
per host). Scripts, each run once to completion: `tools/run4.py` (PID 53176; crawl of the 35 targets that neither earlier round
had in its rejected list, plus Greenhouse/Lever/Ashby/SmartRecruiters slug guesses for 38 firms, `work/res.jsonl`,
`work/guess.jsonl`), `tools/probe5.py` (Edenred and Rappi Workday, Flink check), `tools/probe6.py` (ATS hints on careers
pages, 7 Workday guesses), `tools/probe7.py` (Playtech, Cegid, Evolution job pages), `tools/probe8.py` (Evolution WordPress
REST, 9 more slug guesses), `tools/assemble4.py` (careers.jsonl), `tools/offices4.py` (review.jsonl). No raw pages kept.

Rule for keeping a board: linked from the firm's own careers page, or 60%+ of postings name the firm. Firms whose own site's
robots.txt bars us stay out.

## Outputs

- `careers.jsonl`: 22 lines (`checked` 2026-12-15), 12 with a count: 1,474 open roles, 42 early-career.
  - Workday, linked from the firm's site (4): Edenred 308 (tenant `edenpeople` on wd3.myworkdaysite.com), AVEVA 188, DATEV 56,
    Rappi 29 (its line existed; fields repeated, evidence appended). No total near the 2,000 cap; each equals its timeType sum.
    `jobs_early` = worker sub-type intern/apprentice/trainee/student values.
  - Greenhouse/Lever linked from the careers page (2): Grafana Labs 118 (all remote, so `jobs_by_city` is null), PointClickCare 79.
  - Slug guesses kept on the name rule (6): HelloFresh 344 (344/344), Flix 186 (186/186), Veepee 70 (Lever, 68/70),
    Blockchain.com 45 (45/45), Checkr 33 (33/33), Zilch 18 (Ashby, 12/18 = 67%).
  - Link only, no count (10): Playtech, Sage Group, Flutter Entertainment, Evolution AB, Comarch, Software AG (Dayforce),
    Acronis, Zepz (HiBob), Cegid (DigitalRecruiters), Hithink RoyalFlush.
- `review.jsonl`: 3 records, 15 city-precision offices from Greenhouse cities with 2+ postings not marked remote: Flix (Berlin,
  Warsaw, Sofia, Bengaluru, Lisbon, Gurugram, Mexico City, Dallas), HelloFresh (New York, Toronto), Blockchain.com (Buenos
  Aires, Paris, Dallas, Singapore, New York). Pins reused from city pins already in our data. `check.py review.jsonl tech`: 0 issues.
- `rejected.tsv`: 26 rows.

## Borderline calls for a human

- Boards kept on the name rule but not found as links on the firm's pages: HelloFresh (its careers site is Phenom,
  careers.hellofresh.com; the Greenhouse board is probably its back end), Flix, Veepee, Blockchain.com, Checkr, Zilch (12 of 18;
  its board's locations are 'Zilch UK'/'Zilch Lithuania', so no cities).
- Greenhouse has no on-site flag; the offices count postings whose location is not marked remote. Blockchain.com's cities have
  only 3 to 4 postings each. HelloFresh's other cities (Goodyear, Aurora, Verden, Magdeburg, Mississauga) look like fulfilment
  centres and were not added. Workday cities (AVEVA's Hyderabad, Bengaluru, Beijing, Shanghai; Edenred's many) were not used
  because Workday gives no on-site flag, as in the earlier rounds.
- AVEVA's board link was found on a careers sub-page (`/about/careers/action-for-good/`), so careers_url is the Workday board.
- Fanatics: Greenhouse `fanaticsinc` lists 40 postings, all naming Fanatics, but it is not linked from fanaticsinc.com/careers
  and covers part of a 22,000-person group; left out, like the regional Oracle board an earlier round found.
- Playtech's playtechpeople.com lists 101 SmartRecruiters posting links on /jobs-our/ (homepage text mentions 150 roles); the
  page may paginate, so no count was recorded.
- DATEV's 'Nuremberg' is 53 of 56 roles as the board lists it.

## Blocked or not reached

- SmartRecruiters' public API (api.smartrecruiters.com) robots.txt disallows every agent but LinkedInBot: Playtech, Entain and
  any other SmartRecruiters firm can't be counted this way.
- CompuGroup Medical's robots.txt bars us. Hexagon, Coolblue, Clio, Flink (goflink.com) and Experian's careers answer 403.
- Same-name trap: Ashby `flink` is Flink Robotics (Zurich), not the grocery firm.
- Not real careers pages: Odoo's 'recruit' link is its Recruitment product; Kanzhun's is BOSS Zhipin's job search.
- Workday guesses that missed (422/404): sage.wd3/Sage, experian.wd5/ExperianCareers, hexagon.wd3/Hexagon_Careers,
  fanatics.wd1/Fanatics_Careers, entain.wd3/Entain_Careers, flutterbe.wd3/Flutter_Careers, softwareag.wd3/SoftwareAG.
- Not retried: every firm in rounds 2 and 3's rejected lists (JD.com, Microsoft, Huawei, Oracle and the rest).
