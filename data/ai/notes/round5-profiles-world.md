# Round 5: profiles of the AI companies headquartered outside the US

Output: `review.jsonl`, 117 update records for the 230 targets in `targets.tsv`. Every record's `reason` starts with
"round 5 profile, sources read 2026-12". Sources read 2026-12-06.

| Field | Records |
|---|---|
| `founders` | 84 (none for divisions; partial lists are flagged in `reason`) |
| `products` | 66 |
| `description` rewritten | 10 (Legora, NEURA Robotics, MetaX, Parloa, Oxa, Superb AI, Qodo, DEEPX, LimX Dynamics, Trillion Labs) |
| `notable_models` (only where ours was empty) | 2 (X Square Robot: WALL-B; Decart: Oasis, Lucy) |
| `add_offices` | 34 offices in 18 records |

Office pins:
- Four US street addresses were geocoded with the Census geocoder (`precision: "address"`): Lunit New York, Luminance
  San Francisco, Aidoc New York and DEEPX San Jose.
- Luminance's Dallas address (3090 Nowitzki Way) found no Census match, so it keeps a city pin with the address.
- All other pins use city-centre coordinates. Most come from the existing offices in `data/ai/ai_firms.json`, which
  earlier rounds took from Wikipedia. Eschborn, Best (NL), Geneva, New Delhi and Tallinn came from their English
  Wikipedia pages.

## Method and sources

- **`tools/fetch.py`** (Python run with `-I`, User-Agent `company-globe-research/0.1`).
  - It fetches each host's robots.txt in its own request before any other request to that host. It checks
    ClaudeBot, anthropic-ai, Claude-Web, `*` and our own User-Agent, and checks again on every redirect to a new host.
  - It waits at least 1.1 s between requests to one host.
  - For each firm it read the homepage plus one about page and one contact page found from the homepage links.
  - HTML was parsed in memory and never written to disk. Only short extracts were kept (title, meta description, a
    few paragraphs, and snippets around "founder" and "office").
  - Chinese pages were cut shorter still and printed only as short lines.
- **`tools/pass2.py`**: a second homepage request for product-menu link texts, plus address-like lines from the about
  and contact pages.
- **`tools/founders.py`**: a targeted pass over `/about`, `/about-us`, `/company`, `/team` and `/our-story` for the 97
  non-division firms still without founders. 13 firms gained founders this way.
- **English Wikipedia `/wiki/` pages**: infobox Founders, Products, Website and the lead paragraph.
  - A Wikipedia founder list was used only when the infobox website matched the firm's domain, or the lead clearly
    described the same company.
  - Rejected wrong pages: Krutrim (unicorn list), SmartMore (Hong Kong), Appier (a baseball player), Mujin (an Iranian
    village), Fractile, Firmus, Qdrant, Telexistence, Kyutai (an album), and the city pages linked from our sources
    (Beijing, Chengdu, Hangzhou, Nanjing, Ningbo).
- **Reliability.**
  - Firm sites are high for products, offices and named founders.
  - Wikipedia infoboxes are medium-high.
  - The products menu gives the firm's own names, but some are generic (for example Tandem's "AI scribe" and
    Sarvam's "Voice Agents").

## Blocked, refused or skipped

- **Wikipedia rate limit:** it returned 429 to 39 requests (other agents were hitting it at the same time). They
  were retried at 4 s spacing; 11 then hit and the rest were real 404s.
- **robots.txt 429:** helsing.ai.
  - My script then sent one homepage request, which also got 429. The script now treats a 429 robots.txt as "stay
    away".
  - Helsing data comes from Wikipedia only.
- **403 from the homepage or robots.txt:** wayve.ai, lovable.dev, enflame-tech.com, inceptionai.ai, g42.ai,
  harrison.ai, leonardo.ai and anybotics.com. These were used through Wikipedia where possible.
- **robots.txt 5xx (stayed away):** lighton.ai (500) and tabnine.com (502).
- **No answer:**
  - www.cloudwalk.cn and www.guiji.cn (Silicon Intelligence), even on a retry at low concurrency.
  - www.ubtrobot.com hung, so the process was stopped.
  - 16 hosts first failed with URLError when 16 threads ran at once. All but these two worked on a 3-thread retry.
- **ABEJA:** the homepage loaded, then its company and contact pages returned 429. Not retried.
- **Not fetched by rule:**
  - insilico.com and upstage.ai (barred), so Insilico and Upstage come from Wikipedia only.
  - huggingface.co pages (the Motif and Nanbeige websites).
  - The prior no-answer hosts dp.tech, wenge.com, xtalpi.com, telexistence.com and rockai.net.
- **Other:** no Windows Defender events and no web searches used.

## Borderline cases for a human

- **Trillion Labs:** trillionlabs.co is now titled "Industrial Superintelligence". It presents only Space, an
  industrial-plant AI product (sensor trends, P&IDs and maintenance records in one model, with agents that diagnose
  failures). I rewrote the description, because it is still AI, but the shift away from the Tri LLMs may affect its
  category (`frontier_lab`).
- **Lightricks:** its about page (lightricks.com/about) says LTX, "the AI video model and licensing business, is in
  the process of separating from Lightricks to operate as an independent company" (see ltx.io). Lightricks' LTX-Video
  models and LTX Studio may soon need a record of their own. Our description still credits them to Lightricks.
- **Insilico Medicine:** the Wikipedia lead gives Boston as headquarters; we hold Hong Kong as HQ (SEHK-listed). Not
  changed.
- **AI21 Labs:** the Wikipedia infobox lists a fourth founder, "Maykel Zayton". He is unknown elsewhere, so he was left
  out, which may be vandalism. I recorded Yoav Shoham, Ori Goshen and Amnon Shashua.
- **Biren Technology:** the Wikipedia infobox says "Lingjie Xu and others". It is too vague, so no founders were
  recorded.
- **Partial founder lists:** the source names only some co-founders. Each is flagged in `reason`.
  - UISEE: Wu Gansha
  - Prolific: Phelim Bradley
  - Appier: Chih-Han Yu and Wan-Ling Lee
  - Upstage: Sung Kim (Wikipedia)
  - Momenta: Cao Xudong
  - Infinigence AI: two co-founders
  - Sapient Intelligence: Guan Wang and William Chen
- **Left out, founders' first names only:**
  - Cradle (Eli, Elise, Harmen, Jelle, Stef)
  - FASHN AI (Dan and Aya)
  - Conveo (Hendrik, Dieter)
  - Photoroom (Matt)
  - Sanctuary AI (Suzanne, Olivia)
- **Left out, the page names only some co-founders:** Multiverse Computing, Bioptimus, Basecamp Research, Cosine,
  Adalat AI and HiDream.ai. A human can complete these from the team pages.
- **Romanisation:** the native forms come from the sources. Where a Chinese page gave only the native name, I used
  plain pinyin (Zhou Ming 周明, Zhang Wei 张巍, Xia Lixue 夏立雪, Dai Guohao 戴国浩, Wu Gansha 吴甘沙, Dai Wenyuan
  戴文渊). Turing's own page gives "Yamamoto Issei" in surname-first order, which I kept.
- **Agile Robots offices:** I added the regional HQs (Palo Alto, Beijing, Bengaluru) and offices (Shanghai,
  Chongqing). Production-only sites (Shenzhen) and subsidiaries' sites (idealworks, Franka Robotics, BÄR Automation in
  Gemmingen) were left out.
- **Offices seen but not added:**
  - Appier: history entries such as "Branch office set up in Sydney/Manila/Kuala Lumpur" are not a current list.
  - Darktrace: a long US office list, not compared.
  - Qure.ai: a corporate office at "Prestige Summit", city not in the extract.
  - PolyAI: the office list was cut off after "San F...". Its Toronto address (240 Richmond St W) is not confirmed.
  - UISEE: the Jiashan R&D site.
  - Basecamp Research: "offices and labs in Boston". We hold Cambridge, which may be the same 238 Main Street site.
- **Lunit:** I added New York (224 W 35th St, Suite 500 #922), which looks like a mail-drop address, and Eschborn.
  Lynnwood, WA is listed by the firm; we hold it as Seattle.

## Not reached or nothing new found (113 targets without a record)

- **Divisions** (no founders by rule; nothing sourced to add): Google DeepMind, Samsung Research, ByteDance Seed,
  LG AI Research, China Mobile Jiutian, Huawei Noah's Ark Lab, Inception (G42), inclusionAI, Meituan LongCat, Motif,
  Nanbeige, NAVER Cloud, NC AI, Qwen, Rednote hi lab, RockAI, SB Intuitions, Skywork AI, TeleAI, Tencent Hunyuan, vivo
  AI lab, Xiaomi MiMo, InstaDeep, Sony AI, Isomorphic Labs, Kunlunxin, Graphcore, NAVER LABS, ServiceNow AI Research,
  AIQ, Alibaba DAMO, Apollo Go, ELYZA, Humain, Leonardo.Ai, Sea AI Lab, Toloka and Typhoon.
- **Japanese sites:** PKSHA, Tier IV, Ubie, ABEJA, Lightblue, Stockmark and AI inside (products only). Their pages name
  the CEO (代表取締役) but not the founders.
- **No founders or products in the extracts:** Unisound, Biren, Axera, Wenge AI, XVERSE, PhysicsX, Encord, Moonvalley,
  Photoroom, Tecorigin, WhiteLab Genomics, Spott, FuriosaAI, Qure.ai, SiliconFlow, Flux Auto, Granola, Vahan, Basecamp
  Research, Cradle, Corti, Langdock, Mindee, OpenScale, Gradium, Bria, Cosine, Taalas, Sanctuary AI, Bioptimus, Irregular,
  Kyutai, Megvii, Spellbook, XCENA, Conveo and Galaxea.
- **Chinese sites that loaded only a title or meta line:** Astribot, EFFYIC, Galbot, HiDream.ai, Leju, LiblibAI,
  Lingxin, OrionStar (its about page says Cheetah Mobile founded it in 2016, a company rather than people), PharMolix,
  PixVerse, Robotera, Saltlux, SoundAI, West Lake Xinchen, Xiaoduo AI and Zhuiyi.
- **No website and no matching Wikipedia page:** Ineffable Intelligence, Wonderful, Sereact, Fractile, Noxtua, Olix,
  Dust, Salience Labs, Latent Labs, Inherent and Theker.
- **Short descriptions kept**, because the pages read gave nothing better to cite: Enflame (65 characters; the
  Wikipedia lead only says "technology company headquartered in Shanghai"), ANYbotics (57), Agile Robots (76) and
  Spott (69).

## Files

- `review.jsonl`: the 117 update records.
- `tools/`: the scripts (`fetch.py`, `pass2.py`, `founders.py`, `census.py`, `citycoords.py`, `emit.py`, which
  validates and appends, and `amend.py`, which merges into existing records).
- `work/`: the compact extracts (`sites_all.jsonl`, `pass2.jsonl`, `wiki.jsonl`, `founders.jsonl`), the batch files and
  `city_coords.json`. No raw HTML was kept.
