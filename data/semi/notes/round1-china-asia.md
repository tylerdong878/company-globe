# china_asia: semiconductors round 1 notes

80 records in `raw.jsonl` (62 built this round, 18 converted from our AI dataset), 53 candidates in `rejected.tsv`.
`check_raw.py`: 0 issues. No web searches used (quota left for others). Pages read 2026-12-13.

## Sources and reliability

- **English Wikipedia company pages** (about 70 read through `t.get`, one request per 1.2 s; robots allowed `/wiki/`).
  Infobox fields (founded, founders, HQ, dated headcount, listing codes, owners) and first lead paragraph. Good for
  listed Chinese firms (most headcounts are 2023 figures). Weak points: HiSilicon's founding year is marked "citation
  needed" (left null); YMTC's headcount is "~8,000 (2023)" and Loongson's "More than 400 (estimate)" (left null);
  Rockchip "700+ (2017)" and ViTrox "1,039+" left null; SilTerra "1500" has no date (left null).
- **Chinese Wikipedia** (zh) for Naura's HQ address, JCET's lead, Silan's and NSIG's addresses, CR Micro's founder
  (陈正宇), VeriSilicon, T-Head, Unigroup Guoxin. Many zh titles returned 404 (see rejected.tsv). Only short
  extracts were printed.
- **Wikipedia "List of semiconductor fabrication plants"**: fab cities for SMIC, Hua Hong, Nexchip, CR Micro, Sanan
  IC, YMTC/XMC, CXMT, JHICC, Silanna, SilTerra; sole source for CanSemi and GTA Semiconductor (low confidence).
- **Firms' own sites** (robots checked): smics.com contact page, jcetglobal.com (overview, worldwide locations),
  naura.com, 3peak.com, utacgroup.com, inari-amertron.com, unisemgroup.com, vitrox.com, tataelectronics.com,
  kaynessemicon.com, morsemicro.com, silanna.com, brainchip.com, silicon-box.com, mindgrovetech.in, netrasemi.com,
  mpind.my. Addresses copied from these.
- **AI dataset** (`data/ai/ai_firms.json`, read-only): the 18 `ai_hardware` firms with China, Hong Kong or Singapore
  HQs copied with their own sources, offices and facts; category set to `fabless`, tag `ai_accelerator` added.
- **Pins**: all city centres from each city's English Wikipedia page (`precision: "city"`), street addresses kept in
  `address`. No geocoder used (HK ALS not needed: the only HK pins are city-level).

## Blocked or failed

- robots.txt disallows us: moschip.com, silterra.com. No robots answer (stayed away): aem.com.sg, spel.com,
  phytium.com.cn. HTTP 403: tfme.com, ht-tech.com, huahonggrace.com, siliconangle.com REST (403 this round).
  verisilicon.com/en 404; primarius-tech.com/en and solomon-systech.com served empty pages.
- Kolar (Tata's assembly and test site) has no coordinates on its Wikipedia page: kept in Tata's description, not
  pinned.

## Borderline calls for a human

- **Notability not documented in a fetched source** (kept, confidence medium/low): SMEE, UNISOC, Zhaoxin, SiCarrier,
  Bitmain, Fujian Jinhua (JHICC), XMC, Silicon Box (widely reported funding, but no source read), UTAC, SilTerra
  (headcount undated), Silanna, Advanced Micro Foundry, CanSemi, GTA Semiconductor, Kaynes Semicon (criterion 4 as
  Kaynes Technology's unit; the parent link is inferred from the name and board page, not stated outright).
- **Category calls**: Sanan Optoelectronics as `idm` (largest line is LED wafers and chips; also runs Sanan IC
  compound-semiconductor fabs); Wingtech as `idm` (Wikipedia: "semiconductor and communications product integration";
  Nexperia's control dispute not checked; confidence low); Innoscience as `idm` with no GaN tag (lead gives no
  product); BrainChip as `fabless` (sells Akida chips and licenses IP); VeriSilicon as `eda_ip` (zh lead: IC design
  services); Tata Electronics as `foundry_osat` criterion-4 unit, though EMS is a large part of the company.
- **HQ calls**: Unigroup Guoxin's HQ is Tangshan per en Wikipedia; zh Wikipedia gives a Beijing (Haidian) address,
  added as a second office. Tata Electronics' HQ is the first corporate office its contact page lists (Mumbai);
  Bengaluru is a second corporate office. Silanna: Brisbane head office; Silanna Semiconductor HQ in San Diego.
  BrainChip: Sydney is the registered office (and Wikipedia's HQ); operations in Laguna Hills, Toulouse, Hyderabad.
  ASMPT: Singapore HQ, listed in Hong Kong.
- **Overlaps with other agents**: OmniVision Group (Shanghai) owns OmniVision Technologies (Santa Clara), which the US
  agent may list; Silergy is Taiwan-listed but Hangzhou-HQ; JCET owns STATS ChipPAC (Singapore, Korea); XMC is a YMTC
  subsidiary; Kulicke & Soffa left out (HQ unconfirmed).
- **Funding notes**: Morse Micro's funding note copies its leadership page ("raised 200M in funding"; currency not
  stated). JCET's listing year (2003) is from its milestones page; the ticker was not on the pages read. CXMT's
  listing (SSE 688825) is from Wikipedia's infobox only.
- `native_name` for 3PEAK (思瑞浦), CanSemi (粤芯半导体) and GTA (积塔半导体) is not from a fetched page.

## Not reached

TCL Zhonghuan, Jiangsu Changjing, StarPower, Primarius, Phytium, Fudan Micro, BYD Semiconductor, Yangjie, SICC,
ASR, Novosense, Gowin, Anlogic, Sophgo, Canaan, GalaxyCore, SmartSens, Awinic, Shanghai Belling, Huada, MPI (HQ),
Kulicke & Soffa (HQ), MosChip, AEM, SPEL, L&T Semiconductor, CG Semi, Hana Micro, Globetronics, UMS, plus office
lists for Tongfu, Huatian, Hua Hong beyond the fab list. Next round: zh Wikipedia with exact article titles,
cninfo/HKEXnews annual reports for headcounts and sites, and TechNode REST for funding.
