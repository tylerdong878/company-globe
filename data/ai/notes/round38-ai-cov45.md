# ai_cov45, wave 35 (2026-12-21, 05:48-05:53 and 09:21-09:33 UTC)

Output: `raw.jsonl` (7 records: Rasa, Kayrros, Pylon, Commure, Intrinsic, CassetteAI, OpenHands), `rejected.tsv`
(51 rows). `python -I ../check_raw_ai.py raw.jsonl` -> 0 issues. Web searches: 3 of 3 (Rasa total, AKASA total,
OpenHands HQ). No barred hosts used; pages parsed in memory, nothing saved but robots files in dl/robots.
Scripts in `work/`: ck.py (name/domain vs known_*.tsv and prior rejections), pg.py (fact-snippet scanner), grab.py
(regex extracts from one page), links.py (link finder), ab2.py (Ashby/Greenhouse location counter), geo.py (US Census),
ep.py / ep2.py (Epoch all_ai_models.csv: rows for named orgs / orgs with 2023+ models not in known_*.tsv), w1-w5.py
(record writers).

## Sources and reliability
- Firm sites: rasa.com/about (founded 2016; offices Berlin and San Francisco with street addresses),
  kayrros.com/about-us ("150-strong team", six offices with addresses, five named founders), usepylon.com/about
  ("We've raised $50M+"), commure.com press release 2026-05-19 ($70M at $7B, Mountain View address),
  intrinsic.ai/careers ("As an Alphabet company"; "labs and offices in Mountain View, Munich and Singapore"),
  cassetteai.com/about (est. 2023, Salt Lake City, started by Akhil Tolani), all-hands.dev/about and /press.
- voicebot.ai 2024-02-15: "brings Rasa's total raise since 2016 to about $70 million" ($30M Series C).
- ycombinator.com/companies/pylon-2: Founded 2022, Team Size 120, San Francisco, three founders; lists "Pylon Raises
  $31M in Series B Funding" (2025-08-22). a16z.com post (2024-08-28) on the Series A.
- thesaasnews.com 2025-11-19: "OpenHands, a Boston, MA-based open platform" ($18.8M Series A led by Madrona);
  theaiinsider.tech 2024-09-08 names founders Robert Brennan, Xingyao Wang, Graham Neubig; mistral.ai/news/devstral:
  "Devstral is built under a collaboration between Mistral AI and All Hands AI".
- Epoch (epoch.ai/data/all_ai_models.csv, robots OK, 7 MB read in memory): good bulk lead source. ep2.py lists orgs with
  2023+ models that are not in known_*.tsv; its known-name match is loose (misses "X Inc." vs "X Tech" forms), so check
  each hit with grep before probing.
- Ashby boards: commure (Mountain View 35, Dhaka 7, Gurugram 7, Lehi 6), insitro (South San Francisco only), Greenhouse
  intrinsicrobotics (Mountain View; Munich; Singapore; Zurich in one multi-city post).
- US Census geocoder: 1300 Terra Bella Ave, Mountain View (street match). Other pins are city centres from
  known_pins.tsv with street addresses kept in `address`.

## Borderline calls for a human
- Rasa: HQ set to Berlin (first office on rasa.com/about; GmbH there, founded there); San Francisco (Rasa Technologies
  Inc) could be the HQ instead. Founders given as "Alan Nichol, and others" (page calls him Co-Founder; no co-founder
  named on pages read). VentureBeat's "$110 million" figure (seen only in a search summary) conflicts with $70M.
- Kayrros: scope call. Environmental-intelligence firm that combines satellite and other data "with AI"; not a model
  builder. Bar met by the firm's own "150-strong team" (page copyright 2025). Category applied_ai. Reject if the
  project treats geospatial analytics firms as out of scope.
- Pylon: scope call. "Agentic support platform" for B2B, founded 2022; YC Team Size 120 meets the bar. Included as
  applied_ai (AI customer support); it began as a Slack-based support tool.
- Commure: scope call the TASK flagged. Calls itself "the AI platform for healthcare" (ambient AI, AI revenue cycle,
  autonomous coding) but also sells Strongline staff-safety badges and Athelas Home blood tests. Bar met by the single
  $70M round (May 2026); funding_usd_bn null (no total stated). Athelas (its subsidiary, in the GC list) is an alias.
- Intrinsic: included as an Alphabet division (tag division, parent Alphabet), like Waymo and Isomorphic Labs in
  known_ai. Founded year left null (2021 spin-out from X not read on a page). Zurich appears only in one multi-city
  posting, so not listed.
- CassetteAI: tiny ("small research team") but meets criterion 1 (Epoch: "CassetteAI", 2025-03-27). The about page
  says it was started "under Pixl Technologies"; not used as parent.
- OpenHands: meets criterion 1 via Epoch's Devstral Small / Medium credit (with Mistral AI, 2025). HQ Boston from
  one news site (search results also showed Cambridge and Somerville from aggregators). Founded year not read.
- AMD Silo AI: probably belongs in (division of AMD, "team of 300 AI scientists", Poro 2 open models 2026) but no page
  read names its office city; rejected for now. Same for 310.ai and Refact.ai (Epoch-credited, no HQ found).
- AKASA: still rejected; only aggregator pages state a total (~$205M) and a 2024 Series C.
- Insitro: job postings say "Since launching in 2018, insitro has raised over $700 million" (includes partnership
  money); no round since 2023 found; not added.

## Not reached
- Epoch leads not probed: Sber (GigaChat) and Yandex (YandexGPT) as possible divisions (neither is in any known_*.tsv;
  may be a deliberate scope call), Tigerobo (TigerBot), Weitu AI, Wand Technologies, BioGeometry, Zhuoshi Technology,
  Xinhua Zhiyun, Silo AI's HQ source, Cyngn (listed autonomous-vehicle firm; would need a firm-stated headcount).
- Also checked late: TigerBot (robots no answer), Intelligent Internet (no HQ), Tachyon (space tech), Quest (no figures).
- GC A-C: 1001 Ai, Arga Labs, Afori, Aurelius Systems, Brainly, Cambridge Mobile Telematics not probed.
- Air Street: Hedera, Villa, Unit, Optimal, Clove not probed (names too generic to guess domains).
- Index: Alta, Worldover, Valdera not probed.
- a16z: General Translation (/about 404), ConductorAI, Infinite Machine not probed; most remaining a16z names are seed
  stage or held already.
