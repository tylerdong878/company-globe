# China segment, round 3: figures, HQ checks and discovery

Outputs:
- `review.jsonl`: 24 update records.
- `raw.jsonl`: 7 new firms.
- `rejected.tsv`: 50 rows.

Evidence logs: `pdf_hits.jsonl` (HKEX extracts), `cninfo_hits.jsonl`, `site_hits.jsonl`, `news_hits.jsonl`,
`wiki_hits.jsonl` and `hk_prefix.jsonl`. Scripts are in `tools/`. Raw downloads were deleted after parsing.

I used about 75 tool calls and 7 of the 8 web searches.

## Task A: figures

| Firm | Set | Source (date) |
|---|---|---|
| Cambricon | employees 1,107 | 2025 A-share annual report, cninfo (2026-03-12) |
| Moore Threads | employees 1,274 | 2025 annual report, cninfo (2026-04-26) |
| MetaX | employees 925 | 2025 annual report, cninfo (2026-03-26) |
| CloudWalk | employees 327 | 2025 annual report, cninfo (2026-04-22). The staff table covers parent and main subsidiaries only. The figure is far below earlier years, so worth a human glance. |
| iFlytek | employees 16,818 | 2025 annual report, cninfo (2026-04-28). 19,254 staff were paid during the year. |
| Enflame | employees 838 | STAR preliminary prospectus 招股意向书 (2026-08-24); IPO 2026-09 |
| Unitree | employees 516 | STAR prospectus 招股说明书 (2026-08-13), at end-2025 |
| Momenta | employees 1,393 | HKEX 2026 interim report, at 2026-06-30. Listed on HKEX (06880) after a prospectus dated 2026-06-29. |
| SiliconFlow | employees 100, founded 2023 | HKEX Application Proof (2026-06-30). Incorporated 2023-08-29. |
| Langboat | founded 2021 | langboat.com/about: 成立于2021年6月 |
| Insilico Medicine | employees 317 | 2025 annual report on HKEX: "employees and consultants", all full-time |

- **Listing notes:** `funding_note` now records the listing for 13 HKEX-listed targets and 7 A-share targets, so
  `funding_usd_bn` stays null for them. Pony.ai and WeRide are also on Nasdaq.
- **The A-share fix:** pdftotext does read these PDFs. Round 2's regexes failed because the text uses CJK
  compatibility and Kangxi-radical code points (⼯ for 工, ⼈ for 人).
  - `unicodedata.normalize('NFKC')` before matching fixes it (`tools/cninfo2.py`, `tools/cnnums.py`).
  - For Moore Threads, CloudWalk and iFlytek, the staff table's labels and numbers come out in separate runs. I read the
    numbers in order and checked them against the table's own totals: parent + subsidiaries = total, and the
    function and education breakdowns sum to the same total.
- **Pre-IPO filings:** the HKEX application-proof index is a bulk JSON source worth reusing:
  `www1.hkexnews.hk/ncms/json/eds/appactive_app_sehk_e.json` and `app_<year>_sehk_e.json`. Among our targets, only
  SiliconFlow has filed. The proof lists each round's consideration but no total, so I set no funding.
- **Not found:** none of the other targets appear in HKEX's stock list or applicant index:
  - Galbot, AgiBot, Kunlunxin, Moonshot, StepFun, Baichuan, Megvii, Zhuiyi, DeepRoute, Robotera, LimX, EngineAI,
    Astribot, Infinigence, LiblibAI, PixVerse, ShengShu, Tecorigin, XVERSE and ModelBest.
  - Confidential filings don't show there. 36Kr says AgiBot has started a Hong Kong listing process.

### HQ questions
- **Mobvoi → Nanjing.**
  - The 2025 annual report's Corporate Information gives "Headquarters and principal place of business in China:
    Level 23, Building 3, No. 6 Xingzhi Road, Economic and Technology Development Zone, Nanjing".
  - Beijing (Haidian) is its registered office in China, so it stays as a non-HQ office.
  - The annual report gives its Hong Kong place of business as Dah Sing Financial Centre, Wan Chai. Our existing HK
    office is in Kwun Tong (from mobvoi.com), so the human should decide which to keep.
- **Insilico Medicine → Hong Kong (proposed in review.jsonl; please confirm).**
  - The prospectus (2025-12-18) lists "Global Presence": Abu Dhabi, Boston (1000 Massachusetts Ave, Cambridge MA),
    Hong Kong Science Park and Shanghai. It names no headquarters.
  - The only principal place of business given is Hong Kong. The firm is HKEX-listed (03696), and 202 of 317 staff
    are in China.
  - I added Hong Kong, Shanghai and Abu Dhabi offices and kept Cambridge.
  - The prospectus does not list New York. If the record still has a New York office, a human may want to drop it.

### Not set
- **Founding years:** none set for Tecorigin, XVERSE, Zhuiyi, LimX, Robotera, Galbot, Infinigence or ShengShu.
  - Their homepages state no founding year, and none has an English Wikipedia page.
  - galbot.com still doesn't answer for robots.txt.
  - infini-ai.com's robots.txt answered with a 301, which I didn't follow.
- **Division founding years:** none set. seed.bytedance.com, inclusion-ai.org and mimo.xiaomi.com state no founding
  year, and the Qwen and Hunyuan sites are JS-only.
- **Private firms' totals:** none set. Chinese funding reports give round sizes, or totals in RMB only.

## Task B: discovery (7 new firms)

| Firm | HQ | Founded | Why it qualifies | Sources |
|---|---|---|---|---|
| X Square Robot | Shenzhen | 2023 | Caixin headline: Alibaba Cloud led a $140m round | Wikipedia; Caixin 2026-02-26 |
| Galaxea AI | Beijing | – | Total "nearly 3 billion yuan" (Caixin 2026-02-12), then a RMB 2bn round (2026-04) | Caixin; The AI Insider (2026-04-04), which says "Beijing-based" |
| Leju Robotics | Shenzhen | 2016 | Raised more than USD 200m (KrASIA headline); ChiNext IPO accepted 2026-05-19 | 36Kr Europe 2026-11-27 |
| Deep Robotics | Hangzhou | 2017 | Series C of US$70m (SCMP, 2025-12); STAR IPO accepted 2026-05-18 | Its own about page; Wikipedia |
| VAST (Tripo AI) | Beijing | 2023 | ~$446m Series B/B+ | WOWTALE 2026-09-02, which says "Beijing-based" |
| SmartMore | Hong Kong | 2019 | 528 FTE (firm-stated) | HKEX Application Proof 2026-03-16: "headquarters and principal place of business in Hong Kong", Science Park |
| Axera | Ningbo | – | 635 FTE | HKEX-listed (00600); 2025 annual report gives Ningbo as principal place of business in the PRC. Not in round 1's list, which named Axera as a candidate. |

- **Pins:** all offices are city-centre pins from English Wikipedia: Ningbo and Nanjing fetched this round, the other
  cities reused from round 1's records.
- **Confidence:** `medium` for all seven.
- **Conflicts to check:**
  - X Square: China Economic Review's URL slug says "Beijing-based", but Wikipedia says Shenzhen.
  - Galaxea: a tracker says Suzhou, but the news reports say Beijing.

### Rejected (see rejected.tsv)
- **Sand AI, Fourier and QCraft:** still no solid funding total, headcount or Epoch credit.
- **Epoch screen, covered elsewhere:** 19 of the `epoch_unscreened.tsv` organisations are already covered through an
  existing record or division (Alibaba → Qwen/DAMO, ByteDance → Seed, and so on). NetEase points to round 2's Fuxi
  rejection.
- **Epoch screen, left out:**
  - 23 single-model regional firms. Most are CAC-registered domain LLMs from IT/software vendors with no evidence of
    an AI-native core product.
  - APUS (Qilin Hesheng), Xinhua Zhiyun, Rhegen and Syngentech.
  - Shiyin Intelligent, merged with EFFYIC.
- **Decision for a human:**
  - Criterion 1 literally admits any Epoch-credited firm, so these rejections rest on the "AI-native" test.
  - Some reasons come from general knowledge, not a fetched page: APUS is a mobile-app company, Xinhua Zhiyun is tied
    to Xinhua, Rhegen and Syngentech are biotechs.

## Not reached (likely in scope; next round)
- **Epoch-credited, AI-native, HQ not yet sourced:**
  - DP Technology (5 models)
  - BioMap Research (`in_notable` yes)
  - HiDream (4)
  - Yayi/Wenge (5)
  - West Lake Xinchen (3)
  - EFFYIC (3; includes Shiyin)
  - SoundAI (2)
  - Deemos (Rodin/CLAY)
  - BioGeometry, PharMolix, Galixir
  - Rock AI (Yan), Beijing OrionStar, DeepLang AI, Tigerobo, Beijing Lingxin (CharacterGLM)
  - Chengdu Xiaoduo
  - Shanghai Kuanyu (Index-1.9B; possibly a bilibili unit)
  - None has an English Wikipedia page.
- **Candidate divisions:** Nanbeige LLM Lab (Kanzhun).
- **Other HKEX applicants worth a look**, from the applicant index:
  - Banma Intelligence, AutoAI (Nanjing) and Joinsilicon (AP 2026-03)
  - Robot makers: Standard Robots, Hai Robotics, Youibot, Rokae, Mech-Mind, Excelland
- **Fourier:** a solid total or headcount would admit it.

## Sources and reliability
- **HKEXnews** (robots.txt 404): prospectuses, application proofs and annual/interim reports. High reliability.
- **cninfo** (robots.txt 404): A-share annual reports and STAR prospectuses. High reliability.
- **Caixin Global, SCMP, 36Kr Europe, KrASIA and WOWTALE** (robots allow): medium-high.
  - Caixin's article bodies are mostly paywalled, so I used ledes and headlines.
  - 36Kr Europe's robots.txt redirects to a 404 page, which counts as no rules.
- **English Wikipedia** `/wiki/` pages: founding years and HQs for X Square and Deep Robotics, and the Ningbo and
  Nanjing pins.
- **Search snippets and trackers** (Tracxn, NewMarketPitch, Dealroom and others) were used only as leads, never as
  sources.

## Blocked or skipped
- **No answer to robots.txt, so not fetched:** szse.cn (Leju's ChiNext prospectus is there), kcb.sse.com.cn,
  galbot.com, x2robot.com, vastai3d.com, sand.ai and implicator.ai.
- **Redirecting robots.txt, not followed:**
  - static.sse.com.cn (302): Deep Robotics' STAR prospectus would give its headcount.
  - infini-ai.com (301).
- **insilico.com:** not touched.
