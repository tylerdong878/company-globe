# profiles_ai_f, wave 34 (products / founders / founded, AI list B, continuation)

Started 05:14 UTC. Deadline 05:50 UTC.

## Method
- tools/: t.py; add.py, fnd.py, wk.py, about.py from prior-tools/wave33-tools; new bulk.py (threaded: one worker per
  firm, many paths per site, founded/founder sentences and JSON-LD). Extracts in dl/bulk.jsonl.

## Log (appended as records are written)
- Deep Genomics founded 2015 (deepgenomics.com/team, Brendan Frey bio).
- Airdoc products Retina-AI, PBM-AI, Neuro-AI (airdoc.com/about, Chinese page naming three AI product lines).
- Tractian founded 2019 (YC company page; web search 3 of 3 pointed there).
- Reka AI products Reka Edge, Reka Vision, Reka Speech (own pages found through reka.ai/sitemap.xml; wave-30 reject had only tried the homepage and /models).
- Qodo products Qodo Git, Agentic Toolbox, Context Engine (qodo.ai/formerly-qodo-merge/, current names of renamed products).
- Einride products Einride Saga, Einride Smartcharger (einride.tech/saga-ai and /charging, found via sitemap).
- UVeye products Helios, Artemis, Atlas Lite, Apollo (uveye.com/apollo-release/, 2023-05-16 article; homepage names none, so names may be dated).
- Hub Labs products HubEgo-100K (dataset), HubWorld (model) from hub.xyz pages found via sitemap.
- Valkai founders Vignesh Rajendran, Steven Takeshita (YC company page, which links valkai.com). YC pages checked for 9 other firms: 404 (not YC companies).

## Sources and reliability
- Firms' own pages (direct statements): deepgenomics.com/team, airdoc.com/about, gausium.com news release, fieldai.com
  news release, reka.ai product pages, qodo.ai/formerly-qodo-merge/, einride.tech/saga-ai and /charging,
  uveye.com/apollo-release/ (2023 article), hub.xyz dataset and research pages.
- Y Combinator company pages (ycombinator.com/companies/<slug>): Tractian (Founded: 2019) and Valkai (founders; the page
  links valkai.com). YC lists what the firm entered; reliable for founded year and founder names. Valkai's YC page has
  year_founded null, team size 17, location New York City (our HQ data not checked against this).
- Sitemaps (/sitemap.xml) were the useful new route for products: they list product pages that homepages hide behind JS.
- Web searches: 3 of 3 used (Brain Co. founders, Weaviate founded, Tractian founded). Only Tractian led to a usable page.
- Wikipedia: 15 requests, no 429s, all 404 (Tractian, Bria_AI, Brain_Co., Listen_Labs, Neurophos, Core42, DAMO_Academy,
  Moffett_AI; zh 阿里巴巴达摩院, 高仙机器人, 聆心智能, 水木分子, 西湖心辰, 墨芯人工智能, LiblibAI).
- TechNode WordPress REST search: nothing usable for LiblibAI, Lingxin AI, PharMolix, Xinchen, EFFYIC, PaXini; Moffett AI
  article (2026-11-03) names only an upcoming SP200 card.

## For a human
- Qodo: products are the current names after a rename (Qodo Git, Agentic Toolbox, Context Engine); the last two read
  close to generic feature names. Retired names (Qodo Merge, Gen, Command, Aware) left out.
- UVeye: Helios, Artemis, Atlas Lite, Apollo come from a 2023 article on uveye.com; the 2025 homepage names no products,
  so the names may be out of date.
- Hub Labs: HubEgo-100K is a dataset and HubWorld a research model, products in a loose sense.
- Airdoc: the about page also names its 万语 (Wanyu) medical large model; only the three English-named AI product lines
  were written.
- Einride: only two products (Saga, Smartcharger); the autonomous trucks have no product name on the page.
- Field AI: only Ali Agha is called founder on fieldai.com; no co-founders named, so no "and others".
- Weaviate founded 2019 (with Bob van Luijt and Etienne Dilocker) is widely reported, but the pages that say it
  (blocksandfiles.com, dutchstartup.ai) bar us in robots.txt, so it was not written.

## Blocked / dead ends
- robots.txt bars us: blocksandfiles.com, dutchstartup.ai, fractile.ai, ivo.ai. No robots answer (stay away):
  xinchenai.com, moffettai.com, nevis.ai.
- HTTP 429: pi.website (Physical Intelligence), romania-insider.com. Not retried.
- JS shells with no served text: brain.co (blog post body too), instinct.com, liblib.art, pharmolix.com, casap.co,
  humblerobotics.com.

## Not reached
- Founded years still missing: Bria, Weaviate, Neurophos, PrismML, Monaco, Armadin, Gimlet Labs, Instinct, Listen Labs,
  Brain Co., Field AI, Alibaba DAMO Academy, Core42, Salesforce AI Research, Valkai (YC has no year).
- Founders still missing: Brain Co., PaXini, LiblibAI, Lingxin AI, PharMolix, West Lake Xinchen, EFFYIC, Airdoc,
  Moffett AI.
- Products: Physical Intelligence (pi.website 429), Gatik, Veeda AI, and the other product rejects. The sitemap route
  was tried only for the firms in this wave's rejected.tsv plus Reka, Qodo, Einride, UVeye, Hub Labs; other earlier
  product rejects (Wenge AI, PhysicsX, Vinci, Unframe, Novee, Sesame, HappyRobot) had sitemaps scanned but not read.
- No-website rows AIM and Anew Labs not tried; Simile is a barred site.

## Counts
- review.jsonl: 11 records. founded 3 (Deep Genomics 2015, Gausium 2013, Tractian 2019); founders 2 (Field AI, Valkai);
  products 6 (Airdoc, Reka AI, Qodo, Einride, UVeye, Hub Labs). Checker: 0 issues.
- rejected.tsv: 37 rows plus header.
- Finished 05:27 UTC.
