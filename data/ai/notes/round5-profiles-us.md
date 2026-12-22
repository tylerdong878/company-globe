# Round 5: profiles of US-headquartered AI companies (profiles_us)

Sources read 2026-12-06. Output: `review.jsonl` (128 update records for the 212 targets in `targets.tsv`).

## Counts

| | records | names |
|---|---|---|
| descriptions rewritten or expanded | 50 | |
| `products` set | 65 | 141 product names |
| `founders` set | 76 | 196 founder names |
| `notable_models` filled (ours was empty) | 6 | Poolside (Laguna), Tennr (RaeLM), Dexterity (Foresight), EvenUp (Piai), Resolve AI (SRE-1), World Labs (Atlas) |
| offices added (`add_offices`) | 7 | 17 offices |

Offices added: C3.ai (Minneapolis, Huntsville, both with addresses), Luma AI (Riyadh), Lightmatter (Hsinchu),
Runway (Tel Aviv, Tokyo), Pinecone (Tel Aviv), Kore.ai (San Francisco, New York, Seoul, London, Paris, Frankfurt,
Dubai with address, Hyderabad, Tokyo), Supio (San Francisco). All `precision: "city"`, `is_hq: false`, with
city-centre coordinates from each city's English Wikipedia page (URL in `sources`; `tools/coords.json`).

## Method

- `tools/prof.py robots` fetched robots.txt for all 205 target hosts plus en.wikipedia.org in its own step
  (`tools/robots.json`). The matcher checks ClaudeBot, anthropic-ai, Claude-Web and `*`, with wildcards. 4xx meant
  no rules, but I treated 429 as "stay away", like earlier rounds did. 5xx or no answer would also mean stay away;
  none came up.
- `tools/prof.py fetch` ran with `python -I` and UA `company-globe-research/0.1`. It used manual redirects and
  checked robots in code for every new host, waiting at least 1.1 s between requests to a host. For each firm it
  fetched the homepage, then the about/company page and the contact page if the homepage links to them, and the
  Wikipedia `/wiki/` page. That page was the one in our sources column, or a guess at `<Name>_(company)` or
  `<Name>`, accepted only if the infobox website matches. The script extracted the title, meta description,
  headings, first paragraphs, "founded/co-founder" sentences, US street addresses and office lines, plus the
  infobox founders, products, founding date and fate. HTML was parsed in memory and never written to disk. The
  compact extracts are in `tools/sites_*.jsonl`.
- Wikipedia returned 429 for 84 requests in the first pass. `tools/wiki2.py` retried the 65 affected firms at
  3.5 s per request with a strict website-domain match. There were no 429s this time, and it found 7 more pages
  (Runway, Skydio, HeyGen, 1X, Contextual AI, Ricursive, Shield AI). In the first pass a loose domain match wrongly
  accepted the Positron Corporation (PET imaging) page for Positron AI. I spotted it and didn't use it; the second
  pass uses exact domain matching.
- I wrote every record by hand from the extracts with `tools/rec.py`. It checks that the name exists in
  targets.tsv, that there are no duplicates, that descriptions are at most 270 characters (all are at most 260) and
  contain no hype words or "we/our/us", that there are at most 5 products and that divisions get no founders.
  Before finishing I rescanned every description for wording meant for us ("not checked", "unclear", "null",
  "we", "you"); none was found.
- Founders are filled only when a source gives what reads as a complete list: an about page's "Our founders" or
  co-founder titles, a Wikipedia infobox, or an "X founded the company in YEAR" sentence. Firms with parent set
  (divisions and subsidiaries such as Waymo, Zoox, Motional and World Labs) got no founders.
- I used no web searches.

## Status changes: not edited, for a human

- **Hugging Face:** the Wikipedia lead (en.wikipedia.org/wiki/Hugging_Face, read 2026-12-06) says "Hugging Face
  agreed to an acquisition by Nvidia in August 202…". The extract was cut off at the year. If the deal closed,
  Hugging Face probably needs `parent: "Nvidia"`. I left the record untouched.
- **Shield AI:** shield.ai now brands the company as "Shield" (title "Defense-Tech and Autonomous Aircraft |
  Shield"; meta "Shield is a defense-tech company building the world's best AI pilots and next-generation
  aircraft"). That looks like a rename, so I made no edit. Ready to apply once the name is settled: founders Brandon
  Tseng, Ryan Tseng and Andrew Reiter (Wikipedia infobox); products Hivemind, V-BAT, X-BAT, Aechelon and X-FORGE
  (homepage menu).
- **Hedra (edited, but check the category):** hedra.com now describes itself as a research and infrastructure
  company that post-trains, optimises and serves customers' multimodal and physical-AI models. I updated the
  description; category `model_builder` may need to become `ai_infra`.

## Other notes and borderline cases

- Motional: our old description called it a Hyundai-Aptiv joint venture. The pages I read don't restate the
  ownership, so the new text leaves that out, and the parent stays Hyundai Motor Group.
- OpenAI: the Wikipedia infobox lists five founders, then "(et al.)". Those five are what I recorded.
- Thinking Machines Lab: the Wikipedia infobox names only Mira Murati as founder, and that is all I recorded.
- 1X Technologies: the about page gives Palo Alto (meta) and San Carlos (body text). Offices are left as held. The
  founder's name uses the site's spelling, Bernt Øyvind Børnich; Wikipedia spells it Øivind.
- Runway: Wikipedia gives the HQ as New York City. Reflection AI: Wikipedia gives the HQ as New York City. I didn't
  check either against our hq field.
- Positron's site lists Seattle and Tel Aviv as "offices coming soon", so I didn't add them.
- Newer models seen but not written, because only empty `notable_models` were to be filled: Suno v6 (ours: Suno v4)
  and HeyGen Avatar 6 (ours: Avatar IV). Others: Poolside's Laguna 2.1, Hippocratic AI's Polaris 6.0, Luma's
  Ray 3.2 and Uni-1, Cerebras CS-4, PrismML's Bonsai 2.5 27B.
- Groq's homepage says it named Sachin Gupta CEO and "concludes $1 billion Series A". SoundHound's homepage says it
  completed its acquisition of LivePerson. Lightmatter's about page states "$850M raised. $4.4B valuation". I put
  none of these figures in descriptions; the figures agents may want them.
- Founders were left empty where the list read was incomplete or cut off: Applied Intuition, Etched, Cartesia,
  Crescendo, Luma AI, Kodiak AI, Artisan, Abridge, Hippocratic AI, Maven AGI, Profluent, GovDash, Reality Defender,
  Generate Biomedicines, Wispr, Draftwise, EnCharge AI, Gray Swan AI, Imbue, Luminary, Infinitus, Xaira and Deep
  Origin. A Wikipedia page or one more look at each about page would settle most of them.

## Blocked or skipped

- **robots.txt disallows us:** maymobility.com (ClaudeBot, anthropic-ai and Claude-Web are all disallowed for /).
  I used Wikipedia only.
- **robots.txt returned 429, so the site wasn't fetched:** www.fluidstack.io, www.physicalintelligence.company.
- **Homepage returned 403:** www.perplexity.ai, standard.ai (its robots.txt also 403), www.openevidence.com,
  gamma.app, ayarlabs.com, www.midjourney.com (its robots.txt also 403). Perplexity and OpenEvidence were covered
  from Wikipedia.
- **Barred, not fetched:** reflection.ai (Wikipedia used), humansand.ai, odyssey.ml, simile.ai,
  generalintuition.com.
- **No website held:** Simile, Axiom Math, General Intuition, The Bot Company, Snowflake AI Research.

## Not reached, or nothing to add (84 firms, no record)

Each of these had its homepage, about page and Wikipedia read (unless blocked above). None gave founders,
products or a better description I could source, or the firm was a division with nothing new:

Amazon AGI; Google Research; Recursion; humans&; Reka AI; Apple Machine Learning Research; Inception Labs; Mirendil;
Hugging Face (see above); Turing.com; Microsoft Research; Positron; fal; Abridge; Latent Health; AssemblyAI; Baseten;
Field AI; Outset; Standard AI; CodeRabbit; Fluidstack; Serval; EliseAI; IBM Research; Kodiak AI; Rogo; Vapi;
HappyRobot; Artisan; Magic; Anakin; Applied Compute; Inceptive; Odyssey; Xaira Therapeutics; Simile; Prosper AI;
Reality Defender; Goodfire; Domu; Draftwise; Hub Labs; TensorWave; Ambience Healthcare; Axiom Math; Higgsfield;
Hume AI; Periodic Labs; Physical Intelligence; Salesforce AI Research; Snorkel AI; Town; Toyota Research Institute;
Rox; Augment Code; Fish Audio; Luminary; Gamma; 11x; Resemble AI; Arcee AI; Ayar Labs; Chai Discovery; Dyna Robotics;
Eka Robotics; General Intuition; Gray Swan AI; Hebbia; Imbue; Infinitus; Midjourney; Nixtla; Nous Research;
OpenRouter; Pika; Playground; Reve; Shield AI (see above); Skild AI; Snowflake AI Research; Stack AV; The Bot Company;
Weights & Biases.

Worth a second pass: Standard AI's 45-character description ("Builds AI-powered checkout for retail stores.") and
Axiom Math's 51-character one couldn't be verified (403 and no website), so both stay short.

## Files

- `review.jsonl`: the 128 update records.
- `tools/`: `prof.py` (robots, fetch and extract), `wiki2.py` (slow Wikipedia retry and city coordinates),
  `rec.py` (record validator and appender), `view.py`, and the extracts `sites_*.jsonl`, `wiki2.jsonl`,
  `robots.json` and `coords.json`. No raw HTML was kept.
