# profiles_ai_m, wave 46 (products / founders / founded, AI list B; continues wv45/profiles_ai_l)

Started 09:23 UTC; told to wrap up at ~09:29 UTC (usage budget). No web searches used.
Fetch helper tools/g.py (wave 45's, never-contact list extended with the wave 46 BRIEF list; new rule: an HTTP 200
with a body under 200 characters counts as a refusal). No automatic redirects; redirect handling tested on
firecrawl.dev and datasaur.ai before the batch.

## Method
- tools/p.py (homepage -> product/platform pages: link labels, headings, TM names, JSON-LD Product names, title)
  on the next 60 product-gap firms (dl/sel60.txt: NestAI .. Feedzai), then tools/q.py for short contexts on 25 pages.
- tools/o.py (own-site about/company/team + press pages) on 15 firms: the founders list (ExaWizards, Saltlux,
  Luminance, Airdoc, AI inside, Infermedica, Aiforia, Neurotechnology, Konan Technology) and founded-gap firms
  (Definely, Alembic, AttoTude, Numerion Labs, Fish Audio, Valkai).
- A last batch (single-product re-check of wave 45's six firms, NestAI, Aiforia team page, Wikipedia titles
  ExaWizards .. Tutor_Intelligence) was stopped by its task ID at wrap-up with no output captured: nothing from it used.

## Records (review.jsonl, 12; all products)
Feedzai, 8090, Fish Audio, Artera, Cleerly, Moonvalley, Factory, Dyna Robotics, Essential AI, Emerald AI, Euclyd,
BigHat Biosciences. Single-product firms (TASK now allows one): Artera, Moonvalley, Factory, Dyna Robotics,
Essential AI, Emerald AI.

## For a human
- BigHat Biosciences: Milliner, Reccy, RADS are TM-marked components of its own drug-discovery platform (lab,
  data system, design studio), not products it sells; drop the record if platform parts don't count.
- Euclyd: 'craftwerk' is written in lower case as the page text gives it; the brand may be styled CRAFTWERK.
- Factory: 'Droid' is the agent's name (the page also says 'Droids').
- Feedzai: 'RiskOps Platform' is the umbrella platform; Feedzai IQ and Feedzai Orchestration are the nav products.
- Aiforia: team page names a co-founder 'Johan' (Research Director at FIMM, likely Johan Lundin); not written.

## Refusals met
- apply.workable.com (Luminance's board) answered a bot-check page (logged in dl/refusals.log; whole domain).

## Not reached
- Single-product records for ForSight Robotics (JASPER), Lyte (LyteVision), Avicena (LightBundle), Lumilens
  (LumiCore), Delos Data (Nonstop AI), Gravis Robotics (Gravis RACK): re-check stopped at wrap-up.
- NestAI products (NestOS, SWARMR seen once on homepage; not confirmed).
- Founders still missing for ExaWizards, Saltlux, Luminance, Airdoc, AI inside, Infermedica, Aiforia,
  Neurotechnology, Konan Technology (Korean-script only), Goodfire and Remedy Robotics (no names on own pages, wave 45).
- Founded years still missing for Tutor Intelligence, Definely, OpusClip, Xelix, Subtle Medical, World Labs,
  Goodfire, Alembic, AttoTude, Numerion Labs, Fish Audio, Valkai and wave 45's list (Nebius, Etched, Fireworks AI ...).
- Wikipedia rows 96-120 of the gap list not reached; targeted Wikipedia titles not read.
- Product-gap firms after row 60 of dl/sel60.txt's list (90 more not yet scanned).
