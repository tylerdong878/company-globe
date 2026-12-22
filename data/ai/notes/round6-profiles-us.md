# Round 6: second profile pass over US-headquartered AI companies (profiles_us)

Sources read 2026-12-06 and 2026-12-07 (the run paused for a usage limit and resumed). Output: `review.jsonl`,
128 update records for the 183 targets in `targets.tsv`. No new companies, no offices, no figures.

## Counts

| field | records | names |
|---|---|---|
| `founders` set | 82 | 173 founder names; 17 lists end with "and others" |
| `products` set | 66 | 206 product names |
| `notable_models` filled (ours was empty) | 1 | Skild AI: Skild Brain (FinSMEs 2026-01-14) |
| `description` changed | 0 | none was clearly wrong; status questions are listed below instead |

Still missing after this pass: founders for 39 firms, products for 88 (lists at the end). 55 targets have no record.

## Method and sources (in order of yield)

All scripts are in `tools/` and ran with `python -I` and UA `company-globe-research/0.1`. `p6.py robots` fetched
robots.txt for all 179 hosts in its own step first (re-fetched on 2026-12-07 before the second-day requests). The
matcher checks ClaudeBot, anthropic-ai, Claude-Web and `*`, and any new host met after a redirect gets its robots.txt
in code before the first request. Requests to a host are at least 1.1 s apart, and Wikipedia's are 3.5 s apart (no
429s this time). HTML was parsed in memory; only compact extracts (`x_*.jsonl`, `view_*.txt`) are on disk. No raw
downloads were kept, so there was nothing to delete.

- **The firms' own deeper pages** (`p6.py site`, `navdump.py`, `guess.py`, `deep.py`):
  - The homepage's JSON-LD `founder` fields: Crusoe, Applied Intuition, Reka AI, Runway, Latent Health, Anakin,
    Wispr, Hub Labs, Hedra.
  - About, team and leadership pages: linked ones first, then guessed paths (/about, /company, /team, /leadership…).
  - Product, platform and solutions pages, and homepage menus, for product names.
  - Launch and funding posts linked from the homepage.
- **FinSMEs** WordPress REST search (`/wp-json/wp/v2/posts?search=`; robots allows it). This was the best founder
  source: posts usually say "Founded in YEAR by X and Y". A hit was used only if the post title named the firm or
  the text had its domain.
- **SiliconANGLE** WordPress REST search, same filter. Mostly "co-founder and CEO X" quotes, which became "X, and
  others" lists. Its boilerplate ("John Furrier, co-founder of SiliconANGLE") was filtered out.
- **Wikipedia** `/wiki/` pages: 81 re-reads of known or guessed titles, with founder sentences pulled from the whole
  body and not just the lead. `wiki3.py` then tried up to three more title guesses for 49 firms and found nothing.
- **YC company pages**, reached by matching 34 targets to `yc-oss.github.io/api/companies/all.json` by website
  domain.
- **Web searches: 3 of 3, all restricted to en.wikipedia.org.**
  - "Physical Intelligence…" found `Physical_Intelligence_Inc.` (used).
  - The Snorkel AI and Nous Research searches found nothing about either firm. The Nous search did turn up the
    `Liam_Fedus` page, which gave Periodic Labs' founders.

## Reliability notes and decisions for a human

- **YC lists only "Active Founders".** A founder who left is missing: Scale AI's YC page shows only Alexandr Wang,
  and Standard AI's shows 4 of its founding team, so I didn't use Standard AI's.
  - YC-only lists I did use, because each lists 2-4 founders and no source contradicted them: Exa, Outset, Speak,
    Jasper, Prosper AI, Domu, Emergent, Anthrogen, Playground (Suhail Doshi alone) and Numerion Labs (the former
    Atomwise listing, same domain). Worth a spot check.
  - YC lists backed by a second source: Qventus, GovDash, Draftwise, Broccoli AI, Juicebox, Pibit.ai, AssemblyAI,
    Latent Health, Vapi, HappyRobot, Tavus, Anakin and Hub Labs.
- **Leadership-page lists:** the firm's own page gives co-founder titles. I took these as the full list, as round 5
  did: Apptronik, Hippocratic AI (four co-founders), Daytona, Infinitus, Cartesia, Arize AI, Deep Origin, Gray Swan
  AI, Lambda (its "Founders" section), Maven AGI ("Founding Team") and Rox ("Founding Team"). An exec page can leave
  out a co-founder who has left, so these are medium confidence.
- **"and others" lists:** a source calls the named person co-founder, or "one of the founders", and no full list
  was found. These are Deepgram, Abridge, Genspark, Odyssey, Higgsfield, Fish Audio, Tenstorrent, Recursion,
  Mirendil, Lila Sciences, humans&, Imbue, Luma AI, MatX, Genesis Molecular AI, Xaira Therapeutics (scientific
  co-founder David Baker) and Generate Biomedicines.
- **Single founders:** each has a firm or news statement behind it.
  - Kodiak AI: kodiak.ai/company says Don Burnette "founded the company in April 2018".
  - Midjourney: David Holz, per Wikipedia. AssemblyAI: Dylan Fox. Pibit.ai: Akash Agarwal. 11x: Hasan Sukkar.
    Profluent: Ali Madani. Hebbia: George Sivulka.
  - Hedra: Michael Lingelbach, from its JSON-LD.
- **Physical Intelligence:** the Wikipedia infobox website is pi.website, not our physicalintelligence.company. I
  accepted it because the description matches: a San Francisco company founded in 2024 that makes the π robot
  models. Its own site wasn't fetched (robots.txt returned 429 in round 5).
- **Products:** copied from each firm's menus and product pages. Some firms name modules generically (Modal:
  Inference, Sandboxes…; Decagon: Voice, Chat, Email, AOPs, Missions; Rogo; Braintrust: Observe, Evaluate, Discover),
  and I kept those names as written.
  - Groq: the four headings on groq.com/platform (InferenceCloud, GroqMetal, GroqCore, GroqAssured).
  - Divisions got only what the unit itself ships: Apple Machine Learning Research (MLX); IBM Research (Docling,
    BeeAI Framework, Qiskit SDK); Avride; Augment Code; Weights & Biases (W&B Weave, see below).
- **Left empty on purpose:**
  - **Nous Research:** two FinSMEs posts conflict. 2025-04-29 says founded by Jeffrey Quesnelle, Karan Malhotra,
    Teknium and Shivani Mitra; 2026-10-08 says co-founded by Earan Barrett, Teknium and Jeffrey Quesnelle.
  - **Crescendo:** written up, not left empty. crescendo.ai/company names Anand Chandrasekaran with co-founders
    Andy Lee, Matt Price and Slava Zhakov, and that is what I recorded. A crescendo.ai press release also calls Tod
    Famous "co-founder and Chief Product Officer", but the company page lists him only as CPO. A human may want to
    add him.
  - **Goodfire:** FinSMEs 2026-02-05 names "CEO and co-founder Eric Purdy". goodfire.com names no founders, so I
    couldn't confirm it.
  - **Rogo and TensorWave:** FinSMEs names two co-founders each (Gabe Stengel and John Willett; Darrick Horton and
    Piotr Tomasik) but doesn't say that's everyone.
  - **EnCharge AI:** the about page's "Founders" section shows Naveen Verma and Kailash Gopalakrishnan. The extract
    was cut there, so a third entry can't be ruled out.
  - **Artisan:** the about page's "Meet our founders" extract stopped after Jaspar Carmichael-Jack. The YC page lists
    Jaspar Carmichael-Jack, "Sam Stallings" and "Samantha Stallings", which may be the same person twice.
  - **Sesame:** the team page says "led by" Brendan Iribe, Ankit Kumar, Ryan Brown, Angela Gayles and Nate Mitchell.
    That is a leadership list, not founders.
  - **Generalist AI:** FinSMEs calls only Pete Florence "Founder"; Andy Zeng and Andrew Barry appear as chief
    scientist and CTO.
  - **Simile:** our description already names Joon Sung Park, Michael Bernstein and Percy Liang as founders, but
    simile.ai is barred and FinSMEs says only "Founder and CEO Joon Sung Park". The founders field stays empty until
    a human confirms the description's source.
- **False leads I ignored:**
  - Customer testimonials quoting "co-founder" (Baseten homepage, Resemble AI homepage, Inception Labs' Max
    Brunsfeld quote, Exa and Emergent homepages, Crusoe's homepage quotes).
  - A demo "founder/insider" table on hebbia.com.
  - The Positron Corporation (PET imaging) Wikipedia page.
  - FinSMEs posts about other firms with similar names: Little Sesame, Math Magic, Odyssey Energy Solutions.
  - Luminary: our record says it was formerly Luminary Cloud, so I used FinSMEs 2024-03-15 (founded by Jason Lango
    and Juan Alonso). A separate FinSMEs post from 2026-09, "Luminary raises $22M Series A", may be a different firm
    and was not used.

## Status changes: not edited, for a human

- **Hugging Face:** the Wikipedia lead (read 2026-12-06) now ends "Hugging Face agreed to an acquisition by Nvidia
  in August 2026." If the deal closed, the record probably needs `parent: "Nvidia"`. I made no edit. Ready to apply:
  - founders Clément Delangue, Julien Chaumond and Thomas Wolf (Wikipedia: "founded in 2016 by French entrepreneurs
    Clément Delangue, Julien Chaumond, and Thomas Wolf")
  - products from the huggingface.co menu: Hub (Models, Datasets, Spaces), HuggingChat, Inference Providers,
    Inference Endpoints
- **Shield AI:** shield.ai brands itself "Shield", as round 5 found. SiliconANGLE (2026-11-05) still writes "Shield
  AI" and reports that it is buying Echodyne. I made no edit; round 5's ready-to-apply founders and products still
  stand:
  - founders Brandon Tseng, Ryan Tseng and Andrew Reiter (re-confirmed in the Wikipedia infobox)
  - products Hivemind, V-BAT, X-BAT, Aechelon and X-FORGE
- **Weights & Biases:** wandb.ai/site says "Weights & Biases is now part of CoreWeave Forge" for its models,
  training and inference products. I set products to W&B Weave only. The description ("AI developer platform…
  acquired by CoreWeave in 2025") may need updating once the Forge branding is settled.
- **Lambda:** lambda.com/leadership now lists Michel Combes as CEO, with founder Stephen Balaban as CTO. No edit
  needed; noted for the figures/people agents.
- **Goodfire:** `notable_models` is "Evo 2", which looks like Arc Institute's model (Goodfire published
  interpretability work on it). Worth checking.
- **Hedra:** round 5's note stands. It now describes itself as post-training and serving infrastructure, so its
  category may need to change from `model_builder` to `ai_infra`.

## Blocked or skipped

- **robots.txt disallows us:** flappingairplanes.com (/ is disallowed). Not fetched.
- **robots.txt returned 429 on the 2026-12-07 refresh:** datasaur.ai. I stayed away from it on the second day.
- **Refused us in round 5, not retried:** maymobility.com, fluidstack.io, physicalintelligence.company,
  perplexity.ai, standard.ai, openevidence.com, gamma.app, ayarlabs.com and midjourney.com.
- **Barred:** humansand.ai, odyssey.ml, simile.ai, generalintuition.com and reflection.ai. For humans&, Odyssey and
  Simile I used FinSMEs and SiliconANGLE only.

## Not reached, or nothing usable found

Founders still missing (39): Inception Labs; Hugging Face (see above); Baseten; Field AI; Standard AI; Fluidstack;
Serval; Factory; Rogo; Artisan; Magic; Genesis AI; Inceptive; Sesame; Simile; Goodfire; TensorWave; Town; Axiom Math;
Generalist AI; Hume AI; Inferact; Snorkel AI; EnCharge AI; Gamma; Resemble AI; Ayar Labs; Dyna Robotics; Eka
Robotics; General Intuition; Krea; Nixtla; Nous Research; Pika; Reve; Shield AI (see above); Stack AV; The Bot Company;
Zyphra.

Products still missing (88): Waymo; Zoox; Aurora; Amazon AGI; Google Research; Poolside; humans&; Reka AI; Safe
Superintelligence; Etched; Flapping Airplanes; Mirendil; Luma AI; Hugging Face; May Mobility; Turing.com; Microsoft
Research; Tennr; Latent Health; Resolve AI; AssemblyAI; Field AI; Outset; Standard AI; Fluidstack; Motional; Applied
Compute; Broccoli AI; Gatik; Surge AI; Factory; Bland AI; Vapi; OpenRouter; HappyRobot; Magic; Numerion Labs;
Inceptive; Odyssey; Sesame; Xaira Therapeutics; Simile; Dexterity; Datasaur; Prosper AI; Assort Health; Reality
Defender; Goodfire; Suki; Draftwise; Hub Labs; TensorWave; Town; Hippocratic AI; Ambience Healthcare; Axiom Math;
Generalist AI; Hume AI; Periodic Labs; Physical Intelligence; Salesforce AI Research; Snorkel AI; Toyota Research
Institute; Unconventional AI; Rox; Hedra; Fish Audio; Luminary; Anthrogen; Daytona; Gamma; Resemble AI; Arcee AI;
Ayar Labs; Chai Discovery; Dyna Robotics; Eka Robotics; General Intuition; Midjourney; Playground; Reve; Ricursive
Intelligence; Shield AI; Skild AI; Snowflake AI Research; Stack AV; The Bot Company; TypeSafe AI.

Most of these sites show only features, use cases or model names (which belong in `notable_models`). Others are
research labs or divisions with no product of their own. A few are blocked.

Easy next steps:
- Waymo and Aurora: the "Driver" products already sit in `notable_models`.
- Hippocratic AI: its "Orchestrators" product names didn't make it into the extract.
- Reality Defender: its "four products" page didn't give names in the extract.
- Etched: no product names seen.

## Files

- `review.jsonl`: the 128 update records. Every line parses, each name matches known.tsv, and each has sources.
  Displayed fields were checked for notes to us, hype words and mojibake.
- `tools/`:
  - Scripts: `p6.py` (robots, site, Wikipedia and WordPress-search passes), `yc.py`, `navdump.py`, `guess.py`,
    `deep.py`, `wiki3.py`, `rec.py` (validator and merger) and `view.py`.
  - Record batches: `b1.json`–`b7.json`.
  - Extracts: `x_*.jsonl`, `view_*.txt`, `robots*.json` and `remaining.json`.
