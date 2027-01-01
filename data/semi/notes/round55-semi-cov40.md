# semi_cov40 wave 60: remaining semiconductor leads (continuation of wv59/semi_cov39)

Started 17:02 UTC on 31 December (deadline 17:50). Every request went through tools/t.py (get(), pdf_text()), called
from small scripts in scripts/ (copied from wave 59 and repointed at this folder; checked with grep that no other
wave's folder is named). One background process (scripts/arbatch.py, a batch of cninfo annual-report reads).

## Method note
- cninfo's public full-text search (www.cninfo.com.cn/new/fulltextSearch/full, a GET JSON API; robots allowed) finds
  the annual reports of Shanghai/Shenzhen-listed firms, and static.cninfo.com.cn serves the PDFs (read with
  t.pdf_text). cninfo is the CSRC-designated disclosure platform, so I treated these as exchange filings. The
  report's "公司办公地址" (company office address) is used as the stated head office (as wave 59 did for PNC).
  pdftotext's layout sometimes shifts the value column one row; I read the label/value pairs by order and say so below.

## Records written (raw.jsonl)
- Telink Semiconductor (泰凌微电子; fabless; Shanghai). 2025 annual report (static.cninfo.com.cn/finalpage/2026-04-10/
  1225089641.PDF, published 2026-04-10): office and registered address 中国(上海)自由贸易试验区盛夏路61弄1号 10-11层,
  英文 Telink Semiconductor(Shanghai) Co.,Ltd., website www.telink-semi.cn, 在职员工的数量合计 425 (end 2025: parent 256,
  subsidiaries 169), products TLSR8/TLSR9 series, TL721X, TL751X; STAR Market 688591. Founded 2010 from its own
  about page ("2010 Company Established"). Offices other than the HQ not added (the city list wave 59 saw was not
  found again on the pages read). Founders empty (none named as founders in the report).
- Jilin Sino-Microelectronics (吉林华微电子, JSMC; idm; Jilin City). 2025 annual report (static.cninfo.com.cn/finalpage/
  2026-04-21/1225133069.PDF): registered and office address 吉林省吉林市高新区深圳街99号, website http://www.hwdz.com.cn
  (not jsmsemi.com, the script-shell site wave 59 tried), company set up 21 October 1999 and listed in Shanghai in
  2001 (600360; now under *ST risk warning, still listed), an IDM with 4-, 5-, 6- and 8-inch power-device and IC
  lines; semiconductor discrete devices RMB 2,198m of RMB 2,255m revenue. HUMAN CHECKS: (1) headcount 2,986: the
  layout shifts the column; parent 1,843 + subsidiaries 1,143 = 2,986 and the profession breakdown also sums to 2,986;
  (2) office address read from shifted rows (same street as the registered address). Jilin City pin from its en
  Wikipedia page (43.8381, 126.5497). Products left empty (the report names device classes only).
- Seven more Shanghai/Shenzhen-listed chip designers, each from its 2025 annual report on static.cninfo.com.cn (office
  address used as HQ, website as the report states it, 在职员工的数量合计 at end 2025; city pins from known_pins):
  SigmaStar Technology (星宸科技, ChiNext 301536, Xiamen, 911 staff, founded 2017 per the report's company-profile note;
  vision AI SoCs, security ~65% of 2025 revenue), Beken (博通集成, SSE 603068, Shanghai, 283, founded 2004 as its
  predecessor limited company; wireless data and audio chips), Triductor Technology (创耀科技, 688259, Suzhou, 455 =
  448 + 7 in shifted layout; communication chips plus layout-design services), China Micro Semicon (中微半导体, 688380,
  Shenzhen, 459; MCUs), Orient-chip Technology (灿瑞科技, 688061, Shanghai, 502; sensor and power ICs, with its own
  packaging and test services), Dioo Microcircuits (帝奥微, 688381, 373, founded 2010), Wuxi ETEK Microelectronics
  (力芯微, 688601, Wuxi, 574, set up May 2002).
  HUMAN CHECKS: (1) Dioo's registered address is Nantong (Jiangsu) but its office address is Shanghai (Minhang); I used
  Shanghai as HQ and did not add Nantong. (2) Several info blocks are column-shifted in pdftotext; addresses and
  websites were read by row order (Beken, CMS, OCS, SigmaStar). (3) Category fabless for all seven: Orient-chip also
  runs packaging and test, ETEK's report names products only; check that design is the largest line. (4) Products left
  empty for all (the reports name product classes, not product-line names), except Telink.

## Rejected (rejected.tsv)
- DustPhotonics (403 refusal), Normal Computing (sells inference servers and racks; borderline, held in AI),
  SUNMMIO (script-shell site, no stated HQ), Circuit Fabology / CFMEE (PCB equipment is its largest line).

## Sources and reliability
- cninfo full-text search + static.cninfo.com.cn annual reports: reliable, official filings; pdftotext layout shifts.
- Own sites: telink-semi.com (about, contact, investor relations). normalcomputing.com/about. sunmmio.com (empty shell).
- en Wikipedia /wiki/Jilin_City (coordinates). fr Wikipedia NanoXplore: 404.
- Refused or no answer this wave: dustphotonics.com (403, in refused_hosts.txt); www.vastaitech.com, www.corerain.com,
  www.clounix.com, www.hexaflake.com (guessed domains; no robots answer, left alone).
- Web searches: 0 of 2 used.

## Not reached
- EPC (dated headcount), TsingMicro, Geehy, Hiwafer (no robots answer in wave 59), NanoXplore (no dated headcount
  or funding total found), Innostar, Hexaflake (domain unknown), MiCo (Mico Ceramics' site refused), Innox, DIT.
- Maxic (美芯晟, 688458): the cninfo hit was an inquiry reply, not the annual report; re-query by exact title.
  Leadyo (688135), Galaxy Microelectronics (688689), Kematek (301611): no 2025 annual report matched my title filter;
  GenTech (688596): the hit was a short notice. All are unheld and worth one more cninfo query.
- More unheld Chinese listed names from my screen, not checked (verify against known lists first): Zhenlei, Guobo,
  Chengchang, Sai MicroElectronics, New Vision Micro, Jadard, SDIC Microelectronics, Prisemi, Sunmoon, PowerTECH,
  Jingzhida, Jinhaitong, Huahai Chengke, Aisen, Jingrui, Shanghai Belling, Yandong Microelectronics, Techsem.
  Excluded on sight: TCL Zhonghuan (solar), Good-Ark (solar paste may be largest), Newway/Luwei (display masks likely).

## Process
- Wrapped up at about 17:13 UTC on the coordinator's instruction. One background process (scripts/arbatch.py) ran
  once and finished on its own before wrap-up. Raw downloads (work/*.txt report texts, work/pg.jsonl) deleted;
  work/ keeps candidate lists and arbatch.log (URLs only); dl/ holds only t.py's robots cache.
