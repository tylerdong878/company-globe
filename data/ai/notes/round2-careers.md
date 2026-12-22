# AI vertical: careers pages and open roles (round 2, `careers`)

Checked 2026-12-02 for all 336 companies in `targets.tsv`. No web searches were used.

## Files

- `careers.jsonl`: **282 lines**, one per company with anything found. `match` is always our exact name from
  `targets.tsv` (all 282 check out). The fields are the ones requested. `ats` is greenhouse|lever|ashby|workday|other|unknown,
  and `ats_name` names the real system when `ats` is `other` (gem, workable, personio, moka, feishu, herp ...).
- `unresolved.jsonl`: the other 54 companies, in the same format with their nulls. Its `evidence` says what was tried.
- `careers_ai.py`: the single script, run as `python -I careers_ai.py`. It is re-runnable, but its download cache has
  been deleted, so a re-run fetches everything again (about 10 minutes).
  - The hand decisions live in the script: `MANUAL_BOARDS`, `REJECT_BOARDS`, `BAD_CAREERS`, `STUDENT_SKIP` and `UNIT_BOARDS`.
  - `review.py`, `check_boards.py` and `diag.py` are small read-only helpers used for checking.
- `trace.jsonl`: a per-company crawl trace with homepage, careers page, boards tried and probe results, including the
  rejected boards.
- `robots_blocked.json`: the hosts robots.txt kept us off.
- Raw downloads (`dl/`, about 400 MB) were deleted after parsing.

## Coverage

| | companies |
|---|---|
| careers link (`careers_url`) | 280 (272 loaded with HTTP 200; 278 pass build_careers.py's status filter) |
| open-role count (`jobs_total`) | 188, 13,808 postings in all |
| at least one early-career posting (`jobs_early` > 0) | 64, 377 postings in all |
| students / early-careers page (`students_url`) | 23 |
| mainland China | 55 firms: 32 careers links, 3 counts |

**Counts by board type** (lines in careers.jsonl, then how many have a count):

| `ats` | lines | with count |
|---|---|---|
| ashby | 127 | 127 |
| greenhouse | 44 | 43 (SpaceX Super Intelligence links SpaceX's board, so its count is left null) |
| lever | 7 | 7 |
| workday | 3 | 3 (Nvidia, Uniphore, Salesforce AI Research) |
| other | 49 | 8: gem 3 (Groq, 11x, Supio), workable 4 (Hugging Face, Pony.ai, Luminance, Agile Robots), personio 1 (Momenta) |
| unknown | 52 in careers.jsonl, 54 more in unresolved.jsonl | 0 |

Where the boards came from:
- 125 were linked from the firm's own pages (homepage, careers page or one "open roles" page).
- 56 were found by guessing a slug and passed the automatic ownership check.
- 7 were guessed slugs accepted by hand after reading the posting text (below).

The "other" systems without a public count API we used: moka 7, feishu 5, zhiye 4, herp 4, successfactors 2,
welcometothejungle 2, dover 2, notion 2, hrmos/wantedly 3, comeet, homerun, jazzhr, freshteam and hotjob. The
"microsoft careers", "amazon.jobs" and "bytedance" entries are parents' job sites.

## Method

1. **robots.txt.** Each scheme+host's robots.txt is fetched before any other request to it. Redirects are followed by
   hand, so each new host is checked before it is requested. A URL is skipped if the rules disallow it for our UA,
   ClaudeBot, anthropic-ai, Claude-Web or `*`. A 4xx robots.txt counts as allow, and a 5xx or unreachable one as
   disallow. Requests to one host are spaced at least 1.05 s apart.
2. **Careers page.**
   - The script scores the homepage's links by link text and path ("Careers", "Join us", "/careers", "採用",
     "招聘" ...) and takes the best one.
   - If the homepage has none, it tries `/careers`, `/jobs` and `/join` once each, and rejects pages identical to the
     homepage.
   - For divisions, a link on the unit's own host beats the parent's general careers site (Microsoft Research gets
     `/en-us/research/careers/`, not careers.microsoft.com).
3. **Board.** The careers page HTML, plus one "open roles" page if needed, is scanned for:
   - Greenhouse, Lever, Ashby, Workday, SmartRecruiters, Workable, Recruitee, Personio and Gem links and embeds
   - Greenhouse tokens held in script variables (Glean's `company = "gleanwork"`, Bioptimus' `ghSlug`)
   - Ashby's `ashbyOrgSlug` (Aurora)
4. **Slug probes** run only when no board shows and the firm is outside mainland China.
   - Guesses come from the domain label and the name: joined, hyphenated, and without a trailing AI/Labs. They are
     tried on Greenhouse, Lever and Ashby. If those all fail, variants with ai/hq/inc/labs/join/get are tried; that
     found only Kore.ai (`koreaiinc`).
   - A guessed board is accepted only if:
     - the Greenhouse board name matches our name and postings name the firm or fit its HQ, or
     - the posting text names the firm or its domain in at least 25–30% of the first 40 postings.
   - Empty boards are never accepted from a guess.
5. **Counts** come from the board's public API (URL in each `evidence`).
   - `jobs_total` is every listed posting.
   - `jobs_early` counts titles matching intern(ship), new grad, graduate, university, residency, fellowship / fellows
     program or early career. Recruiter and program-manager titles are excluded. Plain "Fellow" is not counted,
     because it is a senior engineering rank at chip firms.
   - `jobs_by_city` holds the top 10 cities from posting locations. A posting counts once per city. "Remote" is kept
     as its own key, and some boards give only a country ("United Kingdom").
6. **Students page:** a link on the firm's own site whose text or path says students, campus, university recruiting,
   early careers, new grads, internships, residency or fellowship. Eight false hits were dropped by hand: student
   product discounts (Lovable, Granola, Fish Audio), Exa's "EU data residency", Lambda, a Microsoft Store education
   page, Amazon Science's whole-company internship filter, and a NEURA job posting.

## Divisions (rule 4 of the task)

Counts are left null unless the board belongs to the unit itself.
- **Unit's own careers page, no count:**
  - Google DeepMind: deepmind.google/careers, whose roles link to Google's careers site filtered to DeepMind.
  - Microsoft AI, Microsoft Research, Google Research, Apple ML Research, Samsung Research, ByteDance Seed, Sony AI,
    ServiceNow AI Research, Sea AI Lab and SpaceX Super Intelligence.
- **Amazon AGI:** our website for it is amazon.science, so its link is Amazon Science's careers page. That page covers
  all of Amazon's science roles, not just AGI.
- **Baidu ERNIE:** links to Baidu's campus jobs (talent.baidu.com).
- **Not found:** Meta Superintelligence Labs (ai.meta.com links no careers page, and none of the 3 paths exist). Also
  no careers link on the sites of Qwen, Tencent Hunyuan, Xiaomi MiMo, Meituan LongCat, inclusionAI and Huawei Noah's
  Ark Lab.
- **The unit's own board, so counted:**
  - LG AI Research: Greenhouse `lgairesearch`, board name "LG AI Research".
  - Salesforce AI Research: Workday site `Salesforce_Research`, a research-only site on Salesforce's tenant, 2
    postings (`UNIT_BOARDS`).
  - Subsidiaries with their own boards: Waymo, Zoox, Isomorphic Labs, Graphcore, Toyota Research Institute, Mobileye,
    Toloka.
- **The parent's board, so not counted:** SpaceX Super Intelligence (Greenhouse `spacex`, 3,285 SpaceX postings).
- **Motif Technologies:** its website in our data is a Hugging Face profile, so it was not crawled. The first run had
  wrongly picked up Hugging Face's own Workable board for it.

## Boards rejected as not the firm's

- **Lovable**, Greenhouse `lovable`: board name "Lovable", but it lists Italian shop locations (Bergamo, Affi, Ancona).
  It is a different company. Lovable's real board is Ashby `lovable`, linked from its site.
- **Latent Labs**, Ashby `latent`: 26 GTM roles in SF/NYC, a different "Latent". Ashby `latentlabs` is the real one.
- **Multiverse Computing**, Ashby `multiverse`: UK sales roles of the London edtech Multiverse.
- **Sanctuary AI**, Ashby `sanctuary`: Texas civil-engineering and capital-markets roles.
- **Figure AI**, Greenhouse `figure`: board "Figure Lending" (fintech).
- **Dead links:** 4 guessed boards were empty and so unverifiable. Ashby links on EvenUp's, 11x's and Moonvalley's
  pages return 404; 11x's live board is Gem `11x-ai`.

**Accepted by hand** (the automatic rule wanted the full name in the postings; the text checked with
`check_boards.py`):

| firm | board | why |
|---|---|---|
| AMI Labs | Ashby `ami` | "building frontier world model-based AI"; Paris, NY, Montreal, Singapore |
| Thinking Machines Lab | Ashby `thinkingmachines` | every posting opens "About Thinking Machines" |
| Ineffable Intelligence | Ashby `ineffable` | RL "superlearner" research roles in London |
| Generalist AI | Ashby `generalist` | embodied AI and robots; San Mateo and Boston |
| Broccoli AI | Ashby `broccoli` | "Broccoli is building the AI intelligence layer..." |
| Figure AI | Greenhouse `figureai` | board "Figure"; postings describe general-purpose humanoid robots |
| Surge AI | Ashby `surge-ai` | **weakest:** only 1 of 36 postings names "Surge AI"; remote US roles. A human may want to confirm it. |

Several automatic acceptances rest on common words, so I read their posting text too:
- Wonderful: "Wonderful is the AI operating system for enterprises".
- Factory: "Factory is looking for AI Engineers".
- Dust: links dust.tt.
- Inherent: "Inherent is a well-funded ... neo-lab".
- Gamma: "Gamma is growing fast".
- Olix: names Olix; London and Bristol.

## Robots.txt and blocks

- **Barred hosts:**
  - **Bar ClaudeBot** (some also anthropic-ai and Claude-Web): reflection.ai, maymobility.com, insilico.com,
    www.upstage.ai, deepx.career.greetinghr.com and **jobs.lever.co**.
  - Rule on a single path: fish.audio (its signup URL), anakin.io.
  - Treated as disallow (5xx or unreachable robots.txt): lighton.ai (500), www.tabnine.com (502), wayve.ai,
    standard.ai, www.cloudwalk.cn.
  - None of these pages were fetched.
- **Decision for a human:** the firm's own site bars us, but its board on a third-party ATS host (whose robots.txt
  allows us) was read:
  - Reflection AI: Ashby, 40 postings.
  - May Mobility: Greenhouse, 34 postings.
  - Wayve: Ashby, 152 postings (wayve.ai's robots.txt was unreachable, not a ban).

  Their `careers_url` is the board page, not their own site. Drop these three lines if the policy covers data about a
  barred firm from other hosts.
- **jobs.lever.co** bars ClaudeBot, anthropic-ai and Claude-Web; api.lever.co does not. All Lever counts come from the
  API. ANYbotics' `careers_url` is its jobs.lever.co page, recorded as a link but never fetched, so `careers_status` is
  null.
- **Non-200 careers links:**
  - SenseTime 404: its homepage links /en/careers, which is dead. The build drops it.
  - Helsing 429: the job-boards.greenhouse.io page rate-limited us. The count from the API is fine.
  - Mindee 403: its Welcome to the Jungle page.
  - Two mokahr links (Cambricon, Iluvatar) timed out.
- **Homepage 403** (bot checks): Harrison.ai, OpenEvidence, AI inside, Humain, Leonardo.Ai, Inception (G42), Enflame.
  None of them yielded a board.

## Reliability and caveats

- **Counts are a snapshot** from 2026-12-02. Ashby, Greenhouse, Lever and Gem lists are complete.
- **Nvidia:** Workday reports a total of 2,000, which may be Workday's cap. The API stopped paging after 300
  postings, so Nvidia's `jobs_early` (18) and its cities cover those 300 only. Its `evidence` says so.
- **`jobs_early`:** some firms run student programs without title keywords, so it undercounts them. It is 0 for
  OpenAI and Harvey, for example.
- **City names** come from free-text locations. Most are clean ("San Francisco", "London"), but a few boards use
  regions or countries ("Greece", "United States", "California - SF").
- **Big boards** (Databricks 881, OpenAI 867, Anthropic 642) count every role, not only AI research.

## Not reached

- **Mainland China:** most firms use Moka, Feishu, Zhiye or Hotjob, or their own pages. We have no public count API
  for these, so China has 32 links but only 3 counts.
- **Japanese firms:** HERP, HRMOS and Wantedly boards (ELYZA, Tier IV, Turing, Ubie, Stockmark, PKSHA, ABEJA) have
  links but no counts.
- **No public count API used** for Dover, Comeet, Homerun (Kyutai), JazzHR (Crescendo), Kula (Sanctuary AI),
  GreetingHR (Rebellions, Konan, DEEPX), SuccessFactors (Core42, Model ML) or Notion pages (Parloa, Superb AI).
- **JS-rendered careers pages** with no board in the HTML and no guessable slug, among them AI21, Sakana AI,
  Augment Code, Contextual AI (Pinpoint), Qodo, SoundHound, Nscale, Reality Defender, Skild AI, Moonvalley, EvenUp,
  InstaDeep, Darktrace, Hailo, Lightricks and Weights & Biases. These have careers links only.
- **The 54 in unresolved.jsonl:** no careers link was found on their homepage (or the homepage blocked us) and no
  board could be verified. Hugging Face is resolved (Workable, 9 postings).

## Tip for the quant vertical

Gem's public job-board API (`api.gem.com/job_board/v0/<slug>/job_posts/`, Greenhouse-like JSON with `content_plain`)
works and is allowed by robots.txt. It isn't in the quant careers script yet.
