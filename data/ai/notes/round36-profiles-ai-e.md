# profiles_ai_e, wave 33 (products / founders / founded for AI firms, list B, continuation)

Ran 09:25-09:26 UTC, then 13:12-13:42 UTC after the usage-limit reset (finished about 6 minutes past the 13:36 deadline;
the clock jumped while one call was running).

## Method
- tools/: t.py; add.py, heads.py, wk.py, gp.py from prior-tools/wave31-tools; new fnd.py (founded/founder sentences and
  JSON-LD from a page), about.py (about/product link finder), tn.py / tn2.py / tn3.py (TechNode WordPress REST search
  and slug lookup). Parsed extracts are in dl/heads.jsonl and dl/fnd.jsonl; robots copies deleted.
- 3 web searches used (SiliconFlow, QCraft, Harrison.ai founders). Each answer was confirmed on a page we may use before
  writing it: 36Kr English, TechNode, and Bond University.
- Wikipedia: 25 requests, no 429s. Only zh 知行科技 (iMotion) and zh 鹰瞳科技 (Airdoc) exist; the rest gave 404.

## Sources and reliability
- Firms' own pages (direct statements): qcraft.ai/en/products and /en/about, ai.sony, broccoli.com, luminary.ai/models,
  datacanvas.com/about (timeline).
- TechNode articles (dated news, reliable): SoundAI (2019-12-30), ShengShu (2025-04-23), QCraft (2021-10-12),
  DataCanvas (2026-10-16).
- 36Kr English (SiliconFlow founder story), Bond University (Harrison.ai), zh Wikipedia (iMotion, Airdoc).

## For a human
- Broccoli AI products ("Inbound", "Outbound", "Speed to Lead", "QA & Coaching", "AI Chat & Scheduling") are the
  products menu on broccoli.com but read close to generic feature names (same call as SkillCorner in wave 31).
- Sony AI products: Gran Turismo Sophy (an AI agent) and FHIBE (a fairness benchmark dataset), research projects more
  than products.
- Luminary: checker limits products to 5, so SHIFT-Wing, SHIFT-CCA, SHIFT-Missile, SHIFT-Submarine and SHIFT-Pump were
  left out.
- DataCanvas founders: TechNode names "founder and chairman Fang Lei" and says "the founders were experienced engineers"
  (plural, no count), so only Fang Lei is written, without "and others". A human may want to add co-founders.
- SiliconFlow: profile sites (Dealroom, search answer) also name Pan Yang as co-founder; not confirmed on a usable page,
  so only Yuan Jinhui is written.
- iMotion founder is 宋陽 (Song Yang) from zh Wikipedia; written in pinyin.
- Caixin's SiliconFlow page has an "AI generated, for reference only" summary block; only its article text (established
  August 2023) is cited.

## Blocked / dead ends
- robots.txt denies us: xiaoduoai.com, joinsilicon.com, infinigence-ai.com (infini-ai.com redirects there),
  en.tmtpost.com, smartcompany.com.au.
- Bot-check or 429 (not retried this wave): harrison.ai (403 bot-check), physicalintelligence.company (Vercel 429),
  venturebeat.com (429).
- imotion.ai gave no answer. Most other targets name only "the X platform" or state no founding year on their pages.

## Not reached
- Founded years for Bria, Weaviate, Neurophos, PrismML, Tractian, Monaco, Armadin, Gimlet Labs, Instinct, Deep Genomics,
  Listen Labs, Brain Co., Field AI, Alibaba DAMO Academy, Core42 (own pages state no year; press pages not tried).
- Founders for Gausium, PaXini, LiblibAI, Lingxin AI, PharMolix, West Lake Xinchen, EFFYIC, Xiaoduo AI, Airdoc,
  Joinsilicon, Brain Co., Field AI.
- Products for Physical Intelligence, Infinigence AI, Harrison.ai, Gatik, Field AI, Xiaoduo AI, Joinsilicon, iMotion,
  and the platform-only firms in rejected.tsv.
- Rows without a website (AIM, Anew Labs, Brahma AI, Casap, Humble Robotics, Ivo, Moffett AI, Nevis, Prometheus,
  Fractile, Simile) not tried.

## Counts
- review.jsonl: 12 records. products 4 (QCraft, Sony AI, Broccoli AI, Luminary); founders 6 (iMotion, SoundAI,
  SiliconFlow, QCraft, Harrison.ai, DataCanvas); founded 4 (Airdoc 2015, DataCanvas 2013, SoundAI 2016, ShengShu 2023).
  QCraft has two records (products, then founders). Checker: 0 issues.
- rejected.tsv: 45 rows plus header.
