# Semi careers, wave 9b (2026-12-15)

No web searches. Every request went through `tools/t.py` (robots.txt for ClaudeBot, anthropic-ai, Claude-Web and `*` checked in
code first, Crawl-delay, 1.1 s per host). Tools reused from `prior-tools/`: `tools/r9.py` + `tools/run.py` (explorer: homepage
careers link, common careers paths, portal detection, board counters) in `nocareers` mode; `tools/build10.py` is `build9.py`
without its AMD and NXP/Lam/Skyworks parts.

## Scope

`targets.tsv` was regenerated after wave 9: its 49 kept firms are gone, so wave 9's 160 explored firms (plus NXP and Lam) map to
the first 113 `no line` rows here (160 + 2 - 49; Giantec, named in wave 9's drops, sits at row 112). This run starts at row 114
(Richtek Technology) and covers the remaining 166 `no line` firms (`work/names_nl.txt`). The 234 `no count` targets were not
re-explored (round 3 dead end, per wave 9's notes).

Explorer launched once at 07:27 UTC as one background process, PID 39128 (`work/pid_nl.txt`).
All 166 firms finished at 07:31 UTC, when the process exited by itself (no stop needed). `tools/probe10.py` then tried guessed
Greenhouse/Lever/Ashby slugs for 26 firms with no board (kept only if 60%+ of the postings read name the firm);
`tools/finish10.py` adds those lines, tidies city labels and appends board offices to `review.jsonl`. Pages were parsed in
memory, never saved; `work/` keeps compact extracts (`res_nocareers.jsonl`, `probe10.json`).

## Outputs

- `careers.jsonl` (`ai_careers_format.jsonl` shape, `checked: "2026-12-15"`): **70 lines, 7 with counts (200 postings)**,
  63 link-only.
  - Counts: Ambiq Micro 42 (Greenhouse `ambiqmicroinc`, 3 early), Velaura AI 47 (Lever `velaura`), Ethernovia 31 (Greenhouse),
    Eliyan 22 (Lever), ChipAgents 21 (Ashby `alpha-design-ai-inc`, linked from chipagents.ai/careers), QuantumDiamonds 21
    (Ashby, 6 interns), Efficient Computer 16 (Greenhouse `efficientcomputer`).
  - Velaura's board: velaura.ai/careers redirects to jobs.lever.co/velaura (the link), 97% of postings name Velaura.
    Efficient Computer's board was found by slug only (the site has no careers page); all 16 postings name Efficient Computer.
    Its `careers_url` is the Greenhouse board page (HTTP 200).
  - `jobs_by_city` counts every city a posting lists, so multi-city postings count more than once; labels like 'India',
    'Taiwan', 'Bay Area' and 'Remote' are as the boards give them ('APAC and EMEA' dropped; 'Shenzhen Shi' and 'Hsinchu City' shortened).
- `review.jsonl`: 5 records, 6 offices (check.py: 0 issues): Ambiq Micro + Singapore (10 postings) and Hsinchu (5); Velaura AI
  + Bengaluru (20 on-site); Ethernovia + Pune (9); Eliyan + Mountain View (15 on-site); Efficient Computer + San Francisco (16).
  City-centre pins reuse the dataset's existing coordinates for those cities (Wikipedia city centres).
- `rejected.tsv`: 96 firms with the reason (no website, no careers link, robots bans, 403/429/202 walls, dead-end hosts, drops).

## Borderline calls for a human

- **Efficient Computer:** every posting is in San Francisco and none in Pittsburgh (our HQ); the HQ may have moved. Workplace type
  not given by Greenhouse. **Eliyan:** 15 on-site postings in Mountain View, none in Santa Clara (our HQ); maybe a move.
  Not added: Eliyan Vancouver (3 on-site; Lever doesn't say BC or WA) and Toronto (4, all also list Bay Area); Velaura Austin
  and Boston (multi-city postings only); ChipAgents Seoul/Tokyo/Hsinchu (1 each).
- **Weak link pages kept** (wave 9 kept the same kinds): '인재상' talent-philosophy pages (KCTech, Ram Technology, MK Electron,
  Mecaro, TEMC, Exicon's talent.php), hiring-process pages (Genesem, DNF, Chunghwa Precision Test Tech), Sinopower's
  'salary and benefits' page under /recruit/, Axiado 'Why Join Us', Stathera (link with no text), Micro-Mechanics
  (careers-page.com, a Manatal board, no count read), Fine Semitech (ninehire site).
- **Dropped:** Gudeng Precision and Wonik IPS (the /careers path landed on error pages served with 200).
- **Q.ANT** stays out: qant.com's robots.txt bars us. Its Ashby board (17 postings, Stuttgart) was found by slug before the robots
  check on the homepage was noticed; nothing from it was used. The same slug probe touched Impinj, FADU and Pixelworks
  (also robots bans) and found nothing.

## Blocked or not reached

- Robots bans on the firm's site: Impinj, Pixelworks, FADU, Unimicron, Oriental Semiconductor, ADTechnology, Q.ANT; Richtek's
  careers page redirects to aem.richtek.com, which bars us. Walls: Melexis 403, eMemory 403, uPI's 104.com.tw link 403,
  NeuReality 202, Xsight Labs 429. greetinghr links (S&S Tech, Sapien, DEEPX) and Ayar Labs skipped as dead-end hosts.
- No careers link found on 200 homepages (script-rendered menus likely): Credo (has a page but no board in its HTML), Navitas,
  Aehr, Mythic, Taalas, Faraday, Ibiden, HiSilicon, Bitmain and others in `rejected.tsv`.
- The first 113 `no line` rows (wave 9's explored set) and the 234 `no count` targets were not re-explored.
