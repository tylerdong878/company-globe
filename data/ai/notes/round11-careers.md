# Wave 7, ai_careers: careers links and open-role counts for the 383 AI targets (2026-12-14)

Web searches: 0. Raw pages and API answers were parsed in memory with `python -I` and not kept. `work/` holds only
compact extracts: per-posting title, city list, raw location labels (up to 4), workplace type and Ashby posting
addresses.

## Outputs

- `careers.jsonl`: 110 lines in the `ai_careers_format.jsonl` shape (all dated 2026-12-14).
  - 16 "no count" firms now have a count. Each line repeats the firm's current line and adds `ats`, `ats_slug`,
    `jobs_total`, `jobs_early`, `jobs_by_city` and `checked`, with the new evidence added to the old.
  - 94 "no line" firms get a first line: 52 with a count, and 42 with a careers link only.
  - Counts by board (68): Ashby 29, Greenhouse 14, Rippling 6, HERP 4, Workday 3, Teamtailor 3, Comeet 3, HRMOS 2, and
    one each from BambooHR, Freshteam, JazzHR, Gem and Recruitee. That's 1,554 postings in all. 8 firms have early-career
    postings.
  - 5 counts come from slug guesses: Formation Bio, Gambit Security, Outrider, Genesis AI and Carbon Robotics. The
    rest are boards linked from the firm's own careers page or its job links.
- `review.jsonl`: 12 update records adding 16 offices. All are city pins (Carbon Robotics' keeps the posting address).
  `python ../check.py review.jsonl ai` reports 0 issues.
  - Ramat Gan for Navina; Nuremberg for AttoTude; New York for Giga and Zenity; Richland WA for Carbon Robotics; Sofia
    for DeepInfra.
  - Taipei and Bengaluru for Eridu; San Francisco and Washington DC for Overland AI; Boston for Physical
    Superintelligence; Sunnyvale and Munich for Tensordyne.
  - San Francisco for Walden Robotics; San Mateo and Bengaluru for WisdomAI.
  - Pins reuse a city pin already in our data where one exists (the record names the firm whose pin it is). Otherwise
    they come from the city's English Wikipedia `/wiki/` page.
- `rejected.tsv`: 316 rows covering every target left without a new line, rejected guessed boards, counts left out,
  and office candidates not added.
- `tools/`: `run.py` (round 5, copied unchanged), `r9.py`, `guess.py`, `refresh.py`, `assemble.py`, `offices.py` and
  `peek.py`.
- `work/`: `res_counts.jsonl`, `res_nocareers.jsonl`, `res_guess.jsonl`, `res_refresh.jsonl`, `hand.json`,
  `offices_spec.json`, `geo.json`, `office_cands.json`, `unresolved.tsv` and the request logs.

## Method

1. **Crawl** (`r9.py`, built on round 5's `run.py`): the existing careers URL (no-count firms), or the homepage link,
   then five common paths (no-line firms).
   - Board detection covers Workday, Oracle, Eightfold, SuccessFactors, Phenom, Greenhouse (including `embed?for=`
     and inline `ghSlug`), Lever, Ashby (including the posting API), Comeet, Rippling, Teamtailor, Workable, Recruitee,
     SmartRecruiters, Jobvite, JazzHR, Dover, HERP, HRMOS, Freshteam, Pinpoint, Personio and Homerun.
   - It also follows up to 3 "open roles" links. When the page shows no board, it scans up to 3 same-host JS chunks
     whose names mention careers or jobs.
   - The start URL itself is checked too (Dover links).
   - robots.txt is fetched per host before anything else (via `t.get`), with 1.1 s spacing per host.
   - Rounds 6 and 8 dead ends were not refetched: bot walls, robots bans or 5xx, and the Moka, Feishu, zhiye, hotjob,
     greetinghr and Welcome to the Jungle hosts.
2. **Counts**:
   - Greenhouse, Lever, Ashby, Comeet, Rippling (`api.rippling.com/platform/api/ats/v1/board/<slug>/jobs`), Recruitee,
     Gem, BambooHR and JazzHR come from full posting lists.
   - Workday comes from `t.workday`: the total, early roles from worker-type facets, and cities from location facets.
   - Teamtailor, HERP, HRMOS and Freshteam are counts of unique job links on the board pages. They have no city or
     early-role split, and HERP and HRMOS may be off by one or two.
3. **`jobs_early`**: round 6's title rule (intern, new grad, graduate, campus, university, residency, fellowship, early
   career, Werkstudent, Praktikum), excluding recruiter, coordinator and program-manager titles. Workday uses its
   worker-type facet.
4. **`jobs_by_city`**: the top 10, one count per city per posting.
   - Multi-location labels are split on `;`, `/`, `|` and "or".
   - Remote, "Home Office" and WFH labels become "Remote".
   - "Hybrid", "Onsite", "HQ", "Office" and "Metro Area" suffixes are stripped. NY becomes New York and LA becomes
     Los Angeles.
   - Country labels such as "United States" and "Canada" are kept as the boards give them.
   - Some board answers came back with U+FFFD in place of accented letters. Those labels were matched back to a city
     already in our data (Malmö, San José).
5. **Slug guesses** (`guess.py`, 184 non-China/HK firms with no count, Greenhouse/Ashby/Lever):
   - A board is kept when at least 30% of its first 40 postings name the firm or its domain. For short or one-word
     names, the domain must appear.
   - Prior rounds' rejected guesses were not retried.
   - Every keep was then checked by hand (below).
6. **Refresh** (`refresh.py`): every counted list-type board was read again with the final city parser, so the counts
   in `careers.jsonl` are from that second read (2026-12-14).

## Decisions for a human

- **Counts left out** (the line keeps the current state):
  - SpaceX Super Intelligence: `greenhouse:spacex` is SpaceX's own board.
  - Samsung Research: `sec.wd3/Samsung_Careers` is Samsung Electronics America-wide (Taylor fab, Plano).
  - Sony AI: its join-us page links Sony Group Workday sites. SonyJapanCareers has 15 AI-research postings in Osaki,
    probably Sony AI's, but the site isn't Sony AI's alone.
  - Nebius: the only linked board is Comeet `tripleten` (TripleTen, a Nebius group company).
  - World Labs: its homepage "Join Us" goes to an AMD careers search. The guessed Ashby `worldlabs` board (8 SF
    postings that name World Labs) may be legacy. Add it if the board is judged current.
- **Same-name traps caught:**
  - Greenhouse `essential` is Essential Anesthesia Management, not Essential AI.
  - Ashby `surge-ai` (36 mostly remote postings) never names surgehq.ai.
- **Robots precedent** (left out, as in rounds 6 and 8): Lexroom (Ashby `lexroom`, 58 postings, 90% name it) and
  Humble Robotics (Lever `humble-robotics`, 23 postings). Both are good boards if that precedent is dropped.
- **Kept on weaker ties:**
  - Genesis AI: Ashby `genesis`. Only 7 of the first 40 postings name genesis.ai, but its cities (San Carlos, Paris,
    London) fit our offices.
  - Outrider: its homepage answers 202, so `careers_url` is null. The count comes from the guessed Greenhouse
    `outrider` board, where every posting names the firm.
  - Formation Bio has identical Greenhouse and Ashby boards (24 postings each), which suggests a migration.
    Greenhouse was used.
- **Odd careers links kept:**
  - Sublime Security: `/company/careers` redirects to `/about/`.
  - Scout AI: `/careers` redirects to `/company/`.
  - Radical AI: links to its page on app.nodi.global.
  - DeepInfra and several others link straight to their boards.
- **Dropped links:** Inception Labs (the homepage), Motif Technologies and Nanbeige LLM Lab (Hugging Face's own
  Workable board, because their "websites" are HF profiles), Qure.ai (an events page), Anakin (a login page) and
  DeepRoute.ai (/404).
- **Possible HQ or office questions** (noted, not changed):
  - Navina: 8 on-site and hybrid postings in Ramat Gan, while we hold Tel Aviv as its HQ. Ramat Gan was added as an
    office.
  - Darktrace: its Workday board is named "DarktaceExternal" (sic).
- **Office candidates not added:**
  - Field, operations or test sites: Lightning AI's Puyallup, Fort Worth and Lisle (data centres); Outrider's Waco and
    Henderson CO; Overland AI's Ellensburg; Scout AI's Paso Robles (near a military installation, not pinned);
    AMP's Portsmouth VA facility; Coco Robotics' delivery markets.
  - Multi-city sales postings: Unframe's six US cities, Formation Bio's San Francisco, Plenful's Seattle and Chicago,
    Aescape's Boston, Kai's New York and Chicago.
  - Alembic's "Atlanta Perimeter" (2 on-site postings) could be an Atlanta office.
  - The full list is in `rejected.tsv`.
- **Early-career counts** are title-based. Comeet postings whose experience level is "intern/student" were also
  counted.

## Blocked or not reached

- **Workable** answered 429 ("throttled for resources that do not exist") on every retry, so CADDi
  (`apply.workable.com/caddi/`, linked from its site) and Leena AI (`leena-ai`) have no count.
- **Boards that are gone:** Ashby `evenup`, `moonvalley-ai` and `essentialai`, and Greenhouse `grammarly` and
  `superhuman`, all answer 404.
- **Not counted (no public count API used):**
  - Moka, Feishu, zhiye and hotjob (Chinese firms, which are most of the remaining no-count list).
  - Notion pages, Talentio, Wantedly and Welcome to the Jungle (403).
  - Microsoft careers, amazon.jobs and ByteDance; Jobvite (SiMa.ai's page has no rows in HTML); Homerun (Kyutai and
    Gradium, whose pages list no job links); Dover (Resemble AI and Draftwise, where the JSON endpoint gave nothing
    usable).
- **No careers link found** on 53 loaded homepages, most of them Chinese single-page apps. Also 21 firms have no
  website, and 27 are on rounds 6 and 8's dead-end hosts.
- **Divisions** such as Google DeepMind, Meta Superintelligence Labs, Google Research, Apple MLR, IBM Research, Amazon
  AGI and Microsoft Research have no division board we could read. The Greenhouse `deepmind` guess wasn't kept; it
  isn't in `res_guess.jsonl`, so it didn't exist or didn't pass the check.
