# labs segment: notes (round 1)

`raw.jsonl` has 54 records and 358 offices, ordered by prominence. `rejected.tsv` has 37 candidates. Every office has
a pin: 20 US offices are at `precision: "address"` (Census geocoder) and the rest are city centres from each city's
English Wikipedia page (`wgCoordinates`). Census couldn't match `1 Pennsylvania Plaza` (Writer NY, a named building),
so that office is at city level with its address kept.

Budget used: about 50 tool calls and 7 of 8 web searches.

## Sources and how reliable they are

- **Job-board APIs (high):**
  - Ashby: OpenAI, Mistral (`mistral.ai`), Cohere, Thinking Machines, Physical Intelligence, Runway (`runway-ml`),
    Writer, Cerebras, Chai, Cognition, DeepL, Generalist, Harrison.ai, Magic, Perplexity, Prime Intellect, Reka,
    Suno, Reflection, Poolside, Aleph Alpha.
  - Greenhouse: Anthropic, Databricks, Isomorphic, Inflection, Stability, and SpaceX (where the xAI/SI jobs now sit).
  - Lever: TRI. Workable: Hugging Face.
  - Nvidia's Workday "Sites" facet gave its full office list. The amazon.jobs category
    `amazon-artificial-general-intelligence` gave 57 Amazon AGI jobs.
- **Firm pages (high):**
  - Offices listed on the firm's own page: DeepMind careers, Microsoft AI careers ("Life at MAI" plus its location
    filter), Cohere about, Writer company (street addresses), Sony AI "Labs & Offices", TRI about, InstaDeep about,
    Google Research careers, Samsung Research navigation (AI Centers), SpaceXSI company ("4 offices": Palo Alto,
    Seattle, Memphis, London).
  - Addresses from legal or contact pages: OpenAI privacy (SF and Dublin), SpaceXSI terms of service (Austin),
    Nvidia contact, Databricks contact, Stability privacy (London and LA), Hugging Face privacy (Paris), DeepL
    imprint, Aleph Alpha imprint, PFN company page, NAVER Cloud footer.
- **Wikipedia infoboxes (medium):** founded year, HQ, parent, and some addresses (Thinking Machines 2300 Harrison
  St; Cursor 33 New Montgomery St). Also the office lists for Meta AI/FAIR ("as of 2025") and Microsoft Research.
- **Web search (medium):**
  - LG AI Research HQ in the Magok D&O Building (asiae.co.kr).
  - Inception Labs in Palo Alto (BusinessWire/TechCrunch datelines).
  - Salesforce AI Research in Palo Alto plus Singapore (salesforce.com blog).
  - Upstage hubs (JETRO; Wikipedia).
  - Motif Technologies as Moreh's subsidiary (Hugging Face, arXiv).
  - EvolutionaryScale joining Biohub (Axios, Gunderson).
- **Not collected:** `funding_usd_bn` and `employees` are `null` everywhere; there was no budget for funding news.
  Known leads:
  - Inception raised a USD 50m round (TechCrunch, 2025-11), but the total is unclear.
  - Wikipedia gives Reflection 320 staff (2026) and Poolside 150 (2025-12), but these aren't from the firm or a
    register.

## How offices were chosen

- Every named city in a firm's board location list counts as an office. Region-only or remote entries ("US - Remote",
  "Ontario - Remote", "Europe") don't.
- **OpenAI** marks most postings `isRemote`, even in SF, so all its named cities are included.
- **Mistral, DeepL, Cognition:** only cities with at least one non-remote posting.
- **Cohere** uses the office list on its about page, not the board, whose 30+ cities are mostly remote sales roles.
- **Writer** uses its company page's five street addresses.
- **Nvidia:** every non-remote Workday site (64 offices, including China, Israel, Taiwan and three West Bank sites
  under "Palestine").

## Decisions for a human to check

- **Google DeepMind vs Google Research: two records.**
  - research.google's own navigation lists Google Research, Google DeepMind and Google Labs as separate units.
  - Google DeepMind came from merging DeepMind with Google Brain (Wikipedia; deepmind.google/about). Google Research
    kept its own site, careers page, office list and Mountain View "home base".
  - Epoch's "Google" (Gemini, Imagen, PaLM 2) and "DeepMind" are mapped to Google DeepMind, and "Google Cloud" is
    rejected.
- **xAI is now "SpaceX Super Intelligence".**
  - x.ai redirects to spacexsi.com, whose timeline says "xAI joins SpaceX, Feb 2026"; Wikipedia's article is now
    SpaceXAI.
  - Record: name "SpaceX Super Intelligence", aliases xAI, X.AI Corp. and SpaceXAI, `parent: "SpaceX"`, tagged
    `division`.
  - HQ is the "principal place of business" in its ToS (800 W Cesar Chavez St, Austin), even though the company page
    lists only Palo Alto, Seattle, Memphis and London.
  - You may prefer "xAI" as the display name.
- **Cursor** is listed under SpaceX SI, because the Grok Build rebrand was announced 2026-11-30 (two days ago).
  cursor.com still serves Cursor pages. If it keeps operating as a distinct brand, give it its own `applied_ai`
  record with `parent: SpaceX Super Intelligence`.
- **Character.ai** is rejected because of the Chapter 11 filing on 2026-11-12 with Disney buying its assets
  (Wikipedia), though its Ashby board still has 13 Redwood City roles.
- **Public companies (Wikipedia):** Anthropic ("publicly-listed public benefit corporation") and Cerebras. Funding
  stays `null` for both.
- **Inferred pins (please verify):**
  - Google DeepMind's "Bay Area" is pinned at Mountain View.
  - Google Research's country-only entries are pinned at Tel Aviv (Israel), Bangalore (India) and Sydney (Australia).
  - Amazon AGI's HQ is Seattle, the parent's HQ (its jobs are mostly Sunnyvale, Bellevue and Boston).
  - Apple ML Research is pinned at Cupertino only.
  - NC AI is pinned at Seongnam (NCSoft's city).
  - Motif is pinned at Seoul (PitchBook was the only HQ source in search, and it's barred, so it isn't cited).
  - ServiceNow AI Research's HQ is Montreal (its page names only Montréal and Toronto).
  - Inception (G42) is pinned at Abu Dhabi.
- **Other HQ calls:**
  - Suno: HQ is Boston from its job board; Wikipedia says Cambridge, MA.
  - Magic: all of its jobs are in NYC, so its HQ is NYC (low confidence).
  - Sony AI Zurich: the office is in Schlieren (Wiesenstrasse 5), so the pin is Schlieren.
- **Categories:**
  - Inception Labs, Writer, Reka, Aleph Alpha and Inflection are `frontier_lab`, because they train general-purpose
    LLMs in-house. Writer and Inflection could be `applied_ai` instead.
  - Databricks is `ai_infra` as a data and AI platform (Mosaic AI, DBRX), which is arguably an "established software
    company".
  - Microsoft Research, Google Research, Salesforce AI Research and ServiceNow AI Research are `model_builder`
    divisions.
  - Samsung Research is a broad R&D hub. Its offices are limited to the AI Center cities. Moscow is left out because
    its status is unknown.
- **Microsoft AI offices:** uses the six offices on MAI's careers page plus Bangalore (from its job filter).
  Wikipedia's 2025 list adds Beijing, Suzhou and Hyderabad; those are not included.

## Blocked or refused

- **Disallowed by robots.txt:** upstage.ai bars ClaudeBot from all of its site, and reflection.ai bars ClaudeBot,
  anthropic-ai and Claude-Web. Neither site was fetched; their records rely on job boards, Wikipedia and search.
- **api.ashbyhq.com robots.txt returns 401.** I treated it as "unavailable = allow" under RFC 9309, since the lead
  named Ashby. Please confirm.
- **Errors:**
  - HTTP 403: perplexity.ai (legal page), character.ai, harrison.ai/contact, and inceptionai.ai's robots.txt.
  - www.physicalintelligence.company returned 429 on robots.txt, so it wasn't fetched.
  - g42.ai timed out, and rinna.co.jp failed DNS.
- **Gone:** the Greenhouse boards `deepmind` and `xai` now return 404, and Mistral's Lever board is gone.

## Not reached

- **rinna:** its site failed DNS.
- **Cortex AI:** not identified; Epoch credits it with MolmoAct 2 jointly with Amazon.
- **TensorTour:** a 2023 OmniVec paper; no sign of a live company was checked.
- **Kakao:** in labs_names.txt; whether it has a distinct AI unit after Kakao Brain was merged back wasn't checked.
- **Grammarly, now Superhuman:** not decided whether it is AI-native, and its job board wasn't found.
- **Apple:** offices beyond Cupertino weren't found (jobs.apple.com wasn't fetched).
- **Meta Superintelligence Labs:** offices come from Wikipedia only (Meta's careers site wasn't fetched).

## Files

`tools/` holds the scripts: robots, board probe, page and context extractors, and geo_build. Curated record data is
in `tools/records.py`. `dl/` holds the robots.txt copies, board summaries (`boards.json`, `jobs2.json`) and the geocode
cache (`geo.json`). No raw HTML was saved.
