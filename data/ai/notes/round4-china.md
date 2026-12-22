# China segment, round 4: Epoch screen, discovery and figures

Outputs (this folder):
- `raw.jsonl`: 16 new firms.
- `review.jsonl`: 3 update records.
- `rejected.tsv`: 6 rows.

Evidence logs: `pdf_hits.jsonl` (HKEX extracts), `cninfo_hits.jsonl`, `site_hits.jsonl`, `news_hits.jsonl`, `wiki_hits.jsonl`,
`hk_prefix.jsonl`. Scripts are in `tools/`; `batch1.py` and `batch2.py` build the records. Raw PDFs, PDF text and the HKEX index
JSON were deleted after parsing. Old robots files from the round-3 copy are still in `dl/robots/`; a broad `rm` of them was blocked
by a safety check, so a human can delete that folder. I used about 68 tool calls and 4 of the 6 web searches.

## Task A: Epoch-credited firms (round 3's "not reached" list)

| Firm | HQ | Evidence for HQ | Figures |
|---|---|---|---|
| DP Technology | Beijing | SiliconANGLE 2025-12-24 ("Beijing-based"); GitHub org dptech-corp links www.dp.tech | founded 2018; Series C RMB 800m (~$114m) |
| Wenge AI (Yayi) | Beijing (Haidian) | HKEX 2026 interim report: head office and principal place of business | 571 employees at 2026-06-30; incorporated 2017-03-20; HKEX 01956 since 2026-06-26 |
| HiDream.ai | Beijing (Haidian) | hidreamai.com footer: 北京智象未来科技有限公司 and its address | none |
| SoundAI | Beijing (Haidian) | soundai.com JS bundle: 地址 北京市海淀区海淀西大街70号 | none |
| EFFYIC | Beijing (Shijingshan) | effyic.com footer address | none |
| Lingxin AI (CharacterGLM) | Beijing (Haidian) | lingxinai.com JS bundle: 公司地址 | none |
| OrionStar | Beijing | en.orionstar.com: "Beijing OrionStar technology co., Ltd." | none |
| Xiaoduo AI | Chengdu | xiaoduoai.com: 公司地址 成都市高新区… | none |
| West Lake Xinchen | Hangzhou | Epoch's organisation name 西湖心辰（杭州）科技有限公司 only (site is JS-only) | none |
| Deemos (Rodin, CLAY) | Shanghai | The Yangtzeer 2026-06-23: "The Shanghai-based company" | founded 2020; round of several hundred million yuan |
| RockAI (Yan) | Shanghai | Yanshan Technology's annual report (cninfo, 2026-09-12): 2023年6月成立了上海岩芯数智人工智能科技有限公司(RockAI), a wholly owned subsidiary | founded 2023 |
| PharMolix | Beijing | **Weak:** only the site's Beijing ICP licence (京ICP备2023021827号) | none |
| Nanbeige LLM Lab | Beijing | Hugging Face org page: "LLM research team at BOSS Zhipin". The pin is Kanzhun's Wikipedia HQ (an inference, as round 1 did for divisions) | division, `parent: "Kanzhun"` |

- **Not written** (see rejected.tsv):
  - BioMap: HQ conflict (Beijing vs Palo Alto; it also has a Hong Kong InnoHub).
  - Galixir and DeepLang: their sites gave no answer to robots.txt.
  - BioGeometry: its GitHub org says Canada.
  - Tigerobo: now a GEO marketing service.
  - Shanghai Kuanyu: likely a bilibili unit, not checked.
- **Decisions for a human:**
  - **PharMolix:** its HQ rests only on the ICP licence, so drop it or confirm.
  - **West Lake Xinchen:** its HQ rests on Epoch's legal name.
  - **OrionStar:** this record has `parent: null`. I believe it is a Cheetah Mobile subsidiary, but no fetched page says so. Cheetah Mobile's Wikipedia HQ is Beijing.
  - **RockAI:** `parent` is "Yanshan Technology" (岩山科技, SZSE 002195). Epoch's "Shanghai Stonehill Technology" is probably the same parent under another English name. rockai.net gave no answer, so `website` is null.
  - **DP Technology:** www.dp.tech gave no answer to robots.txt. The website comes from its GitHub org.
  - **Categories:**
    - EFFYIC, Lingxin and West Lake Xinchen train their own general LLMs but sell apps, so they are `applied_ai`.
    - RockAI and Nanbeige are `frontier_lab`, following the round-1 precedent for Langboat and XVERSE.

## Discovery: firms not in known.tsv or the rejected files

| Firm | HQ | Why it qualifies | Source |
|---|---|---|---|
| XtalPi | Shenzhen (Futian), with a Hong Kong place of business | 1,254 employees at 2025-12-31 (1,152 full-time); HKEX 02228 | HKEX 2025 annual report (2026-04-17); Wikipedia (HQ, founded 2015) |
| UISEE Technologies | Beijing (Chaoyang) | 459 full-time employees at 2026-06-30; L4 autonomous driving; HKEX 01511 since 2026-05-20 | HKEX 2026 interim report; uisee.com 总部 address |
| Silicon Intelligence (Guiji) | Nanjing | 99 employees at 2025-12-31; AI digital-human agents | HKEX Application Proof (2026-05-21) |

- **UISEE:** the interim report says staff are also in Hong Kong, Singapore and Qatar. I added Hong Kong and Singapore, but not Qatar, because no city was given.
- **Silicon Intelligence:** its Application Proof's corporate-information table didn't extract cleanly. The HQ rests on the company's legal name, Nanjing Silicon Intelligence Technology Group, and on directors' Nanjing addresses.

## Task B: figures (review.jsonl)

- **MiniMax:**
  - employees 415 → 568 full-time, at 2026-06-30, from the HKEX interim report dated 2026-09-30.
  - Added a listing note: HKEX 00100, prospectus dated 2025-12-31. The record had none.
- **Zhuiyi Technology:** employees 300, from its own about page: 现有员工约300人 ("about 300"). The page is undated (© 2016-2024), so a human may prefer null.
- **Tecorigin:**
  - Its about page confirms the Hangzhou HQ (以杭州总部为核心), which settles the round-1 borderline.
  - It adds Wuxi and Beijing offices.
- **Wikipedia infoboxes:**
  - The employee figures carry no citation, so none were used: DeepSeek 396 (2026), 01.AI 100+, Megvii 2,349 (2019).
  - No infobox exists for Baichuan, Galbot, LiblibAI or Leju.
- **cninfo:** Deep Robotics and Leju are not listed there, so they have no prospectus on cninfo.
- **Not set:**
  - **Funding totals:** none set. No source stated a total for the targets I reached.
  - **Founding years:** none set for Galaxea, Galbot, LimX, Robotera, ShengShu, Infinigence, XVERSE or Zhuiyi. Their homepages and about pages state none, and xverse.cn, limxdynamics.com, robotera.com and modelbest.cn expose no about link.

## Sources and reliability

- **HKEXnews** (robots.txt 404, so no rules):
  - Used: annual and interim reports, global-offering documents, the applicant index JSON (`app_2025/2026`, `appactive`) and the stock prefix search.
  - Reliability: high.
- **cninfo** (404): Yanshan Technology's annual report. High.
- **Firm sites**, the firm's own words:
  - Sites checked: hidreamai.com, soundai.com, effyic.com, xiaoduoai.com, lingxinai.com, uisee.com, en.orionstar.com, hyper3d.ai, pharmolix.com, zhuiyi.ai, tecorigin.com, astribot.com and engineai.com.cn.
  - For SPAs, `tools/jsgrep.py` reads the page's own JS bundles for the footer address.
- **News:** SiliconANGLE, The Yangtzeer, Yicai Global and European Business Magazine (a Media OutReach release). Medium-high.
- **Other sources:**
  - English Wikipedia `/wiki/` pages (XtalPi, Kanzhun, Cheetah Mobile, Mech-Mind, Fourier) and Hugging Face org pages.
  - The GitHub REST API, for org location fields only.
- **Leads only:** search summaries (Dealroom, Baidu Baike, LeadIQ and the like), never used as sources.

## Blocked or skipped

- **No answer to robots.txt:** dp.tech, www.dp.tech, www.deeplang.ai, www.galixir.com, www.rockai.net, www.wenge.com and www.xtalpi.com. I didn't fetch any of them; the filings covered Wenge and XtalPi.
- **Redirecting robots.txt, not followed:** hidream.ai (to hidreamai.com, whose robots I fetched separately), touch.shio.gov.cn (302) and www.ppio.com.
- **robots.txt served as HTML (soft 404, treated as no rules):** biomap.com, xinchenai.com, xiaoice.com, lingxinai.com, langboat.com and xverse.cn.
- **JS-only, with no data even in the bundles:** biomap.com, xiaoice.com, biogeometry.ai and ppio.com.

## Not reached (next round)

- **Xiaoice:** AI-native, Beijing; its site is JS-only and Wikipedia covers only the chatbot.
- **PPIO:** AI cloud; its site is JS-only.
- **Dataocean AI** (海天瑞声, STAR 688787, training data): a cninfo annual report would give headcount.
- **Fourier:** Wikipedia says Shanghai, founded 2015, but it still lacks a total or headcount.
- **Mech-Mind Robotics:**
  - HKEX 09615, listed 2026-08. It makes AI 3D vision for robots, so it is borderline embodied AI.
  - The interim report gives a registered HQ in Xiongan New Area, while Wikipedia says Beijing and Shanghai.
  - The headcount needs the prospectus: `/listedco/listconews/sehk/2026/0824/2026082400017.pdf`.
- **HKEX filers seen in the applicant index, not screened:**
  - Already listed: Geekplus (02590), Haizhi (02706), Mininglamp (02718) and Manycore (00068). All are borderline: warehouse robots, or graph, marketing and design software adding AI.
  - Still applying: DataStory, Shenzhen Zeroth AI, Motovis, Standard Robots, Hai Robotics, Youibot, Rokae, Seer, Excelland and Banma.
- **Embodied AI without a source yet:** Kepler, Spirit AI, Booster Robotics, Noetix, Pudu, Keenon, Neolix and Zelos.
- **AI chips without a source yet:** Sophgo, Houmo AI and Denglin.
