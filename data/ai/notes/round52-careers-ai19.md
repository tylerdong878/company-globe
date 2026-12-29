# AI careers, wave 50 (careers_ai19), 2026-12-27 UTC

Started 11:34 UTC. No web searches, no sub-agents. All requests go through tools/t.py via work/b50.py (wave 49's b49.py with
paths changed, the wave 50 never-contact list added, bar matching changed to whole host or dot-suffix for host entries
(name entries stay substring matches, which over-blocks rather than under-blocks), curl children capped with a
subprocess timeout, redirects followed hop by hop (tested on one URL first: http://openai.com/careers/ -> https), and the
near-empty refusal rule limited to HTML pages).

## Method
- work/js50.py: wave 49's js.py (script-file scan for board addresses) resumed for its 22 remaining firms, each firm in its
  own subprocess with a 75 s limit (background task b9gud4nn5).
- work/rf.py: refresh of careers lines checked before 2026-12-05 whose board is Greenhouse, Ashby or Lever (215 lines),
  biggest firms first. A replacement line is written only when the careers page (or the openings page named in the old
  evidence, or one same-site "open roles / jobs" link from it) still contains a link to the same board slug; then the
  board's public API gives the new count, jobs_early and jobs_by_city. All other fields are copied from the current line.
  Boards that were "slug guessed and verified" but not linked from the site are not refreshed (TASK rule). Each firm runs
  in its own subprocess (75 s limit); three parent threads, one per ATS, so each API host sees one worker
  (background task bz38x5lg0).

## Findings by firm (sources dated 2026-12-27)
- Moonvalley: the careers page's Open roles section reads "No open positions found. Please visit our careers page" and
  links jobs.ashbyhq.com/moonvalley-ai, whose posting API answers 404 (also 'Moonvalley AI', 'moonvalleyai'). Line written
  with jobs_total 0 (firm's own listing shows none). For a human: the message may be a widget fallback.
- Essential AI: page links Ashby 'essentialai'; the posting API answers 404 for every variant tried. No line (rejected.tsv).
- Daytona: no board; the careers page itself lists 11 open positions (5 "SF", 6 "SF or Croatia"), some linking to
  Notion role pages. Line written from the firm's own page (precedent: Atomicwork, Neo).
- SiMa.ai: the careers page embeds a Jobvite career site ('simaai'); jobs.jobvite.com/simaai/jobs redirects back to
  sima.ai/careers/?jobviteiframe=jobs, which renders the list by script. No count read.
- Straiker 9, Dream Labs 9, Taalas 8, Video Rebirth 5, Bria 1, Tala Health 5: no board behind the careers page; each page
  lists its open roles itself, so the lines count those (open-application and general-application entries not counted).
- Uniphore 34 and Salesforce AI Research 3: Workday boards still linked from the firm's pages; refreshed with t.workday
  (totals under the 2,000 cap; Job Type facets sum to the same totals).
- Nvidia: not refreshed. Its careers page HTML no longer shows the Workday link and jobs.nvidia.com is robots-disallowed.
  The current line's jobs_total 2000 is Workday's cap, not a real count (TASK rule: sum a single-choice facet).
- Groq, 11x, Supio (Gem boards): firm pages still link them, but api.gem.com answered 503 "Application Error" for all
  three; not contacted again. Workable lines (Pony.ai, Hugging Face, Luminance, Agile Robots, Lunit) and Momenta's
  Personio /xml line can't be refreshed: apply.workable.com and Personio /xml feeds are on the never-contact list.
- Script scan (js50.py): 21 of 22 firms scanned, no board address found in any script file. Einride timed out again.
  Contextual AI, Wrtn, Ultromics, Robovision, Instinct, SolveAI, PixVerse, Skywork AI, Sublime Security: no roles readable
  (script shells or no list); Corma is an open-application form; Euclyd says its careers site is being prepared;
  Chai AI shows 5 "Featured roles" (may be a subset, not counted). All in rejected.tsv.

## Refresh results (work/rf.py, work/rf.jsonl)
- 216 old Greenhouse/Ashby/Lever lines tried: 138 replacement lines written (SpaceX Super Intelligence's dropped
  afterwards: its old line notes board 'spacex' is the parent's, counts left null), 66 not refreshed because no link to
  the same board was found on the careers page, its openings page or one same-site jobs link (most of these load boards
  by script, or the old line was "slug guessed and verified"), 12 skipped as barred or held by name or host
  (Wayve, Lovable, Cosine, Reflection AI, Perplexity, Modal, Dust, Physical Intelligence, Gamma, Midjourney, Fluidstack, Town).
- Not refreshed (no link found; their old lines stay): Databricks, Zoox, Waymo, CoreWeave, ANYbotics, Toyota Research Institute, Tenstorrent, Glean, Nuro, Mobileye, Figure AI, Aurora, Dexterity, Graphcore, Legora, PhysicsX, Cresta, Synthesia, Apptronik, May Mobility, PolyAI, ElevenLabs, Stability AI, HeyGen, Harvey, LG AI Research, FuriosaAI, Lightmatter, fal, Suki, Bioptimus, Encord, Kore.ai, voize, Juicebox, Toloka, Arize AI, Goodfire, Thinking Machines Lab, Turing.com, Weaviate, Broccoli AI, HappyRobot, Langdock, Prime Intellect, Artisan, Black Forest Labs, Fractile, Recraft, Hedra, Salience Labs, Latent Labs, Poolside, Ultralytics, Wonderful, Olix, Corti, Factory, Generalist AI, Ideogram, Magic, Playground, Zyphra, Bedrock Robotics, Nous Research, Simile.
- Big changes worth a glance: Aleph Alpha 6 -> 0 (board still linked, no postings), Inherent 6 -> 1.

## Offices (review.jsonl)
- 20 records, 26 offices, all city pins from known_pins.tsv except Peoria (English Wikipedia 'Peoria, Illinois'
  wgCoordinates). Only cities with 2+ on-site or hybrid postings that ai_offices.csv lacks. check.py: 0 issues.
- Left out on purpose: data-centre sites (Crusoe's Abilene/Childress/Warrenton/Reykjanesbaer, Lambda 'Dallas, TX - Data
  Center', Mistral's Bessé-sur-Braye, TensorWave's Tucson/Miami/New Kensington, Firmus's Batam/Launceston), multi-city
  postings (Scale AI Austin, Recursion Toronto), postings with unclear or remote workplace types (Within Boston/Atlanta,
  Cohere Singapore/Washington DC, LangChain Seattle), regions or neighbourhoods ('San Francisco Bay Area', 'Union Square').

## Results
- careers.jsonl: 147 lines (137 refreshes from rf.py, Uniphore, Salesforce AI Research, Moonvalley, Daytona, Straiker,
  Dream Labs, Taalas, Video Rebirth, Bria, Tala Health).
- review.jsonl: 20 records, 26 offices. rejected.tsv: see file.

## For a human
- Moonvalley jobs_total 0: the "No open positions found" text may be the widget's fallback because the linked Ashby board
  answers 404.
- Tala Health: the 5 listed roles are dated Oct 1, 2025; the page still lists them as open.
- Shield AI's board shows on-site postings in Boston 21, Taipei 11, Wichita 8, Bangalore 7, Tokyo 5, Los Angeles 4 and
  others. Not added: defence firm, and some may be customer or base sites. A human should pick the real offices.
- Applied Intuition 'Freeport, FL' (2 on-site) and Serval 'Charleston' (3 on-site, state not given), Recursion
  'Milton Park, England' (2): not added; check.
- Dream Labs: 2 postings say 'San Francisco / Atlanta'; no Atlanta office added.
- Nvidia's 2000 is a capped figure in the current line.

## Refusals and no-answer hosts met
- 403: www.anybotics.com, ideogram.ai. 429: tenstorrent.com, www.happyrobot.ai. Bot-pattern match on a 200 page:
  www.turing.com (treated as refusal). cdn.prod.website-files.com was flagged by the bot pattern on a Webflow JS chunk;
  that is a false positive (the rule is for pages), but nothing more was sent there. api.gem.com: 503 (stayed away).
- ROBOTS_DENY: jobs.nvidia.com.
- Barred hosts skipped by name or host: Wayve, Lovable, Cosine, Reflection AI, Perplexity, Modal, Dust, Physical Intelligence, Gamma, Midjourney, Fluidstack, Town.

## Not reached
- Einride (timed out twice). Forterra (Rippling, barred), PaXini and QCraft (Feishu/Zhiye), LimX (own Chinese portal):
  not read, as in wave 49.
- Old lines with ats 'unknown' or 'other' and no count (84) were not revisited in this pass, apart from those above.
- No processes of mine are still running (both background tasks finished on their own).
