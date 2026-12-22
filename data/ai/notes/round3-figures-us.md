# figures_us: notes (round 3, 2026-12-03)

Output: `review.jsonl`, 52 update records (one per firm) for the 158 targets: 7 employee counts, 11 funding totals,
22 founding years, and 34 funding notes. Some notes add dated round facts or older stated totals; others flag things
for a human. No new firms, so no raw.jsonl.

## Methods and how well each worked

- **Firms' own sitemaps (best for founding years, fair for totals).** A script read each firm's robots.txt first,
  then its sitemap or sitemap index, kept URLs whose paths look like funding posts (series-x, raises, funding,
  financing), and read the newest few. It pulled sentences with a stated total ("bringing our total funding to"),
  a headcount or a founding year. Round 3 targets that round 2 never covered also had /about, /company and /about-us
  read.
  - 140 firms were scanned in three passes. Pass 1 had a bug: its "valuation" pattern also matched "evaluation", so
    many slots went to eval blog posts. Pass 2 and the fixed pass 4 re-read the right posts.
  - **Most firm round announcements give the round only, not a total.** This was true for Harvey, Sierra, LangChain,
    Together AI, Crusoe, CodeRabbit, Tenstorrent, Runway, Mercor, Glean, SambaNova, Genspark and others.
  - Many sitemaps list only model or product pages (Together, Fireworks, Baseten, Lambda, Liquid, fal, Krea, Zyphra).
- **SiliconANGLE WP REST** (robots allows /wp-json/). I looked up each firm's tag, fetched up to 25 posts by tag
  (falling back to search), and scanned the post content. Round 2 had scanned search results only. This gave
  Profluent, Resemble, fal (185 employees), Fireworks (115), Chai, Ayar Labs, MatX, Baseten, Sesame and TensorWave.
  - Many hits were sentences about other companies inside the same article. I matched each one to the firm by hand.
- **Fortune WP REST** (`fortune.com/wp-json/wp/v2/posts?search=`, robots allows all). This is a new bulk source,
  not used in round 2. I scanned 20 posts per firm since 2025-03 for 130 firms. The yield was low, but it gave
  Abridge's total (about USD 830m, 2026-06-11), Pika's founding (2023-04) and Cartesia's total as of 2025-03.
- **Careers pages** (/careers, /jobs, /team) for firms still missing employees. This gave Superhuman's "1,500+
  teammates" and Recursion's "~580". fal's careers page says "over 150 people", but I kept SiliconANGLE's newer
  dated 185.
- **Wikipedia /wiki/ infoboxes** for round 3 names round 2 hadn't tried. None of the founded cells cite a source. Only
  Contextual AI's 2023 was used, and only because the firm's own post confirms it. No employee cells found.
- **yc-oss:** all matches already held their YC team sizes. Playground's yc-oss entry (team 3, inactive) is a
  different company.
- **Web searches: 7 of 8.**
  - Together AI's total: none stated, so I did not sum the rounds.
  - Harvey's headcount: 350, verified on harvey.ai.
  - Tenstorrent's headcount: only about 300, from around 2023.
  - Genspark's founding year: only Genspark-hosted AI "spark" pages, which aren't reliable.
  - Writer's headcount: 400+, verified on writer.com.
  - Sierra's headcount: only 30, from 2024.
  - Perplexity's total: only PitchBook-sourced figures, not used.
- **data.sec.gov** was not used: no target needed a filing name, and it has no headcount.

## Decisions for a human

- **Hugging Face:** SiliconANGLE (2026-09-03) says Nvidia agreed to buy it for about USD 12.93bn. If the deal has
  closed, make it a division (parent Nvidia) with funding null. Only a note was added.
- **Stale but used** (each record's reason gives the date):
  - Fireworks: 115 employees (2025-10).
  - Harvey: 350 employees (2025-08). Fortune said it planned to double.
  - Writer: 400+ employees (2025-07).
  - AssemblyAI: USD 115m total (2023-12). Its sitemap shows no later round; demote it to a note if you prefer.
  - Supio: USD 91m (2025-04).
  - EnCharge AI: USD 144m (2025-02).
  - Lila Sciences: USD 550m (2025-10).
  - Invisible Technologies: USD 144m (2025-09).
- **"Over $X" taken as X**, as round 2 did for Modal:
  - Factory: over USD 400m.
  - Goodfire: over USD 200m.
  - TensorWave: over USD 500m.
  - EnCharge AI: more than USD 144m.
- **Old totals kept as notes only:**
  - Skydio: USD 562m (2023-02).
  - Cresta: over USD 270m (2024-11).
  - Observe.AI: USD 213m per its release vs USD 231m per SiliconANGLE (2022).
  - Uniphore: USD 610m (2022).
  - Inflection AI: USD 1.525bn (2023-06).
  - Pinecone: USD 138m (2023-04).
  - Leena AI: USD 40m (2021).
  - Chai Discovery: USD 100m (2025-08).
  - Cartesia: USD 91m (2025-03).
  - Rogo: more than USD 165m before its 2026-04 Series D.
  - You.com: USD 99m before its Series C.
  - CodeRabbit: more than USD 88m before its Series C.
  - Crusoe: USD 2.77bn before its Series F.
  - Shield AI: USD 1.3bn before its 2026 rounds.
  - Snorkel AI: about USD 237m before its 2026-09 round.
  - Ayar Labs: USD 870m before a USD 150m extension.
- **Not summed:**
  - fal: says its last two rounds "come to $1.65 billion combined". That isn't a total.
  - Field AI: "USD 405m in two consecutive rounds" (2025-08-20). It may not be a lifetime total.
  - Etched: "almost $1 billion" (SiliconANGLE 2026-01-13). That's imprecise.
- **PitchBook data seen second-hand and not used:**
  - SSI "more than USD 7bn" (SiliconANGLE 2026-07-27, citing PitchBook).
  - Perplexity "about USD 1.5bn" (VentureBeat, citing PitchBook).
- **Conflicts I didn't resolve:**
  - OpenEvidence founded: Fortune (2026-07-29) says 2021; we hold 2022.
  - OpenEvidence funding: SiliconANGLE (2026-01-21) says USD 750m raised in total; we hold 0.7 per Wikipedia (2026-02).
    Both predate its 2026-09 round.
  - Superhuman/Grammarly founded: 2008 per SiliconANGLE, versus 2009 elsewhere.
- **Website moves:** grammarly.com/careers redirects to superhuman.com (rebrand).
- **Ambiguous headcounts left out:**
  - Invisible: "With a team of 350, it has doubled the size of its engineering organization".
  - Shield AI: "grew to 1,000 teammates", in an undated bio.
  - OpenEvidence: "sub-100 employees".
  - Fish Audio's founding year: "first anniversary" in 2026-07 implies 2025, but that's inferred, so not set.
- **Old headcounts seen (2024 or earlier), not used:**
  - Hume AI: 30 (2024-03).
  - Infinitus: 170 (2024-10).
  - Midjourney: 40 (2024-08).
  - Generate Biomedicines: 280+ (2023-09).
  - Mercor: 75 (2025-02, far below today).
  - Recursion: 800 (Fortune 2025-04). Superseded by its own ~580.
- **Wrong-firm traps:**
  - Fortune's "500 employees, USD 330m raised" line (2025-06-26) is about Synthesia, not HeyGen.
  - A SiliconANGLE line about "Modal" founded in 2021 is a different Modal (employee training).
  - crescendo.ai's blog posts are third-party funding roundups, not data about Crescendo.

## Blocked or skipped

- Barred or refused hosts from round 2 were skipped: reflection.ai, humansand.ai, insilico.com, perplexity.ai,
  gamma.app, midjourney.com, physicalintelligence.company, ayarlabs.com and standard.ai.
- Qventus's sitemap links to techcrunch.com, which is barred; robots disallowed it anyway.
- turing.com's funding post rendered no text, so Turing's "$225M raised since 2018" is still unverified.
- No downloads were saved; pages were parsed in memory.

## Not reached: fields still missing after this file

- **employees (114):** Reflection AI; Poolside; Allen Institute for AI; Reka AI; Safe Superintelligence; humans&; Inception Labs; Amazon AGI; Microsoft AI; SpaceX Super Intelligence; Apple Machine Learning Research; Tenstorrent; Perplexity; Sierra; Turing.com; LangChain; SambaNova; Baseten; d-Matrix; Field AI; Luma AI; CodeRabbit; Fluidstack; Runway; Skydio; Together AI; Ultralytics; HeyGen; Kodiak AI; Lambda; Lila Sciences; Liquid AI; Modal; Prime Intellect; Rogo; 1X Technologies; Abridge; Agility Robotics; Bedrock Robotics; Cerebras Systems; Decagon; Eve; Factory; Genesis AI; Genesis Molecular AI; Genspark; Insilico Medicine; Invisible Technologies; Lightmatter; Mercor; Sesame; Assort Health; Axiom Math; Cartesia; Generalist AI; Generate Biomedicines; Goodfire; Harmonic; Hume AI; Inferact; Maven AGI; Periodic Labs; Physical Intelligence; Pinecone; Snorkel AI; Suki; Wispr; 11x; Ambience Healthcare; Arize AI; Augment Code; Ayar Labs; Chai Discovery; Contextual AI; Crescendo; Dyna Robotics; EnCharge AI; EvenUp; Gamma; Hebbia; Hippocratic AI; Imbue; Infinitus; Kore.ai; Krea; Magic; MatX; Midjourney; Mirage; Nixtla; OpenEvidence; Pika; Playground; Profluent; Read AI; Resemble AI; Ricursive Intelligence; Rox; Shield AI; Skild AI; Supio; TensorWave; Uniphore; You.com; Zyphra; Google Research; Microsoft Research; Motional; IBM Research; Salesforce AI Research; Toyota Research Institute; Snowflake AI Research; Weights & Biases; World Labs
- **funding (105):** OpenAI; Reflection AI; Writer; Poolside; Allen Institute for AI; Reka AI; Safe Superintelligence; Thinking Machines Lab; Inception Labs; Inflection AI; Databricks; Scale AI; Tenstorrent; Applied Intuition; Crusoe; Harvey; Perplexity; Sierra; Turing.com; Cresta; Glean; LangChain; Deepgram; SambaNova; Baseten; Exa; Field AI; CodeRabbit; Fireworks AI; Fluidstack; Groq; Runway; Skydio; Together AI; Ultralytics; Figure AI; HeyGen; Lambda; Liquid AI; Rogo; Superhuman; 1X Technologies; Bedrock Robotics; Eve; Genesis AI; Genesis Molecular AI; Mercor; Nuro; Observe.AI; Recursion; Sesame; Apptronik; Artisan; Axiom Math; Broccoli AI; Cartesia; Generalist AI; Hugging Face; Hume AI; Inferact; Jasper; Leena AI; Periodic Labs; Physical Intelligence; Pinecone; Snorkel AI; Anakin; Anthrogen; Arize AI; Ayar Labs; Chai Discovery; Contextual AI; Crescendo; Domu; Draftwise; Dyna Robotics; Etched; fal; Fish Audio; GovDash; Hebbia; Hub Labs; Imbue; Infinitus; Krea; MatX; Midjourney; Mirage; Nixtla; Numerion Labs; Pibit.ai; Pika; Playground; Prosper AI; Qventus; Reality Defender; Ricursive Intelligence; Shield AI; Skild AI; Standard AI; Surge AI; Tavus; Uniphore; You.com; Zyphra
- **founded (50):** humans&; Inception Labs; Amazon AGI; Apple Machine Learning Research; Turing.com; Field AI; Fireworks AI; Fluidstack; Modal; Superhuman; Abridge; Bedrock Robotics; Genesis AI; Genesis Molecular AI; Genspark; Recursion; Apptronik; Axiom Math; Cartesia; Generalist AI; Generate Biomedicines; Goodfire; Hume AI; Inferact; Periodic Labs; Suki; Wispr; 11x; Arize AI; Crescendo; Dyna Robotics; Etched; Fish Audio; Gamma; Hippocratic AI; Kore.ai; Krea; Magic; Midjourney; Nixtla; Numerion Labs; Playground; Profluent; Rox; Skild AI; Zyphra; Salesforce AI Research; Snowflake AI Research; Weights & Biases; World Labs

Divisions (parent set) have no public headcounts. Most remaining funding gaps are firms whose own posts and press coverage give only round sizes.
