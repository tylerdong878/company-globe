# China segment: notes (AI round 1)

Output: `raw.jsonl` (57 firms, 130 offices), `rejected.tsv` (44 rows). Work used about 56 tool calls and all 10 web
searches. The run stalled once mid-way and resumed from the saved `dl/` files.

## What was checked and how

- **Seeds:** all 130 rows of `targets.tsv` were triaged:
  - 38 map to a record (several seeds merge, e.g. Huawei with Noah's Ark Lab, ModelBest with Mianbi, XVERSE with
    Shenzhen Yuanxiang, iFlytek with iFLYTEK Research).
  - 38 are rejected (see `rejected.tsv`).
  - 54 were not reached (listed below).
- **Discovered firms (not seeded), 23 in total:**
  - AI chips: Cambricon, Biren, Enflame, MetaX, Iluvatar CoreX, Kunlunxin, Black Sesame, Horizon Robotics.
  - Autonomous driving: Pony.ai, WeRide, Momenta, DeepRoute.ai, Apollo Go.
  - Embodied AI: Unitree, AgiBot, Galbot, UBTech, EngineAI, LimX, Astribot, Robotera.
  - Apps and infrastructure: SiliconFlow, LiblibAI.
- **Method:**
  1. Fetched robots.txt for every host in its own step first, using `tools/robots.sh` and `tools/robocheck.py`, which
     test ClaudeBot, anthropic-ai, Claude-Web and `*`.
  2. Parsed English Wikipedia infoboxes and ledes (`tools/wiki.py`, `/wiki/` pages only).
  3. Pulled address lines and city mentions from official homepages and contact/about pages (`tools/site.py`,
     `tools/near.py`). Only short extracts were printed, and raw HTML was deleted after parsing.
- **Coordinates:**
  - City centres come from each city's English Wikipedia page (the `geo` span), rounded to 4 dp, with
    `precision: "city"` and the street address kept in `address`.
  - Two US addresses went through the Census geocoder at address precision: Pony.ai in Fremont and Black Sesame in
    San Jose. Insilico's Cambridge MA address got no match and stays at city precision.
- **Record builder:** `tools/build.py` plus `tools/batch1-3.py`. Each batch appended to `raw.jsonl`.

## Sources and reliability

| Source | Used for | Reliability |
|---|---|---|
| Official sites (contact/about pages) | Office addresses: MetaX, Horizon, Black Sesame, Unisound, 4Paradigm, Momenta, Unitree, SenseTime, Kunlunxin, Tecorigin, Pony.ai, LimX, SiliconFlow, Langboat, Moonshot, Zhuiyi, iFlytek; Seed job locations | High; the firm's own words |
| English Wikipedia infoboxes and ledes | HQ city, founding year, listing codes, native names, descriptions | Medium-high; tertiary, and recent listings (e.g. MiniMax "SEHK: 100") are worth a spot check |
| Epoch AI (`epoch.ai/data/ai-models`, via `targets.tsv`) | Notability criterion 1, `notable_models` | High |
| News found through search: Caixin Global, CNBC, PR Newswire, TechNode, NBD, xuhui.gov.cn | Funding rounds behind notability criterion 3 | Medium-high |
| Aggregators: Caproasia, Embodied Global, Humanoids Daily, Dealroom | Funding for PixVerse, LiblibAI, EngineAI, LimX, Astribot, Robotera | Medium; the search summaries themselves flagged conflicting figures |

## Field conventions applied

- **`employees`:** `null` everywhere. The only counts found were Wikipedia figures, which are not firm or register
  statements. They do support notability criterion 2:
  - DeepSeek 396 (2026), Z.ai 800+ (2024), MiniMax 415 (2025), Moonshot 300 (2026), 01.AI 100+ (2023), Baichuan 170
    (2023)
  - SenseTime 3,000 (2019), Unitree 500 (2025), Cambricon 980 (2024), Pony.ai 1,300 (2024), Horizon 2,078 (2024)
  - 4Paradigm 1,801 (2023), Megvii 2,349 (2019), Black Sesame 973 (2024), UBTech 2,013 (2023)
- **`funding_usd_bn`:** `null` everywhere, because no source states a total in USD. Round details are in
  `funding_note` with the source and date.
- **Divisions** (11, tagged `division`, with `parent` set):
  - The unit's own pages rarely name an office. The pin is then the parent's HQ city from Wikipedia: Qwen in
    Hangzhou, Tencent Hunyuan in Shenzhen, Baidu ERNIE, Kling, LongCat and MiMo in Beijing, Noah's Ark Lab in
    Shenzhen, inclusionAI in Hangzhou, Apollo Go in Beijing, and Skywork in Beijing (Kunlun Tech's address).
  - This is an inference. Confidence is `medium` for all of these except ByteDance Seed, whose career pages list
    Beijing, Shanghai, Shenzhen, San Jose and Seattle.
- **`native_name`:** filled only where a fetched page or Wikipedia showed it; `null` otherwise (e.g. ShengShu,
  PixVerse, Seed, Kling).

## Blocked or unusable

- **insilico.com:** its robots.txt disallows ClaudeBot, anthropic-ai and Claude-Web, so it was not fetched. The
  record uses Wikipedia only.
- **enflame-tech.com:** robots.txt returned 403, so the site was treated as refusing and skipped. The record uses
  Wikipedia only.
- **Connection failures:** z.ai, galbot.com, galbot.cn, galbot.com.cn, cloudwalk.com, cloudwalk.cn, dp.tech,
  hidream.ai, shengshu-ai.com, aisphere.tech, careers.kimi.com, butterfly-effect.dev, manycore.com.
- **Wrong domains:** www.shengshu.com redirects to an unrelated domain (genspi.com), infinigence.com is a US firm,
  and vast.ai is a US GPU marketplace. None of them were used.
- **JS-only pages** that gave no office data: stepfun.com, baichuan-ai.com, qwen.ai, hunyuan.tencent.com, biomap.com,
  megvii.com, fftai.com, deeproute.ai, longcat.ai, galaxea-ai.com, weride.ai/contact, noahlab.com.hk, ubtrobot.com
  (country picker only).
- **Redirects:** www.minimaxi.com went to www.minimax.cn, and www.klingai.com went to kling.ai. Both homepages were
  fetched through the redirect before the new host's robots.txt had been checked. Both were checked right after and
  allow us.
- **Hurun Global Unicorn Index 2026:** the hurun.net article was fetched, but its company tables did not render, so
  the list was not mined.

## Borderline cases for a human

- **Insilico Medicine:** seeded as Hong Kong, but Wikipedia gives its HQ as 1000 Massachusetts Ave, Cambridge MA, with
  facilities in Hong Kong Science Park and New York. It is recorded here (`hq_country` United States); dedupe it
  against the US segments.
- **DeepSeek:** `parent: "High-Flyer"` (Wikipedia owner), which is in the quant dataset.
- **Huawei Noah's Ark Lab:** its site is .com.hk, so the lab may be Hong Kong-based. The pin uses Huawei's Shenzhen
  HQ.
- **Skywork AI:** the operating entity may be Singapore-based. The record uses Kunlun Tech's Beijing address.
- **Mobvoi:** the Wikipedia infobox says the HQ is Nanjing, but the lede says Beijing. Beijing was used, and the Hong
  Kong (Kwun Tong) office comes from mobvoi.com.
- **Momenta:** Wikipedia gives a dual HQ in Beijing and Suzhou. Beijing is marked HQ.
- **Tecorigin:** the HQ is set to Hangzhou from the site's legal name, 太初（杭州）. The company is often described
  as Wuxi-based.
- **Inferred office presence:**
  - Iluvatar's Beijing, Nanjing and Xi'an offices come from "subsidiary founded" entries on its timeline.
  - Cambricon's Shanghai office comes from a Shanghai subsidiary named on its site.
- **Categories:**
  - SenseTime and iFlytek are marked `frontier_lab` for SenseNova and Spark, although both started as vision or
    speech companies.
  - 4Paradigm is `applied_ai`, but it could also be `ai_infra`.
  - Apollo Go is included as a Baidu division under criterion 4.
- **Left out for unverified notability:**
  - Fourier and Deep Robotics: Wikipedia gives HQs in Shanghai and Hangzhou.
  - QCraft: its offices in Beijing, Suzhou, Shanghai, Jinhua and Munich are on qcraft.ai.
  - One funding search would settle all three.
- **Rejected as borderline:** T-Head and Hygon (CPU-led chip makers), 360, JD.com and Transwarp.
- **Partial addresses:**
  - Unisound's Nanning address is missing its leading "广西壮族自治区", and its Deyang address is truncated.
  - Pony.ai's Guangzhou HQ street address was cut off, so it is `null`.
  - Black Sesame's Singapore address is kept in Chinese as the site gives it.
- **Model naming:** Tencent Hunyuan now appears as "Tencent Hy" (Wikipedia, Epoch).

## Not reached

- **Seeds (54):**
  - Large-company AI units that are candidate divisions: China Telecom (TeleAI), China Mobile (Jiutian), China
    Unicom, vivo AI lab, NetEase (Fuxi), Rednote (hi lab), WeChat AI, Nanbeige LLM Lab (Kanzhun) and Alibaba DAMO
    Academy.
  - Epoch-credited firms whose sites failed or were JS-only, so no HQ was sourced: DP Technology, BioMap Research,
    HiDream, Deemos Technology (Hyper3D Rodin), BioGeometry, PharMolix and Galixir.
  - Small Epoch-only firms: Yayi (Wenge), West Lake Xinchen, EFFYIC, SoundAI, Qilin Hesheng (APUS), Shanghai Qiji
    Zhifeng, Guangzhou Lingju, Troy IT, Shanghai Lingyi, Chengdu Tasi, Suzhou Jueqing, Wuxi Sixiang, Shanghai
    Shuheng, Shanghai Xingzhi, Xinhua Zhiyun, Rhegen, Jiangsu Huizhi, Beijing Zhijing Yunchuang, Shanghai Kuanyu,
    Zhuhai Wujiefangzhou, Shanghai Digivio, Xiaoyu (Yunnan), Beijing Lituo Feiyuan, Chengdu Xiaoduo, Zhejiang Lianxin,
    Zhixin Shuchuang, Weitu AI, Zhuoshi, Syngentech, Shuchi, Rock AI / Stonehill, Beijing OrionStar, Shiyin, Zhujian,
    DeepLang AI, Tigerobo, Beijing Lingxin and JancsiTech.
- **Discovery candidates:**
  - Embodied AI: Leju Robotics, Galaxea, Kepler, X Square Robot, X-Humanoid (Beijing Humanoid Robotics hub, USD 100m
    round per Caixin 2026-02).
  - Chips: Axera.
  - 3D and video models: VAST (Tripo), Sand AI.
  - Infrastructure: PPIO, Dataocean AI.
  - Apps: a fuller AI-native app list (Hurun or 36Kr rankings).
  - More offices for frontier labs, e.g. DeepSeek, StepFun or MiniMax Beijing offices, which would need prospectus
    or careers pages.
