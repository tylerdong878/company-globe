# profiles_semi_i, wave 34 - notes

Started 05:14 UTC against a 05:50 deadline. Began with wave 32's "Not reached" list, then firms whose earlier
rejections said "products not reached", then firms an earlier wave had written only partly (e.g. founders set but
products still missing).

## Method
- scripts/crawl.py (wave-32 copy, repointed to this folder's tools/t.py): homepage product-link texts plus
  founder/founded/employee context from up to 3 about/company/history/team links.
- scripts/links.py (new): anchor text|href filtered by a regex. scripts/gx.py (new): regex over a page's stripped
  text (or raw HTML with an R: prefix). scripts/wk.py (new): Wikipedia /wiki/ infobox rows + lead (+ optional body
  regex), 3.2 s between requests, stops after two 429s (none were hit); results appended to wikinew.jsonl.
- No raw pages saved; dl/ holds only t.py's robots cache. No web searches used.

## Sources and reliability (all read 2026-12-21; firms' own pages unless noted)
- ontoinnovation.com product-category pages (inspection, metrology): product names clear (Dragonfly G5 etc.).
- zeiss.com/semiconductor-manufacturing-technology photomask-solutions subpages: MeRiT, PROVE, ForTune, AIMS, PRT 100-M.
- empyrean-tech.com (English site linked from empyrean.com.cn): named EDA tools.
- lasertec.co.jp/en/products/semiconductor/: ACTIS, ABICS, MATRICS, MAGICS, SICA series.
- verisilicon.com homepage IP menu: Vivante GPU / NPU IP, ZSP DSP, Hantro VPU, VIP Acuity IDE.
- kneron.com/page/soc/: KL520-KL830 chips. ethernovia.com T1 PHY page: ENT11100/11025/14100/14025.
- cirrus.com/company: "1,815+ Employees Worldwide"; sg-micro.com/about-us: "1800+ employees totally".
- cognichip.ai/about (Founder + two Co-founders), megachips.co.jp founder's history (Masahiro Shindo),
  towajapan.co.jp history ("Our founder Kazuhiko Bandoh").
- ko.wikipedia 칩스앤미디어 infobox: 창립자 임준호 (Chips&Media founder).

## Borderline calls for a human
- Chips&Media founder kept in Hangul ("임준호") because the only source (ko.wikipedia infobox) gives no romanization;
  the repo convention is "Romanized (Hangul)" - a human may want to add the romanized form from a sourced page.
- Cirrus Logic 1,815 and SG Micro 1,800 are stated with a "+" sign ("1,815+", "1800+"); SG Micro's is a rounded figure.
- VeriSilicon products are IP lines named on its own (Chinese) homepage menu; "VIP Acuity IDE" comes from a
  license-request link label.
- Ethernovia products are part numbers (T1 Ethernet PHYs), the only model names on its product pages.

## Blocked / dead ends (don't repeat)
- 403: toshiba.semicon-storage.com, primarius-tech.com, chipmos.com/english/. 418 bot-check: skyverse.cn.
  500: episil.com. No answer: ydme.com.
- robots.txt denies: wingtech.com (redirect), hftc.com.cn, gritek.com, china-core.com, actions-semi.com.
- Script-rendered / no static products: crmicro.com, bestsemi.com, nepesark.co.kr, wlcsp.com, powersemi.com
  product centre, hzcctech.com, semes.com, comet.tech, zinitix.com, lotvacuum.com, teledynedalsa cameras page,
  ontoinnovation.com/products/ (use the product-category pages instead).
- Wikipedia 404s: QuickLogic_Corporation, Etched_(company), Acconeer, SEALSQ, EdgeQ, VeriSilicon (en),
  愛普科技 (zh). No founders named on: ko 텔레칩스, ko 유진테크, zh 灿芯半导体, zh 聯陽半導體, en Weebit_Nano,
  ja タツモ (three unnamed engineers).
- Hermes Testing products page mixes partner brands (Hprobe) with KT tester models of unstated make: left out.
- Generic-only product menus: MOSPEC, Ampleon, Kinsus, SG Micro, Cirrus Logic, Chipmore, Silicon Craft (one model).
- Zaram founder: ko.wikipedia infobox gives 창립자 백준현 and calls him 대표이사 겸 창립자 (CEO and founder); the
  firm's own about page gives the CEO's English name "Joon Hyun Baek", so the record uses "Joon Hyun Baek (백준현)".
- No founder text on own homepages/about links: AXELL, Generalplus, Amazing Microelectronic, LeRain, GSI Technology
  (about page: founded 1995, 122 employees, both match ours), Camtek, Cornelis (founded 2020, no names), IMS, Obducat.

## Not reached
- Founded years for startups whose sites and en.wikipedia give none: Prophesee, Blaize, Eliyan, Retym, Nuvacore,
  Tensordyne, Efficient Computer, Acconeer, SEALSQ, QuickLogic, EdgeQ (a news source or registry would be needed).
- Romanized name for Chips&Media's founder 임준호 (chipsnmedia.com homepage is a 1.7 KB shell; English pages not found).
- Products still missing (generic menus or script-rendered): Toshiba EDS, CR Micro, StarPower, Changchuan, Chipmore,
  China Wafer Level CSP, Beijing E-Town, SEMES, nepes ark, MOSPEC, Hermes Testing, Comet, Teledyne DALSA, JSR,
  Shanghai Belling, Zinitix, Silicon Craft, MegaChips, Nuvacore, Retym, Cirrus Logic, SG Micro.
- No-website rows (APACT, ITEK, CanSemi, DI Corporation, ENF Technology, ISTE, Pro2000, Celero, Chain Reaction,
  Halo, Polaris Electro-Optics) untouched.

## Outcome (stopped 05:35 UTC)
- review.jsonl: 14 records (check.py semi: 0 issues): products 7 (Onto Innovation, Carl Zeiss SMT, Empyrean,
  Lasertec, VeriSilicon, Kneron, Ethernovia); founders 5 (Chips&Media, Cognichip, MegaChips, TOWA, Zaram);
  employees 2 (Cirrus Logic 1,815; SG Micro 1,800).
- rejected.tsv: firms checked and left out, with reasons. wikinew.jsonl: Wikipedia infobox extracts read this wave.
