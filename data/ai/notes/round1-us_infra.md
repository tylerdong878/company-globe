# us_infra: notes (AI round 1)

Segment: US-headquartered model builders, AI infrastructure, AI chips and embodied AI.

## Output

- `raw.jsonl`: 66 firms with 249 offices; 29 offices are geocoded to a street address.
  - By category: 27 `model_builder`, 21 `ai_infra`, 11 `embodied_ai`, 7 `ai_hardware`.
  - 41 firms came from the seeds and 25 were discovered.
- `rejected.tsv`: 78 candidates I checked and left out, with the reason for each.
- `work/`: the scripts. `dl/`: parsed extracts only (JSON) and robots.txt copies. No raw HTML was saved; pages were parsed
  in memory.

## Seed screening (131 rows, 130 names; Deepgram appears in both lists)

- 42 rows were included as 41 firms, 77 were rejected and 12 were not reached (listed below).
- Most rejections were one of these:
  - universities and government labs
  - big-company units, which are the labs agent's scope
  - pharma and biotech companies whose product isn't AI
  - established software companies
  - YC companies that tag themselves AI but are SaaS, fintech or non-learned robotics
  - AI-native apps, which go to us_apps
  - firms in `labs_names.txt` (Reflection, Poolside, Cerebras)

## Sources used, and how reliable each is

| Source | Used for | Reliability |
|---|---|---|
| Firm sites: home, contact, about, privacy and terms pages, blog and press posts | descriptions (meta description), HQ street addresses, office statements, firm-reported funding | High for addresses and offices. Funding posts are self-reported |
| Greenhouse / Ashby / Lever public job-board APIs | office cities (45 boards matched; each board was checked against the firm's name in job text or the board name) | High for "they hire there"; lower for whether it is a staffed office |
| English Wikipedia `/wiki/` firm pages: infobox and lead | founded year, HQ city, employees (with year), funding rounds, ownership | Medium-high |
| Wikipedia "List of unicorn startup companies" | valuation and date, country | Medium (it lists Tenstorrent as Canada, against newer evidence) |
| YC company pages (`ycombinator.com/companies/<slug>`) | founded year, team size, HQ for the 11 YC firms | High for team size (firm-stated) |
| Epoch AI seed evidence (`targets.tsv`) | notability criterion 1, `notable_models` | High |
| Census geocoder (onelineaddress) | 29 street addresses | High. d-Matrix (5201 Great America Pkwy) and Tenstorrent (2600 Great America Way) did not match, so they are city-level pins with the address kept |
| Wikipedia city pages (`span.geo`) | city-centre pins for all other offices | High |
| News found with 10 web searches | Tenstorrent HQ (The Logic), Ayar Labs, Skild AI, Bria, Lambda (Business Wire), Fireworks/Baseten (GCN, Dealroom), Crusoe, Apptronik (TechCrunch, Crunchbase News), Applied Intuition, d-Matrix (PR Newswire) | Medium-high; each URL is in the record's `sources` |

`funding_usd_bn` is set only where a source states a total:

| Firm | Total (USD) |
|---|---|
| Harmonic | 295m |
| d-Matrix | 450m |
| Lightmatter | 850m |
| May Mobility | 194m |
| Roboflow | 63.4m |
| Vapi | 72m |

Every other firm has `null`, with its latest rounds in `funding_note`.

**Office rule:**
- For boards with 50 or more jobs, I kept locations with at least 3 postings, plus any office the firm itself names
  (Greenhouse office list or its own site).
- For smaller boards, I kept every non-remote city.
- Country-only locations ("Poland", "Japan") were skipped.
- Data-centre sites were left out: CoreWeave "- DC" offices, Lambda "Data Center" postings, and Crusoe's Abilene,
  Childress, Warrenton and Springfield.

## Blocked or limited

- **midjourney.com:** robots.txt returns 403, so I didn't fetch the site. I used Wikipedia and its Ashby board.
- **maymobility.com:** robots.txt disallows ClaudeBot and anthropic-ai, so I didn't fetch it. I used Wikipedia, YC and
  Greenhouse.
- **ayarlabs.com:** returns HTTP 202 bot-challenge pages, so I used news coverage instead.
- **www.sec.gov:** robots.txt returns 403 to our User-Agent, so I used no SEC filings. CoreWeave, Aurora, Agility and
  Recursion have city-level HQs from Wikipedia or their own sites.
- **api.ashbyhq.com:** robots.txt returns **401**. I treated that as "robots unavailable", which RFC 9309 allows. Earlier
  rounds used this API too. The owner may want to confirm this.
- **nexusflow.ai:** connection error on every variant. A timeout isn't proof the firm is gone, so it is listed as not
  reached.
- Many firms have no Wikipedia article: Together, Cartesia, Hume, Deepgram, Crusoe, Fireworks, Baseten, Snorkel,
  Pinecone, Etched, d-Matrix, Ayar, Skild, Apptronik, and W&B.

## Borderline cases for a human

- **Segment and category:**
  - **ElevenLabs:** Wikipedia gives its HQ as London; its site gives a New York mailbox address and Epoch says US. I
    kept it here with `hq_country: United Kingdom` because no other agent seeded it. Merge or move it if europe_mea
    adds it.
  - **Nous Research and Liquid AI:** both train general-purpose LLMs. I tagged them `model_builder`, but either could
    be `frontier_lab`.
  - **Recursion:** an AI drug-discovery biotech; Epoch credits it with Boltz-2 and OpenPhenom. Included as
    `model_builder`.
  - **Applied Intuition:** filed as `embodied_ai` (autonomy for moving machines). It could be `ai_infra` (simulation
    tooling).
  - **Contextual AI** (RAG agent platform) and **Datasaur** (now "private AI for regulated enterprises") are filed as
    `ai_infra`, but could be `applied_ai`.
  - **Tavus** is filed as `model_builder` (its own video models); its API could make it `ai_infra`.
- **Notability:**
  - **Weights & Biases:** included as a distinct CoreWeave brand (`parent: CoreWeave`), as the task asked. I found no
    stated headcount and no round since 2023, so it doesn't strictly meet a criterion.
  - **Pinecone:** its Series B (USD 100m at a USD 750m valuation) comes from its own blog, and I didn't capture the
    post's date. Criterion 3 needs a round since 2023, so check the date.
  - **Anakin and Hub Labs:** notable only by YC team size (70 and 50).
  - **Firm self-reports:** Cartesia, Luma, Exa, Vapi, Nous, Snorkel, LangChain, Etched, Lightmatter, Tenstorrent, Modal
    and Crusoe rest on funding posts on their own sites, not independent news. Criterion 3 asks for solid news.
- **HQ unknown, so `hq_city` is null:**
  - Crusoe, Fireworks, Modal and Pinecone: their job-board offices are listed with `is_hq: false`. Their busiest board
    cities are San Francisco, San Mateo, New York and New York.
  - Nous, Arcee, Reve, Genmo and Gray Swan have no offices at all.
- **HQ chosen from weaker evidence:**
  - **Playground:** HQ is New York only because every posting is there.
  - **Lambda:** HQ is the legal address in its privacy policy and terms (2510 Zanker Rd, San Jose), but most postings
    are at its San Francisco offices.
  - **Etched:** the legal address is 3155 Olsen Dr, San Jose, but all 25 postings say Cupertino. I kept one HQ pin.
  - **Ultralytics:** HQ is Frederick, MD, from its homepage address; its terms list 510 Treat Ave, San Francisco.
  - **Profluent:** its site lists a Voorhees, NJ address, which looks like a registered agent. I used Emeryville, CA
    from its jobs.
  - **Luma AI:** its site says the HQ is Redwood City, while its terms give 715 Alma St, Palo Alto. I used a city pin
    for Redwood City.
  - **Tenstorrent:** HQ is Santa Clara, from its terms address, its own "Headquartered in the U.S." text and The Logic
    (2024-11: HQ moved from Toronto). The Wikipedia unicorn list still says Canada.
- **Addresses that may not be real offices:**
  - Deepgram (548 Market St, Suite 25104) and ElevenLabs New York (169 Madison Ave #2484) are mailbox suites.
  - Krea's 2637 Buchanan St may be a legal or residential address.
  - Sacramento and Covina registered-agent addresses were ignored everywhere.
- **Waymo:** the board includes Google-site postings in Taipei, Hsinchu and Singapore. I kept locations with at least 3
  postings; trim them if only Waymo-owned sites count.
- **Rejected but arguable:**
  - Covariant (Amazon took its technology and key staff in 2024)
  - Voyage AI (MongoDB brand)
  - Daily (voice-AI tooling on a video API)
  - Flock Safety, Gecko Robotics and Shinkei Systems
- **1X:** Wikipedia calls it Norwegian-American, with HQ in San Carlos, CA. Moss, Norway is listed as a manufacturing
  site.

## Hand-offs to other agents

- **europe_mea:** BRIA AI (Tel Aviv HQ per Globes; Series B 2025-03, USD 65m total). ElevenLabs is covered here; see
  above.
- **us_apps:** All Hands AI, Factory, Abacus AI, Equall.ai, Particle, Adept (if still active), Focal Systems,
  Ambient.ai, NanoNets, Trellis AI, Veryfi, MarqVision, Mashgin, and possibly Flock Safety.

## Not reached (still candidates)

- These Epoch seeds, which have no site or HQ evidence yet: Mirendil, PrismML, TypeSafe.ai, CassetteAI, 310.ai, Wand
  Technologies, DeepOrigin, Petuum and Rhymes AI.
- **Nexusflow:** its site was unreachable.
- **Luminary Cloud:** a physics-AI simulation cloud; borderline scope.
- **Genesis Therapeutics:** now apparently Genesis Molecular AI. genesistherapeutics.ai redirects to genesis.ml, and the
  Ashby board `genesis-molecular-ai` lists New York, San Mateo and San Diego, but I couldn't confirm its HQ.
- Also not attempted: other notable US infra and robotics firms that weren't seeded, such as MatX, Rain AI, Anyscale,
  Replicate, Bedrock Robotics, Dyna Robotics, Field AI, The Bot Company, Kodiak and Plus. Several are worth a second
  pass.
