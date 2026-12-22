# ai_cov46, wave 35 (2026-12-21; 05:48-05:53 UTC, then after the limit reset 09:21-09:37 UTC)

Output: `raw.jsonl` (7 records: Watney Robotics, RobCo, Standard Bots, Gecko Robotics, OpusClip, Dataiku, Simbe Robotics),
`rejected.tsv` (95 lines plus header). `python -I ../check_raw_ai.py raw.jsonl` -> 0 issues.
Web searches: 3 of 3 (Watney round, Firetiger round, RobCo Series C). No barred hosts fetched; no archive used.
`dl/` holds only robots files (no raw downloads kept). Scripts in `work/`: sm.py (Sequoia sitemap + screen against
known_*.tsv and every prior file), sq.py (Sequoia company pages), vc.py (robots + sitemaps of Khosla, General Catalyst,
Bessemer, Index, Air Street, Lightspeed, Greylock; slug screen), pr.py (site probe: figures, JSON-LD), jb.py
(Ashby/Greenhouse/Lever boards), w.py (article reader). Outputs `*_out.txt`, `unk.txt` (230 unscreened Sequoia slugs).

## Portfolio sources
- **Sequoia**: 441 slugs; 230 neither known nor in prior files. I read 53 AI-looking ones on Sequoia's pages; the
  other ~177 are visibly non-AI (fintech, consumer, older portfolio: Dropbox, Instagram, Zappos...).
- **General Catalyst** (628 company slugs, 484 unscreened), **Bessemer** (546/461), **Index** (335/188), **Lightspeed**
  (689/519, slugs end in `.md`): only AI-looking names were probed. **Khosla**: /portfolio page (111 outbound links,
  41 unknown, mostly health/bio). **Air Street**: sitemap has no company pages. **Greylock**: robots.txt bars us.
- Then a name check of ~330 well-known robotics and AI-software firms against known_*.tsv found ~125 not in our data;
  about 60 of them probed (lists below).

## Sources and reliability
- Watney Robotics: Humanoids Daily and WOWTALE (2026-09-18) quote its Sept 17, 2026 post: "$80 million in Series A ...
  This brings our total raised to over $100 million"; WOWTALE: "founded in San Francisco in 2023 by CEO Ryan Gannon and
  Sean Cheong". watneyrobotics.com/media: "autonomous robotic systems ... starting with data centers". Ashby 'watney':
  24 roles, all San Francisco.
- RobCo: robco.de/en JSON-LD (RobCo GmbH, Munich) and footer "Augustenstraße 12, 80333 Munich" (no allowed German
  geocoder: city pin); The Robot Report: $100M Series C, "Founded in 2020", "now operates in San Francisco and Austin";
  Munich Startup: founders Roman Hölzl, Paul Maroldt, Constantin Dresel; Ashby 'robco': 13 Munich, 5 Austin roles.
- Standard Bots: standardbots.com/about ("$200MM Series C fundraise at a $1B valuation"; Co-Founders Evan Beard, David
  Golden, James Cordle); its article page dated June 9, 2026; Ashby 'standardbots' ("onsite at our Glen Cove, NY
  headquarters", 12 Glen Cove and 5 New York City roles). Glen Cove pin from its English Wikipedia page (40.8672, -73.6278).
- Gecko Robotics: geckorobotics.com/about (cofounders Jake Loosararian and Troy Demmer, 2013; Series D June 2025, $125M at
  $1.25B; offices Houston, Boston, New York City, Washington DC, Abu Dhabi; HQ Pittsburgh); YC profile: Team Size 230.
- OpusClip: opus.pro/about (offices with street addresses; Mountain View and San Francisco matched by the US Census
  geocoder); Ashby 'opusclip' postings: "raised $50 million in total funding", "Headquartered in Mountain View, we are a
  team of 100".
- Dataiku: dataiku.com/company ("over 1,250 people across 13 offices"; co-founders); English Wikipedia infobox (founded
  2013 in Paris; four founders; HQ New York City); Greenhouse 'dataiku' for office cities.
- Simbe Robotics: simberobotics.com/about (timeline: 2024 $50M Series C led by Goldman Sachs Alternatives; 2023 $28M
  Series B; cofounders Brad Bogolea, Mirza Akbar Shah, Jeff Gee); /contact: "Burlingame, CA 94080".
- Pins from ../known_pins.tsv (region-matched) except Glen Cove (Wikipedia).

## Borderline calls for a human
- **Watney**: total is "over $100 million" (funding_usd_bn left null, note quotes it). Filed embodied_ai; no page
  read says outright that its robots run learned models.
- **RobCo**: the San Francisco office rests on The Robot Report's line only (no SF roles on its board). Website set to
  rob.co (JSON-LD url); robco.de also serves the site.
- **Standard Bots**: founded year not stated anywhere read (left null). NYC office from 5 board roles.
- **Gecko Robotics**: YC says "Founded: 2016" (its YC batch); the firm says 2013, used. Scope: wall-climbing inspection
  robots plus Cantilever AI software, filed embodied_ai; it serves the US Air Force and Navy (only city pins used).
- **OpusClip**: funding and headcount come from job-posting text (posting dates not shown). Its "Los Angeles" office
  address is in West Hollywood (no Census match: LA city pin); its "Vancouver" office is in Burnaby (Burnaby pin).
- **Dataiku**: scope (enterprise data-science/ML platform, like Domino and DataRobot) filed ai_infra. The page gives both
  "1,200+ Dataikers" and "over 1,250 people"; 1250 used. HQ comes only from Wikipedia.
- **Simbe**: ZIP 94080 is usually South San Francisco, but the firm writes Burlingame; founded year not stated.
- **Held, not written** (bar met or nearly, one fact missing): SuperAnnotate (Series B $50M, HQ only "Silicon Valley");
  Unstructured ("raised over $65M", no HQ found); SuperAnnotate's one Lever posting is hybrid in San Francisco; Miso Robotics ("over $130M" crowdfunding, no dated round); Zilliz
  ($113M, no dated round). **Scope calls**: n8n ($240M, workflow automation), Commure (FKA Athelas; YC team 1000),
  Innovaccer, VEED (150+ people), Pylon (YC profile 'pylon-2': team 120, founded 2022, San Francisco; "$50M+").
- Same-name traps seen: Greenhouse 'nurix' = Nurix Therapeutics; Greenhouse 'galileo' = not Galileo AI (acquired, now
  a Splunk page); YC 'pylon' = a Cairo firm (the support platform is 'pylon-2').
- Bot checks / blocks this wave: rossum.ai ("Just a moment"), swordhealth.com (Vercel checkpoint 429); robots-barred:
  greylock.com, brainbase.com, diligentrobotics.com, personainc.ai, clarifai.com, braincorp.com; freepik.com answered 403. lilt.com returned empty bodies.

## Not reached
- ~177 non-AI-looking Sequoia slugs (work/unk.txt); most of the General Catalyst, Bessemer, Index and Lightspeed
  unknown slugs; Thrive portfolio; wave-34 Sequoia generic-text slugs (unreal-labs, telescope, meeno, ...).
- Robotics not in our data, unprobed: Exotec, Monarch Tractor, Symbotic (listed), Built Robotics, Sarcos, Intrinsic (Alphabet unit), Micropsi, RightHand Robotics, Osaro, Cartken,
  Kiwibot, Knightscope, Burro, Bonsai Robotics, FarmWise, Verdant, SwarmFarm, Agtonomy.
- AI software not in our data, unprobed: Defined.ai, Dataloop, BigBear.ai, Veritone, Forethought,
  Supernormal, Avoma, Copy.ai, Anyword, QuillBot, LlamaIndex, CrewAI, Dify, Lindy, Bardeen, MultiOn, E2B,
  Hyperbolic, SF Compute, Lamini, Predibase, HoneyHive, OpenPipe, ClearML, Valohai,
  Sourcegraph, Cline, Kilo Code, Persado, Colossyan, Hour One, DeepBrain AI, Deepdub, Rask AI, WellSaid, Play.ht, LOVO,
  Picovoice, Pixelcut (several may be acquired or below the bar).
