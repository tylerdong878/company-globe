# Round 6, careers agent: careers links (task 1) and student recruiting (task 2)

Checked 2026-12-06 (task 1, pass 1) and 2026-12-07 (task 1 pass 2, and all of task 2). Each row's `checked` gives its date.
Web searches: 2 (both on 2026-12-07, used only to find URLs). No raw HTML kept: pages were parsed in memory with
`python -I`. `work/task2_pages.jsonl` holds extracted text only (keyword windows for Chinese pages).

## Outputs

- `careers.jsonl`: 41 lines, in the `ai_careers_format.jsonl` shape.
  - 38 have a careers link and 17 have an open-role count from a public board API (Ashby 10, Greenhouse 6, Workable 1).
  - 5 have early-career postings (42dot 2, Axiom Math 2, Helsing 2, Veeda AI 2, Netradyne 1).
  - 5 have a students link (Axera, iFlytek, Meta Superintelligence Labs, RBC Borealis, Wenge AI).
  - The other boards have no public count API: Moka (Galbot, StepFun), zhiye (iFlytek, Wenge AI), Notion (Daytona, Superb AI),
    Teamtailor (Multiverse Computing), Workday (RBC Borealis), Factorial (Theker), Personio (Noxtua; its XML feed gave nothing)
    and YC Work at a Startup (Domu).
- `unresolved.jsonl`: the other 76 targets, same shape, with `evidence` saying what blocked them.
- `recruiting.jsonl`: 19 lines, in the `ai_recruiting_format.jsonl` shape, with 31 programs.
  - 2 have `opens`: Tencent Hunyuan and Alibaba DAMO Academy, both `{"2027": "2026-08"}`.
  - 17 of the 19 are in China (6), Japan (9) or Korea (2). The other two are Amazon AGI and Mistral AI.
- `scripts/`:
  - `net.py`: robots-aware fetcher.
  - `task1.py` and `task1b.py`: the crawler and pass 2.
  - `assemble_careers.py`, plus `work/hand.json` for the hand decisions.
  - `task2_fetch.py`, `view.py`, `lines.py` and `recruiting_rows.py`. The last asserts that every quoted `stated` string
    and every check-string is in the fetched text.
- `work/`: raw rows, traces, `robots_log.jsonl` (the verdict for every origin we touched) and run logs.

## Method (task 1)

- **robots.txt:** fetched in code per scheme and host before any other request, and checked on every redirect hop. The
  agents checked are our UA, ClaudeBot, anthropic-ai, Claude-Web and `*`. A 4xx means no rules. A 5xx, 429, timeout or DNS
  failure means stay away. robots.txt redirects are followed up to 5 hops. Requests to one host are spaced at least 1.1 s apart.
- **Careers page:** the first source that works, in this order:
  1. a homepage link scored by text and path;
  2. a sitemap.xml entry;
  3. ten common paths (pages identical to the homepage are rejected);
  4. careers hosts on the firm's own domain (careers., jobs., hr., campus. ...);
  5. a careers route in the site's JS bundle.
- **Board:** found from ATS links in the careers page HTML, its iframes, its own scripts and one "open roles" hop.
  Counts come from the public APIs: Greenhouse boards-api, api.lever.co, the Ashby posting API, Workable's widget API,
  Recruitee, Personio XML and SmartRecruiters.
- **`jobs_early`:** titles matching intern(ship), new grad, graduate, campus, university, residency, fellowship, early
  career, Werkstudent or Praktikum. Titles with recruiter, program manager, coordinator, internal or international are excluded.
- **`jobs_by_city`:** the top 10 posting locations, one count per city per posting. "Remote" is kept, and some boards give
  only countries ("UK", "Germany").
- **Same-name check:** every counted board was checked.
  - 16 boards are linked from the firm's own pages.
  - 1 came from a guessed slug: Helsing (Greenhouse `helsing`, board name "Helsing", 100% name helsing.ai). A guess was
    accepted only if at least 30% of the first 40 postings name the firm or its domain. Lexroom's guess also passed but was
    left out (see below).
    For one-word generic names the domain had to match.
  - All 17 boards' cities match the firm's known offices.
  - Rejected: Ashby `arena` (22 postings, only 5% name arena.ai), which belongs to another company.

## Method (task 2)

We fetched the targets' own careers and students links (from `targets_recruiting.tsv`), the parents' campus sites
(Baidu, Alibaba, Tencent, Meituan, Xiaomi, Kuaishou, Ant, Huawei, Xiaohongshu, vivo, iFlytek, SenseTime, China Mobile)
and up to 4 linked student or campus pages per page. That was 166 page loads. Facts were copied from fetched text only;
search snippets were not used. Program names keep the original-language name in brackets.

## Decisions for a human

- **Lexroom:** lexroom.ai's robots.txt disallows our agents, so the site wasn't read. A guessed Ashby board `lexroom` (49
  postings, all naming lexroom.ai, Milan and Rome) was left out, following the quant precedent of skipping firms that bar
  AI crawlers. Add it if the board API is judged fine.
- **Helsing:** helsing.ai's robots.txt answered 429, so we stayed off the site and `careers_url` is null. The count comes
  from the guessed Greenhouse board (above). Combined locations like "Munich - Berlin - London - Paris" were split into cities.
- **Websites not in our data**, used only after the page title named the firm:
  - axiommath.ai (Axiom Math), bot.co (The Bot Company), veeda.ai (Veeda AI), theker.ai (Theker) and noxtua.com (Noxtua).
  - The board cities fit our offices: Palo Alto and London, SF, Toronto, Barcelona and Berlin.
  - A review row could add these websites to `known.tsv`.
  - Guesses for Recursive Superintelligence (recursive.ai, TLS handshake failure) and NC AI (ncsoft.com redirects to
    nc.com, whose title doesn't name NCSoft) weren't used.
- **Odd but kept:**
  - Xiaomi MiMo's link is a homepage section (`#joinUs`).
  - Gatik's careers page is on archive.gatik.ai.
  - Domu's link is its YC jobs page.
  - Qdrant, The Bot Company, TypeSafe AI and Veeda AI link straight to their Ashby boards.
- **Dropped by hand:**
  - Anakin's and Qure.ai's matched "careers" links (a product page and an events page).
  - Students links that were product or industry pages: Netradyne, Abnormal AI, Fish Audio, Nixtla and Anakin.
- **`opens` keys** follow the cycle the source names. For Chinese firms that is the graduating class (届), as in the
  format's `{"2027": "2026-08"}`.
  - Huawei's dated notice is "2026.05.11 华为2027届实习生招聘正式启动" (internships for the class of 2027). It is kept in the
    program text and `stated`, not in `opens`, because it is an internship launch and not the 2027 graduate cycle.
- **Secondary sources:**
  - Tencent's launch date (August 11, 2026; students in the January 2026 to December 2027 cohort) comes from a Science and
    Technology Daily report (stdaily.com, 2026-08-12). Our extract stops at "2026年1月至2027年12月", so the text says
    "cohort", not "graduating". Tencent's own join.qq.com/qingyun.html is a JS app: only its title "腾讯青云计划" was read,
    so the Qingyun Plan entry is a name and URL only.
  - DAMO's Ali Star (announced August 6, 2026; 15 research topics) comes from AIbase (aibase.com/news/30160), not
    Alibaba's own site (damo.alibaba.com/joinus and talent.alibaba.com are JS apps with no text). Drop `opens` if only
    first-party sources count.
- **Group-wide programs on a division's row**, named with the parent: Baidu ERNIE (Baidu Group campus recruitment),
  Tencent Hunyuan, Huawei Noah's Ark Lab, and Amazon AGI (atoz.amazon university pages, reached through
  amazon.jobs/content/en/career-programs/university). Drop them if divisions should carry only their own programs.
- **Mistral AI:** this row adds programs copied from its open Ashby intern postings (durations and published dates). The
  round-4 row has `intern_opens`, so merge the two rows rather than replace one with the other.

## Blocked or not fetched

- **Barred by the brief:** Upstage, humans&, Insilico Medicine, Odyssey and General Intuition (no site in our data;
  generalintuition.com is barred).
- **robots.txt bans AI agents or everything:**
  - flappingairplanes.com (ClaudeBot, anthropic-ai and Claude-Web disallowed), xiaohongshu.com and lexroom.ai.
  - campus.kuaishou.cn, job.10086.cn, hr-jobs.sensetime.com, deepx.career.greetinghr.com and sznews.com.
- **robots.txt unreachable (5xx, timeout, DNS or TLS), so we stayed away:** recursive.ai, lighton.ai (500), tabnine.com
  (502), cloudwalk.cn, xiaoduoai.com, xinchenai.com, guiji.cn, telexistence.com and rinna.co.jp.
- **Bot walls (homepage 403 or 202), not worked around:** inceptionai.ai, g42.ai, enflame-tech.com, inside.ai,
  openevidence.com, harrison.ai, arena.ai, humain.com, leonardo.ai, snowflake.com, standard.ai and ayarlabs.com.
  - Slug guesses with the ownership check found no board for any of them except Helsing.
- **Moka and Feishu pages:** they loop on redirects or are JS-only (Cambricon, Iluvatar, SmartMore, MetaX campus, Galbot,
  VAST, DP Technology, ShengShu, LimX).

## Not reached or nothing usable

- **Task 1:**
  - No careers link was found for 23 sites that loaded. Most are Chinese single-page apps: Baichuan, ModelBest, XVERSE,
    AgiBot, Deemos, SiliconFlow, Lingxin, LiblibAI, Megvii, OrionStar, Leju, DeepRoute.ai, HiDream.ai, PharMolix,
    Robotera, Qwen, Tencent Hunyuan, Huawei Noah's Ark, inclusionAI, Skywork, Apollo Go and Alibaba DAMO.
  - The others with no careers link: Krutrim, YTL AI Labs, Typhoon, Decart, Datasaur, OpenScale, Hub Labs, Numerion Labs,
    Instinct, KARAKURI and Saltlux.
  - No website in our data: China Mobile Jiutian, RockAI, TeleAI and vivo AI lab. Motif and Nanbeige have Hugging Face
    profiles as their websites.
- **Task 2:** 97 of the 116 targets have no line.
  - JS-only campus sites with no readable text: Alibaba (Qwen), Meituan (zhaopin.meituan.com, including /web/beidou),
    Xiaomi (hr.xiaomi.com), Ant (inclusionAI), vivo, DeepSeek, Moonshot (careers.kimi.ai), Horizon (hotjob), Kling (kling.ai).
  - Pages with no program text: Z.ai, 01.AI, Momenta, Unitree and most other Chinese "join us" pages; NAVER, NAVER Cloud
    and NAVER LABS (category filters only); NC (careers.ncsoft.com, onboarding programs for employees); Lunit; Konan;
    Saltlux; SB Intuitions (/recruit/newgraduate/ is 404); Stockmark; KARAKURI.
  - IBM Research: www.ibm.com/careers/research says only "entry-level programs, including internships", and
    research.ibm.com/university is 404.
  - Microsoft AI: microsoft.ai/careers mentions only a "Mentorship program for early career employees".
  - Not used: X Square Robot's 具亮计划2.0 (a developer program for students and research teams, not recruiting) and
    Trillion Labs' Corporate Growth Intern (a business role).
  - Not attempted (search cap): ByteDance-style named programs for Meituan (北斗计划), Xiaomi, Kuaishou, Ant and
    Xiaohongshu; Baidu's AIDU plan; and `newgrad_first_seen`.
