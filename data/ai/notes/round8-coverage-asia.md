# Round 8, cov_asia: notes

All pages read 2026-12-07. Budget used: about 58 tool calls and 1 web search (quant item only).

Outputs (this folder):
- `raw.jsonl`: 14 new firms, full SCHEMA.md records. All `confidence: "medium"`. Offices are city-centre pins
  (coordinates reused from `data/ai/ai_firms.json`; Tianjin, Tongxiang and Liuzhou from their en Wikipedia pages,
  listed in `dl/pin_sources.tsv`), with street addresses in `address` where a source gave one.
- `raw-evidence.tsv`: per firm, the notability criterion met, the quote, its date and the source type.
- `rejected.tsv`: candidates checked and left out or held, with reasons.
- `quant_rejected.tsv`: the small quant item.
- `tools/`: `t.py` (robots-aware fetcher, copied from round 7), `hk1.py` (HKEX applicant index), `hk2.py` (stock
  document lists), `hkpdf.py` / `hkgrep.py` (PDF extraction; raw PDFs deleted after parsing), `wb.py` (Wikipedia
  infoboxes with citations), `sitescan.py` / `grepurl.py` (firm sites, short extracts only), `wpsearch.py`,
  `tndisc.py`, `tnbody.py` (TechNode WordPress REST), `build.py` with `recs_a/b/c.py` (records).

## Sources and reliability

- **HKEXnews** (robots.txt 404, no rules): applicant index, stock document lists, prospectuses for CiDi (2025-12-11),
  Nuobikan (2025-12-15), OneRobotics (2025-12-18), Deepexi (2025-10-20) and Denglin (2026-10-30), interim reports for
  CiDi and Deepexi (2026), Freetech's Application Proof (2026-05-26). High.
  - The lapsed applicants (Motovis, Intellifusion, Haimacloud, Artificial Intelligent Interconnection, Zeroth AI,
    Terminus) have their documents removed from HKEXnews (links are `#`), so they could not be opened.
- **TechNode WordPress REST API** (robots.txt allows; one request per 1.2 s): new this round and the most useful
  source for China. Name searches for the round-7 leads, then funding-headline discovery (`embodied AI`, `humanoid`,
  `AI chip`, `GPU`, `large model`, etc., posts since 2024-01) screened against known.tsv and rejected_before.tsv.
  Medium-high: it often cites 36Kr, LatePost or Bloomberg; I note "reported" rounds in funding_note as reported.
- **Pandaily**: no WordPress REST (404). **KrASIA**: robots.txt disallows the REST path, not used. SCMP, Caixin Global
  and Yicai Global robots.txt allow (SCMP and Yicai with Crawl-delay 10) but were not needed.
- **Firm sites** (robots checked in code): zyt.com, fftai.com, noetixrobotics.com, linkerbot.cn, paxini.com,
  sophgo.com, cidi.ai, freetech.com, deepexi.com, keenon.com, ai2robotics.com and others listed in rejected.tsv.
  kargobot.ai and houmo.ai gave no answer to robots.txt and were not fetched.
- **Wikipedia `/wiki/`** en, zh, ko, ja: Zhuoyu (en, zh), Fourier (en, zh), Selectstar, StradVision, Socra AI (ko).
  Most other candidates have no page.
- **FinSMEs**: local `finsmes_posts.jsonl` had nothing for the leads. The back-scan (`../fin/dl/finsmes_back.jsonl`)
  finished (`done`): 12,608 posts, 2024-01 to 2025-08. `filt.py` gives 2 Asia rows (ROSHI is not a funding round;
  EdgeCortix was added in round 7). A broader local pass (Asian location + AI term, any amount) found 106 posts; all
  were known, already rejected, or single rounds under $30M (listed in rejected.tsv as a group).

## Decisions for a human

- **rejected_before.tsv rows now superseded:** Fourier (TechNode 2026-11-04: Series E of nearly RMB 800M, January
  2025) and Pragmatik Labs (TechNode 2026-11-20: "several hundred million dollars" in August 2026). Drop their old
  rejected rows at merge.
- **Scope calls, included:** Deepexi (enterprise large-model platform with a data-platform heritage; listed under
  HKEX Chapter 18C), Freetech and Zhuoyu (ADAS suppliers, filed `embodied_ai` like iMotion and Minieye), PaXini
  (tactile sensors and humanoids, which TechNode calls embodied AI), Pragmatik Labs (filed `applied_ai` because the
  sources say it builds agents; re-file as `frontier_lab` if it releases its own models).
- **Scope calls, left out:** Nuobikan (rail and power-grid inspection solutions) and OneRobotics (home robot
  appliances). Both have 200+ staff, so only scope keeps them out.
- **HQ calls:**
  - Freetech: its registered office is in Wuzhen, Tongxiang (proof), but its contact page lists Hangzhou first with
    the main 0571 number. HQ set to Hangzhou; Tongxiang and Shanghai are offices.
  - PaXini: HQ Shenzhen from its legal name 帕西尼感知科技（深圳）有限公司 and the "中国·深圳" footer; the site lists
    Beijing first among five offices.
  - Noetix: Beijing from the legal name on its site. Hello Robotaxi: Shanghai from its legal name, Shanghai Zufu
    Intelligent.
  - Denglin: the prospectus says R&D centres in "Suzhou (headquarters), Shanghai, Beijing, Hangzhou, and Chengdu".
  - CiDi, Deepexi and Denglin also give a Hong Kong "principal place of business" (company-secretary addresses);
    not added as offices.
- **Figures:**
  - RMB totals (Zhuoyu "more than RMB 2.5 billion", PaXini RMB 3.5 billion) are in funding_note only;
    `funding_usd_bn` stays null because the totals are not stated in USD.
  - Zhuoyu: `founded` 2022 is the independent company (en and zh Wikipedia); the description notes its 2016 start
    as DJI's automotive unit. `parent` is DJI ("controlled by DJI", TechNode 2024-12-12).
  - CiDi founders: the prospectus calls Li Zexiang "our founder" and Ma Wei "our co-founder" and refers to
    "co-founders" in its directors section, which I did not read; there may be more.
  - Fourier founders: Gu Jie (TechNode, zh Wikipedia 顾捷) and Zen Koh (en Wikipedia, which also gives "Alex Gu",
    probably Gu Jie's English name).
  - Employees: CiDi 484 (2026-06-30), Freetech 712 (2025-12-31), Deepexi 363 full-time (2025-06-30), Denglin 278
    full-time (latest practicable date in the 2026-10-30 prospectus).

## Not reached / leads for next round

- HQ city missing but clearly notable: TARS ($242M total), KargoBot, Didi Autonomous Driving (RMB 2bn), XPeng's
  robotics unit ($900M+), PHYMI, PsiBot, PokeBot, Yimu Tech, Xilect, Sunrise (SenseTime chip spinout). Their own
  sites or Chinese Wikipedia may settle the HQ.
- Headcount or funding missing: Linkerbot, AI² Robotics, Sophgo, AISpeech, Keenon, VUNO, E2E Networks, Infervision,
  Riiid (now Socra AI), StradVision, Selectstar, Mobilint, Lightwheel, Sharpa.
- Intellifusion: STAR-listed, so a cninfo annual report would give headcount.
- TechNode discovery used 9 queries; more queries (for example "Series B", "angel round", "IPO") would find more.
