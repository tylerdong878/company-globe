# profiles_ai_k, wave 44 (products / founders / founded, AI list B, continuation of wv42/profiles_ai_j)

Started 12:30 UTC. Scanner: tools/s.py (6 parallel slices, PIDs 1893 1895 1897 1899 1901 1903, launched 12:31 UTC),
homepage plus the about page for every targets.tsv row, through tools/g.py (never-contact list from BRIEF waves 23-44,
domain-level append-only refusal log dl/refusals.log). Extracts only (no raw pages) in dl/ex/s_*.jsonl.

## Method (what ran)
- tools/s.py: homepage + about page for all 470 targets.tsv rows (link labels pointing at product/platform/model
  pages, "founded" phrases, JSON-LD founder/foundingDate). Extracts in dl/ex/s_*.jsonl; viewer tools/show.py.
- tools/s2.py: headings (h1-h4) and trademarked names from about 30 chosen product pages (dl/ex/p_*.jsonl).
- tools/s3.py (PIDs launched 12:35 UTC): the press-release route. For every row missing founded or founders: homepage,
  then up to three about/company/team/press/news/newsroom pages linked from it, and one press release linked from the
  newsroom; greps "Founded in YYYY", "founded by", "X, co-founder" and JSON-LD. Extracts dl/ex/n_*.jsonl, viewer tools/nv.py.
- tools/s4.py (launched 12:39 UTC): homepage trademark (TM/R) names and JSON-LD Product/SoftwareApplication names for
  product-gap rows (dl/ex/m_*.jsonl).
- No web searches used. No Wikipedia requests (the homepage/newsroom routes gave more per request).

## Source reliability
- Firms' own about pages, team pages, newsroom posts and JSON-LD: used for every record. "About <firm>" press-release
  boilerplate ("Founded in 2024, ...") was the best founded-year source. JSON-LD foundingDate was used when it
  gave a year (Chalk, Mintlify, Ushur, Summize).
- Homepage navigation rarely names products: most product-gap firms link only generic labels (Platform, Solutions,
  use cases, industry pages), and the TASK bars menu/category labels, so most product gaps stay open.

## Records (review.jsonl, 28; checker: 0 issues)
- products (5): Cognite, Unisound, voize, Domyn, Trunk Tools.
- founded (12): Deep Origin 2022, Collaborative Robotics 2022, Crescendo 2024, Chalk 2022, Code Metal 2023,
  ChipAgents 2024, Hayden AI 2019, Forterra 2002, Outmarket AI 2023, Mintlify 2021, Summize 2018, Ushur 2015.
- founders (12): Augment Technologies, Darrow, AIUC, Collaborative Robotics, Giga, Spellbook*, DeepJudge*, Coram AI*,
  Crosby*, Kalepa*, PermitFlow, Slingshot AI* (* = ends "and others": the firm's page names one co-founder only,
  or, for DeepJudge, gives the third founder by first name only).

## For a human
- Darrow: its about page and JSON-LD name two co-founders (Evyatar Ben Artzi, Gila Hayat). Check whether there
  was a third founder.
- AIUC: the homepage names "Rune Kvist & Rajiv Dattani, Co-founders". Check whether there are others.
- PermitFlow: the Series B post names two co-founders (Francis Thumpasery, Samuel Lam). Check whether there are others.
- DeepJudge: the third founder is "Kevin" (COO) on the about page. His surname is not on the firm's pages I read.
- Dropzone AI: its timeline puts its founding under 2022 ("three months after" ChatGPT's beta), so the year is
  ambiguous. Not written.
- Outmarket AI founded 2023 comes from an unnamed leader's bio on outmarket.ai/press ("He co-founded the company in 2023").
- Forterra founded 2002 counts from Robotic Research, its original name (forterra.com/about).
- Ubie and Turing (Japan) have founder names only in Japanese script in their JSON-LD. Not romanised, not written.

## Refusals met (dl/refusals.log; never contact again this wave)
- wayve.ai (403), harrison.ai (403 bot check), meshy.ai (403 bot check), physicalintelligence.company (429),
  megvii.com, manus.im, baichuan-ai.com, liblib.art (bot-check pages), hyper3d.ai (refusal logged by scan).
- Robots denials or no robots answer (not contacted further): cloudwalk.cn, i-tage.com, guiji.cn, lejurobot.com,
  vergegenomics.com, boltz.com, laurel.ai, flappingairplanes.com, freetech.com (no answer), smartmore.com and
  synyi.com (no answer), and several hosts with empty/odd site URLs (Fractile, ASI, Anew Labs, Brahma AI, Casap, Ivo,
  Fragment, Fundamental, General Intuition, Moffett AI, Nevis).
- Never-contact hosts skipped: g42.ai, metax-tech.com, enflame-tech.com, xiaoi.com, joinsilicon.com, insilico.com,
  standard.ai, lovable.dev, ayarlabs.com, devrev.ai, depthfirst.com, fieldai.com, fluidstack.io, gamma.app, hark.com,
  midjourney.com.

## Not reached
- The s4 trademark/JSON-LD product scan finished (dl/ex/m_*.jsonl), but I was told to wrap up before reviewing it. A
  next agent can read it offline without new requests.
- The newsroom/about extracts (dl/ex/n_*.jsonl) were reviewed only through the automated filter (tools/nv.py). Rows the
  filter did not flag were not read by hand.
- Products still missing for most product-gap rows, including Momenta, Wayve (refused), Freetech, Wenge AI, iMotion,
  Synthesia, CiDi, Tier IV, Etched, Oxa, PhysicsX, NestAI, Assort Health, Tennr, Unframe, Pano AI, Neural Concept,
  Encord, Orbital, Resolve AI, Outset, Surge AI, Bland AI, Moonvalley, Neurotechnology, Xelix, Cradle, Vahan,
  Datasaur, Mindee, Sixfold, Vapi, Firecrawl, Reducto. Their homepages link only generic labels.
- Founded still missing: Nebius, Etched, Pano AI, Tutor Intelligence, Definely, Fireworks AI, OpusClip, Xelix,
  Weaviate, Gray Swan AI, Recall.ai, Subtle Medical, Alembic, AttoTude, World Labs, Onyx Security, Goodfire and others.
- Wikipedia scan (rows 44-62 of wave 42's list) not run.
