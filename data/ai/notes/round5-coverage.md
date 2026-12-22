# Round 5, coverage: notes

I read every page on 2026-12-06. Outputs (this folder):

- `raw.jsonl`: 27 new firms as full SCHEMA.md records (51 offices), including `founders` and `products` where sourced.
  - 9 settle Task A holds.
  - 18 are Task B discoveries.
- `raw-evidence.tsv`: per firm, the notability criterion met and the quotes and dates behind it. It is kept out of the
  records so they keep the schema's key set.
- `rejected.tsv`: 20 rows.
  - 15 are Task A candidates (6 are still HOLD and 9 are rejected).
  - 5 are Task B names I checked and left out.

The scripts are in `tools/`:

- `t.py`: robots, fetch, text, boards, Census, Wikipedia and SiliconANGLE helpers.
- `sab*.py` and `saregion.py`: SiliconANGLE REST search.
- `techeu*.py`: the tech.eu sitemap scan.
- `offices.py`: office and job-board finder.
- `screen.py`: checks names against known.tsv and the rejected files.
- `build.py`: writes `raw.jsonl`.
- `rej.py`: writes `rejected.tsv` and the evidence file.

`dl/` holds only parsed text extracts, city pins and Census results. The Epoch CSV was deleted after filtering. Budget
used: about 68 tool calls and 4 web searches.

`raw.jsonl` was written in one pass by `build.py` at the end rather than appended record by record, but the evidence
was saved to `dl/` as I went.

## Task A: round-4 holds

| Candidate | Result | Deciding evidence |
|---|---|---|
| Arena (LMArena) | **added** | PR Newswire dateline SAN FRANCISCO (2026-01-06); $200M Series B on arena.ai |
| Instinct | **added** | instinct.com/terms: headquarters at 2261 Market St, STE 27466, San Francisco |
| TypeSafe AI | **added** | Wikipedia *Jev (AI model)*: "a San Francisco–based company founded in 2024" |
| Flapping Airplanes | **added** | Index Ventures (2026-10): team "all working in person in San Francisco" |
| Unconventional AI | **added** | Its site is unconv.ai, not unconventional.ai. Greenhouse `unconventionalinc` comes from its careers embed: Mountain View plus Tel Aviv |
| River AI | **added** | $1.1B per river.ai and SiliconANGLE (2026-08-11); product River API; Greenhouse HQ is Palo Alto |
| Abnormal AI | **added** | 2026-11 press releases datelined Las Vegas, plus the privacy-notice address; "$546 million to date" (SiliconANGLE 2024-08-06) |
| 42dot | **added** | JSON-LD: Hyundai Motor Group's global software center, "AI mobility company"; Ashby from its careers page |
| rinna | **added** | GitHub org `rinnakk` ("rinna Co., Ltd.", Tokyo, Japan, blog rinna.co.jp); Epoch credits |
| insitro, Uber AI Solutions, Qualcomm AI Research, BioMap, VUNO, Mech-Mind | HOLD | See rejected.tsv |
| Xiaoice, PPIO, Geekplus, Manycore, Liner, Relevance AI, Gnani, WIZ.AI, VinAI | rejected or not reached | See rejected.tsv |

## Task B: discoveries

| Firm | Region | HQ | Criterion and figure |
|---|---|---|---|
| Recursive Superintelligence | UK | London (+SF) | Over $650M at $4.65B (tech.eu 2026-05) |
| Humanoid | UK/Canada | London (+Boston, Vancouver) | Total $270M (tech.eu 2026-07) |
| Runware | UK/Romania | London (+SF, Bucharest) | $50M Series A (tech.eu 2025-12) |
| Daytona | US | New York | Total $91M (tech.eu 2026-10) |
| Neural Concept | Switzerland | Lausanne | $100M Series C (tech.eu 2025-12) |
| Einride | Nordics | Stockholm (+Gothenburg, Austin) | About $100M (tech.eu 2025-10) |
| Orbital | UK | London (+New York, Los Angeles) | $60M Series B (tech.eu 2026-01) |
| Lexroom | Italy | Milan | More than $73M total (tech.eu 2026-05) |
| Inworld AI | US | Mountain View | More than $100M by 2023-08 (SiliconANGLE) |
| Netradyne | US/India | San Diego (+SF, Nashville, Bengaluru) | $90M Series D (SiliconANGLE 2025-01) |
| Emergent | US/India | San Francisco | $130M Series C (SiliconANGLE 2026-07) |
| Eleos Health | US/Israel | Waltham | More than $120M total (SiliconANGLE 2025-01) |
| Veeda AI | Canada | Toronto | $90M seed (SiliconANGLE 2026-08) |
| Corma | Israel | Tel Aviv (+SF) | $125M Series A + $60M seed (SiliconANGLE 2026) |
| Buildots | Israel | Tel Aviv (+London, Chicago) | Total $297M (SiliconANGLE 2026-09) |
| RBC Borealis | Canada | Toronto (+Montreal, Waterloo, Vancouver, Calgary) | 4: Royal Bank of Canada AI lab |
| YTL AI Labs | Malaysia | Kuala Lumpur | 4: YTL group AI unit (ILMU models) |
| Avride | US | Austin (+Dallas) | 4: owned by Nebius Group (Wikipedia) |

Thin regions reached:

- **Canada:** Veeda, RBC Borealis, Humanoid's Vancouver office.
- **Israel:** Corma, Buildots, Unconventional AI's Tel Aviv office.
- **Nordics:** Einride.
- **Eastern Europe:** Runware in Bucharest, 42dot in Warsaw.
- **India:** Netradyne's Bengaluru office.
- **Southeast Asia:** YTL AI Labs.

No qualifying Latin American, African, Gulf or Australian firm was found within the budget.

## Sources and reliability

- **SiliconANGLE WP REST search:** high for funding and quotes.
  - Title-matching is needed, because relevance is loose. It found nothing for Navina, Starship, Avride, Helm.ai,
    Mythic, Tensordyne, Blaize, Torc, Parallel Web Systems, Collaborative Robotics, Serve Robotics, Aqemia, VUNO,
    BioMap, Mech-Mind or WIZ.AI.
  - The regional sweep searched place names, filtered to $50M+ headlines since 2025: Tel Aviv, Toronto, Bengaluru,
    Stockholm, Warsaw, Sydney, Brazil, Abu Dhabi, Saudi and others. It surfaced Veeda, Corma and Buildots.
- **tech.eu post sitemaps** (19 files; robots allows ClaudeBot): high.
  - 415 funding slugs from 2025–26 matched AI terms and $50M+; 148 of them were unscreened names.
  - Slugs drop decimals, so amounts were taken from the article text.
- **Epoch AI `all_ai_models.csv`** (2026-12-06 copy): no unscreened industry organisation with a model since 2025. It
  confirmed TypeSafe.ai, rinna and BioMap; Qualcomm, VinAI and Gnani have no credit since 2023.
- **Firm sites and boards:**
  - Every host's robots.txt was fetched and obeyed in code before its first request.
  - Board slugs all came from the firm's own careers link:
    - Greenhouse: `unconventionalinc`, `riverai`, `avride`.
    - Ashby: `arena`, `42dot`, `humanoid`, `orbital`, `inworld-ai`.
    - Workable: `runware`.
- **Wikipedia `/wiki/`:**
  - 26 city pins.
  - *Jev (AI model)* for TypeSafe AI.
  - *Nebius Group* for Avride's parent.
- **Census geocoder:** 10 exact address matches (Abnormal, Netradyne ×3, Einride Austin, Orbital ×2, Eleos, Buildots
  Chicago, Avride).
- **Other sources:**
  - PR Newswire (Arena).
  - Index Ventures (Flapping Airplanes).
  - The AI Insider (Veeda's city).
  - The GitHub REST API (rinna's org location).
  - yc-oss (Emergent).
- **Web searches (4):**
  - TypeSafe: led to Wikipedia; the Business Wire release is robots-barred.
  - Abnormal AI: aggregators only, not used.
  - BioMap: the only Chinese source found is robots-barred.
  - Veeda AI: led to The AI Insider.
  - Search summaries were used only as leads.

## Blocked or limited

- **robots.txt bars us:**
  - flappingairplanes.com.
  - businesswire.com: no answer, treated as a bar.
  - 21jingji.com.
- **robots.txt gave no answer:** rinna.co.jp, still.
- **Other limits:**
  - getliner.com returns 410.
  - Greenhouse `abnormalsecurity` and `insitro` boards return nothing.
  - These sites are JS-only, with no address: corma.ai, emergent.sh and typesafe.ai.
  - A tech.eu URL for Gravis Robotics returned 404, because I had truncated it.
- **No Windows Defender events.**

## Decisions for a human

- **HQ judgement calls:**
  - Unconventional AI: Mountain View, by job count.
  - Corma: Tel Aviv. The source names offices only; the entity is an Israeli Ltd.
  - Orbital: London. tech.eu treats it as a UK firm and says the New York office opened in 2025, but the site lists New
    York first and has the most open roles there.
  - Emergent: San Francisco, from its YC profile. It also has an unnamed India office.
- **Mail-suite addresses pinned at city level:** Instinct (2261 Market St STE 27466) and Daytona (224 W 35th St Ste 500
  #297).
- **Partial founder lists:** each source names only one or some founders.
  - Arena: Angelopoulos.
  - Flapping Airplanes: Ben Spector. Index gives "Ben, Asher, and Aidan" by first name only.
  - River AI: Babuschkin.
  - Unconventional AI: Rao.
  - Runware: Hreninciuc.
  - Humanoid: Sokolov ("CEO and Founder").
- **Scope calls:**
  - **Abnormal AI:** AI-native security, Darktrace precedent.
  - **42dot:** an SDV and autonomous-driving unit, filed `embodied_ai` as a division of Hyundai Motor Group.
  - **Einride:** electric and autonomous freight. Much of its fleet is human-driven electric trucks.
  - **Netradyne and Buildots:** computer-vision products.
  - **Orbital:** founded in 2018 as property-data software, now an AI platform.
  - **RBC Borealis:** a bank's AI lab, filed `applied_ai` as a division.
  - **YTL AI Labs:** filed `frontier_lab`, like other sovereign-LLM units.
  - **Flapping Airplanes:** filed `frontier_lab`.
- **Avride:** a division under parent "Nebius", matching our Nebius record and Toloka's parent. Nebius may already
  cover it.
- **Supersedes earlier rows:** the 9 Task A additions replace their HOLD rows in `rejected-w4_west.tsv` and
  `rejected-w4_rest.tsv`, and rinna's earlier row. Drop those rows at merge.
- **Not cross-checked against round 5's other agents:** the labs agent might also list RBC Borealis, YTL AI Labs or
  42dot.

## Not reached (leads for next round)

- **US:**
  - Hardware and autonomy: Helm.ai, Mythic, Tensordyne (Recogni), Blaize, Torc Robotics.
  - Agent infrastructure: Parallel Web Systems, Browserbase.
  - Robots: Collaborative Robotics, Serve Robotics.
  - Zipline: the only rounds found were from 2016 and 2021. It has Africa operations if a 2023+ round or headcount
    source turns up.
  - Giga, Ema, Clay, Norm Ai.
- **Europe (from the tech.eu scan):**
  - Need a check: Gravis Robotics ("200m" slug, unverified), Scintil Photonics ($58M, photonics for AI), Biorce ($52M,
    AI clinical trials), Aqemia, Starship Technologies (Estonia).
  - Many small slugs are decimal-dropped, for example 175m meaning $17.5M.
- **Israel:**
  - Navina.
  - Security-for-AI or AI-security names, all scope calls: Dream ($260M, 2026-06), Bay ($50M), NewCore ($66M seed),
    Zipher ($53M), Noma Security.
- **Canada:**
  - Layer 6 (TD's AI lab).
  - Ada (needs a post-2023 round or a stated headcount).
  - Solink ($100M+, 2026-10): video analytics, likely established software.
- **Australia and the Gulf:** no $50M+ AI-native candidate found. AI71 (Abu Dhabi) lacks a notability source.
