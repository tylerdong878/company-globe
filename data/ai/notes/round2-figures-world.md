# figures_world: headcount, funding and founding year for non-US AI companies (round 2)

Output: `review.jsonl`, with 57 update records for 57 of the 182 targets:
- `employees`: 41
- `founded`: 23
- `funding_usd_bn`: 5 (plus 1 `funding_note` without a figure)
- `parent`: 1

Every record cites its URLs and the date of its source. No new companies, so there is no `raw.jsonl`. Raw downloads
were deleted after parsing. Parsed extracts are kept as evidence: `wiki_parsed.jsonl`, `wiki_intl.jsonl`,
`te_extract.jsonl`, `hkex.jsonl`, `ch.jsonl` and `ch_docs.jsonl`.

## Sources used, and how reliable they are

- **HKEXnews 2025 annual reports** (no robots.txt): the best source. They give headcount at 2025-12-31 for 13 listed
  firms: SenseTime, MiniMax, Z.ai, Horizon, Black Sesame, 4Paradigm, Unisound, Biren, Iluvatar, Mobvoi, UBTech, Pony.ai
  and WeRide. Found via `prefix.do` and `titleSearchServlet.do` (annual-report category), then read with pdftotext.
  Script: `scripts/hkex.py`.
- **English Wikipedia** (`/wiki/` only): 88 pages, parsed for infobox rows and their footnotes. I used only figures
  whose infobox cell cites a dated source, and I record that source's URL. I skipped:
  - figures citing barred sites: TechCrunch for Pony.ai, Reuters for G42
  - figures citing weak sources: a RivalSense range for Aleph Alpha, YouTube for Unitree, a 2019 brochure for SenseTime
  - uncited figures: MiniMax, Moonshot, Z.ai, Multiverse 480, Nebius 1,371, H Company 90, Lightricks 600,
    Owkin 250, Cambricon 980, Haptik 196, ANYbotics 150, Megvii, Mobileye 3,900, NEURA 1,100+, Nscale ~1,000,
    Qodo 100, Rebellions 224, 01.AI, Baichuan
- **tech.eu** (ClaudeBot allowed). Its post sitemaps (`/sitemap/posts/1-19.xml`, 18.7k URLs) were matched against
  target slugs, and 61 articles were fetched for "total / employs / founded" sentences. Reliable, and dated. I didn't
  use `/search/` or `/feed/`, which the `*` rules bar.
- **UK Companies House** (no robots.txt; PDFs come from S3, which has no robots.txt either):
  - Incorporation dates were used for `founded` only where the entity is clearly the company itself.
  - Average staff numbers come from the iXBRL XHTML version of small and medium companies' accounts.
  - Large groups file image-only PDFs, and there's no OCR here, so these had no readable headcount: DeepMind,
    Graphcore, InstaDeep, Isomorphic, Luminance, PolyAI, Stability AI, Darktrace and Synthesia.
  - Register headcounts cover the UK entity's financial year and can be 1–2 years old: Salience (2023), CuspAI
    (FY to 2025-03).
- **Company sites:**
  - deepl.com: schema.org `numberOfEmployees` 900, founded 2017.
  - cohere.com/about: "nearly $1 billion" raised in Series A–D.
  - preferred.jp and sbintuitions.co.jp: founding dates only, which we already had.
- **Korean Wikipedia:** founding dates for FuriosaAI, DEEPX, Konan Technology and Saltlux. Japanese and Chinese
  Wikipedia added nothing usable, because their headcounts are mostly uncited.
- **Other news:**
  - FinSMEs gave Black Forest Labs' total ("over $450M").
  - 36Kr Europe gave Moonshot's headcount ("about 300", 2026-06-29).
- **Web searches:** 10 used. Most results were aggregators (Tracxn, Clay, Seedtable and the like), which I didn't use
  as sources.

## Blocked or not usable
- **upstage.ai:** its robots.txt has `User-agent: ClaudeBot / Disallow: /`. I didn't fetch it.
- **gtai.de:** the Black Forest Labs article redirected to a Radware bot check (validate.perfdrive.com). I didn't
  follow it or try again.
- **cninfo.com.cn** (no robots.txt):
  - The 2025 annual reports for Cambricon, Moore Threads, MetaX, CloudWalk and iFlytek downloaded, but pdftotext
    couldn't read the Chinese headcount table (CJK font data is missing).
  - Enflame and Unitree had no 2025 annual report in the query.
  - Script: `scripts/cninfo.py`.
- **Search filters:** the search tool refused domain filters for economictimes, livemint, moneycontrol,
  thehindubusinessline, techcircle, indianexpress and thehindu, so Sarvam AI got nothing.
- **Companies House name matches I didn't use:** GRANOLA BASE LTD (2026), COSINE ALPHA LIMITED (2026), INHERENT BEAUTY
  LIMITED, NSCALE PLC (a 2025 holding company), CONVEO.AI UK LTD (a 2025 UK subsidiary), and TESSL LTD (2020, filing
  micro accounts, which may not be the AI company).

## Decisions for a human
- **Aleph Alpha:** The Decoder (2026-04-24) reports that Cohere agreed to take over Aleph Alpha, pending approval by
  Aleph Alpha shareholders and regulators. Search results date a definitive agreement to 2026-09-16. Consider
  `parent: "Cohere"` once closing is confirmed. Not set.
- **DeepSeek:** Wikipedia's infobox gives 396 (2026), citing Revelio Labs. That is a workforce-analytics estimate, not
  a company statement. Not set.
- **Sakana AI:** Wikipedia's 20 (Bloomberg, 2024-09) is badly out of date. Search snippets put the 2026 headcount at
  about 150–200, but only from aggregators. Not set.
- **Tier IV:** Japanese Wikipedia cites a JPX new-listing document (jpx.co.jp/listing/stocks/new/..., 2026-06). If it
  has listed on the TSE, `funding_usd_bn` should stay null. Not checked.
- **Noxtua:** I set `parent: "C.H.Beck"`, from tech.eu's headline that C.H.Beck takes a majority stake (2026-09-23).
  The same article lists six locations (Berlin, Paris, Stockholm, Zagreb, Munich, Freiburg).
- **PolyAI:** funding 0.152 is the sum of two figures in one tech.eu article ($86m Series D plus "$66m previously
  raised"). Drop it if sums aren't acceptable.
- **Headcounts with caveats:**
  - Agile Robots' 2,000 counts R&D staff only.
  - Mobvoi's 150 covers Mainland China and Hong Kong only.
  - Z.ai's 1,094 is "permanent employees during the reporting period".
  - WeRide's 3,661 excludes 140 interns.
  - DeepL's 900 may predate the 250 job cuts tech.eu reported on 2026-05-08.
- **Founding-year conflicts, not set:**
  - InstaDeep: the UK company was incorporated 2015-10-08, but the firm began in Tunis earlier.
  - Olix: OLIX LIMITED was incorporated 2025-09-02, but tech.eu (2026-08) says the round came "two years after it
    was founded".
- **Funding totals seen only on aggregators, not used:**
  - Mistral: $4–7.5bn across trackers, after the €3bn Series D of 2026-09-08 (tech.eu).
  - AI21: $336m–$636m.
  - Stability AI: "$232m since June 2024, incl. convertibles" (Gigazine search snippet, not opened). Its $76m Series
    B was announced 2026-08-25.
- **Multiverse Computing:** tech.eu (2026-07-27) says total funding "will be around $800m" once the current round
  completes. It wasn't stated as raised, so it isn't set.

## Not reached (still missing)
- **Division founding years:**
  - Chinese labs: ByteDance Seed, Baidu ERNIE, Huawei Noah's Ark, inclusionAI, Meituan LongCat, Qwen, Skywork, Tencent
    Hunyuan, Xiaomi MiMo, Kling, Apollo Go
  - Korea: LG AI Research, NAVER Cloud, Samsung Research, Motif
  - Japan: Sony AI, ELYZA
  - Elsewhere: Inception, Sea AI Lab, Typhoon, Core42, ServiceNow AI Research
- **Chinese private firms' headcount and funding:** Baichuan, StepFun, ModelBest, 01.AI, Langboat, XVERSE, Zhuiyi,
  Galbot, Robotera, LimX, Astribot, EngineAI, AgiBot, ShengShu, SiliconFlow, Infinigence, PixVerse, LiblibAI,
  Tecorigin, Megvii, Momenta, DeepRoute.
- **Chinese A-share headcounts:** Cambricon, Moore Threads, MetaX, Enflame, Unitree, CloudWalk, iFlytek. This needs
  a PDF tool with CJK support, or cninfo's HTML.
- **Korea:** Upstage (robots bar), Rebellions and FuriosaAI headcount, and Saltlux and Konan headcount.
- **Japan:** PFN and Sakana headcount, and funding totals for Sakana, PFN, Stockmark, Lightblue, Turing and Ubie.
- **India:** Sarvam total funding, Haptik, Adalat, Vahan, Flux Auto.
- **Canada:** Cohere total, Waabi, Deep Genomics, Sanctuary, Ideogram, Moonvalley, Coveo (listed), Taalas.
- **Israel:** AI21 (headcount and total), Aidoc, Hailo, Lightricks, Qodo, Tabnine, Wonderful, Mobileye.
- **Gulf:** G42, Humain, Core42, Inception.
- **Australia:** Harrison.ai, Heidi, Leonardo.Ai.
- **Europe:** Mistral total funding, Helsing and Wayve totals, Isomorphic headcount, Granola, Tessl, Inherent, Olix,
  Conveo and Model ML founding years, and Weaviate, Qdrant, Nscale, NEURA and Prolific totals.
