# products_home (wave 15): named products from the firms' own homepages

Ran 10:47 to 10:56 UTC. No web searches, no barred or blocking sites, no sub-agents.

## Results
- `review_ai.jsonl`: 41 records. `review_semi.jsonl`: 17. `review_tech.jsonl`: 6. That is 64 records for 63 firms; Axera is in both the AI and semi lists, so it has a record in each. The checker reports 0 issues on all three files.
- `rejected.tsv`: the other 804 target names, each with a reason. Reasons: homepage names fewer than two products or only generic categories (509); wave-14 home.jsonl text was generic or blocked, so not fetched again (80); no website in our data (66); refused or unreachable (58: 403, 429, 202, timeouts); robots.txt bars us or did not answer (49); navigation is script-rendered with no readable links (33); barred (6); Hugging Face org page instead of an own site (2); not reached (1).

## Method
1. `work/h15.py` and `work/h15b.py`/`h15c.py`/`h15d.py` (copies that differ only in output file) fetched each target homepage once through `tools/t.py`. t.py is robots-aware and also checks the host after redirects. The scripts kept anchor texts of up to 40 characters, minus common nav words, plus the title and h1-h3 text. Pages were parsed in memory and not saved. Only the extracted link text is kept, in `work/h15*.jsonl`.
   - Rows fetched: all AI targets with an own website (362), all tech targets not in wave 14's home.jsonl (60), and semi targets not in home.jsonl (311).
2. I picked products by hand from those link lists. `work/b15.py` checks that every product string appears in the saved link text for that firm (spaces, TM and R marks ignored) before it appends a record. The cited URL is the final homepage URL, read 2026-12-18.
3. `work/pp.py` read one products page for 20 firms whose homepages were thin. It yielded Etron (from its homepage) and SiTime (from https://www.sitime.com/products; the reason field says "products page").

## Borderline, for a human
- **Names in Chinese or Korean script, written as the site gives them:**
  - Iluvatar CoreX: 天垓系列 (Tiangai), 彤央系列 (Tongyang), 智铠100 (Zhikai)
  - Langboat: 孟子大模型 (Mengzi), 澜舟智搭, 澜舟智库, 澜舟智会
  - Axera: 爱芯通元混合精度NPU, 爱芯智眸AI-ISP
  - Cambricon: 思元370/270/220系列 (MLU)
  - Zhuiyi, DataCanvas (九章智算云 plus its "factory" products), Hello Inc. (哈啰骑行 etc.), DP Technology (玻尔·科学空间 = Bohrium), EFFYIC, Denglin (KS系列), Wrtn (뤼튼, 크랙, 캬라푸, 뤼튼 AX)
  - Romanise these if wanted.
- **Model numbers rather than lines:**
  - Realtek: ALC5576, RTS5490, RTL9335 are the chips featured on its homepage, not its main families.
  - ASR Microelectronics: ASR1901, ASR1903, ASR8861, ASR7801.
  - JT Corp: JTS-61X0, JTS-8700.
  - Galbot: G1, S1, ET1.
  - Mythic: M1.
- **Modules or features of one platform rather than standalone products:** Profound, Brain Co., Runlayer (MCP Gateway), WitnessAI, Corti (Symphony, Corti Console), Giga (Envoy, Scout), PhaseV, Sublime Security, Gimlet Labs ("Gimlet cloud" and "kforge", in the site's lowercase), GoCardless (Success+ and Protect+ are add-ons), Hippocratic AI (Polaris 6.0 is a model version).
- **Open-source projects:** RadixArk lists SGLang and Miles. Both are open-source projects that RadixArk builds and backs.
- **Forterra:** defence autonomy products (AutoDrive, OASIS, Terralink, Vektor, Vertex). These are names only; nothing was pinned.
- **Neurophos:** wave 14 already wrote T100 OPU and T100 Rack for it in semi. This record is for its AI entry.
- **SiTime:** "Super-TCXO" is a SiTime oscillator family named in its product menu.
- **Firms with only one named product were left out**, because the task asks for 2 to 5. Examples: LG AI Research (EXAONE), Moonvalley (Marey), Stability AI (Stable Audio), Essential AI (Rnj-1), Radical Numerics (Omnii-1), Suki (Suki OS), Coco Robotics (Coco 2), K Health (PatientGPT), Nearfield Instruments (QUADRA). A products page might give more.

## Refused or barred (not retried)
- **403:** Wayve, Lovable, Enflame, Inception (G42), Lam Research, UMC, Hitachi High-Tech, Toshiba Electronic Devices, Hua Hong, Huatian, Konfoong, Revolut, Delivery Hero, Flink, Allegro, Coolblue, iFood, Getir, Clio, Gamma, Harrison.ai, Horizon3.ai, and others (see `rejected.tsv`).
- **429:** Fluidstack, Physical Intelligence.
- **robots.txt bars us or did not answer:**
  - AI: Flapping Airplanes, Unisound, Freetech, Xiao-i, Wenge, CloudWalk, Joinsilicon, Infinigence (redirect host), Town, Unconventional AI, Silicon Intelligence, Telexistence, Verge Genomics, Lexroom, Tabnine (502).
  - Semi: Diodes, MACOM, Wingtech (redirect), Jiejie, United Nova, Union Semiconductor, Hana Micron, Yuanjie.
  - Tech: KE Holdings (redirect to bj.ke.com).

## Not reached
- One semi target. Nothing in the 80 wave-14 home.jsonl firms was re-read beyond what wave 14 saved.
- The products-page pass was small (20 firms). A next round could follow each thin homepage's product link.
