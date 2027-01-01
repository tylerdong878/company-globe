# profiles_semi_j, wave 36 - notes

Started 09:23 UTC against a 10:10 deadline. Nearly every row in targets.tsv had already been written or rejected
by waves 22-34, so this wave worked (1) the few untouched rows with websites, (2) leads earlier waves never tried
(firm press-release boilerplate, JSON-LD foundingDate, ja/zh/ko Wikipedia infoboxes for Asian firms), and
(3) product pages earlier waves had judged "generic" from the top menu only (Veeco, Sequans).

## Method
- scripts/ = wave-34 crawl.py, gx.py, links.py, wk.py (repointed to this folder's tools/t.py) plus fd.py (new:
  follows up to 3 news/press links per homepage and prints "founded" sentences naming the firm) and add.py
  (appends review lines). wk.py keeps 3.2 s between Wikipedia requests and stops after two 429s (none were hit).
- work/ holds text extracts only (status.txt = remaining-gap list built from targets.tsv minus prior outputs,
  with prior rejection reasons; wk*.txt Wikipedia extracts; gx*/links* page extracts). wikinew.jsonl = Wikipedia
  infobox extracts read this wave. No raw pages saved; dl/ holds only t.py's robots cache.
- Web searches used: 3 of 3, each restricted to the firm's own domain (etched.com, prophesee.ai,
  ethernovia.com); every figure taken was then read on the firm's own page with t.py.

## Sources and reliability (all read 2026-12-21)
- Firms' own pages: veeco.com product pages (trade-marked system names), sequans.com chipset-module pages,
  quicklogic.com/company/history (1988, three named founders), nuvacore.ai JSON-LD foundingDate, haechitech.com
  about + product list, fstc.co.kr CEO greeting + history, cognichip.ai Series A release, prophesee.ai 2018
  release, ethernovia.com Series A release. All good.
- Wikipedia infoboxes (founder rows 창립자/創辦人/創業者, or key-people rows that say CEO and founder): zh 长川科技,
  慧榮科技, 华峰测控, 力積電, 昇陽國際半導體; ja レーザーテック; ko 에이직랜드, 아이언디바이스, 시그네틱스, 코세스, 비씨엔씨,
  와이씨켐, 에이팩트, 마이크로투나노, 아진엑스텍, 엘오티베큠, 삼양엔씨켐 (founded only), 해치텍. For each Korean page the
  infobox HQ was checked against ours before use (all matched). About 145 Wikipedia requests, 3.2 s apart, no 429.

## Borderline calls for a human
- Founder names kept in the source script because the source gives no romanization (same convention wave 34
  used for 임준호): 赵轶 (Changchuan), 苟嘉章 (Silicon Motion), 孙铣 (Huafeng), 黃崇仁 (Powerchip), 内山康 (Lasertec,
  listed under 関係する人物 as 創業者), 이종민 (ASICLAND), 박기태 (Iron Device). A human may add romanized forms
  from a sourced English page.
- Powerchip (PSMC, 力積電) infobox founder 黃崇仁 with 成立 2008: PSMC is the 2008-era foundry entity of the older
  Powerchip group; the infobox names him as its founder.
- Sequans products are family names (Monarch, Calliope, Cassiopeia, Iris); the pages also give generations
  (Monarch 2/3, Calliope 2) and part numbers (SQN3220, SQN9506).
- Haechitech products are part numbers with types (MXG5300 electronic compass etc.), the only names it uses.
- Veeco: five systems chosen of more named on its pages (also GEN20/GEN200/GEN2000 MBE, WaferEtch, Lumina+,
  EPIStride SiC CVD, Unity lithography platform).
- Aixtron: de.wikipedia body text (not infobox/lead) says "Gründer war der Physiker Holger Jürgensen"; left out
  under the infobox-or-lead rule.
- Wonik QnC: ko.wikipedia infobox gives 창립자 이용복, but ours lists parent Wonik Holdings and the checker treats
  that as a division, so it was dropped.
- Dongjin Semichem: ko infobox gives 창립자 이부섭 (founders already set in ours; nothing written).
- Signetics (Korea): ko.wikipedia 시그네틱스 (전신 한국시그네틱스, HQ Paju) gives 창립 1966-09-12 and 창립자 양수제; the
  1966 date is the Korean company's own founding, not the US Signetics (1961). Worth a human glance.
- LOT Vacuum founder comes from the key-people row "오흥식 (대표이사, 창립자)" (no separate founder row).
- Ram Technology: ko infobox founder 길준잉 conflicts with the own site's CEO 길준봉 (appointed 2018): left out.
- UNISEM: ko infobox founder 김경균 (창립 1996) vs key person 김형균 and a 1998 founding category: left out.
- Wikipedia figures seen but not written (outside this task's fields or already set): Changchuan 3,658 employees
  (2023), Huafeng 608 (2023), Powerchip about 6,900, Phoenix Silicon 1,050.

## Blocked / dead ends (don't repeat)
- robots.txt denies: tck.co.kr (Tokai Carbon Korea). ayarlabs.com answers 202 with an empty body. amlogic.com
  answered 500 again.
- Script-rendered (no static text): etched.com progress/media-kit pages, semidynamics.com products, cognichip.ai
  and asicland.com about pages for names, samyangncchem.com about page.
- No founding year in homepage JSON-LD or the first 3 linked press releases: Eliyan, Tensordyne, Efficient
  Computer, EdgeQ, Blaize, SEALSQ, Acconeer, Retym, Neurophos, Lumilens, Upscale AI.
- Wikipedia 404s are listed in rejected.tsv (many zh short and full company names: Yangjie, StarPower, JoulWatt,
  Novosense, Konfoong, 3PEAK, NCE Power, WIN, PANJIT, ChipMOS, Airoha, Sigurd, Holtek, ESMT, Everbright, etc.).
- No founder in infobox: ja Advantest, Screen, Shindengen, Toyo Tanso, Fujimi, Mimasu, Tera Probe, TESEC, Stella
  Chemifa, Micronics Japan, Toyo Gosei; zh Wingtech, Himax, Amlogic, Allwinner, KYEC, Global Unichip, Ardentec,
  Kinsus, Actions; ko Techwing, MK Electron, Hana Materials, Zinitix, ICTK, ISTE, Pro2000, ITEK; en Teledyne
  DALSA, SkyWater, Resonac; fr Kalray.

## Not reached
- Founded years still missing: Eliyan, Tensordyne, Efficient Computer, EdgeQ, Blaize, SEALSQ, Acconeer, Retym,
  Neurophos, Lumilens, Upscale AI, Etched (a news source or register would be needed; web-search quota used up).
- Products still missing for the large firms whose own pages show only generic categories or are blocked (Lam
  Research, Resonac, Toshiba EDS, Tongfu, UTAC, CR Micro, Sanken, SUMCO, GlobalWafers, Allegro, Tower, KYEC,
  Nexchip, and the rest of wave 34's list).
- Chinese firms whose zh.wikipedia title was not found (correct article titles might exist under other names).
- Romanized forms of the Hangul/Chinese/kanji founder names written this wave.
- Nisshinbo Micro Devices (founders): a 2022 combination of New Japan Radio and Ricoh Electronic Devices, so
  probably none; not checked.
- No-website rows still untouched: ITEK/ISTE/Pro2000 products, CanSemi, DI Corporation, Celero, Chain Reaction,
  Halo, Polaris Electro-Optics, ENF Technology products.

## Outcome (stopped about 09:41 UTC)
- review.jsonl: 26 records, check.py semi 0 issues: products 3 (Veeco, Sequans, Haechitech); founded 11
  (QuickLogic, Nuvacore, Haechitech, Fine Semitech, Cognichip, Prophesee, Ethernovia, Signetics, YC Chem,
  Ajinextek, Samyang NC Chem); founders 18 (QuickLogic, Changchuan, Silicon Motion, Lasertec, Huafeng, ASICLAND,
  Powerchip, Iron Device, Signetics, KOSES, BCnC, YC Chem, APACT, Phoenix Silicon, Micro2Nano, Ajinextek,
  LOT Vacuum, Haechitech).
- rejected.tsv: firms (or groups of firms) checked and left out, with reasons.
- wikinew.jsonl: Wikipedia infobox extracts read this wave; work/: text extracts and the gap list.
