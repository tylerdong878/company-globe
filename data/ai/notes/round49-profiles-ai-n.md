# profiles_ai_n, wave 47 (products / founders / founded, AI list B; continues wv46/profiles_ai_m)

Started 09:41 UTC; told to wrap up at ~09:45 UTC (usage budget). No web searches used.
Fetch helper tools/g.py (wave 46's, never-contact list extended with the wave 47 BRIEF list); no automatic
redirects, every hop checked against the never-contact list, the refusal log and robots.txt.

## Method and sources (all firms' own sites, read 2026-12-26; reliable: copied from page text)
- tools/q.py: single-product re-check of wave 46's six firms plus NestAI (homepages).
- tools/p.py on the remaining 87 product-gap firms in targets.tsv (dl/sel.txt), then tools/r.py (homepage nav
  labels and headings) on 51 firms whose pages had no product-path links, then q.py quotes for 14 firms.
- tools/o.py (own-site about/team/press pages) on 80 founded/founders-gap firms (dl/osel.txt). Every founder or
  year it found was for a field already stored (the firms were in the list for the other field), so nothing written.

## Records (review.jsonl, 19; all products; checker: 0 issues)
ForSight Robotics (JASPER), Lyte (LyteVision), Avicena (LightBundle), Lumilens (LumiCore), Delos Data (Delos
Nonstop AI), Gravis Robotics (Gravis RACK), NestAI (NestOS), Majestic Labs (Prometheus), Proxima (NEO-1), Skild AI
(Skild Brain), Partly, PharMolix (ChatDD), iPronics (iPronics ONE), OnCorps AI, Generalist AI (GEN-1), Pathos AI
(PathOS), Robovision (Indurion), LiveKit (LiveKit Cloud), Iambic Therapeutics.

## For a human
- Iambic Therapeutics: Enchant and NeuralPLexer are its in-house AI models (the platform's 'brain'), not sold
  products; drop if in-house models don't count (same question as wave 46's BigHat).
- Pathos AI: PathOS is the platform name; SCOUT, SPRINT, FOUNDRY are its engines (left out as components).
- NestAI: SWARMR is Patria's system that NestOS powers, so only NestOS written.
- Generalist AI: GEN-1 written as the model line (page names versions GEN-1.5 and GEN-1.6).
- Partly: 'Interpreter 3' copied with its version number as the page gives it.
- ForSight Robotics: JASPER is in development (not FDA-cleared) per its own page.
- 8090 founders seen on 8090.ai/company: Chamath Palihapitiya, Sina Sojoodi and Rohit Kelapure (role cut off);
  founders are already stored, nothing written.

## Refusals met
- www.xiaoduoai.com: /product/ answered 403 (logged in dl/refusals.log; whole domain).
- Town and Unconventional AI: robots.txt denies their sites.

## Not reached
- Tacto product page (tacto.ai/de, German) and Omilia/Sardine/Sail Research product confirmation.
- Founded years still missing for Tutor Intelligence, Definely, OpusClip, Xelix, Subtle Medical, World Labs,
  Alembic, Numerion Labs, Fish Audio, Nebius, Etched, Fireworks AI and the rest of the founded-gap list; Wikipedia
  titles not read.
- Founders still missing for ExaWizards, Saltlux (never-contact), Luminance, Airdoc, AI inside, Infermedica,
  Aiforia, Neurotechnology, Konan Technology.
- Founded/founders-gap firms 81-177 of dl/osel.txt's selection (second o.py batch never launched).
