# profiles_ai_l, wave 45 (products / founders / founded, AI list B; continues wv44/profiles_ai_k)

Started 08:59 UTC; told to wrap up at 09:09 UTC (usage budget). Fetch helper tools/g.py: never-contact list from BRIEF
waves 23-45, domain-level refusal log (dl/refusals.log), and NO automatic redirects (each hop is checked against the
never-contact list, the refusal log and robots.txt before it is followed).

## Method
- Offline first: read wave 44's trademark/JSON-LD product extracts (prior-data/ex/m_*.jsonl) and newsroom/about extracts
  (n_*.jsonl) row by row. m_*: Tacta Systems written (homepage JSON-LD Product names); most other rows hold one product
  name only or third-party marks (Gartner, AMD Instinct). n_*: the hits are nearly all customer or board-member
  "co-founder" quotes (Zed's, Harvey's, Anduril's, Skyflow's founders) or other companies' founding years. Nothing else held up.
- tools/o.py (own-site about/company/team pages) and tools/o2.py (newsroom -> up to 6 announcement posts) for 20
  founded-gap firms; tools/p.py (homepage -> product/platform listing pages: link labels, headings, TM names) for 27
  product-gap firms; tools/q.py (short contexts for named terms on named pages).
- Wikipedia: tools/wk.py (wave 42's scanner, rows 39-120 of today's gap list) ran 09:01-09:09 (PID 3309, stopped by
  me by PID once it was clear it gave only disambiguation pages); it reached rows 39 to about 95 (Aaru .. Eka Robotics,
  58 titles). No usable hit. tools/wk2.py targeted titles: Fireworks_AI, Etched_(company), Recall.ai, Pano_AI,
  Goodfire_(company), OpusClip, Xelix all 404; Nebius_Group has no Founded field; Neurotechnology_(company) gives 1990
  (already stored) and no founder. No 429s.
- Web searches: 2 used (site-restricted to weaviate.io and fireworks.ai) to find the pages that state a founding year.

## Records (review.jsonl, 7; checker: 0 issues)
- products (6): Tacta Systems, Hyro, Tier IV, Neurotechnology, Aiforia, Pano AI.
- founded (1): Weaviate 2019 (CEO's own playbook post "created our company in 2019").

## For a human
- Hyro: products are the Care OnCue platform and the Inbound / Outbound / Chat OnCue agents as trademark-marked on
  hyro.ai. Check that these are the names Hyro sells under.
- Pano AI: "Pano 360" is seen only as the login link name on pano.ai/solution.
- Tacta Systems: product names come from the homepage's schema.org Product entries (wave 44 extract, not re-read today).
- Ema: the about page calls Surojit (Chatterjee) "the founder"; a co-founder is widely reported. Not written.
- Single-product firms (ForSight Robotics JASPER, Lyte LyteVision, Avicena LightBundle, Lumilens LumiCore, Delos Data
  Nonstop AI, Gravis Robotics Gravis RACK) were left out because the TASK asks for 2-8 products; a human may want them.
- Dropzone AI founded year left alone (ambiguous, as the TASK says).

## Refusals met
- None this wave (dl/refusals.log stayed empty). imotion.ai/product.html gave no answer (status 0) once; not retried.

## Not reached
- Founded years still missing for Nebius, Etched, Fireworks AI, Gray Swan AI, Recall.ai, Pano AI (their own pages
  and press posts give no year; see rejected.tsv), plus Tutor Intelligence, Definely, OpusClip, Xelix, Subtle Medical,
  Alembic, AttoTude, World Labs, Onyx Security, Goodfire, Numerion Labs, Fish Audio, Valkai.
- The product-listing scan (tools/p.py) for the next 60 product-gap rows was prepared but not run (wrap-up).
- Founders gaps (ExaWizards, Saltlux, Luminance, Konan Technology, Airdoc, AI inside, Infermedica, Aiforia,
  Neurotechnology, Goodfire, Remedy Robotics, Ema, Xelix, OpusClip and others) not worked this wave.
- Wikipedia scan rows ~96-120 of today's gap list not reached (earlier rows gave nothing).
