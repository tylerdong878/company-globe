# Round 7, cov_asia: notes

I read every page on 2026-12-07. The run stalled once in a service outage and was resumed, and the coordinator then
cut the budget, so coverage is partial (see "Not reached").

Outputs (this folder):

- `raw.jsonl`: new firms as full SCHEMA.md records (count in the final reply). All are `confidence: "medium"`
  (one good source each) and all offices are city-centre pins.
- `raw-evidence.tsv`: per firm, the notability criterion met, the quote, its date and the source type. It is kept
  out of the records so they keep the schema's key set.
- `rejected.tsv`: candidates checked and left out, or held, with reasons.
- `tools/`:
  - `t.py`: robots-checked, rate-limited fetch helpers.
  - `fscan.py`, `ffilter.py` and `fsearch.py`: the FinSMEs REST scan, its filter and per-name search.
  - `hkidx.py`, `hkstock.py`, `hkpdf.py` and `hksect.py`: the HKEX index, stock documents, PDF extraction and
    single-section reads.
  - `wbatch.py`: Wikipedia infoboxes.
  - `screen.py`: name screen against known.tsv and rejected_before.tsv.
  - `build.py`, with `recs*.py`: the records.
- `dl/` keeps only parsed extracts: FinSMEs titles and excerpts, PDF extract lines and city pins. Raw PDFs and API
  dumps were deleted.

Budget: about 60 tool calls, no web searches.

## Sources and reliability

- **FinSMEs WordPress REST API** (robots.txt allows `*`, with `Crawl-delay: 10`, which I honoured: one request
  every 10 s).
  - Category scan: every 2024+ post in the 14 Asian country categories, 1,089 posts. 308 matched AI terms.
  - Per-name searches for about 45 names. A first pass stopped at "Zelos" in the outage; a second pass covered 25
    more names.
  - Reliability: medium-high. The posts paraphrase press releases, and cities and amounts are as stated.
  - FinSMEs gives a total only when it says so ("brought the total amount to"). Only Acrab, Pudu and CADDi have a
    `funding_usd_bn`; the others carry single rounds in `funding_note`.
- **HKEXnews** (robots.txt 404, so no rules).
  - Applicant index JSONs (`appactive`, `app_2024/2025/2026`), 1,687 entries.
  - Stock prefix and title search.
  - 2026 interim reports and Application Proofs, read with `pdftotext` and NFKC normalisation.
  - "Corporate Information" single-section PDFs from the multi-file proofs, for DataCanvas and Tage iDriver.
  - Reliability: high.
- **Wikipedia `/wiki/`**:
  - Infoboxes for Manus (developer Butterfly Effect Pte. Ltd., website), Dobot, Rainbow Robotics, Fractal and Squirrel
    AI.
  - The unicorn list, which is stale (2021-era) and gave no leads.
  - 32 other candidate titles had no English page (404).
- **City pins:** reused the city-centre coordinates already in `data/ai/ai_firms.json`, which earlier rounds took
  from English Wikipedia. I wrote nothing to the repo.

## Blocked or skipped

- Nothing was blocked by robots.txt this round. I fetched no firm websites: the budget went to the bulk sources.
- No Windows Defender events.

## Decisions for a human

- **Manus:**
  - FinSMEs reported "Meta Platforms Acquires Manus" (2026-01-05) and later "Manus Closes Over USD500M Funding
    Round", co-led by Boyu and IDG with Tencent (2026-10-09). The later post implies Manus is independent again, so
    `parent` is null.
  - It was in rejected_before.tsv only as a segment routing ("belongs to the apac_americas segment"), not a scope
    decision.
  - Please confirm its status.
- **Old rejections now settled** by FinSMEs rounds:
  - QCraft: $100M Series D, 2026-03-23.
  - Wrtn: $72.4m, 2026-08-28.
  - Drop their rows in the earlier rejected files at merge.
- **HQ calls:**
  - QCraft: FinSMEs says "Hong Kong-based". Earlier rounds saw qcraft.ai list Beijing, Suzhou, Shanghai, Jinhua and
    Munich, and those offices are not added here.
  - D-Robotics: FinSMEs says Hong Kong.
  - CADDi: FinSMEs says "Chicago, IL- and Tokyo, Japan-based". I put the HQ in Tokyo, with Chicago as an office.
  - Tage iDriver: its head office is in Hefei, Anhui, though it is often called a Beijing firm.
- **Scope calls (included):**
  - Pudu Robotics and Gausium: service and cleaning robots. FinSMEs ties Pudu's round to embodied AI. Compare the
    Geekplus rejection.
  - iMotion: ADAS solutions and products, filed `embodied_ai`.
  - Joinsilicon: AI-ASIC customisation, a design-service model, filed `ai_hardware`.
  - Synyi: healthcare AI with a data-platform heritage.
  - CADDi: an AI data platform for manufacturers.
  - Acrab: "agentic AI compute infrastructure" with its own silicon, filed `ai_hardware`.
- **Scope calls (left out; see rejected.tsv):** Dobot and Rainbow Robotics (cobots), Kingsware (RPA lineage),
  DataStory (marketing analytics), Extreme Vision (AI solutions and services), Fractal Analytics (analytics services),
  and the surgical-robot makers Cornerstone and Ronovo.
- **Founders:** I listed only people the source calls founders. "Led by CEO" (Simplexity's Peng Jia, QCraft's James
  Yu, CADDi's Yushiro Kato) was not counted.
- **Websites:** set only where a fetched source names one (Manus, Minieye, iMotion). The other websites stay null.

## Not reached (leads for next round)

- **HOLD, likely in scope:**
  - CiDi: HKEX 03881, 484 employees, Changsha. It needs a business sentence from its 2025-12-11 prospectus.
  - Nuobikan: HKEX 02635, 208 FTE, Chengdu.
  - OneRobotics: HKEX 06600, 727 employees, Shenzhen.
- **HKEX applicants not opened:** Motovis (ADAS, 2025 proof lapsed), Intellifusion (2026 proof lapsed; STAR-listed),
  Haimacloud, Artificial Intelligent Interconnection, Shenzhen Zeroth AI, Terminus, Deepexi and Freetech.
- **No source found yet** (FinSMEs had nothing; try 36Kr Europe, KrASIA, SCMP or Caixin next):
  - China embodied AI and autonomy: Kepler, Booster, Noetix, Zelos, KargoBot, Zhuoyu, AI² Robotics, TARS, Dexmal,
    Linkerbot and PaXini.
  - Chips and speech: Sophgo, Houmo, AISpeech, Intellifusion and Lightwheel.
  - Korea and Japan: Mobilint, HyperAccel, Selectstar and newmo.
  - Singapore: Sharpa and ADVANCE.AI.
- **Old rounds only (2022 or earlier):** Rapyuta, StradVision, Infervision, Riiid, Keenon and Fourier.
- **Other leads:** VUNO (HOLD from round 5) and E2E Networks (Indian GPU cloud; no Wikipedia page).
- **Mathpresso:** added. FinSMEs' "Founded in 2025" is a typo, so `founded` is null and a human may fill it in.
- **The rest of FinSMEs:** the category scan only catches posts that FinSMEs tags with an Asian country, and
  amounts in RMB inside the excerpt were not parsed from titles.
