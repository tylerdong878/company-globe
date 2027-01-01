# Semi careers, wave 9 (2026-12-15)

No web searches. Every request went through `tools/t.py` (robots.txt for ClaudeBot, anthropic-ai, Claude-Web and `*` checked in
code first, Crawl-delay, 1.1 s per host). Tools: `tools/r9.py` + `tools/run.py` (copied from `prior-tools/`, the round-5/7
explorer: homepage careers link, common careers paths, portal detection, board counters) run in `nocareers` mode on the 160
biggest `no line` targets except NXP and Lam (`work/names_nl.txt`, one background process, PID recorded in `work/pid_nl.txt`);
`tools/probe9.py`, `tools/f9.py`, `tools/f10.py` for targeted boards; `tools/build9.py` builds `careers.jsonl` and `rejected.tsv`
(manual drops in `work/drop9.json`). Pages were parsed in memory, never saved; `work/` keeps compact extracts
(`res_nocareers.jsonl`, `probe9.json`, `f9.json`, `f10.json`).

Round 3's `no count` targets (183 firms explored 6 pages deep with many detectors) were not re-explored: that is a known dead end.

## Outputs

- `careers.jsonl` (`ai_careers_format.jsonl` shape, `checked: "2026-12-15"`, all `careers_status` 200):
  - **AMD count: 1,214 postings** from careers.amd.com's public jobs API (`/api/jobs`, `totalCount`; all 1,214 postings read
    over 13 pages). amd.com/en/corporate/careers.html links `https://careers.amd.com/careers-home/jobs` (checked in the page HTML).
    `jobs_early` 9 = titles with intern / graduate trainee / university programs / early career (one 'University Relations
    Recruiter' title excluded). `jobs_by_city` from each posting's `city` field ('Bangalore' shown as Bengaluru, 'MARKHAM' as
    Markham). The line repeats AMD's existing fields (students_url, ats 'other' / 'icims') and appends to `evidence`.
  - **49 careers links (no count) for `no line` firms** found by the explorer from each firm's homepage link (or a common careers
    path where marked 'path'), among them ASML (with its students/new-graduates page), YMTC, VisEra, Airoha, Novosense, SICC,
    Gigaphoton, Dynex, Smart Photonics, Acconeer. Link text and landing URL are in `evidence`. Awinic and Bestechnic link
    zhiye (Beisen) sites, loaded by `tools/f11.py` (200; script-rendered, no count).
  - Totals: 50 lines (1 count, 1,214 postings; 49 link-only lines). 159 of the 160 explored firms finished; NCE Power's site
    hung and the run was stopped by its PID at 07:21 UTC.
- `review.jsonl`: empty (0 records). AMD's board shows 2+ postings in cities we don't hold (Vancouver 9, Munich 9, Cyberjaya 8,
  Belfast 7, Tokyo 7, Seattle 6, Beijing 6, Shenzhen 6, Bellevue 5, Helsinki 5, San Francisco 5, Fishkill 4 ...), but AMD already
  has 16 offices, above the schema's 15-site cap for big firms, so none were added. A human could swap some in.
- `rejected.tsv`: every explored firm left without a line, with the reason (robots bans, bot walls, no careers link, manual drops).

## Sources and reliability

- **careers.amd.com jobs API:** reliable; robots.txt of careers.amd.com allows `/api/jobs`. The posting `city` field is a label
  ('Penang' names the state). Remote/on-site status was not read, so city counts may include a few hybrid roles.
- **Explorer links:** homepage links named careers/recruiting/join us. Chinese and Taiwanese pages list jobs inline or in images
  with no total, so they get a link only.

## Borderline calls for a human

- Kept: Shanghai Fudan Microelectronics (campus-recruiting page `/school/` is the only careers link), Scientech (its 'JoinUs'
  section's benefits page, the homepage link target), Paragraf (store.paragraf.com link redirects to www.paragraf.com/pages/careers),
  Global Communication Semiconductors (Careers.php, link has no text), Wavice ('Job Description' page).
- Dropped (in `rejected.tsv`): China Resources Microelectronics (path landed on a 404 page served with 200), Wafer Works (training
  page), ALT (recruiting FAQ), JoulWatt (link goes to its about page), Giantec (a fake-recruiting warning notice), Anji
  Microelectronics (a campus-recruiting news post), Bright Power (51job apply link redirects to a yingjiesheng login page),
  AMEC / Cambricon / Iluvatar CoreX / Anlogic (mokahr campus links answer 302 to the mobile page with no content, or no answer).
- Kept with weaker pages: Maxio ('招聘岗位' job-category page), JT Corp ('인재상' page in its recruit section), Primarius
  ('诚聘英才' under /training/).

## Blocked or not reached

- **NXP:** nxp.com careers paths answer 404; Workday tenant `nxp` (wd1, wd3) answered 422 for six site names. No line.
- **Lam Research:** lamresearch.com/careers and /careers/job-search/ are script-rendered with no board link in the HTML; Workday
  tenant `lamresearch` (wd1, wd5) answered 422 for eight site names. No line.
- **Skyworks:** careers.skyworksinc.com (SuccessFactors) renders results by script; `/services/recruiting/v1/jobs` is disallowed
  by its robots.txt. Count stays null.
- **Vishay:** jobs.vishay.com disallowed by robots.txt. **ams OSRAM:** careers.ams-osram.com answered 202 (bot wall).
  **MediaTek:** careers.mediatek.com answered 307 with no landing page. **CXMT:** jobs.cxmt.com robots.txt unreachable.
  **Ulvac:** ulvac-recruit.jp robots.txt 500.
- Not reached: the ~170 smaller `no line` firms below the first 160; Tokyo Electron (group board not found; round 2 kept the
  Taiwan board out on purpose).
