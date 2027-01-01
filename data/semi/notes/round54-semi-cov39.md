# semi_cov39 wave 59: remaining semiconductor leads (continuation of wv58/semi_cov38)

Started 15:11 UTC on 31 December (deadline 15:52). Every request went through tools/t.py (get()), called from small
scripts in scripts/ (copied from wave 58 and repointed at this folder; checked with grep that no other wave's folder
is named). No background processes were started.

## Records written (raw.jsonl)
- UniVista (合见工软; eda_ip; Shanghai). Own about page (read 2026-12-31): founded 2020 ("合见工软于 2020 年成立"),
  "合见工软总部位于上海" (HQ Shanghai), "集团员工约 1300 人" (group staff about 1,300: undated, so employees left null,
  but it clears the 50-staff bar as a firm statement; the page is current, citing IP counts as of 31 Aug 2026).
  HQ address from its home-page footer ("总部地址: 上海市浦东新区松涛路489号A幢"); city pin (no official Chinese
  geocoder). Founders empty: the page says only that the founding team came from international EDA firms. Funding:
  no total stated on pages read (private). HUMAN CHECK: the undated "about 1,300" headcount as the notability basis.
- PNC Process Systems (至纯科技; equipment; Shanghai). Own 2024 annual report (www.pncs.cn/upload/file/20250429/
  5abd01963a7ae4a08e59185251bfd8eb.pdf, the newest on its annual-report page; read 2026-12-31 15:22 UTC): English name
  "PNC Process Systems Co.,Ltd", A-share 603690 on the Shanghai Stock Exchange, registered and office address 上海市
  闵行区紫海路170号, 在职员工的数量合计 1,609 (end 2024), main business "聚焦集成电路领域"; revenue by industry
  泛半导体 RMB 3,434.7m vs 生物及制药 RMB 165.4m; by product 系统集成及支持设备 RMB 1,871.8m, 设备业务 RMB 605.5m,
  电子材料 RMB 164.4m (so category equipment). Production bases Qidong, Hefei, Pinghu from its home page (Shanghai,
  Qidong, Hefei, Pinghu and Taiwan; Taiwan left out, no city). City pins. HUMAN CHECKS: (1) split is for 2024 (no
  2025 report on its site); "pan-semiconductor" may include display/solar customers, but the report says the main
  business is focused on ICs; (2) founded left null (not found in the report text searched); (3) the office-address
  field in the pdftotext layout sits next to the registered address 紫海路170号; read as the same address.

## Rejected (rejected.tsv)
- Efficient Power Conversion (no stated headcount or funding total; HQ El Segundo stated), Telink Semiconductor
  (listed 688591, but no page read calls any office its headquarters).
- Leads checked and not written (no row, not enough to judge): Xpeedic (www.xpeedic.com gave no robots answer),
  SiEn (domain not found by the one web search used; the summary leaned on CB Insights, which is barred, so nothing
  from it was used), SemiDrive (www.semidrive.com no robots answer), Hiwafer (www.hiwafer.com no robots answer),
  Geehy (www.geehy.com no answer), www.telink-semi.cn (no robots answer), Jilin Sino-Microelectronics (jsmsemi.com)
  and TsingMicro (tsingmicro.com) (pages are script shells), NanoXplore (headcount counter is script-filled).

## Sources and reliability
- Own sites: univista-isg.com, pncs.cn (and its 2024 annual report PDF), telink-semi.com, epc-co.com. Reliable.
- en Wikipedia: Efficient_Power_Conversion (founders); Telink pages 404 (en and zh). No 429s.
- companiesmarketcap.com semiconductor ranking (2 pages, 167 rows): every row already held or in prior rejections.
- Screens (scripts/screen.py) of about 400 names (Japanese, Korean, Taiwanese, Chinese listed firms and chip
  startups) found nearly all held or rejected before. Unscreened-new names worth a look: Jilin Sino-Microelectronics,
  Wanye Enterprises/Kingstone, Hexaflake, Innostar, TsingMicro, SemiDrive, Geehy, Hiwafer, NanoXplore, DustPhotonics,
  Dongwoo Fine-Chem (scope), MiCo.
- Web searches: 1 of 2 used (SiEn domain; not found).

## Not reached
- Innox Advanced Materials, Will Technology (identity unclear), YIK, Hanyang Digitech, DIT, Pentamaster, Allied
  Supreme (not retried: prior no-answers or held for segment splits).
- Telink: a report naming its head office (e.g. its annual report on sse.com.cn) would admit it.
- EPC: a dated headcount would admit it.

## Process
- Wrapped up at 15:23 UTC on 31 December on the coordinator's instruction. No background processes started. Raw
  downloads (work/pg.jsonl page extracts, work/pnc.txt PDF text) deleted; work/ keeps only candidate lists and the
  companiesmarketcap name table (cmc.tsv); dl/ holds only t.py's robots cache.
