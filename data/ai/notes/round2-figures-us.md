# figures_us: notes (round 2, 2026-12-02)

Output: `review.jsonl`, 58 update records for the 142 targets: 20 employee counts, 14 funding totals, 24 founding years
and 35 funding notes (some notes only add dated round facts or a public-company IPO line). No new firms, so no raw.jsonl.

## Sources and how reliable each is

- **Firms' own pages (best).** A robots-checked script read the home, /about, /company and /about-us pages of 132
  firms (divisions skipped) and pulled "founded", headcount and "raised" statements, plus schema.org JSON-LD
  `foundingDate`. I took a JSON-LD foundingDate as the firm's own statement. Ranges such as numberOfEmployees
  201-500 (Writer, Luma, EvenUp, Eve, Fish Audio) are not counts, so I left them out. Many sites are JS-rendered and
  gave nothing.
- **Wikipedia (/wiki/ pages only).** I parsed infoboxes for 55 matching articles and resolved each infobox citation to
  its source URL. I used an employee figure only when the infobox cites a dated source, and I recorded that source's
  URL. I did not fetch the cited sources (FT, NYT, The Information, SF Standard, SF Business Times, Fortune), so the
  reasons say so. About 40 of my title guesses had no article (e.g. Recursion, Together AI, Fireworks, Baseten, Crusoe,
  Sierra, Lambda, Pinecone, Snorkel), and Tenstorrent, Applied Intuition and Genspark redirect to lists.
  Special:Search and Wikidata SPARQL are both disallowed by robots.txt, so I couldn't search for them.
- **SiliconANGLE** (robots allows all, including /wp-json/). I queried its WordPress REST search for 75 firms and kept
  only sentences stating a total or a headcount. That gave Decagon, Ambience, Apptronik, Hedra and dated round notes.
- **YC:** the yc-oss directory JSON plus 5 ycombinator.com company pages, for team size and founding year. Name-only
  YC matches for Runway, Modal, Magic (getmagic.com) and Playground are different companies, so I ignored them.
- **GLEIF** (robots allows all) as a last resort for founding years: 50 queries, 4 usable legal-entity dates (Crusoe
  Energy Systems LLC 2018, Lambda, Inc. 2012, Rogo Technologies 2021, SuSea Inc./You.com 2020).
- **Web searches:** 9 of 10. They covered OpenAI's and Anthropic's funding and IPO, Nvidia's 10-K headcount, and
  site-restricted searches on databricks.com, crusoe.ai, tenstorrent.com, harvey.ai and lambda.com, plus Perplexity's
  headcount. I verified every figure taken from a firm search by fetching the page, except Nvidia's 10-K and
  Anthropic's IPO date.

## Blocked or barred

- **sec.gov** returns 403 for robots.txt to our User-Agent, so I didn't use any 10-K. Nvidia's 42,000 and Anthropic's
  5,300 (from its S-1) come via Wikipedia and search results; check both against the filings.
- **Bar Claude bots in robots.txt:** CNBC, Business Insider and GeekWire.
  - **VentureBeat** allows ClaudeBot except /search and /api.
  - **Fortune, Axios and SiliconANGLE** allow us.
- **reflection.ai and insilico.com** bar ClaudeBot (Cloudflare-managed robots.txt), so I didn't read either.
- **Refused us:**
  - 403: perplexity.ai, gamma.app and midjourney.com
  - 429: physicalintelligence.company
  - 202 bot challenges: ayarlabs.com and standard.ai
- **Website moves for a human to check:** lambda.ai redirects to lambda.com, factory.ai to factory.com and
  playground.com to playgroundai.com. I didn't read these pages as the firms' own, because they're on a new host.

## Decisions for a human

- **Anthropic is now public:** Nasdaq: ANT, IPO priced at USD 83 and first traded 2026-11-19 (Wikipedia plus several
  outlets). Cerebras has been public since 2026-05-14 (CBRS). For both, funding stays null with an IPO note.
- **Scale AI employees:** I set 1,000 from the firm ("Employees 1,000+", scale.com/about). That replaces 1,200, which
  Wikipedia cites to Business Insider, a site that bars AI crawlers.
- **Databricks employees:** I set 12,000 from its own blog (2026-11-11). Wikipedia's 10,000 cites Forbes, which is
  barred.
- **Uncited infobox figures I left out:**
  - Microsoft AI 10,000 (2025); Reflection AI 320 (2026); SSI 50 (2025-07)
  - Perplexity 52 (2024); Runway 265; Contextual AI 95; Ricursive 30+
  - Cerebras 708 (2025); Uniphore 869 (2025); Nuro 700 (marked "citation needed")
  - SpaceX Super Intelligence 1,200+ (2025), which includes 900+ hourly AI tutors; its footnote's source didn't resolve
- **Perplexity headcount:** only third-party estimates exist (about 900-1,450, from TrueUp, Revelio and Crustdata),
  so I left it out.
- **Stale but used:**
  - Speak's 40 is YC's undated team size.
  - Hedra's 20 employees and USD 44m are as of 2025-05.
  - Inflection's 70 is from 2024.
- **Not summed, because I can't be sure I have every round:**
  - Harvey: more than USD 1bn as of 2026-03-25, then USD 550m on 2026-09-09.
  - Ayar Labs: USD 370m through 2024-12, then USD 500m in 2026-03; that would be 0.87bn if there was nothing between.
  - Uniphore: USD 210m through its Series D in 2021, then USD 400m (E) and USD 260m (F); that would be 0.87bn if
    complete.
  - Reflection AI: USD 130m plus USD 2bn.
  - Apptronik: "nearly USD 1bn".
  - Etched: its site says both "USD 700m at USD 21bn" and "USD 800m across four unannounced financings".
- **Possibly understated:** Bland AI's "USD 50M+" and Retell AI's USD 4.6m are the firms' own statements. Tavus's
  USD 24.2m (2024-08) is too old, so I didn't use it.
- **Other leads:**
  - LangChain plans to "nearly double its headcount to 850 employees by the end of 2027" (SiliconANGLE, 2026-11-12),
    so it now has roughly 430, but the article doesn't state the current number.
  - You.com planned to double to about 200 staff (2025-09).
  - Tenstorrent's "nearly 300 employees" is from about 2023, so I left it out.
- **Ignore the demo text:** Hebbia's homepage shows sample financial analysis about a "Cipherex Inc." That isn't data
  about the firm.

## Not reached: fields still missing after this file

employees 90 Amazon AGI; Microsoft AI; SpaceX Super Intelligence; Reflection AI; Writer; Poolside; Reka AI; Safe Superintelligence; Apple Machine Learning Research; Inception Labs; Google Research; Tenstorrent; Harvey; Perplexity; Sierra; LangChain; Microsoft Research; SambaNova; Baseten; d-Matrix; Luma AI; CodeRabbit; Fireworks AI; Runway; Together AI; Ultralytics; HeyGen; Lambda; Liquid AI; Modal; Prime Intellect; Rogo; 1X Technologies; Abridge; Agility Robotics; Cerebras Systems; Decagon; Eve; Factory; Genspark; Insilico Medicine; Lightmatter; Recursion; Sesame; Assort Health; Cartesia; Generalist AI; Harmonic; Hume AI; Maven AGI; Periodic Labs; Physical Intelligence; Pinecone; Salesforce AI Research; Snorkel AI; Suki; Toyota Research Institute; 11x; Ambience Healthcare; Augment Code; Ayar Labs; Chai Discovery; Contextual AI; Crescendo; EvenUp; Fish Audio; Gamma; Hebbia; Hippocratic AI; Infinitus; Kore.ai; Krea; Magic; Midjourney; Mirage; Nixtla; OpenEvidence; Pika; Playground; Profluent; Read AI; Resemble AI; Ricursive Intelligence; Rox; Skild AI; Supio; Uniphore; Weights & Biases; You.com; Zyphra

funding 102 OpenAI; Anthropic; Reflection AI; Writer; Poolside; Reka AI; Safe Superintelligence; Thinking Machines Lab; Inception Labs; Inflection AI; Nvidia; Databricks; Scale AI; Tenstorrent; Applied Intuition; Crusoe; Harvey; CoreWeave; Perplexity; Sierra; C3.ai; Cresta; Glean; LangChain; Aurora; Deepgram; SambaNova; Baseten; Exa; CodeRabbit; Fireworks AI; Groq; Runway; Together AI; Ultralytics; AssemblyAI; Figure AI; HeyGen; Lambda; Liquid AI; Rogo; 1X Technologies; Abridge; Agility Robotics; Cerebras Systems; Eve; Factory; Insilico Medicine; Nuro; Observe.AI; Recursion; Sesame; Apptronik; Artisan; Broccoli AI; Cartesia; Generalist AI; Hugging Face; Hume AI; Jasper; Leena AI; Periodic Labs; Physical Intelligence; Pinecone; Snorkel AI; Anakin; Anthrogen; Ayar Labs; Chai Discovery; Contextual AI; Crescendo; Domu; Draftwise; Etched; Fish Audio; GovDash; Hebbia; Hub Labs; Infinitus; Krea; Midjourney; Mirage; Nixtla; Numerion Labs; Pibit.ai; Pika; Playground; Profluent; Prosper AI; Qventus; Reality Defender; Resemble AI; Ricursive Intelligence; Skild AI; SoundHound AI; Standard AI; Supio; Surge AI; Tavus; Uniphore; You.com; Zyphra

founded 49 Amazon AGI; Apple Machine Learning Research; Inception Labs; Baseten; d-Matrix; Fireworks AI; Modal; Abridge; Factory; Genspark; Recursion; Sesame; Apptronik; Cartesia; Generalist AI; Hume AI; Periodic Labs; Physical Intelligence; Salesforce AI Research; Snorkel AI; Suki; 11x; Ambience Healthcare; Augment Code; Ayar Labs; Chai Discovery; Contextual AI; Crescendo; Etched; EvenUp; Fish Audio; Gamma; Hebbia; Hippocratic AI; Infinitus; Kore.ai; Krea; Magic; Midjourney; Nixtla; Numerion Labs; Pika; Playground; Profluent; Resemble AI; Rox; Skild AI; Weights & Biases; Zyphra

Most of the remaining employee gaps are divisions (no public headcount) and JS-rendered sites. Most remaining funding
gaps have round notes but no stated total. A next pass could read each firm's newsroom posts, whose "bringing total
funding to" lines are the best source of totals, and SiliconANGLE articles found by tag.
