# semi_cov41 wave 61: Chinese listed chip firms from cninfo annual reports (continuation of wv60/semi_cov40)

Started 17:27 UTC on 31 December. Wrapped up at about 17:38 UTC when the coordinator said to. Every request went through tools/t.py (get(), pdf_text()), called from scripts in scripts/. They were copied from wave 60 and repointed at this folder; grep confirmed no other wave's folder is named. Six background batch runs of scripts/arbatch2.py (one at a time, cninfo search plus static.cninfo.com.cn PDFs) all finished on their own (DONE x6 in work/arbatch.log).

## Method
- cninfo full-text search (www.cninfo.com.cn/new/fulltextSearch/full), then the 2025 annual-report PDF on static.cninfo.com.cn, read with t.pdf_text.
  HQ comes from the report's office address (or the registered address where the office value is column-shifted; flagged below). Website is
  the one the report states. Staff is the report's 在职员工的数量合计 at end 2025, written only when the layout left it unambiguous
  (parent + subsidiaries, or the profession breakdown, gives the same sum). Otherwise employees stays null (listed firms meet criterion 1 anyway).
- City pins come from known_pins.tsv. Xiangyang (32.01, 112.122) and Guiyang (26.647, 106.63) come from their en Wikipedia pages (wgCoordinates).
- Every record is a Shanghai/Shenzhen-listed firm with chips, chip equipment or chip materials as its main business per the report. Products are empty
  (the reports name product classes, not product-line names). Founders are empty.

## Records written (raw.jsonl, 31)
Great Microwave Technology (Zhenlei, 688270), Guobo Electronics (688375), Zhejiang Chengchang Technology (001270), Sai MicroElectronics
(300456), New Vision Microelectronics (688593), Prisemi (688230), Sunmoon Microelectronics (688699), Jinhaitong (603061), Galaxy
Microelectronics (688689), KemaTek (301611), GenTech (688596), Maxic Technology (688458), Hi-Trend Technology (688391), Kangxi
Communication Technology (688653), Cellwise Microelectronics (688325), Hubei TECH Semiconductors (300046), Fine Made Microelectronics
(300671), Convert Semiconductor (688693), Xi'an Pairui (300831), MaxOne Semiconductor (688809), Crystal Growth & Energy Equipment
(688478), Ningbo Kangqiang Electronics (002119), Guizhou Zhenhua Fengguang Semiconductor (688439), OnMicro Electronics (688790),
Techwinsemi (001309), CETC Chips Technology (600877), XDLK Microsystem (688582), Jianghua Micro-electronic Materials (603078), Anyka
Microelectronics (688620), Leaguer Microelectronics (688589), SDIC Microelectronics (688130).

## For a human to check
1. English names I could not confirm from the report (no 外文名称 read): Zhejiang Chengchang Technology, Kangxi Communication Technology
   (website kxcomtech.com), Ningbo Kangqiang Electronics, Guizhou Zhenhua Fengguang Semiconductor, Xi'an Pairui (site chinaxaperi.com),
   Hubei TECH Semiconductors (site tech-sem.com), Leaguer Microelectronics, Sunmoon (name read as "Shenzhen Sunmoon Micr..." in a shifted
   row). Jinhaitong's report gives "JHT Design Co., Ltd.", which may be a subsidiary's name.
2. HQ address taken from the registered address because the office-address value was shifted: Galaxy Microelectronics (Changzhou),
   GenTech (Minhang, Shanghai), MaxOne (Suzhou Industrial Park), OnMicro (Haidian), Hi-Trend, Cellwise (Dongguan), SDIC (Binjiang), Zhenhua
   Fengguang (Guiyang), Jianghua (Jiangyin). Jinhaitong is registered in Tianjin but its office address is Shanghai Qingpu; I used Shanghai.
   XDLK's office address is Beijing (Haidian), while its registered seat is in Anhui; I used Beijing.
3. Category calls: Guobo (T/R modules and RF ICs; marked fabless, may be better as idm), Sunmoon (designs and also packages and tests;
   fabless), KemaTek (ceramic parts for chip equipment; equipment), GenTech (gas and chemical delivery systems; equipment), Techwinsemi
   (storage controllers plus storage products; fabless, as Longsys is held), Galaxy, TECH Semi, Pairui, Zhenhua Fengguang and CETC Chips (idm).
4. Defense-linked chip makers (Guobo, Chengchang, Zhenlei, Zhenhua Fengguang, CETC Chips): HQ city pins only, no other sites.
5. Staff figures I accepted as consistent sums: Sai 1,035, Prisemi 117 (27+49+7+34), Jianghua 846 (454+392), Techwinsemi 1,206, KemaTek
   1,459 and Guobo 1,050. Maxic's founded 2008 comes from a "成立于2008年3月" match in its report; check that it refers to the company itself.
6. Matches the screen got wrong: "PowerTECH" (Foshan PowerTECH, 联动科技 301369) matched Powertech Technology (Taiwan), which is a different firm.
   It is unheld and was not checked.

## Rejected (rejected.tsv, 14)
Jingzhida, UIGreen, Greenda, Darbond, Dinglong, Yoke, Shijia Photons, Jingrui, Nations/Nsing, CORPRO, Intellifusion, Shanghai Hejing
(affiliated with the held Wafer Works), Leadyo (no 2025 report found again), AccoTest (none found). Held already: Lion (as Lion Electronics),
Jingyi Equipment, Guanggang Gases, ESWIN Material, Aisen, HHCK, Shanghai Belling, Yandong, Longtu Photomask, Bestechnic.

## Not reached
- Reports fetched but not read: SiDea/矽电股份 (301629, probe stations), Xingfa Electronics (688545, wet chemicals), Xianfeng Precision
  (688605, equipment parts). URLs are in work/arbatch.log.
- Not fetched: Wenyi Trinity (600520; no report matched), Blue Rocket Electronics (301348), Foshan PowerTECH (301369), Torrent (301583),
  Solomon Systech (HK-listed, not on cninfo). Also EPC, TsingMicro, NanoXplore, Innostar, Innox and DIT from the TASK list. MiCo is out
  (micoceramics.com bars us).
- Jadard and Lontium were rejected before because their sites gave no robots answer: not re-checked.

## Sources and reliability
- cninfo search plus static.cninfo.com.cn annual reports: official filings and reliable, but pdftotext shifts columns in the info blocks.
- en.wikipedia.org /wiki/Xiangyang and /wiki/Guiyang (coordinates only).
- No refusals this wave. Web searches: 0 of 2 used. Raw report texts (work/ar_*.txt) deleted; work/ keeps the candidate lists and logs (URLs only).
