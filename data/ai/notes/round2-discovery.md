# Discovery round 2: notes

All pages were read on 2026-12-02. Output: `raw.jsonl` (39 new records), `rejected.tsv` (54 rows). Scripts are in
`tools/` (`robo.py`, `boards.py`, `wiki.py`, `site.py`, `records.py`). Parsed extracts are in `dl/`. No raw HTML was
kept, and the Epoch CSV was deleted after parsing.

## What was checked

1. **Round-1 "not reached" names:** Otter.ai, Fireflies, ASAPP, Forethought, PathAI, Viz.ai, Lunit, Qure.ai, Krutrim,
   BenchSci, D-ID, Bria, NeuReality, TeleAI, NetEase Fuxi and Rednote hi lab. Added: Qure.ai, TeleAI, Rednote hi lab
   and China Mobile Jiutian. The rest are in `rejected.tsv`.
2. **Gaps by category:** 71 firms were probed on Greenhouse, Lever and Ashby, followed by Wikipedia, firm sites and
   job-post text. Added:
   - data and evals: Mercor, Invisible, Turing.com, Goodfire, Irregular and Arize
   - inference and compute: fal, Inferact, MatX, EnCharge, TensorWave and Fluidstack
   - science: Lila, Generate, Genesis Molecular AI and Axiom Math
   - embodied AI: Field AI, Dyna, Genesis AI, Bedrock, Kodiak, Shield AI, Skydio, Motional and Theker
   - apps: Imbue, Wispr, Qure.ai and Superhuman (Grammarly)
   - big-company units: IBM Research, Snowflake AI Research, Alibaba DAMO Academy and vivo AI lab
   - other labs: Ai2, humans& and World Labs
3. **2025–26 launches:**
   - humans&, Inferact, Unconventional AI (rejected for lack of an office) and Theker (from tech.eu).
   - The HN Algolia API (no robots.txt, 404) gave the December 2026 "Who is hiring" thread. Of its 122 top-level
     posts, none was a notable missing lab.

## Sources and reliability

| Source | Used for | Reliability |
|---|---|---|
| Greenhouse / Lever / Ashby APIs | offices, and firm-written job text (HQ lines, funding boilerplate) | High for locations. Board identity was checked by firm name in the posts; mismatches are in rejected.tsv (Galileo, Edison, Apollo.io, Axiom staffing, Polychain) |
| Epoch AI `all_ai_models.csv` (3,732 rows) | criterion 1 and `notable_models` for Ai2, Bria, China Telecom, China Mobile, DAMO, vivo, Rednote, IBM, Snowflake, Goodfire, Genesis Therapeutics, Humans& and Grammarly | High |
| Firm sites (robots checked first) | HQ statements, addresses, self-reported funding | High for addresses. Funding is self-reported for Goodfire, TensorWave, Field AI, Dyna, Genesis AI, Bedrock, Imbue, Inferact, Axiom, Arize, Generate and EnCharge |
| English Wikipedia `/wiki/` | Mercor, Invisible, Shield AI, Skydio, Motional, Grammarly, Ai2, IBM Research, parent HQs, World Labs/AMD (from the Fei-Fei Li page) | Medium-high |
| News from 12 web searches | Unconventional (DCD), humans& (Tech Startups, Bloomberg headline), fal (NextBigGames, Seedtable), MatX (DCD), Lila (FierceBiotech), Irregular (Globes, SecurityWeek), Fluidstack (Seedtable, TechTimes), Turing (its press release, SV Daily), Qure (Business Standard), Kodiak (SEC 424B3 seen only in results), Apollo (its blog), Wispr (its post, Yahoo) | Medium-high. Barred hosts were excluded from searches |
| tech.eu (`/search?q=` allowed; `/?s=` disallowed) | European candidates from round 1 | High |
| Census geocoder | 4 US addresses matched; 200 Vesey St, NY (Qure) did not, so it is a city pin with the address kept | High |
| City centres | round-1 Wikipedia pins reused from `data/ai/raw/*.jsonl` (city precision only), plus 13 new Wikipedia `span.geo` pins | High |

## Blocked or limited

- **humansand.ai:** robots.txt disallows ClaudeBot, anthropic-ai and Claude-Web, so it was not fetched. Its Ashby
  board and news were used instead.
- **fluidstack.io:** robots.txt returned 429, so the site was skipped.
- **api.ashbyhq.com:** robots.txt returns 401. It was used, as in round 1; please confirm.
- **sec.gov:** not fetched (403 for us in round 1). Kodiak's filing URL is cited from search results only.
- **JS-only sites with no usable text:** turing.com, unconventional.ai, qure.ai home, sima.ai, matx.com, iambic.ai
  and the Lila contact page.
- **tech.eu `sitemap.xml`:** returned an unrelated HTML 404 page.

## Decisions for a human

- **Scope calls:**
  - **Ai2** is a 501(c)(3) non-profit institute. It is not a university or government body, Epoch credits it with 24
    models, and it is tagged `nonprofit`. It is filed as `frontier_lab` under the literal definition (it trains
    general-purpose OLMo models); `model_builder` would also fit.
  - **Superhuman (Grammarly)** is an older writing app. Epoch credits it with CoEdIT, so it meets criterion 1, but it
    is borderline AI-native. Its $1B 2025 financing was non-dilutive.
  - **IBM Research** is a general R&D division, included on the Microsoft Research and Google Research precedent.
    Its offices are only those Wikipedia names by city (Yorktown Heights, San Jose, Cambridge MA via the MIT-IBM lab,
    and Melbourne). Wikipedia also has lab sections for Brazil, Japan, Israel and Switzerland, but I copied no cities
    for them.
  - **Chinese and Snowflake divisions:** these pin the parent's HQ city (round-1 precedent), at `medium`
    confidence:
    - TeleAI: Beijing
    - China Mobile Jiutian: Beijing
    - Rednote hi lab: Shanghai
    - vivo AI lab: Dongguan
    - DAMO Academy: Hangzhou
    - Snowflake AI Research: Menlo Park
  - The unit names "TeleAI" and "Jiutian" come from round-1 seed names and Epoch. Rednote's and Snowflake's units
    rest on a single Epoch model each.
  - **World Labs:** Wikipedia's Fei-Fei Li page says AMD bought it in 2026 for $8.2B. It still recruits under its own
    brand, so it is kept as a distinct brand with `parent: "AMD"`.
  - **Motional:** `parent: "Hyundai Motor Group"`. Wikipedia describes it as a Hyundai–Aptiv joint venture.
- **Firms named alike:**
  - **Turing.com** is the US AI-data firm (Palo Alto). The dataset's existing "Turing" is the Japanese
    autonomous-driving firm. I left "Turing" out of the aliases to avoid a wrong merge.
  - **Genesis AI** (robotics, genesis.ai) and **Genesis Molecular AI** (drug discovery) are different firms.
- **HQ set from where most postings are, or the board's own label (Playground precedent):**
  - Bedrock: San Francisco
  - Kodiak: Mountain View
  - Wispr: San Francisco
  - humans&: San Francisco
  - Imbue: San Francisco
  - World Labs: San Francisco
  - Lila: Cambridge MA (several Cambridge offices on its Greenhouse board)
  - Irregular: Tel Aviv (Globes calls it Israeli)
  - Fluidstack: New York (round-1 evidence of the Dec 2025 move)
- **Left with no HQ:** Arize, Axiom Math and Genesis AI.
- **Data-centre postings dropped:**
  - Fluidstack: Phoenix, Lubbock, New Lebanon, River Bend, Buffalo, Barber Lake and Harlingen.
  - Kodiak: board office names such as Atlanta, Dallas and Detroit were not used, because they may be truck
    terminals.
- **Weak funding evidence (`confidence: medium`):** EnCharge (only a media-list headline on its site), Inferact (post
  date not captured) and TensorWave (self-reported "over $500M").
- **Headcounts not used as `employees`:** these Wikipedia infobox figures had no captured citation:
  - Mercor 400 (2026)
  - Invisible ~350 (2025)
  - Shield AI 1,500 (2026-03)
- **Round-1 error worth knowing:** round 1's tech.eu slug amounts drop the decimal point. "beyondmath-secures-185m"
  is $18.5M, and Interloom, Adaptronics, Deepslate, Edra and Energy Robotics are the same. All nine European names
  except Theker were rejected.
- **Hand-offs:**
  - Add Windsurf and Codeium as aliases on Cognition.
  - Bria now meets criterion 1 (Epoch: BRIA 3.1) and needs only an office source.
  - Round 1's Nous, Arcee, Reve, Genmo and Gray Swan are missing from `known.tsv`, apparently because they had no
    offices.

## Not reached

- **Notable, but needing an office source:** Unconventional AI, Positron and SiMa.ai.
- **Notable, but needing funding or headcount evidence:** Xaira, insitro, Iambic (now Nasdaq: IAM), Inceptive,
  Braintrust, The Bot Company, Dexterity, Stack AV, Gatik and Lunit.
- **Not attempted:**
  - apps and infra: Sanas, Gradium, Spellbook, General Intuition, Applied Compute, Abnormal AI, Uber AI Solutions,
    Qualcomm AI Research's offices and Krutrim
  - China: X Square, Galaxea, Leju, VAST and Sand AI
  - also China: Fourier, Deep Robotics and QCraft (one funding search would settle these)
- **Budget used:** about 55 tool calls and 12 web searches.
