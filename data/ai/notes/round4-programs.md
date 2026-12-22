# AI companies, round 4: student recruiting facts (`recruiting.jsonl`)

Checked 2026-12-03. `recruiting.jsonl` has **129 lines** (one per firm, `match` = our exact name from `targets.tsv`),
in the quant `recruiting.jsonl` format.

| field | firms |
|---|---|
| `intern_opens` | 88 (Summer 2026: 68, Summer 2027: 61) |
| `newgrad_first_seen` | 81 |
| `intern_locations` | 88 |
| `programs` | 40 firms, 53 entries |
| `intern_window_stated` | 7 (Anthropic, Cohere, Ai2, Graphcore, Coveo, TRI, Turing) |
| `students_url` (where `targets.tsv` had none) | 6 (Google DeepMind, Meta Superintelligence Labs, Cohere, Nvidia, TRI, ByteDance Seed) |

36 of the first 100 targets have a line. `work/evidence.jsonl` gives, per firm, how many listings or postings from each
source fed the dates.

## Method

1. **Trackers** (robots.txt: raw.githubusercontent.com and api.github.com return 404, so no rules; github.com has a
   ClaudeBot group, and we fetched no github.com pages):
   - SimplifyJobs `Summer2027-Internships` (the repo was renamed from `Summer2026-Internships`; both names serve the
     same file, repository id 266417772). We read `.github/scripts/listings.json` at `dev` HEAD plus the commits
     `97a82c2` (2025-09-01) and `8748c5f` (2026-04-01), merged by listing id, keeping the earliest `date_posted`.
   - SimplifyJobs `New-Grad-Positions`: HEAD plus `00a1e90` (2026-01-01).
   - vanshb03 `Summer2027-Internships` and `New-Grad-2027` (also renamed from the 2026 repos). Their links are
     go.vansh.nyc shortlinks, so they can't be link-checked, and the intern list has a season but no year. We used
     only the new-grad list, and only for `newgrad_first_seen`.
   - pittcsc is superseded by SimplifyJobs and wasn't used.
   - Matching: names and aliases from `known.tsv`, normalised as in the quant `match.py`. We checked every match's
     links against the firm's domain or job-board slug, and checked the rest by hand.
2. **Job-board APIs** for the 214 boards with slugs in `data/ai/careers/careers.jsonl` (Ashby `publishedAt`,
   Greenhouse `first_published`, Lever `createdAt`, Gem). Four boards errored: PhysicsX, Stability AI, PolyAI and
   Mobileye. Workable's API for Hugging Face and Luminance showed no early-career postings. We didn't query the
   Workday boards (Nvidia, Salesforce, Uniphore); Nvidia's dates come from Simplify.
3. **Firms' own pages** for program facts: about 45 pages on 40 hosts, each host's robots.txt checked first in its own
   step. Text was parsed with `python -I`, and the raw HTML and tracker JSON were deleted after parsing.
4. **Web searches:** 3 of 8. We used them only to find URLs (the DeepMind Student Researcher page, MSR lab internship
   pages, Meta's research careers page). Every fact comes from a page we fetched ourselves, not from search snippets.

## Field rules

- **`intern_opens`:**
  - Per internship year, the earliest month from two sources:
    - Simplify "Summer Y" listings posted between (Y-1)-05-01 and Y-06-30.
    - Open job-board intern postings, taking their first-published month:
      - a title that says 2027, published on or after 2026-05-01;
      - or a title with no year or season, published on or after 2026-06-01, counted as 2027.
  - We skipped non-technical intern titles (legal, marketing, finance, recruiting, sales, operations admin) and
    Winter, Spring and Fall titles.
  - Tracker dates are when a listing reached the tracker. Job-board dates come from postings still open on
    2026-12-03, so they are the latest the opening can have been.
- **European firms** with rolling 6-month internships (Mistral AI, Helsing, Sereact, Langdock, Conveo, ANYbotics,
  Axelera AI, Olix): their "2027" month is the first open intern posting since June 2026, not a summer cycle.
- **`newgrad_first_seen`:**
  - The first Simplify New-Grad or vanshb03 New-Grad-2027 listing, or job-board posting with a new-grad title, on or
    after 2026-06-01. This is the same rule as the quant vertical.
  - Simplify's New-Grad list includes entry-level roles that don't say "new grad" in the title (Glean's "Software
    Engineer", Anthropic's "Research Scientist - Takeoff Intel"). So the field marks when entry-level roles reached the
    tracker, not only titled new-grad roles.
- **`intern_locations`:** cities of the latest year's intern listings or postings, by frequency, with "Remote" and
  bare country names dropped.

## Decisions for a human

- **Dates routed from a parent's listings by title:**
  - Microsoft Research: Microsoft listings titled "Research Intern..." (Summer 2026: 144 listings).
  - Google Research: Google listings titled "Research Intern".
  - Samsung Research: Samsung Research America listings.
  - ByteDance Seed: ByteDance listings with "Seed" in the title.
  - Salesforce AI Research: Salesforce titles with "AI Research".
  - Snowflake AI Research: Snowflake's "AI Research Scientist New Grad".

  Drop these lines' dates if a sub-lab should only get its own listings.
- **Meta Superintelligence Labs:** its program text is Meta-wide (metacareers research page). We gave it no dates.
  Meta's "Research Scientist Intern" listings first appeared for Summer 2026 in 2025-08 (78 listings), but their
  titles don't name MSL.
- **SpaceX Super Intelligence:** the dates come from Simplify's "xAI" listings (Greenhouse board `xai`).
  `careers.jsonl` maps the firm to SpaceX's Greenhouse board, which covers all of SpaceX, so we ignored that board.
- **Google Research** reuses Google DeepMind's Student Researcher Program text: the program is shared across Google's
  AI teams, and the URL is research.google's student page.
- **Same-name matches we threw out:**
  - Wonderful (The Wonderful Company, Delano).
  - VAST (Greenhouse `vast`, a Long Beach space company).
  - Within (Greenhouse `agencywithin`).
  - Harmonic's New York listing (Greenhouse `harmonic`, another company; ours is Ashby `Harmonic`).
  - Invisible Technologies (Greenhouse EU `agency`).
  - Cognition matched only old Codeium listings from 2024–25, so it has no line.
- **Students URLs in `targets.tsv` that aren't careers pages:**
  - Superhuman: grammarly.com/students is a product page.
  - Wispr: wisprflow.ai/students is a student discount page.
  - Skydio: skydio.com/solutions/dfr/campus-police is a product page.
- **Students URLs that now redirect:**
  - OpenAI: openai.com/residency/ goes to openai.com/research/. OpenAI's careers page still describes the Residency,
    so that program's URL is the careers page.
  - Apple: its students URL goes to apple.com/careers/us/work-at-apple/students.html.
  - InstaDeep: /internships goes to /about-us/careers/internships/.
  - Cohere: the Labs Scholars URL (cohere.com/research/scholars-program) goes to cohere.com/careers/internships. We
    found no Scholars text.
- **Surge AI:** its "associate-residency" page is a program-management job, not a student program, so we left it out.
- **Anthropic:**
  - The Anthropic Residency (alignment.anthropic.com/2026/anthropic-residency/) is for professors and established
    technical leaders, so we left it out.
  - The closed postings "Associate Applied AI - Rotational Program" (Simplify New-Grad, 2026-09-16) and "Anthropic
    STEM Fellow Intern" (2026-04-17) weren't added, because their descriptions are gone.
  - The Fellows blog post says "apply by October 18" for the January cohort, but the Greenhouse posting says "Apply
    here by October 30". We used the blog's wording.
- **Closed program postings kept with "listed by SimplifyJobs on ...":**
  - Lila Sciences: AI Residency, 2026 cohort.
  - Mercor: Research Fellowship - Apex.
  - Perplexity: Research Resident.
  - TRI: AI Resident.

  Their URLs point to the firm's board or careers page, and the dead posting links are in `sources`.
- **Databricks:** some open "(2027 Start)" postings were first published in 2023-08 or 2025-08 (reused postings). The
  window rule skips them, so Databricks' 2027 month (2026-10) comes from Simplify.
- **Tenstorrent 2027:** from its separate university board, Greenhouse `tenstorrentuniversity` (13 postings, first
  published 2026-10-06 to 2026-12-01).

## Blocked or not fetched

- **www.google.com** bars ClaudeBot. No Google careers pages were fetched; we used deepmind.google and research.google.
- **careers.microsoft.com:** robots.txt answered 302, so we stayed away and used www.microsoft.com/en-us/research pages.
- **www.servicenow.com:** robots.txt gave no answer, so we stayed away.
- **www.perplexity.ai/hub/research/fellowship:** 403. We used the fellowship's Ashby posting instead.
- **deepmind.google/education/** returned a compressed body we couldn't parse.
- **No usable text:** career.sea.com is JavaScript only. LG AI Research's careers page is JavaScript.
  metacareers.com/careerprograms/research/ is JavaScript too, but its FAQ text came from the page's embedded JSON.
- **Barred hosts** from the brief weren't touched (reflection.ai, upstage.ai, insilico.com, humansand.ai,
  jobs.lever.co pages). We used only api.lever.co.

## Not reached

- **Chinese firms:** none covered (iFlytek, SenseTime, Z.ai, MiniMax, Moonshot, Baidu, DeepSeek, Qwen, StepFun and
  others), the same as the quant vertical. Their campus pages run on Moka, Feishu or Hotjob, and Chinese pages have
  tripped the content filter.
- **Korea and Japan:** beyond PFN, PKSHA and Turing we didn't reach NAVER Cloud, NC AI, Rebellions, SB Intuitions,
  ELYZA or Tier IV. Tier IV's new-grad page has no program details.
- **Pages read with no usable program text:** Microsoft AI, Amazon AGI (amazon.science/careers is Amazon-wide; it
  mentions internships and a postdoctoral program for recent PhD graduates), IBM Research (its careers page mentions
  "entry-level programs, including internships" with no details), Samsung Research careers, Salesforce AI Research
  careers, and Mistral AI's careers page. Mistral has 8 open intern postings such as "AI Scientist (Internship,
  Masters or PhD)" but no program page.
- **No 2026/27 data:** Hugging Face (no open internships; its Simplify listings are for 2024–25). Thinking Machines,
  SSI, Poolside, Sarvam and most small startups had no student postings.
- **Firms with no line:** the remaining 270 targets. Most have no intern or new-grad listing in the trackers and no
  early-career posting on their board.

## Files

- `recruiting.jsonl`: output.
- `scripts/`: `match_simplify.py`, `compute.py`, `ats_sweep.py`, `ats_summary.py`, `fetch_extract.py`,
  `posting_details*.py`, `curated.json` (hand-copied program facts), `assemble.py`.
- `work/`: matched listings (`simplify_hits.json`, `parent_hits.json`), job-board early-career postings
  (`ats_early.jsonl`), `evidence.jsonl` and `pages_log.jsonl`.
- `robots/`: the robots.txt files we fetched.
