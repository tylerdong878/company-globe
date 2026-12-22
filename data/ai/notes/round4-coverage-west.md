# Round 4, coverage_west (US, Canada, Europe, Israel): notes

I read all pages on 2026-12-03. The outputs are:

- `raw.jsonl`: 15 new firms, as full SCHEMA.md records.
- `raw-evidence.tsv`: the evidence for each record (which criterion it meets, quotes, dates). I kept it out of the
  records so they match the round-3 key set.
- `rejected.tsv`: 50 rows, of which 10 are notable firms on HOLD for lack of an office or a source.

The scripts are in `tools/`:

- `t.py`: robots, fetch, wiki, boards and census, copied from round 3.
- `sa.py`: the SiliconANGLE REST search.
- `screen.py`: matches candidate names against `known.tsv` names, aliases and website hosts, and against every
  `rejected-*.tsv`.
- `nouns.py`: pulls proper nouns from long reports so they can be screened.
- `build.py`: writes the outputs.

`dl/` holds parsed text extracts only. The a16z chart PNGs were read visually and then deleted. Budget used: about 75
tool calls and 4 web searches.

## Lists audited (bulk first)

| List | Result |
|---|---|
| Epoch AI `all_ai_models.csv` (3,732 rows, latest 2026-12-01) | 151 models since 2026-06. The only new Western organisations were PrismML (added) and TypeSafe.ai (HOLD, no office). Every Western industry organisation since 2023 is now screened. Left over: Nexusflow, Rhymes and Petuum (no robots answer in round 3) and the small names in rejected.tsv. |
| yc-oss.github.io (AI, gen-AI, ML, assistant and robotics tags, plus top companies; 3,800+ rows) | Every active AI-tagged YC firm with 50+ staff in my region was already known or rejected. The rest are non-AI top companies (Stripe, Deel and so on). |
| a16z Top 100 Gen AI Consumer Apps, 7th ed. (2026-10-05): text, plus the revenue-ranked and MAU-ranked top-50 images | Added Higgsfield and OpenRouter, plus Town (from the text). Most other names are known. Rejected: consumer apps with no notability evidence (Udio, Topaz, Moises, Reface, Jasper and others), and incumbents or acquired apps (Picsart, Remini, Base44, QuillBot). |
| Menlo Ventures 2026 reports (enterprise, healthcare, consumer) | Added Serval and Resolve AI. Also screened Anterior, Noetik and Greptile; the healthcare startups named there have no notability evidence yet. Tempus AI is a scope call, listed below. |
| Wikipedia *List of large language models* (Developer column) | Nothing new in my region. The remaining names are universities, institutes or already rejected. |
| **Wikipedia *List of unicorn startup companies*** | **The best source.** Added Simile, Odyssey, EliseAI, Eka Robotics and Town, and confirmed Higgsfield. HOLD: Instinct, TypeSafe AI, Flapping Airplanes and River AI (notable, but no office or funding source). Older or out of scope: VAST, DataRobot, Dataiku, Eightfold, Hive and others. |
| Bessemer `/cloud100` | The page now holds only links (benchmarks, State of AI 2025). No list was on it, so it was not used. |
| Wing VC ET30 | `www.et30.com` robots.txt bars all agents, so it was not used. |
| Sequoia, Index, Accel, Lightspeed, Air Street | robots.txt allows us, but there was no budget left after the bulk lists. |

## New firms (raw.jsonl)

| Firm | Criterion | HQ and offices | Key sources |
|---|---|---|---|
| Higgsfield | 3: $400M Series B, 2026-08 | SF, 535 Mission St 14th Fl (terms; Census match); Almaty | terms, Ashby, SiliconANGLE |
| Serval | 3: "raised $277 million" (firm) | SF HQ (firm), New York, Austin, London | Ashby text |
| Resolve AI | 3: "raised over $190M" (firm) | SF, New York | Ashby text |
| OpenRouter | 3: $113M Series B, 2026-05; parent **Stripe** | New York | Wikipedia, Ashby |
| General Intuition | 3: $220M, 2026-09 | New York ("New York-based", SiliconANGLE) | SiliconANGLE |
| SiMa.ai | 3: $500M to date (SiliconANGLE 2026-11-17) | San Jose (firm press-release dateline) | sima.ai, SiliconANGLE |
| Inceptive | 3: $100M, 2023-09 (Maginative) | Palo Alto, 3440 Hillview Ave D100 (firm; Census match); Berlin; Zurich | inceptive.com, Greenhouse |
| Simile | 3: $100M (2026-02); "$300M in total" (firm) | SF, 1011 3rd St (Ashby address; Census match); New York | Ashby, SiliconANGLE |
| Odyssey | 3: $310M, 2026-06 | Palo Alto, London, Zurich | Ashby (`odysseyml`), SiliconANGLE |
| EliseAI | 3: $350M, 2026-09 | New York HQ (by job count), SF, Toronto, Austin | Ashby, SiliconANGLE |
| Town | 3: $108M Series B (firm posting) | SF, New York | Ashby, Wikipedia unicorn list |
| Eka Robotics | 3: $150M, 2026-10 | Cambridge MA ("Eka's office in Cambridge, Mass.") | SiliconANGLE, Ashby |
| Luminary (formerly Luminary Cloud) | 1 and 3: Epoch SHIFT-SUV; $187M raised (firm) | San Mateo | luminary.ai, SiliconANGLE |
| Deep Origin | 1: Epoch BiosimDock | South SF, 6000 Shoreline Ct Ste 325 (JSON-LD; Census match) | deeporigin.com |
| PrismML | 1: Epoch Bonsai 2 9B (2026-10) | Pasadena, SF; no HQ named | prismml.com careers |

## Decisions for a human

- **OpenRouter** has `parent: "Stripe"`. Wikipedia says Stripe closed its purchase for more than $7B in October 2026. I
  kept OpenRouter as a distinct brand because it still recruits as OpenRouter.
- **Luminary** is borderline AI-native. It launched in 2024 as a cloud simulation (CAE) platform and now calls itself
  "The Physics AI Company". It is Epoch-credited.
- **Resolve AI**: the firm says it raised "over $190M". Because that is a floor, `funding_usd_bn` is null and the
  figure is in `funding_note`. Set it to 0.19 if a floor is acceptable.
- **HQ set by job count** (Playground precedent): Resolve AI (SF), Odyssey (Palo Alto) and EliseAI (New York).
  - Higgsfield's HQ is SF from its terms, but most of its open roles are in Almaty.
  - PrismML's `hq_city` is null. Its careers page lists only "Pasadena or San Francisco".
- **Town**: its posting gives no date for the $108M Series B. I treated it as current, because the posting is live
  and Wikipedia's unicorn list dates the $1B+ valuation to 2026-10.
- **`website` left null:** General Intuition (its robots.txt bars us), Simile, Odyssey, Town, Eka, Serval and Resolve
  AI. I didn't read a page confirming the domain for any of them.
- **Tempus AI**: a scope call.
  - It is a Nasdaq-listed precision-medicine and genomic-testing company in Chicago that brands itself on AI.
  - Wikipedia's 2,300-employee figure has no citation captured.
  - tempus.com's robots.txt returned 429, so I didn't fetch the site.
- **Abnormal AI**: AI-native on the Darktrace precedent, but still not added.
  - Its privacy notice gives a Las Vegas mailing address (8474 Rozita Lee Ave, Suite 420).
  - Its Greenhouse board shows only hybrid San Francisco and Bangalore roles.
  - No funding source was read. One search could settle the HQ and the funding.

## HOLD (notable; one source short), recorded in rejected.tsv

| Firm | What is known | Missing |
|---|---|---|
| Arena (LMArena) | $450M raised over three rounds | Office city. The board says only "Bay Area", and help.arena.ai bars us |
| Instinct (Spear Street Technology Inc.) | $1B at $10B | Office |
| TypeSafe AI | Epoch credit for Jev, $870M | Office |
| Flapping Airplanes | $1B | Office |
| River AI | Palo Alto HQ and Austin office (Greenhouse) | A funding source and a product description |
| Unconventional AI | Notable | Office: aggregators disagree between San Diego and SF |
| insitro | Office known | Notability |
| Uber AI Solutions and Qualcomm AI Research | Named AI units | Office pages |

## Sources and reliability

- **SiliconANGLE REST search and articles:** high. Its ranking is loose, so I kept only results whose title or text
  names the firm.
- **Ashby and Greenhouse boards:** high for locations. I matched each board by the firm's name or investors in the
  posting text. The firm-written funding lines in postings (Serval, Resolve, Simile, Town, EliseAI) count as
  self-reported.
- **Wikipedia `/wiki/` pages:** OpenRouter, LMArena, Tempus, Udio, and the unicorn and LLM lists. Medium-high.
- **Maginative and pharmaphorum:** medium-high trade press. Both used for Inceptive.
- **Firm sites:** robots.txt fetched first in its own step. Read: higgsfield.ai, inceptive.com (inceptive.life
  redirects there), sima.ai, luminary.ai (luminarycloud.com redirects there), deeporigin.com, prismml.com, abnormal.ai,
  insitro.com, descript.com, arena.ai, uber.com, qualcomm.com, typesafe.ai, cassetteai.com and 310.ai.
- **Census geocoder:** exact matches for four addresses. The other offices are city pins from `../city_pins.tsv`,
  plus Almaty from its English Wikipedia page (43.233, 76.95).
- **Web searches (4):** Inceptive, SiMa.ai, Unconventional AI and Arena. I used only the page URLs they led to, not the
  search summaries, except where a note says otherwise (the SiMa street address was not used).

## Blocked or limited

- **robots.txt bars us:** www.et30.com (all agents) and help.arena.ai. General Intuition's site stays off-limits
  (round 3).
- **tempus.com:** robots.txt returned 429, so I didn't fetch it.
- **Wikipedia 404s:** Higgsfield AI, SiMa.ai, Unconventional AI, Abnormal Security, Descript, Insitro and General
  Intuition have no page.
- **JS-only pages:** sima.ai/contact-us, qualcomm.com AI research and arena.ai/terms.

## Not reached

- Accel, Index, Lightspeed and Sequoia portfolio pages, and Air Street's State of AI.
- Plus.ai (self-driving trucks), Feedzai, Shift Technology, DataRobot, Eightfold and Hive. All have older rounds or
  need a recent-round check.
- Cortex AI, TensorTour and Wand Technologies (Epoch small names).
- Speechify, which is remote-only with no office.
- Consumer names from the a16z charts with no evidence: Jumpspeak, Zeely, justdone, Sudowrite, NovelAI, OpenArt,
  beautiful.ai, invideo, Meshy and Civitai.
