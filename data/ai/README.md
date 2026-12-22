# AI companies dataset

**716 companies · 2,271 offices · 333 cities · 57 countries and territories** (14 research rounds, 2026-12-02 to 17)

AI labs and AI-native companies: frontier labs, model builders, AI-native apps, AI infrastructure, AI chips and
embodied AI. `SCHEMA.md` has the inclusion rule. In short, a company's core product must be AI it builds itself, or
infrastructure made for AI, and it must be notable. Notable means any of:
- credited with a model in Epoch AI's database since 2023
- 50+ staff
- $50m+ raised with a round since 2023
- a named AI lab of a large company

| File | What it is |
|---|---|
| `ai_firms.json` | Merged, deduplicated companies with all offices. The app loads it with `?vertical=ai`. |
| `ai_offices.csv` | One row per office. |
| `raw/*.jsonl` | Research records, one company per line, by segment. |
| `review/*.jsonl` | Corrections applied after the merge (same format as the quant dataset's). |
| `rejected/*.tsv` | Candidates checked and left out, with the reason, so later rounds don't re-check them. |
| `notes/` | Each agent's research notes, and the Epoch seed list. |

Rebuild: `python scripts/merge_firms.py --vertical ai --report`, then `python scripts/fetch_logos.py --vertical ai`.

## Coverage

| Category | Companies |
|---|---|
| `applied_ai` | 226 |
| `model_builder` | 127 |
| `embodied_ai` | 118 |
| `ai_infra` | 99 |
| `frontier_lab` | 70 |
| `ai_hardware` | 58 |

HQ countries: US 375, China 109, UK 50, Israel 21, Japan 20, South Korea 19, France 16, Canada 15, Germany 13,
others below 10.

Quality: 303 high / 387 medium / 8 low confidence. 71 records are AI units of larger companies (`parent` set), such as
Google DeepMind, Meta Superintelligence Labs, ByteDance Seed and Qwen. They are pinned at the unit's own offices, or
at the parent's HQ city when the unit names none (medium confidence).

## How round 1 worked (2026-12-02)

**Seeds.** The starting candidates came from two lists:
- Epoch AI's model database (`epoch.ai/data`): 391 industry organisations with a model since 2023, 101 of them
  credited with a notable model.
- YC's company directory (`yc-oss.github.io`): 148 active AI-tagged companies with 50+ staff or YC's "top company"
  mark.

Six agents screened these against the rule and found well-known companies on neither list. They worked by segment:
frontier labs and AI units outside China, China, US apps, US infrastructure and hardware, Europe and the Middle East,
and Asia-Pacific and the Americas. They rejected 317 candidates, mostly software firms that added AI features,
universities and companies with no evidence of notability.

**Offices** come from the companies' contact pages and their public job boards (Greenhouse, Lever, Ashby, Workday
office lists). US street addresses were geocoded with the Census geocoder. Everything else is pinned at the city
centre from the city's Wikipedia page, since Photon and Nominatim aren't being used.

**Sources not used** because their robots.txt bars AI crawlers or refused us: Forbes (so no Forbes AI 50), CB
Insights, TechCrunch, Reuters, Sifted, MobiHealthNews, May Mobility, Upstage, Reflection AI, Insilico Medicine,
pleias.ai and gnani.ai. Several sites whose robots.txt couldn't be read were also skipped.

**Corrections in `review/`:**
- Five companies with no office found yet are held back: Arcee AI, Genmo, Gray Swan AI, Nous Research and Reve.
- Four companies named no HQ city, so the merge took their first-listed office: Crusoe, Fireworks AI, Modal and
  Pinecone.

## Round 2 (2026-12-02)

- **Figures:** headcount for 128 companies, funding for 84 and founding years for 240 (up from 68, 64 and 184).
  - **Sources:** firms' own statements, Hong Kong annual reports, UK Companies House, tech.eu, and Wikipedia
    infobox figures that cite a dated source.
  - Totals are copied, never summed. OpenAI, for example, has only its $122bn round of 2026-03 in the note, because
    no source states a total.
  - **Public companies** (Nvidia, Anthropic since its November 2026 Nasdaq IPO, Cerebras and others) keep funding
    empty, with the IPO in the note.
- **Careers** (`careers/careers.jsonl` -> `careers.json`, built by `scripts/build_careers.py --vertical ai`):
  - **Coverage:** 278 companies have a careers link and 184 an open-role count, from their Ashby, Greenhouse, Lever,
    Workday, Gem and Workable boards.
  - **Board checks:** guessed boards count only when they clearly belong to the firm. Five were rejected as
    different companies with the same name, and Surge AI's counts were dropped as a weak match.
  - **Mainland China:** firms mostly use boards with no public count API, so only 3 have counts.
- **Street pins:** 69 US offices moved to their street address, so 152 offices now have one.
  - **Sources:** firms' terms, privacy and contact pages, job postings, and SEC EDGAR headers, including Form D
    filings for private firms since 2023.
  - **Skipped:** registered-agent addresses and virtual mailboxes, such as 548 Market St in SF.
- **Discovery:** 39 more companies, including Mercor, Shield AI, Skydio, World Labs, Lila Sciences, Ai2, MatX and
  Qure.ai.
- **A source pitfall:** tech.eu's article URLs drop decimal points ("185m" is $18.5m), so amounts must come from the
  article text, never the URL. The funding figures we hold were checked against the text.

## Round 3 (2026-12-03)

- **Figures:** headcount for 158 companies, funding for 110 and founding years for 287 (up from 128, 84 and 240).
  - **Totals are scarce:** most posts give only the latest round's size, so those go in `funding_note`. Totals came
    from firms' own round posts ("bringing total funding to") and the WordPress search on SiliconANGLE, BetaKit,
    FinSMEs and Fortune.
  - **"Over $X"** totals and "X+" headcounts are recorded as X.
  - **A-share headcounts** (Cambricon, Moore Threads, MetaX, CloudWalk, iFlytek, Enflame, Unitree) now come from
    cninfo annual reports and prospectuses. Their PDF text uses Kangxi-radical characters, so it is normalised (NFKC)
    before matching.
  - **Figures from PitchBook** quoted by other outlets (SSI, Perplexity) are left out, because PitchBook blocks us.
- **Listings:** 29 companies' funding notes now record their listing: HKEX, the STAR Market, TSE, KOSDAQ, Nasdaq, TSX
  and Euronext. Momenta (HKEX, 2026-06), Enflame and Unitree (STAR Market, 2026) and Tier IV (TSE Growth, 2026-07)
  are new listings.
- **New companies (20):**
  - **China:** X Square Robot, Galaxea AI, Leju Robotics, Deep Robotics, VAST (Tripo), SmartMore and Axera.
  - **Elsewhere:** Xaira, Braintrust, The Bot Company, Dexterity, Stack AV, Gatik, Sanas, Gradium, Positron,
    Mirendil, Bria, Applied Compute and Spellbook.
  - Eight of these had been rejected in round 2 for lack of an office or of funding evidence. Their rejection rows
    were removed.
- **Held firms:** four of round 1's five held companies now have an office: Arcee AI, Gray Swan AI, Nous Research
  and Reve. Genmo is still held; its only address is a 2261 Market St mailbox.
- **HQ moves:**
  - **Glean:** to Mountain View, where its press releases are datelined and its job board's main office is.
  - **Mobvoi:** to Nanjing, its 2025 annual report's "headquarters and principal place of business in China".
  - **Insilico Medicine:** to Hong Kong, the only principal place of business its HKEX filings give.
  - **Magic:** to San Francisco. Round 1's New York office came from a different startup's job board, named "magic".
- **City fixes:**
  - Basecamp Research, WhiteLab Genomics and Cradle: Boston → Cambridge, MA.
  - Jasper: Austin → Rollingwood, TX.
  - CoreWeave: "Dallas" → Irving, TX.
- **Careers:** 326 companies have a careers link and 217 an open-role count (up from 278 and 184). Each firm's card
  shows the date of its own snapshot.
- **Acquisitions:**
  - Harness bought Augment Code's products and team (2026-10-08), so its record has `parent: "Harness"`.
  - Character.ai's Chapter 11 filing (2026-10) is confirmed, so it stays out.

## Round 4 (2026-12-03)

- **New companies (43):**
  - **US and Europe (15):** Higgsfield, Serval, Resolve AI, OpenRouter, General Intuition, SiMa.ai, Simile, EliseAI,
    Town, Eka Robotics, Luminary, Deep Origin, PrismML, Inceptive and Odyssey. Most came from Wikipedia's list of
    unicorn startups and Menlo Ventures' 2026 reports. YC and Epoch added nothing new here.
  - **Asia-Pacific and the Gulf (12):** KARAKURI, Mujin and Telexistence (Japan); Trillion Labs, Lunit, NAVER LABS
    and XCENA (Korea); Sapient Intelligence (Singapore); Krutrim and Neysa (India); Firmus (Australia); and AIQ
    (UAE).
  - **China (16):** DP Technology, Wenge AI, XtalPi, UISEE, Silicon Intelligence, HiDream.ai, SoundAI, EFFYIC, Xiaoduo
    AI, Lingxin AI, West Lake Xinchen, OrionStar, Deemos, Nanbeige LLM Lab, RockAI and PharMolix. Most are
    Epoch-credited firms that round 3 couldn't place.
  - **OpenRouter:** Stripe agreed to buy it (Stripe newsroom). It still runs as its own brand, so it has
    `parent: "Stripe"`.
  - **Presight** (G42's analytics arm) is left out under the IT-services exclusion.
- **Offices:** 120 of the 150 biggest companies were checked against their own office pages and job boards, adding
  about 120 offices (Darktrace +27, Waymo +8, SoundHound +7, Mistral +6, and Legora and Harvey +5 each). Nothing was
  removed: no firm's own list both omits an office and shows no current posting there.
  - **Board rules:** on Greenhouse, a listed office with a current posting counts. On Ashby and Lever, a city needs
    two or more on-site postings.
  - **Left out:** data-centre, test and customer sites, and CoreWeave's board office "Dallas", which is its Irving
    address.
- **Student recruiting** (`careers/recruiting.jsonl`, the quant format):
  - **Coverage:** 88 companies have the month internship postings first appeared, for Summer 2026 and 2027; 81 have
    new-grad dates and 39 have programs such as Anthropic Fellows, the Google Student Researcher Program, Apple AIML
    Residency and the NVIDIA Graduate Fellowship. The AI list's Recruiting calendar uses them.
  - **Sources:** dates come from SimplifyJobs' internship and new-grad repos (first-seen dates from their git history)
    and first-published dates on the firms' own job boards.
  - **Research units** take their dates from the parent's postings whose titles name the unit: Microsoft "Research
    Intern", Google "Research Intern", ByteDance "Seed", Salesforce "AI Research".
- **Careers:** 352 companies have a careers link and 229 an open-role count.
- **Figures:** MiniMax's headcount (568 at 2026-06-30) and HKEX-listed newcomers' headcounts come from HKEX filings.

## Round 5 (2026-12-06)

- **Profiles:** two agents read every company's own site and its Wikipedia page.
  - **New fields:** `founders` (176 companies) and `products` (139), shown on each card and searchable, so "ChatGPT"
    finds OpenAI. Founders are filled only where a source gives the full list; OpenAI's ends "and others", as
    Wikipedia's does. Divisions get no founders.
  - **Descriptions:** 60 short or outdated ones were rewritten to say what the company sells, to whom, and its
    flagship product.
  - **Offices:** 64 offices that firms list on their own pages were added (Kore.ai +9, Databricks +9, Agile Robots +5).
- **Figures:** founding years for 338 companies, funding totals for 130 and headcount for 168 (up from 301, 116 and
  163). Two figures were left out as misleading: Olix's headcount of 13 (an average from before its 2026 rounds) and
  Aleph Alpha's $126m (it conflicts with the widely reported "more than $500m").
- **Exact pins:** 277 offices now sit at their street address (up from 176), and 523 have address text.
  - **Geocoders:** official open address services checked against robots.txt and terms: Japan's GSI, Hong Kong's
    Address Lookup Service, Canada's NRCan geolocator, postcodes.io for the UK, France's IGN Géoplateforme, Spain's
    CartoCiudad, Switzerland's geo.admin.ch, Brussels UrbIS, plus the US Census. Photon and Nominatim stay unused.
  - **Not usable:** Singapore's OneMap needs a registered account, PDOK (Netherlands) bars `/locatieserver`,
    Denmark's DAWA needs a token, and mainland China has no open service.
  - **Register addresses:** seven London pins come from UK Companies House registered offices that are real office
    buildings rather than agents' addresses (Anthropic, CoreWeave, Helsing, ElevenLabs, Wayve, PhysicsX, Synthesia).
- **New companies (27):**
  - **Settled from round 4's list (9):** Arena (LMArena), Instinct, TypeSafe AI, Flapping Airplanes, Unconventional
    AI, River AI, Abnormal AI, 42dot (Hyundai Motor Group) and rinna.
  - **Found this round (18):** Recursive Superintelligence, Humanoid, Runware, Daytona, Neural Concept, Einride,
    Orbital, Lexroom, Inworld AI, Netradyne, Emergent, Eleos Health, Veeda AI, Corma, Buildots, RBC Borealis (Royal
    Bank of Canada), YTL AI Labs (YTL) and Avride (Nebius).
  - **Sources:** tech.eu's 2025–26 post sitemaps, SiliconANGLE's search and Epoch AI's model data, which now has no
    unscreened companies left.

## Round 6 (2026-12-07)

- **Profiles:** a second pass on the companies round 5 couldn't finish.
  - **Founders** now cover 315 companies (up from 176) and **products** 218 (up from 139). Sources: FinSMEs and
    SiliconANGLE search APIs, firms' about and team pages, YC company pages, HKEX prospectuses (Unisound, Biren,
    Axera, Wenge AI) and Wikipedia in six languages.
  - A list ends "and others" (37 companies) only where a source calls someone a co-founder or gives a founder count
    without naming everyone.
  - **Source check:** nine records quoted one article but cited another (usually the firm's newest FinSMEs post, and
    once an article about a different company). Each was re-pointed to the article that holds the quote.
- **Exact pins:** 348 offices now sit at their street address (up from 277), and 603 have address text. Sources are
  firms' contact and legal pages, Ashby posting addresses, EDGAR business addresses and four Companies House
  registered offices. Every pin matched street and number (or full UK postcode) with the country's official
  geocoder. Three EDGAR pins were dropped as unreliable: Sesame (a 2022 filing), Lambda (a 2024 "Suite #244") and
  Positron (a possible mailbox). Two offices were added from job postings: Humanoid in San Diego and Luminary in New York.
- **Careers:** 39 more careers links (390 companies have one) and open-role counts from public Ashby, Greenhouse and
  Workable boards. Each board was counted only when the firm's own site links to it or its postings name the firm.
  16 recruiting lines add student programs for Chinese, Japanese and Korean firms, Amazon AGI and Mistral: Tencent's
  and Huawei's 2027 campus drives, Alibaba DAMO's Ali Star, SenseTime, MiniMax, PFN's dated 2026 internship
  sessions, ABEJA and others.
- **Websites:** Axiom Math, The Bot Company, Veeda AI, Theker and Noxtua had none; each site was used only after its
  page title named the firm. Their logos come from their own sites.

## Round 7 (2026-12-07)

- **New companies (146):** 100 in the US and Canada, 23 in Europe, Israel and Latin America, 23 in Asia.
  - **Source:** FinSMEs' WordPress REST API, read at its robots.txt crawl delay of 10 s, from August 2025 to
    December 2026. 94 of the US firms qualify on a single round of $50m or more since 2023; six on 50+ staff in
    their YC profile. Asia adds HKEX filings, which give headcounts (Minieye 920, iMotion 553, Synyi 499).
  - **Largest:** Anduril, Zipline, Saronic, Discovery Loop (founded by Jeff Dean, Sanjay Ghemawat, Quoc Le and
    Oriol Vinyals, per its own site), Hark (Brett Adcock), Lumilens, GMI Cloud, Nooks, Nexthop AI, Rhoda AI, Euclyd,
    NestAI, Quantexa, DataSnipper, Neolix, Spirit AI, D-Robotics and Manus.
  - **Thin records:** most of these carry only the HQ city from the funding post, and 44 US records have no website
    yet (so no logo). Descriptions for those are a single line from the post.
- **Offices:** 106 added to 33 companies, from public job boards (only cities with two or more on-site or hybrid
  postings) and firms' own office pages: Mobileye +12, HappyRobot +11, Neural Concept +10, Heidi Health +10, Shield
  AI +6. Offices are named for the city in their street address (Mobileye's "Detroit" is Madison Heights).
  Humanoid's Boston and Vancouver offices became Cambridge, MA and Burnaby, BC, where its postings are.
- **Status:** AMD's purchase of Taalas closed (2026-11-24) and taalas.com still runs under its own name, so Taalas
  is now a unit with `parent: "AMD"`. Glean's HQ moved to San Francisco, the only address on its site. Trillion
  Labs is now `applied_ai` (it sells only a plant model), and Hedra is now `ai_infra` (it sells production
  inference). Hugging Face (Nvidia), Aleph Alpha (Cohere) and Applied Compute (Palo Alto Networks) haven't closed.
- **Figures:** 20 founding years, 5 headcounts and 4 funding totals.
- **Logos:** icons from Google's favicon service were dropped, because google.com's robots.txt disallows `/s2` for
  all bots; most were refetched from the firms' own sites.

## Round 8 (2026-12-07)

- **New companies (83):** 68 in the US, Israel and Europe, 14 in China, and Starship Technologies (Tallinn).
  - **Round 7's leads:** 28 closed as records, among them Typeface, Mythic, Carbon Robotics, Formation Bio,
    Starship, Eudia, Collaborative Robotics, Volta Infrastructure, SkillCorner, Vitestro and Tensordyne (formerly
    Recogni). Boston Dynamics, Browserbase, Torc, Serve, Blaize, Absci and others are still one source short.
  - **FinSMEs, January 2024 to August 2025:** the window round 7 didn't reach (12,608 posts, read through its REST
    API at the 10 s crawl delay) gave 41 more: Lightning AI, Dataminr, Instabase, DevRev, Augury, K Health, UVeye,
    Noma Security, Hayden AI, ZeroEyes, Rad AI and others. Posts from 2024-01-01 to 2024-03-24 weren't screened.
  - **China:** HKEX filings (CiDi 484 staff, Freetech 712, Deepexi 363, Denglin 278) and TechNode's WordPress REST
    search (Noetix, PaXini, Fourier, Zhuoyu, Moffett AI, Nano-core Chip, Imvision, GenRobot AI, Hello Robotaxi,
    Pragmatik Labs). Fourier and Pragmatik Labs were rejected before; TechNode now reports qualifying rounds.
- **Careers:** 90 more companies have a careers line (484 in all), 89 of them round 7's newcomers. 66 come with a
  count from a public job board (Ashby 51, Greenhouse 10, Lever 3, Gem, Pinpoint).
- **Offices:** 81 added to 35 companies from their job boards and careers pages: Anduril +31 (its own coded
  sites), Quantexa +13, Lumilens, Dexory and Reliable Robotics.
- **Street addresses:** 53 more offices pinned at the building (430 in all), from firms' own legal and contact
  pages, Form D filings from 2025-26, Companies House and job postings. Mail drops, formation agents' addresses and
  same-name companies were rejected. Wikipedia infoboxes gave none.
- **Websites:** 68 companies that had none now have one (56 checked against their homepages, 12 from their job
  boards), so they get logos. 60 still have none.
- **HQ moves:** Pathos AI to Chicago (its site and its 2026-11-19 Form D; FinSMEs said New York) and Rhoda AI to
  Sunnyvale (40 on-site postings there, none in Palo Alto).
- **Left out:** Teramount (teramount.com now redirects to Molex), Celestial AI (bought by Marvell), Graphite (bought
  by Cursor), and Nuobikan and OneRobotics on scope (rail inspection systems; home robot appliances).

## Round 9 (2026-12-08)

- **Profiles:** 142 records for thin companies, 119 of them rounds 7-8's newcomers: founders for 106 companies,
  founding years for 66, products for 31 and headcounts for 7 (exact figures only), plus 25 offices. Sources: the
  firms' own pages (JSON-LD `founder` and `foundingDate` fields, about and team pages), YC pages matched by domain,
  SiliconANGLE and English Wikipedia. 25 founder lists end with "and others" where the source names only some.
- **Websites:** 36 of the 59 companies without one now have one: 28 checked on the firm's own homepage, 8 named by
  SiliconANGLE, tech.eu, Wikipedia or an HKEX listing document whose homepage refused us or didn't answer (the
  record's reason says so). 14 same-name domains were rejected (parked domains, other firms, a university lab).
  Logos: 620.
- **HQ moves:** ai& to Yokohama and BrightAI to Palo Alto, from their own company pages.
- **Rule slip:** the profiles agent's site pass requested robots.txt, and nothing else, from three barred hosts
  (`notes/round9-profiles.md`). No page from them was fetched or used.

## Round 10 (2026-12-09)

Run alongside quant round 17 and aerospace round 6:
- **Offices:** 60 more offices for 24 companies that we held at one or two sites.
  - **Sources:** 162 job boards were re-read and 463 firms' sites crawled (homepage plus up to four contact,
    about, locations and careers pages).
  - **Largest gains:** Deepexi 10 (from its homepage footer), Huawei Noah's Ark Lab 8, Xiaoduo AI 6, Gausium 4,
    Nexthop AI 4, Instabase 3 and Lightning AI 3.
  - **Street addresses:** Hub Labs' East Palo Alto and Runpod's San Francisco offices are new street-level pins, and
    6 offices we held moved to their street address (fal, Ricursive Intelligence, OpenRouter, Navina, IVIX, Weights
    & Biases), all through the US Census geocoder.
  - **Job-board cities:** almost every city in our boards' postings that we lacked turned out to be a country or
    metro label, a multi-city posting, a customer or data-centre site, or a city we already hold. All 80 are in
    `rejected/w10_offices.tsv`.
- **Figures:**
  - **Headcounts (9):** six from UK Companies House accounts, read through their iXBRL copies (Tessl, Wordsmith,
    Lawhive, Dexory, Signal AI, Conduct). Konan Technology from its company PDF, Giga from its YC profile, and
    Tenstorrent 1,000 (BetaKit, 2026-10-19).
  - **Founding years (12):** from Companies House, GLEIF and YC.
  - **Founders:** Tenstorrent's.

## Round 11 (2026-12-14)

Three agents, run alongside semiconductor round 3, aerospace round 7 and quantum round 1:
- **Offices:** 38 more for 29 companies.
  - **From legal, privacy and terms pages and press posts** (672 legal and 211 press pages read for the 449 firms
    we held at one or two sites): QCraft (Beijing, Suzhou, Unterschleißheim), EdgeCortix (Hyderabad, Arlington VA,
    Leesburg VA, Singapore), iFlytek Hong Kong, Noxtua Warsaw, Overland AI Burlingame, Tacta Systems Singapore,
    Novee London, Skywork AI Singapore, Pano AI Sydney and others. Mailboxes, registered agents, GDPR
    representatives and data processors were left out (`rejected/w11_offices.tsv`).
  - **From job boards** (2+ postings in a city): 16, among them Navina Ramat Gan, Carbon Robotics Richland WA,
    DeepInfra Sofia, Eridu Taipei and Bengaluru, and Tensordyne Sunnyvale and Munich.
- **Figures:** 26 headcounts from firms' own pages (PolyAI 250, Aidoc 400, Buildots 400, CADDi 911, Preferred
  Networks about 450) and 13 founding years. "N+", "over N" and "about N" are recorded as N. UK Companies House gave
  nothing usable this time: e-filed headcounts were all first-period averages of new companies, and Isomorphic,
  InstaDeep, PolyAI and Orbital filed image-only accounts.
- **Careers:** 110 lines: 94 firms get their first line (52 with a count) and 16 get a count (Darktrace 85, PKSHA 84,
  Tier IV 68). 578 companies now have a careers link and 378 a count (23,028 postings).
  - **Left out:** parent-wide boards (SpaceX Super Intelligence, Samsung Research, Sony AI), wrong-company boards
    (Greenhouse `essential`, Ashby `surge-ai`, Nebius's link to TripleTen), World Labs' Ashby board (its own link
    goes to AMD careers), and Lexroom and Humble Robotics, whose sites bar AI crawlers.

## Round 12 (2026-12-15)

Run alongside tech rounds 2 and 3, semiconductor round 5, aerospace round 9 and quantum round 3:
- **Coverage** (`raw/a14_cov.jsonl`, `raw/a14_leads.jsonl`, notes `notes/round12-cov.md` and `round12-leads.md`): 6
  new companies. Prometheus (Jeff Bezos's AI-for-engineering startup, San Francisco), Gumloop, SUNMMIO and Xiao-i come
  from the Wikipedia unicorn list and TechNode's and BetaKit's search APIs; Niantic Spatial ($250m initial
  capitalisation, $200m of it from Niantic) from wave 11's holds. Cerence was left out: its only headcount is in a
  10-K, even as served on its own investor site. Sand.ai ($300m in 2026) still has no HQ city in any source.
- **Offices** (`review/a14-offices.jsonl`, `review/a14-offices-hk.jsonl`, notes `notes/round12-offices*.md`): 26 for
  9 Chinese firms, 25 of them from the Properties sections of HKEX prospectuses, annual reports and Application
  Proofs: UBTech (7), Minieye (6), MiniMax (4), SmartMore (3), Wenge AI (2), Biren Hong Kong, Airdoc's Changsha
  factory, Tage iDriver's Chizhou assembly site; plus Z.ai Singapore. Blitzy's Pune office was dropped: Wikipedia
  states it in the past tense.
- **Figures** (`review/a14-figures.jsonl`): Anduril 7,000, matching the aerospace record. English, CJK and European
  Wikipedia infoboxes for 342 targets gave nothing else with a usable citation.

## Round 13 (2026-12-16)

- **Offices** (`review/a15-offices.jsonl`, notes `notes/round13-offices.md`): Abnormal AI in Bengaluru and Qodo in New
  York and Boston. PKSHA's Sendai office was left out because it belongs to a subsidiary.
- **Careers** (`careers/careers.jsonl`, notes `notes/round13-careers.md`): open-role counts for 13 more companies
  (Nebius 331, Dream 37, Parloa 36, Gray Swan AI 17, UVeye 17, Niantic Spatial 15 and others), 502 postings in all.
  PhaseV's Cambridge, MA postings were not added as an office, since they likely describe its Boston HQ.

## Round 14 (2026-12-17)

- **Coverage** (`raw/a16_cov.jsonl`, notes `notes/round14-cov.md`): 13 companies that raised $50m+ from October to
  December 2026 (Valkai, Brain Co., DatologyAI, Runlayer, Pangram, Arda Industries, Kalepa and others; Broccoli was
  already held). Six rest on a single FinSMEs excerpt and carry low confidence.
- **HQ addresses** (`review/a16-hqaddr.jsonl`, notes `notes/round14-hqaddr.md`): 43 HQ street addresses from the firms'
  own pages, 21 pinned to the building; mail drops, registered agents and home addresses were left out.
- **Street-level pins** (`review/a16-pins-*.jsonl`): 15 offices whose address we held, through official geocoders (US Census, Japan GSI, postcodes.io, NRCan, IGN, CartoCiudad, geo.admin.ch, ALS), each a street-and-number match within 30 km of the old pin.
- **Careers** (`careers/careers.jsonl`, notes `notes/round14-careers.md`): counts for Horizon3.ai 184, Surge AI 36,
  Arena 21 and Gumloop 8, and 3 offices from their boards (`review/a16-careers4.jsonl`). World Labs' board was left
  out because its site now links to AMD's careers search.

## Gaps

- **Coverage:** FinSMEs is now read from January 2024 to December 2026, except 2024-01-01 to 2024-03-24 (about 18
  candidates listed in `notes/round8-coverage-west.md`). Its article pages started returning 403 on 2026-12-07, so
  only the REST API's excerpts are usable. Still without a source: Kepler, Booster, Zelos, KargoBot, Sophgo, Houmo,
  AISpeech, Linkerbot and AI² Robotics; TARS ($242M), Didi Autonomous Driving and PsiBot have no HQ city in any
  source. `notes/round8-coverage-*.md` list the holds (Boston Dynamics, Browserbase, micro1, Helm.ai, Torc and
  others). Six lapsed HKEX applicants' documents are gone from HKEXnews.
- **Street addresses:** most offices are still city-level (79%), because big firms' pages give no address per city,
  many startups show only a mail drop, and Photon and Nominatim aren't used.
- **Thin records:** most FinSMEs-based newcomers carry only their HQ, a one-line description and the round, and 23
  companies still have no website (a robots.txt ban, a bot wall, or no domain we could confirm).
- **Figures still missing:** headcount for 463 companies, and funding for about 210 private ones (many of them
  round 4's newcomers). Most remaining funding gaps have round notes but no stated total. About 60 of the headcount
  gaps are divisions, which rarely publish one. Wikipedia's employee figures for the rest cite no source, and UK
  Companies House gives headcount only in e-filed accounts (audited group accounts are scanned PDFs).
- **Offices not checked:**
  - HQ cities that firms' own sites give differently (none moved): PixVerse names Singapore (its operating
    company; added as an office), Straiker Sunnyvale (we hold Mountain View), ZeroEyes Conshohocken (Philadelphia)
    and Toloka Schiphol (Amsterdam).
  - Figure's Santa Clara office: its current address is in San Jose.
  - Playground: its terms give a Los Angeles address, but the HQ is set to New York, where most postings are.
- **Not reached** (`notes/round5-*.md` lists them all):
  - **On hold:** insitro (notability), Uber AI Solutions, Qualcomm AI Research, BioMap (HQ unresolved), VUNO (no
    headcount) and Mech-Mind (scope).
  - **Regions:** nothing qualifying was found in Latin America, Africa, the Gulf or Australia this round.
- **Profiles not reached:** 159 companies still have neither founders nor products, mostly divisions, rounds 7-8's
  FinSMEs newcomers, sites that refused us (Perplexity, Wayve, Lovable, G42) and Chinese, Japanese and Korean firms
  whose pages name a CEO but not the founders. `notes/round6-profiles-*.md` and `notes/round9-profiles.md` list
  them.
- **Big totals:** no source states a lifetime funding total for OpenAI, Databricks, Scale AI, Glean or Harvey.
- **Student recruiting:** the campus sites of Alibaba (Qwen), Meituan, Xiaomi, Ant, DeepSeek and Moonshot load only
  in a browser, and Kuaishou's robots.txt bars us. Microsoft AI and IBM Research weren't reached.

## Open questions

- **xAI** joined SpaceX in 2026: x.ai redirects to spacexsi.com, "SpaceX Super Intelligence", which is the record's
  name, with xAI as an alias.
- **Cursor:** cursor.com now says "Cursor is now Grok Build", so Cursor is folded into that record rather than
  listed on its own.
- **Hugging Face:** Nvidia agreed to buy it for about $12.9bn (SiliconANGLE, 2026-09-03). Once the deal closes, it
  becomes a division with `parent: "Nvidia"`. Its founders stay: the no-founders rule is for units a parent
  created, not acquired companies that keep their brand (Taalas too).
- **Manus:** FinSMEs reported a Meta acquisition (2026-01) and later an independent round of over $500m
  (2026-10); `parent` is left empty.
- **Round 7 HQ calls:** Mecka AI is in Toronto, where 40 of its 45 staff work; Wordsmith is in Edinburgh rather
  than London; QCraft and D-Robotics are in Hong Kong per FinSMEs; CADDi is in Tokyo rather than Chicago (a 2025
  Form D gives Seattle for its US entity). Pathos AI moved to Chicago in round 8.
- **Round 8 HQ calls:** Starship Technologies is in Tallinn (its site: "business and engineering headquarters are
  in Estonia"; Wikipedia says San Francisco). Gambit Security is in New York (its careers page; FinSMEs says Tel
  Aviv). Mythic is in Austin per FinSMEs, as its site names no HQ. Form D filings give San Jose for Groq and Austin
  for Tenstorrent, where we hold Mountain View and Santa Clara; job boards weigh toward Wallingford for Dexory and
  San Mateo for GC AI. None of these was moved.
- **Round 8 scope calls, kept in:** the AI-security firms (Tenzai, Novee, Gambit, Noma, Aurascape), Signal AI,
  Dataminr, Augury and Xelix. Eudia's round is "up to $105M", a ceiling.
- **Boards left out because the firm's robots.txt bars AI crawlers:** Rillet, depthfirst and Humble Robotics (as
  with Lexroom); `notes/round8-boards.md` has their posting counts.
- **Round 7 scope calls, kept in:** DataSnipper, Quantexa, Lawhive, Rillet, Sublime Security and the other
  AI-native security firms; Anduril, Saronic and Overland AI as `embodied_ai`; LawZero (Yoshua Bengio's non-profit
  lab) as `frontier_lab`.
- **Pins from registered offices:** PolyAI, Microsoft Research Cambridge and InstaDeep (Companies House), and DeepL
  UK, Nscale and Cosine (their own legal text). Any of these may be a registered office rather than where people
  work.
- **Lexroom:** its robots.txt bars AI agents, so its Ashby board (49 postings naming lexroom.ai) isn't counted.
- **Other pending deals** (not closed as of 2026-12-07): Cohere agreed to take over Aleph Alpha, and Palo Alto
  Networks agreed to buy Applied Compute for $4.5bn (2026-11-18).
- **Renames and pivots:** Shield AI's site now calls it "Shield"; the record keeps its legal name, with "Shield" as an
  alias. Lightricks says LTX is becoming an independent company.
- **Legora's total:** SiliconANGLE's "$866m total" is less than its last two rounds combined, so no total is set.
- **Conflicting figures:** Mistral's total is about $6bn per its CEO but $7.5bn per Globes; we use the CEO's figure.
- **Augment Code:** its brand and site were still live on 2026-12-07 (parent Harness). If Harness's Cosmos rebrand
  replaces it, drop the record rather than keep it as a unit.
- **Left out on the agents' evidence:**
  - EvolutionaryScale, whose team joined the Chan Zuckerberg Biohub.
  - Untether AI, whose team went to AMD.
- **HQ calls to check:**
  - Glean: San Francisco since round 7 (the only address on its site); Mountain View was the earlier call.
  - Insilico Medicine: Hong Kong, though it also lists a Cambridge, MA office.
  - Appier: Taipei or Tokyo (still unresolved; no page names a head office).
  - Positron and PrismML: none named, so the merge takes their first-listed offices (Reno, Pasadena).
  - Firmus: Sydney, from where most of its jobs are; Launceston, its first campus, is the alternative.
  - PharMolix (Beijing) and West Lake Xinchen (Hangzhou) rest on an ICP licence and a legal name.
  - Spellbook: St. John's, Newfoundland, per its terms.
  - Reve: its Palo Alto address comes from a search extract of its contest-rules page, which only loads in a browser.
  - Moonvalley stays in Toronto and Wonderful in Tel Aviv, both confirmed in round 4.
  - Round 5's calls: Unconventional AI in Mountain View (by job count), Corma in Tel Aviv, Orbital in London rather
    than New York, Emergent in San Francisco. Wikipedia gives Boston for Insilico Medicine; we keep Hong Kong.
  - Cohere says it is moving its London office to 100 New Oxford Street; Companies House still lists Great
    Marlborough Street.
- **Scope calls from round 4:** Luminary (simulation software turned physics AI), Mujin (robots that may not use
  learned models), Firmus (AI data centres plus a GPU cloud) and AIQ (an ADNOC–Presight joint venture).
- **Category calls:**
  - G42 is listed as infrastructure, and Helsing as embodied AI.
  - Darktrace and C3.ai are in; Replit and VEED are out.
- **Uncovered:** Russian AI units (Sber, Yandex) aren't covered.
- **Pending and unclear (round 9):**
  - Zenity: zenity.io says "F5 to Acquire Zenity"; set `parent: "F5"` once the deal closes.
  - Goodfire: two sources name different CEOs and co-founders, so its founders stay empty.
  - Regard: its privacy policy gives a New York address; the HQ stays in Los Angeles until checked.
  - Fractile: sources disagree on fractile.ai and fractile.com, and both bar us, so it has no website.
- **Also in the aerospace dataset:** Anduril, Shield AI, Saronic, Skydio, Zipline, Helsing, Agon, Forterra, Overland
  AI, Reliable Robotics and Scout AI have a record in each. The combined view merges each pair into one entry, and
  where the two records disagree it shows the aerospace figures, so a fix to one should be copied to the other.
  `review/a10-from-aero.jsonl` copies Shield AI's headcount from the aerospace dataset's round 5.
- **Round 11 HQ checks** (none moved): EdgeCortix's Japan office is in Kawasaki (we hold Tokyo), D-Robotics' legal
  company is in Shenzhen (Hong Kong), Recraft's main company is in San Francisco (London), Centific's mail address is
  in Redmond (Seattle), and Boltz's UK accounts name Boltz PBC in the US as its parent (we hold London). Novee's and
  Overland's new-office posts say "is opening" under headlines that say "opens".
