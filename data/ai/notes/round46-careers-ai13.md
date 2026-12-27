# AI careers, wave 44 (careers_ai13), 2026-12-25 UTC

I started at 12:30 UTC. The coordinator asked for wrap-up at about 12:41 UTC, and nothing was fetched after that.

## Method
- No web searches were made, and no background processes were started.
- Every request went through tools/t.py (robots-aware, 1.1 s per host, User-Agent company-globe-research/0.1). The wrapper is work/board44.py: wave 43's board43.py plus the wave-44 BRIEF bars, with whole-domain refusal memory and any 202 treated as a refusal.
- Scripts (all foreground, each run once):
  - work/probe44*.py read Konan's GreetingHR robots, ExaWizards, MindRank, Ushur, DentalMonitoring's Deel board, Smartex and Tractian.
  - work/run44.py rescanned the careers pages and JS bundles of 30 "no count" firms that only wave 22, 23 or 40 had tried.
  - work/scan44b.py scanned 152 "no count" careers pages for job lists in the firm's own HTML. It skipped firms whose earlier refusals were in prior-rejected, and firms on Chinese ATS or big-parent boards.
- Wave 44's new source is the job list on a firm's own careers page. Each posting link and its text was read from the page's HTML.
  - Precedent: Infermedica and Qure.ai lines in careers_current.jsonl.
  - The firm's careers URL was already in its current line, found from its homepage.
  - The new lines have ats 'other'. Each repeats the firm's existing fields and adds to its evidence.
- Raw scan output: work/res44.jsonl, work/res44b.jsonl and work/tractian44.json. No raw pages were saved.

## Results (2026-12-25)
careers.jsonl has 21 lines.
- **ExaWizards (new line, no count):** recruit.exawizards.com, linked from the homepage, with /newgrads/ as students_url. The site is STUDIO-rendered by script. HRMOS and HERP 'exawizards' answered 404.
- **Counts from the firm's own page:**
  - Tractian 68
  - Nimble 34
  - Viktor 22
  - MindRank 20 (its Shanghai and Hangzhou city pages)
  - Buildots 18
  - Tenzai 16
  - Spott 15
  - Rylo 10
  - Trunk Tools 10
  - Ora AI 8
  - Exaforce 7
  - PrismML 7
  - Smartex 7 (4 thesis internships)
  - ZeroEyes 6
  - Arcade 5
  - Sapient Intelligence 5
  - Ushur 5
  - doubleAI 4
  - Subtle Medical 4
  - Vahan 3
- review.jsonl has 2 records, and check.py reports 0 issues:
  - **Tractian adds Monterrey:** 2 on-site postings.
  - **Exaforce adds Bengaluru:** 2 postings.
  - Both pins are city centres from known_pins.tsv.
- rejected.tsv has 22 rows.

## For a human
- **Counts from the firm's own page:** these are not ATS API counts. A page could show a subset of its board, or keep stale entries.
  - Ushur's page script names Greenhouse 'ushur', but that board gave no postings list. Its 5 come from the page's HTML.
  - Smartex's postings link odoo.smartex.ai, which answered 403. Only www.smartex.ai's own list was read.
- **Subtle Medical:** one entry, "Machine Learning Software Engineer Testtt", was left out as a test posting.
- **Tenzai and Vahan:** jobs_early is null because the lists show no titles or only role paths.
- **Nimble offices not added:** the on-site cities we lack are Haslet, TX (7), South San Francisco (3) and Cypress, TX (2). These cities are not in known_pins.tsv, and the wrap-up came before Wikipedia pins could be read. They are worth adding next wave.
- **Viktor:** Dublin is named in 3 postings, but only as "Warsaw or Dublin" options, so no office was added.
- **Tractian:** its on-site Mexico City posting (1) is too few for an office. Its Toronto, Poznań and Dublin postings are remote.

## Refusals met
- **konantec.career.greetinghr.com:** robots.txt disallows us, so Konan Technology has no count.
- **www.engineai.com.cn:** a JS file matched the bot-check test, so the host was treated as a refusal.
- **odoo.smartex.ai:** 403.
- **www.infinigence-ai.com:** robots.txt gave no answer (status 0).
- **www.tecorigin.com:** its crawl delay is over 10 s, so it was not fetched.

## Not reached
- **Nimble offices:** pins for Haslet, Cypress and South San Francisco.
- **Script-rendered boards and pages:**
  - Coveo's careers page holds job-search nav links.
  - Preferred Networks and SB Intuitions are on Talentio.
  - Deepexi.
  - Pibit.ai.
  - Mathpresso, which lists 1 posting and a talent pool.
  - Neysa, whose list is a script template.
- **Rows outside both scans:**
  - "no line" firms, which wave 35-43 homepage and path scans had already exhausted.
  - Firms whose earlier waves met a refusal.
  - Chinese Moka, Feishu, Zhiye and Hotjob boards.
  - Big-parent divisions: Amazon, Microsoft, Apple, IBM, Sony AI (Sony's Workday), SpaceX Super Intelligence (greenhouse 'spacex') and World Labs (AMD).
- **Zero-posting boards** were left as no count: Jasper, Definely, Deep Genomics, Fiddler AI, Tolan, BenchSci and Healx.
