# semi_cov42 wave 63: listed Chinese chip firms from cninfo annual reports (continuation of wv61/semi_cov41)

Started 19:55 UTC on 31 December. Every request went through tools/t.py (get(), pdf_text()), called from scripts in scripts/
(copied from wave 61's prior-tools, repointed at this folder; grep shows no other wave's folder named).

## Method
- The TASK's round-9 leads were all settled by earlier waves (Openchip, Racyics, CG Semi, Toyo Gosei, DI Corporation held;
  Cambridge Mechatronics held for a human; Osaka Organic Chemical, SmartKem, Semron, Pulsic barred or no robots answer).
  A screen of ~80 chip startups with big recent rounds (scripts/screen.py against every known_*.tsv and prior rejections) found
  them all held or rejected before, apart from small firms under the bar. So I worked wave 61's "Not reached" list and
  more unheld Shanghai/Shenzhen/Beijing-listed chip firms.
- cninfo full-text search, then the 2025 annual-report PDF on static.cninfo.com.cn read with t.pdf_text (scripts/arbatch2.py).
  HQ is the report's office address (办公地址), read from the raw layout lines because pdftotext shifts the value column
  by one or two rows; I mapped each value by the order of the labels and checked that the office value is the address that
  follows the registered-address history. Staff is the report's end-2025 total, used only when its row is unambiguous.
- Largest line: read from the report's revenue-by-industry/product table; firms whose chip line is not the largest were rejected.
- City pins from ../known_pins.tsv; Yichang, Jingjiang and Zibo from their en Wikipedia pages (wgCoordinates).
- Products and founders are empty (the reports name product classes and give founders only in Chinese).

## Records written (raw.jsonl, 16; check_raw_semi: 0 issues)
Sidea Semiconductor Equipment (301629), Sinophorus Electronic Materials (688545), Sprint Precision Technologies (688605),
Blue Rocket Electronics (301348), Foshan PowerTECH (301369), ETEK Microelectronics (688601), Xiamen UX IC (688807),
HIIG Trinity (Anhui) Technology (600520, formerly Wenyi), Shenzhen CSL Vacuum Science and Technology (688785), HENGHUI Tech (301678),
Sino IC Technology (BSE 920139), Zhejiang MTCN Technology (003026), Hebei Sinopack Electronic Technology (003031),
Beijing Kaide Quartz (BSE 920179), Jiangsu Dagang (002077), Hengkun New Materials (688727).

## For a human to check
1. Sinopack: largest 2025 line is electronic ceramic packages and components (1.47bn yuan, 44%), mostly housings for optical-
   communication and other devices; third-generation semiconductor (GaN/SiC) devices are 1.11bn (34%). I filed it as materials
   (chip packaging); drop it if ceramic packages don't count as chip materials. A CETC company: HQ city pin only. Staff left null
   (860 in the total row looked low for its size).
2. Jiangsu Dagang: IC testing and packaging is 184.45m of 355.1m yuan revenue (51.9%, stated in the text); the rest is park services,
   waste treatment and leasing. No English name in the report: "Jiangsu Dagang" is a pinyin name; check it.
3. HIIG Trinity: semiconductor packaging molds and equipment are 307.3m of 368.2m yuan main revenue. Sino IC Technology's controlling
   shareholder is Shanghai Fudan Microelectronics Group (held), so I set parent to that.
4. Column-shifted office addresses mapped by label order (check if unsure): Sidea, Blue Rocket, Foshan PowerTECH, Xiamen UX IC, HIIG
   Trinity, CSL, HENGHUI, Sino IC, MTCN, Sinopack, Dagang, Hengkun. In each, the office address equals or follows the registered
   one, and the board-secretary contact address (where given) matches.
5. Founding years only where the report ties them to the company: Blue Rocket and PowerTECH 1998 (founding address, Dec 1998), ETEK
   2002, CSL 2013, Hengkun 2004 (predecessor limited company). UX's "2009" is its Party branch and Sino IC's "1998" its parent, so
   both left null.
6. Kinglai (300260) held: "pan-semiconductor" (chips, displays and PV) appears to be about 59% of revenue.
7. Foshan PowerTECH's English name is "PowerTECH Co., Ltd." It is a different firm from the held Powertech Technology (Taiwan).

## Rejected (rejected.tsv, 27)
Held already: China Micro Semicon. Largest line is not chips: Qingyi, Newway, CFMEE, GL Tech, Jingce, Good-Ark, Xinyichang, PhiChem,
Nextool, Eastsoft, Delphi Laser, Huaya, Injet, Feilihua, Unicomp, Yunnan Germanium, TDG, Acetron. Other: Focuslight (photonics),
Fulede (Ferrotec subsidiary), Kinglai (held), Shenzhen Leading Semiconductor/Zhizheng (2025 revenue still from cable materials and
no website stated), Solomon Systech (script-only site), PILLAR (seals), HYC (only the auditor report found), Tony Electronic (no text
in the PDF).

## Not reached
- Torrent (301583, 托伦斯): no 2025 report matched its code; try its exact name.
- Unlisted or HK names still unheld: SiEn (Qingdao), Huada Semiconductor (CEC), Zhongxin wafers (Ferrotec Hangzhou), U-Precision,
  Xinde Technology, Zengxin, DT Semi, Lisuan, Xpeedic, Geehy, XRING (Xiaomi unit), CEC Huada (its HK principal place of business
  is not enough on its own).
- A bulk cninfo title sweep ("半导体/微电子/集成电路 2025年年度报告", scripts/cnlist.py) was written but not run at wrap-up.
  It would list more listed chip firms to screen.
- Solomon Systech: HKEXnews annual report not tried.
- Lower-priority A-share names, not checked: 盛剑科技 (fab exhaust systems), 黄山谷捷 (IGBT baseplates), 胜科纳米 (failure-analysis
  labs), 智立方, 凯格精机, 雷电微力 (defense T/R modules).

## Sources and reliability
- cninfo full-text search plus static.cninfo.com.cn annual reports: official filings and reliable, but pdftotext shifts the value
  columns in the info and revenue tables. I mapped each value by label order and cross-checked sums.
- pillar.co.jp (outline, group network, business pages) and solomon-systech.com (robots allows us; the site is script-only).
- en.wikipedia.org /wiki/Yichang, /wiki/Jingjiang, /wiki/Zibo, /wiki/Changxing_County (coordinates only; no 429).
- No refusals this wave. Web searches: 0 of 4 used. Background runs of scripts/arbatch2.py (7, one at a time) all finished (DONE in
  work/arbatch.log). Raw report texts (work/ar_*.txt) deleted. work/ keeps only candidate lists and logs (URLs only). dl/ holds
  only t.py's robots cache.
