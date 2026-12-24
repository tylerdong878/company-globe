# profiles_ai_h, wave 37 (products / founders / founded, AI list B, continuation)

Started 10:11 UTC, usage-limit pause, resumed 12:03 UTC; told to wrap up about 12:20 UTC. Deadline 14:05 UTC.

## Method and sources
- New this wave: the firms' job boards from data/ai/careers/careers.jsonl (tools/jb.py: Ashby, Greenhouse and Lever
  APIs, every posting scanned for founding-year and founder phrases; 120 firms with a missing year or founders,
  about 75 boards read). Gave 3 founded years (Lightning AI, WisdomAI, Horizon3.ai). Extracts in dl/jb.jsonl.
- New: the firms' own /llms.txt files (tools/llms.py, 158 sites; about 70 answered with a real file). Best new route
  for products and some founded/founder facts (Armadin, Resemble AI, Traversal, HappyRobot, DeepInfra, Robotera,
  Hume AI, Nooks). /llms-full.txt (tools/llmsfull.py) added nothing. Raw files deleted; extracts in dl/llms.jsonl.
- Sitemap product scan (smap3.py, 49 sites) plus hd.py: Neolix (Xolra 3, Xolra 6) and Nooks (Node page).
- Greenhouse board intros (boards-api .../boards/<slug>) are empty for these firms.
- en Wikipedia: 20 titles, 19 x 404 (Gausium, Minieye, Airdoc, PixVerse, ShengShu_Technology, Cohere_Health,
  Normal_Computing, Reliable_Robotics, Nixtla, Genesis_AI, Astribot, Robotera, Modal_Labs, Neurophos, Listen_Labs,
  Field_AI, Pano_AI, Suki_AI, Xiaoduo_AI); Gatik exists (founders and year already stored). No 429s.
- No web searches used.

## For a human
- Resemble AI: resemble.ai/llms.txt says "Founded in 2019 by Zohaib Ahmed (CEO) and Saqib Muhammad"; we store
  founded 2018. Founders written, year not changed.
- Encord: encord.com/llms.txt says "Founded 2021 (Cord Technologies Inc.)"; we store 2019. Not changed.
- Founded years from job postings (Lightning AI 2019, WisdomAI 2023, Horizon3.ai 2019) are the firms' own boilerplate
  on boards linked from their careers pages. Earlier waves rejected Lightning AI because lightning.ai/about says
  "Founded in 2023 and backed by the Navigation Fund" (that sentence seemed to be about something else); the
  postings say "Lightning AI is the company behind PyTorch Lightning. Founded in 2019".
- Products judged borderline: HappyRobot (Prisma, Surface: named parts of its platform), DeepInfra (DeepCluster,
  Hosted Agents, Sandboxes, DeepInfra Chat from its Core Products list), Nooks (Node plus AI Dialer, AI Sequencing,
  AI Coaching, which are fairly generic), Hume AI (Audio Decision API, Expression Measurement, Human Feedback API,
  Speech Data; the llms.txt no longer lists EVI or Octave), Robotera (L7, Q5, M7, XHAND 1, written without the
  Chinese brand prefix), Neolix (its /products/h12 page is titled "Xolra 20", so it was left out).
- Listen Labs' about page footer reads "Listen Labs from Salesforce": it may now be owned by Salesforce (not checked).

## Blocked / dead ends
- No new robots bans met. .md twins exist only for some sites (monaco.com/company.md, nousresearch.com/hermes.md);
  hume.ai, normalcomputing.com, zyphra.com, kai.security, cartesia.ai, bria.ai /about.md all 404.

## Outcome
- review.jsonl: 12 records. founded 4 (Lightning AI 2019, WisdomAI 2023, Horizon3.ai 2019, Armadin 2025); founders 1
  (Resemble AI); products 7 (Traversal, HappyRobot, DeepInfra, Robotera, Hume AI, Neolix, Nooks).
- rejected.tsv: 32 rows plus header.

## Not reached
- tools/lnk.py (llms-linked about/news pages scanned for founder and year phrases, 30 firms) was started but its
  output was not read before wrap-up; extracts land in dl/lnk.jsonl for the next agent.
- HKEXnews English filings for Minieye and Airdoc founders (Latin-script names); Japanese firms' founders (AI inside,
  KARAKURI, Stockmark: their English pages 404 or give no names).
- Founded years still missing: Modal, Cartesia, Weaviate, Bria, Neurophos, Listen Labs, Monaco, Gimlet Labs, Instinct,
  Field AI, Pano AI, Krea, Zyphra, Nixtla, Magic, Hume AI, Periodic Labs, Xaira, Suki, Brain Co., Core42, Galbot, Kai,
  Gambit Security, Regard, GMI Cloud and the rest of missall.tsv's Y column.
- Founders still missing: Nous Research, Krea, Zyphra, Nixtla, Magic, Hume AI, Genesis AI, Normal Computing, Cohere
  Health, Reliable Robotics, OpenRouter, Galbot, GenRobot AI, Astribot, Robotera, XCENA, Acrab, and the Chinese,
  Japanese and Korean firms named in prior notes.
- Products: most remaining firms show only generic module names; not tried this wave: Fourier, Megvii (no sitemap),
  Zoox (187 sitemap URLs, no product pages), PhysicsX, Sesame.
