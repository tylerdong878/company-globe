# Round 6: second profile pass, AI companies headquartered outside the US

Output: `review.jsonl`, 64 update records for the 198 targets in `targets.tsv`. Every `reason` starts with
"round 6 profile, sources read 2026-12"; sources were read 2026-12-06 and 2026-12-07.

| Field | Records |
|---|---|
| `founders` | 55: 36 full lists, 19 partial lists ending "and others" (each partial is explained in `reason`) |
| `products` | 11: Sereact, AI21 Labs, Graphcore, Upstage, LightOn, Qure.ai, Aidoc, Langdock, Saltlux, Unitree Robotics, Qdrant |
| `description`, `notable_models` | none changed |

Checks before finishing: every line parses, every `name` is in `known.tsv`, every record has http sources, no
mojibake, and no notes or hype words in `founders`/`products`. No divisions got founders (the emitter refuses them).

## Method and sources (reliability)

All fetching was scripted (`tools/`), Python run with `-I`, User-Agent `company-globe-research/0.1`, robots.txt
fetched and checked in code (ClaudeBot, anthropic-ai, Claude-Web, `*`, our UA) before any other request to a host,
>= 1.2 s between requests per host. No raw HTML was written; PDFs were deleted right after `pdftotext` (NFKC applied).

- **Wikipedia /wiki/ pages, six languages** (`tools/wiki6.py`, `work/wiki6.jsonl`): en pages from round 5 plus their
  zh/ja/ko/de/fr interlanguage links, and hand-picked native titles (摩尔线程, 壁仞科技, 旷视科技, 루닛, 퓨리오사AI,
  솔트룩스, PKSHA Technology, ティアフォー ...). Same-company check: infobox website or the lead. Medium-high.
  Wikipedia answered 429 several times; the script backed off. Wrong same-name pages again: Mujin (village), Inception
  (film studio), Skywork AI -> Kunlun Tech/Opera, Samsung Research -> Samsung Group. Not used.
- **HKEX prospectuses** (`tools/hk.py`, `tools/pdfgrab.py`, `work/hk_*.jsonl`): Unisound (09678), Biren (06082), Axera
  (00600) and Wenge AI (01956) directors' sections gave founders. High. Chinese characters did not extract
  (pdftotext lacks Adobe-CNS1/GB1 data), so these founders have no native form unless Wikipedia supplied it. Product
  snippets from the Momenta (06880), Iluvatar CoreX (09903) and UISEE (01511) prospectuses were generic, so not used.
- **Coverage, WordPress REST search** (`tools/cov6.py`, `work/cov6.jsonl`): FinSMEs (all 103 queries answered) and
  BetaKit were good. SiliconANGLE returned 429 to 76 of 178 queries, even on a retry at 8 s spacing. tech.eu has no
  WP REST (404), so its post sitemaps were used instead (`tools/techeu.py`: 21 sitemaps, 18,723 post URLs, articles
  matched by slug). FinSMEs and tech.eu are medium-high for founder lists (often photo captions or "Founded by" lines).
- **Firms' own deeper pages** chosen from their sitemaps (`tools/found6.py`, `tools/prod6.py`) and common
  about/team paths (`tools/found7.py`), plus a few single pages (`tools/peek.py`). High for named founders and products.

## Decisions a human may want to check

- **Single founder from one source:** Lunit (Baek Seung-uk 백승욱) and FuriosaAI (Baek Jun-ho 백준호) come from Korean
  Wikipedia infoboxes that list one founder each; the romanisations are mine (Revised Romanization) and these people
  may use other English spellings. Also single-founder: Axera (prospectus "our founder"), Fractile, Latent Labs,
  Recraft, Tessl, Ineffable Intelligence, Olix, Bria, Verda, VAST (Simon Song), Krutrim, PKSHA, Tier IV.
- **Moore Threads:** English Wikipedia adds "co-founded by Zhang Yubo"; the Chinese article names only 张建中.
- **Biren:** Chinese Wikipedia "张文，徐凌杰等人" (and others); the prospectus calls Zhang Wen "the founder of the Group".
- **Romanisation:** Chinese pinyin is mine where sources gave only characters (Megvii, Zhuiyi, Biren). Japanese names
  are written given name first (Katsuya Uenoyama, Yoshinori Abe); Galaxea's are surname first, as our other Chinese names.
- **Partial lists ("and others")** rest on a "co-founder" title or a stated founder count (Multiverse "one of four
  cofounders", Spott "three founders", Cradle five first names). A human can complete them from team pages.
- **ShengShu Technology:** FinSMEs (2026-02-05) says "Founded by Jun Zhu"; not recorded because other founders may exist.
- **Saltlux products:** the Studio names are my transliterations of the Korean (톡봇 스튜디오 -> Talkbot Studio).
- **Mujin:** FinSMEs (2025-12-02) says "Co-founded by Ross Diankov and Issei Takino"; the founder's usual name is
  Rosen Diankov, so I left Mujin out rather than copy a likely typo.
- **Lightblue:** its team page says 代表取締役 園田亜斗夢 founded it in 2018, but I had no source for the romanisation.

## Blocked, refused or skipped

- Not retried, per round 5: wayve.ai, lovable.dev, enflame-tech.com, inceptionai.ai, g42.ai, harrison.ai, leonardo.ai,
  anybotics.com (403), lighton.ai and tabnine.com (robots 5xx), cloudwalk.cn, guiji.cn, ubtrobot.com, abejainc.com,
  dp.tech, wenge.com, xtalpi.com, telexistence.com, rockai.net, helsing.ai; barred insilico.com and upstage.ai.
- SiliconANGLE rate limit (429) as above. No Windows Defender events. Web searches used: 0.

## Not reached or nothing found

- **Founders still missing (48):** SmartMore, ModelBest, Trillion Labs, XVERSE, Luminance, Superb AI, Mujin, ABEJA,
  AI inside, Tecorigin, Spellbook, Firmus, Qure.ai, SiliconFlow, Silicon Intelligence, Flux Auto, Vahan, Adalat AI,
  Harrison.ai, OpenScale, Lightblue, XCENA, Inherent, Astribot, Deemos, DP Technology, EFFYIC, G42, Galbot, HiDream.ai,
  Irregular, KARAKURI, Konan Technology, Kyutai, Leju Robotics, LiblibAI, Lingxin AI, OrionStar, PharMolix, PixVerse,
  rinna, Robotera, Saltlux, ShengShu Technology, SoundAI, Stockmark, West Lake Xinchen, Xiaoduo AI. Many Chinese sites
  have no sitemap and no founder names on their about pages; Japanese pages name the 代表取締役, not founders.
- **Products:** about 140 targets still lack them, including all divisions. Prospectus and Wikipedia product fields
  were mostly generic ("SaaS", "Deep learning software", "圖形處理器"); Google DeepMind's infobox lists model families.
- Partial founders seen but not used: Qure.ai (Prashant Warier "CEO and Founder"), Vahan (Madhav Krishna, "Founder"
  and "Co-founder" in the same article).

## Files

- `review.jsonl`: the 64 update records.
- `tools/`: `fetchlib.py` (round 5's fetcher), `wiki6.py`, `cov6.py`, `hk.py`, `pdfgrab.py`, `prod6.py`, `found6.py`,
  `found7.py`, `techeu.py`, `peek.py`, `emit.py` (validates and merges), viewers.
- `work/`: compact extracts (`wiki6.jsonl`, `cov6.jsonl`, `techeu.jsonl`, `prod6.jsonl`, `found6.jsonl`,
  `found7.jsonl`, `hk_*.jsonl`) and the batch specs `spec/b1-b9.json`. No raw downloads remain.
