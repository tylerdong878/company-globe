# Round 4, offices: completing the office lists of the 150 biggest AI firms

Run on 2026-12-03. Output: `review.jsonl` (42 update records, 124 offices added, 0 removed). No web searches were used.

## Method

1. I fetched robots.txt for every target host first, in a separate step (`robots.json`, my own RFC 9309 matcher: ClaudeBot,
   anthropic-ai and Claude-Web must all be allowed; a 4xx other than 429 counts as no rules; 429, 5xx, 202 or no answer
   count as disallowed).
2. I fetched each careers page and pulled job-board slugs from it (links, or slugs in page scripts such as
   `board: 'coreweave'`, `ghSlug = "cresta"`, `company = "gleanwork"`, `JOB_BOARD_NAME = "synthesia"`). Where the page
   gave no slug, I tried the obvious slug and kept the board only if its postings name the firm (the `hits` count in
   the scripts' output). Same-name boards are noted below.
3. I read the boards: Greenhouse `/offices` and `/jobs?content=true`, Ashby `posting-api` (location, secondary locations,
   workplace type and address), Lever `?mode=json`, and the Nvidia Workday CXS search (location facet).
4. I compared each board's cities with `offices_we_hold` (`tools/analyze.py`).
5. Firm office lists came from contact or careers pages, read as visible text.

### Decision rules I applied

- **Greenhouse:** an `/offices` entry naming a city, with at least one current posting, is added. Entries that are
  states, provinces, countries or "Remote", or marked "- DC", are skipped.
- **Ashby / Lever:** location labels are job locations, not declared offices. I added a city only when it had **two or
  more non-remote postings** (OnSite, Hybrid or unspecified), or one posting at a location the firm names as an office
  (Abridge "CHI Office"). Single-posting cities are listed below for a human.
- **Firm office lists:** every city the firm lists is added.
- **Removals:** none were made. Each case where a firm's own list omits a held city failed the second test: I could not
  show that no current posting is there (see "Possible removals").
- **Coordinates:** I reused city pins from `city_pins.tsv`. Six cities not in it took their English Wikipedia
  coordinates: Banbury, Poway, Martinsburg WV, Taoyuan, Kaufbeuren and Fürstenfeldbruck. US street addresses went
  through the Census geocoder (11 offices, `precision: "address"`: 10 Darktrace US offices and Leena AI San Francisco).
  Its no-match cases (SoundHound 250 Vesey St NY; LG 24 Frank Lloyd Wright Dr, Ann Arbor) use the city pin with the
  address kept.
- **Darktrace:** its own page labels its Irving, Scottsdale and Arlington VA addresses "Dallas", "Phoenix" and
  "Washington, DC". The pins follow the street address, so the city field is Irving, Scottsdale or Arlington.

## Sources and reliability

| Source | Used for | Reliability |
|---|---|---|
| Firm contact / office pages (Darktrace, SoundHound, Multiverse, Parloa, Leena AI, Oxa, Cresta, Lightricks, Aurora footer, Graphcore, Coveo, Rebellions, Momenta, SenseTime, Horizon, MetaX, Black Sesame, Unitree, Google DeepMind, Google Research, MSR labs, LG AI Research, Nvidia Americas tab, Samsung Research) | Office lists, addresses | High |
| Greenhouse boards (databricks, anthropic, waymo, coreweave, agilerobotsse, c3iot, helsing, appier, nebius, scaleai, gleanwork, cresta, tenstorrent, turing, figureai, nuro, physicsx, lightmatter, lilasciences, sambanovasystems, recursionpharmaceuticals, apptronik, thealleninstitute, inflectionai, spacex) | Office entries with posting counts | High for cities; some boards (Databricks, Scale) use "offices" as sales territories |
| Ashby boards (openai, mistral.ai, applied, Crusoe, wayve, legora, DeepL, cognition, cohere, elevenlabs, synthesia, harvey, writer, Deepgram, suno, Etched, lovable, perplexity, Sierra, lumaai, exa, langchain, modal, wonderful, d-Matrix, cuspai, ami, baseten, Abridge, reflectionai, genspark, ineffable, AlephAlpha, magic.dev, parloa, thinkingmachines, poolside, sarvam, mirendil, reka, tensorwave) | Job locations, workplace type, addresses | Medium for offices. Ashby's `isRemote` flag is set even on London and Tokyo jobs, so I used `workplaceType` and the label |
| Lever (weride, zoox, field-ai) | Job locations | Medium |
| Nvidia Workday CXS search | Location facet with posting counts | High (2,000+ postings) |
| Census geocoder, en.wikipedia.org `/wiki/` | Coordinates | High |

## Blocked or limited

- **helsing.ai:** robots.txt answered 429, so the site was not read. Its Greenhouse board was used.
- **darktrace.wd3.myworkdayjobs.com:** robots.txt answered 429 twice, so Darktrace postings were not checked.
- **nvidia.wd5.myworkdayjobs.com:** 429 at first; a later re-check returned 200, allowing `/NVIDIAExternalCareerSite/`
  and not barring `/wday/cxs/`. I then used it.
- **wayve.ai:** robots.txt returned 202 (bot challenge), so the site was skipped. Its Ashby board was used.
- **perplexity.ai:** the careers page returned 403. Its Ashby board was used.
- **Barred hosts were not touched:** reflection.ai, insilico.com, upstage.ai, humansand.ai. The Reflection AI Ashby
  board (jobs.ashbyhq.com) was read: 40 jobs, no new city.
- **Chinese careers hosts were not fetched:** hotjob.cn, mokahr.com and zhiye.com (no robots fetched); I worked from
  the firms' own sites instead.
- **Greenhouse 404 (slug unknown, so no board):** deepmind, aurorainnovation, grammarly, superhuman, lightricks, parloa
  (Parloa's Ashby board worked), microsoftai, thinkingmachines (its Ashby board worked), ponyai.

## Decisions for a human

- **CoreWeave:** I added Dallas (Greenhouse office entry, 39 postings). We also hold Irving, which has no postings.
  They may be one office.
- **Aurora:** check that our Louisville pin is Louisville, Colorado. It is in ai_firms.json (39.97, -105.13). Dallas,
  from Aurora's "Corporate Offices" footer, could be its freight terminal rather than an office.
- **Helsing Martinsburg WV** (3 postings) may be a production site. **Zoox Banbury UK** (2 on-site postings) is
  unexplained.
- **Not added, possibly offices:**
  - Field AI Peoria IL: 7 on-site postings, possibly a Caterpillar customer site.
  - Applied Intuition Freeport FL: 2 on-site postings, possibly a test site.
  - TensorWave Miami (2 on-site postings) and New Kensington PA (100 Technical Lane, likely a data centre).
  - SpaceX SI Bastrop TX (5), Hawthorne (2) and Starbase (2): these are SpaceX or X sites.
  - Nebius Lappeenranta (6), Hyderabad (5), Birmingham (4), Chennai (2), Palo Alto (2) and Paris (2): could be data
    centres or field staff.
  - Waymo Fukuoka (1 posting, no building code).
- **Single non-remote postings not added:**
  - OpenAI: Amsterdam, Vancouver.
  - Cohere: Seattle, Washington DC, Edinburgh, Singapore.
  - Harvey: Seoul.
  - Legora: Washington DC, Atlanta.
  - Mistral: Tokyo, Canberra, Toronto, Austin, Mumbai.
  - DeepL: San Francisco, New York, Tokyo.
  - Cognition: Madrid.
  - Databricks: Boston, Calgary, Herzliya, Montreal.
  - Turing: Dallas (we hold Plano).
  - Wayve: Philadelphia.
  - Baseten: Santa Clara, Westlake.
  - Anthropic: Canberra, Minneapolis.
- **Wonderful:** its Ashby board labels jobs by country ("Greece", "Thailand", "Malta" and about 40 more), with a city
  only in the posting address (Athens, Bangkok, Valletta and others). The brief says country labels are not offices, so
  nothing was added. A human may want those cities.
- **Possible removals (not made, because postings could not be checked):**
  - Darktrace San Francisco: missing from darktrace.com/contact, which lists 30 offices.
  - Microsoft Research Shanghai: missing from the MSR labs page, which shows "Asia: Beijing".
  - Leena AI New Delhi: its contact page lists Gurugram instead.
  - Samsung Research New York and Montreal: the homepage's "AI Centers" list is Seoul, Mountain View, Toronto,
    Cambridge and Warsaw.
  - Wayve: Herzliya and Vancouver have only remote-flagged postings.
- **Samsung Research scope:** the homepage also lists the Samsung R&D Institutes (China-Beijing, China-Nanjing, India,
  Japan, UK, Poland, Ukraine, Russia, Israel, Jordan, Philippines, Indonesia, Bangladesh). Our record holds only the AI
  centres, so none were added; a human should decide the division's scope.
- **Nvidia:** the Workday facet confirmed postings in all 64 held cities. San Dimas and Sunnyvale come only from the
  contact page; neither has a current posting.

## Checked, no change needed

- **Office list or board matches what we hold:** Google DeepMind (own Locations list), SenseTime, Momenta, Black
  Sesame, Unitree, Iluvatar, Coveo, Graphcore, Lightmatter, Rebellions, Pony.ai, Glean, Scale AI, Crusoe, Wayve,
  ElevenLabs, Nuro, Figure AI, Tenstorrent, Suno, Turing.com, Exa, Luma AI, Modal, d-Matrix, CuspAI, AMI Labs,
  SambaNova, Baseten, Lila Sciences, Reflection AI, Thinking Machines Lab, Genspark, Ineffable Intelligence, Magic,
  Perplexity, Deepgram, PhysicsX, Recursion, Apptronik, Allen Institute for AI, Reka AI, Poolside, Mirendil,
  Inflection AI, Microsoft AI, ByteDance Seed.
- **Pages gave only the HQ:** iFlytek, PKSHA, Sakana AI, Preferred Networks, DeepSeek.
- **Nothing usable:** UBTech, Moore Threads, Cambricon, Biren, Z.ai, AI21 Labs, SSI (0 jobs), OpenEvidence (no
  board), Superhuman (no board found), MiniMax (Feishu board not tried).

## Not reached

Meta Superintelligence Labs (no careers URL), Amazon AGI (amazon.science is Amazon-wide), Enflame (homepage 403),
CloudWalk, Moonshot AI, Tier IV, 4Paradigm, Unisound (its careers page cities are all held), InstaDeep (contact page has
no office list), Aleph Alpha (/contact 404), and rows 122–150 apart from those named above: Apple MLR, Baichuan, Baidu
ERNIE, China Mobile Jiutian, Huawei Noah's Ark, Inception (G42), Inception Labs, inclusionAI, Langboat, Meituan
LongCat, ModelBest, Motif, NAVER Cloud, NC AI, Qwen, Rednote hi lab, SB Intuitions, Skywork, StepFun, TeleAI, Tencent
Hunyuan, vivo AI lab, Xiaomi MiMo, XVERSE and 01.AI. Most hold one office.

## Files

- `review.jsonl`: the update records.
- `tools/`: scripts, run with `python -I`. `t.py` holds robots, fetch and the board readers; `analyze.py` compares
  boards with held offices; `write.py` and `batch1.py`–`batch5.py` hold the decisions; `geo.py` does Wikipedia and Census
  lookups.
- `boards/`: per-board location-count summaries (JSON).
- `robots.json`: robots cache.
- Raw HTML downloads were deleted after parsing.
