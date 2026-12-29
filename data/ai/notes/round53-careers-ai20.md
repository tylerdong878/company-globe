# AI careers, wave 51 (careers_ai20), 2026-12-27 UTC

Started 12:18 UTC. No web searches, no sub-agents. Every request went through tools/t.py (barred_hosts.txt check, robots.txt
per RFC 9309, no automatic redirects). work/sc.py adds a per-domain refusal memory and checks each redirect hop against
the bar list before following it (at most 3 hops). Scripts: work/rf2.py (+ work/rf2lib.py, its functions), work/sc.py,
work/gs.py, work/gem2.py, work/off.py, work/rv.py; logs work/*.jsonl and work/*.log.

## Method
1. **rf2.py: the 66 old Greenhouse/Ashby/Lever lines wave 50 could not refresh** (no board link re-found on the careers
   page). The TASK allows a board not linked from the firm's site when 60%+ of its postings name the firm, so each board's
   public API was read once (Greenhouse with `content=true`) and postings were counted that contain the firm's name, an
   alias from known_ai.tsv, or its web domain. Generic names (Magic, Factory, Playground, Wonderful, Harvey, Glean, Aurora
   and others) had to match "at/join/about <Name>", "<Name>'s", "<Name> is", "<Name> AI/Inc/Labs..." or the domain.
   Lines written only at 60%+; all other fields copied from the current line; evidence says the link was not re-found.
2. **Einride:** careers.einride.tech (HTTP 200) embeds a Jobylon widget (`jbl_company_id = 3143`, version v2). Jobylon's
   embedder script (cdn.jobylon.com/embedder.js -> static-eu.jobylon.com, hop checked) builds
   `https://cdn.jobylon.com/jobs/companies/3143/embed/v2/`; that page lists 26 postings, all company 'Einride' (1 early).
   Line written (ats 'jobylon'); jobs_by_city counts every listed location of a posting. No new offices (Stockholm,
   Gothenburg, Austin already present; others have one posting each).
3. **Gem boards (Groq, 11x, Supio):** api.gem.com answered 503 again on the first request (Groq); not contacted again.
4. **sc.py:** 'no count' lines (biggest first; Chinese ATS hosts zhiye/moka/hotjob/feishu, barred hosts, held firms and
   firms already handled in waves 49-50 skipped) - load the careers page and look for a Greenhouse/Lever/Ashby link.
5. **gs.py:** for the same firms, guessed slugs (name, domain root, hyphenated name) on Greenhouse, Ashby and Lever, kept
   only with postings and 60%+ naming the firm.
6. **Offices:** cities with 2+ single-location, non-remote postings that ai_offices.csv lacks, re-checked per posting
   with work/off.py (multi-city postings excluded).

## Findings (sources dated 2026-12-27)
- rf2.py: 52 of 66 lines refreshed. Big changes: Databricks 881 -> 717, voize 45 -> 22, Olix 23 -> 34, Dexterity 11 -> 5.
  Name-share was 100% for most; lowest kept: Salience Labs 15/19, Zoox 225/284, Nous Research 8/12, Poolside 2/3.
- Not refreshed (old lines stay): Mobileye, PhysicsX, PolyAI, Stability AI, Magic (board APIs now answer 404 - the boards
  have moved or closed; their old counts are likely stale); Artisan 2/4 and Latent Labs 3/6 postings name the firm (below
  60%). Skipped as barred by name or host: ANYbotics, Tenstorrent, Turing.com, HappyRobot, Fractile, Ideogram, Simile.
- sc.py: firm-linked boards with zero postings got jobs_total 0 (TASK rule): Jasper (Ashby 'Jasper AI'), Definely (Ashby
  'definelycareers'), Deep Genomics (Lever 'deepgenomics'), BenchSci (Ashby 'benchsci'). These APIs answered 200 with an
  empty list (an unknown board answers 404), so the boards exist and are empty.
- Most 'no count' careers pages (Google DeepMind, SenseTime, NEURA Robotics, Z.ai, Coveo, SoundHound AI, ExaWizards,
  Axera, Lightricks, Huma, Collaborative Robotics, Gleamer, ...) show no Greenhouse/Lever/Ashby link in their HTML
  (script-rendered or another ATS); guessed slugs found nothing verifiable either (rejected.tsv lists the slugs tried).

## Offices (review.jsonl)
- 3 records, 5 offices, all city pins from ../known_pins.tsv: Glean Sydney (2 single-location postings 'Sydney,
  Australia', Greenhouse gives no workplace type), Legora Dublin (3 OnSite) and Atlanta (3, location just 'Atlanta', no
  workplace type), Harvey Milan (3 Hybrid) and Seoul (2 Hybrid). check.py: 0 issues.
- Left out on purpose: Zoox, Waymo, Aurora, May Mobility, Nuro (robotaxi/trucking depots and terminals), CoreWeave
  (Dallas 40, Kenilworth, Sandusky, West Chicago: likely data centres), Figure AI (Lathrop, Fontana, San Leandro: possibly
  customer or plant sites), Black Forest Labs (Zurich, Berlin, Munich, Frankfurt appear only in multi-city postings),
  country-level or region labels (Wonderful's countries, ElevenLabs 'Sweden', 'San Francisco Bay Area', 'Northeast').

## For a human
- Legora 'Atlanta': state not given on the posting; assumed Atlanta, Georgia.
- Glean 'Sydney': Greenhouse has no workplace type, so "not remote" means the location doesn't say remote.
- Mobileye, PhysicsX, PolyAI, Stability AI, Magic: old counts kept, but their old boards now 404.
- Zero-count lines (Jasper, Definely, Deep Genomics, BenchSci): the firms may now list roles elsewhere.
- Factory 'Washington' 5 on-site (DC or the state?) and Corti 'Brooklyn' 2: not added.

## Refusals met
- www.welcometothejungle.com answered 403 (sc.py, a Mindee link); nothing more was sent there.
- api.gem.com 503 (Groq board), not retried.

## Guessed boards (gs.py) and page scan (sc.py) - final
- sc.py read 97 careers pages: 6 linked boards found (Jasper, Definely, Deep Genomics, BenchSci, Healx, Tolan), all with
  zero postings -> jobs_total 0; 2 linked boards answered 404 (no line, rejected.tsv); 89 pages show no
  Greenhouse/Lever/Ashby link (Sony AI's page links a Workday board, Sony's own: a parent board, not used).
- gs.py tried guessed slugs for 110 firms: kept Reality Defender (Ashby 'realitydefender', 1 of 1 names the firm) and
  Sardine (Ashby 'sardine', 36 of 36). Dropped after review (rejected.tsv): Snowflake AI Research (the parent's whole
  board), Primer (a same-name schools network in Alabama/Florida), Jump, Onyx Security and Flagler Health (matched only a
  generic word or alias; ownership not shown).

## Results
- careers.jsonl: 61 lines (52 refreshes of old lines, Einride, Jasper, Definely, Deep Genomics, BenchSci, Healx, Tolan,
  Reality Defender, Sardine). One line per firm.
- review.jsonl: 3 records, 5 offices; check.py 0 issues.
- rejected.tsv: 117 rows.

## Not reached / left
- Gem boards (Groq, 11x, Supio): api.gem.com 503 again; left.
- Chinese-ATS firms (zhiye, Moka, hotjob, Feishu: iFlytek, Horizon Robotics, Moore Threads, XtalPi, Cambricon, Black Sesame,
  Biren, Iluvatar, 4Paradigm, MiniMax, Unisound, UISEE...) and barred firms (MetaX, iMotion, SmartMore, Meta's
  metacareers.com) not read.
- The 89 'no count' firms whose pages render boards by script (Google DeepMind, SenseTime, NEURA Robotics, Coveo,
  SoundHound AI, Lightricks, Preferred Networks, Instabase, Zipline, ...) still have no count; their script files were
  not scanned this wave (wave 50's script scan found nothing for its 22 firms).
- 'no line' firms (118) were not attempted.
- No processes of mine are still running.
