# semi_cov25 wave 40: remaining semiconductor leads (continuation of wv39/semi_cov24)

Started 07:56 UTC; stopped early at 08:04 UTC on the coordinator's wrap-up order. All fetches went through work/r.py, a wrapper over tools/t.py (robots-aware, UA company-globe-research/0.1) that adds a per-host refusal memory (refused.json, checked before every request, pre-seeded with BRIEF-listed hosts). Web searches used: 0 of 2. No background process is still running (c3.py PID 3809 was stopped by PID after a parser fix and rerun as PID 4257; c4.py PID 4768; both finished). Downloaded PDFs were deleted after parsing; dl/pdf is empty.

## Main source: cninfo (official disclosure site; robots.txt 404 = no rules)
- www.cninfo.com.cn/new/information/topSearch/query (stock code and orgId by Chinese short name), /data20/companyOverview/getCompanyIntroduction?scode=<code> (English and Chinese legal name, establishment date 成立日期, listing date, website, registered and office address, main business), /new/hisAnnouncement/query (2025 annual reports), PDFs on static.cninfo.com.cn. Reliability: high (exchange-mandated filings).
- Headcounts are the annual report's section 九 "在职员工的数量合计" at the end of 2025, checked as parent + main subsidiaries = total, or against the staff-composition total.

## review.jsonl (2 records)
- Eswin Material: founded 2016 (est. 2016-03-16), employees 1,859 (560 parent + 1,299 subsidiaries), 2025 annual report.
- Guanggang Gases: founded 2014 (est. 2014-09-11), employees 1,112 (161 + 951), 2025 annual report; add_offices Wuhu, Chifeng, Zhumadian, Qianjiang (subsidiaries on en.ggas.com/Contact.html; pins from their English Wikipedia pages, 4 requests 3 s apart, no 429).
  - Human call: cninfo's office address is 广州市荔湾区芳村大道东2号广钢气体大厦 (Liwan District), while the merged record's HQ line says Nansha District (from the contact page's first entry). City (Guangzhou) is the same; a human may change the HQ address line.
  - Human call: the founding year rests on the legal entity's establishment date; third-party portals had given 2004 or 2014.

## raw.jsonl (8 records; check_raw_semi: 0 issues)
STAR-market firms, each from cninfo's overview plus its 2025 annual report (main-business section); HQ only, pinned at city centre (known_pins.tsv; Handan, Lianyungang, Quzhou from English Wikipedia) with the office address from cninfo translated to English.
- Fortune Precision (688409, equipment parts, 3,488 staff), PERIC Special Gases (688146, gases, 886), Jingyi Equipment (688652, chillers/scrubbers/sorters, 1,016), HHCK Advanced Materials (688535, molding compounds, 971), Longtu Photomask (688721, photomasks, employees null: no 2025 annual report matched in the cninfo query), V-Test (688372, test services, 2,673), Grandit (688549, wet chemicals/gases/precursors, 766), Aisen Semiconductor Material (688720, plating chemicals/photoresists, 246).
- Human calls: www.fortune-semi.com, www.hhck-em.com and www.asem.cn gave no robots.txt answer, so those sites were not read; their records rest on cninfo only (confidence medium; website from cninfo). Grandit's products also serve display and solar makers; its annual report frames it as semiconductor-manufacturing support (kept as materials). Names: English names from cninfo; aliases carry the pinyin names used in earlier notes (Fuchuang Precision, Huahai Chengke, Zhongjuxin, Weice Technology). PERIC's parent (CSSC group, implied by 中船 in its name) was left null: no page read states it. V-Test's annual report mentions Wuxi, Nanjing, Shenzhen, Tianjin and Chengdu often (likely test sites), but no site list was read, so only the HQ was added.

## rejected.tsv (4 rows)
- SEICHI Technologies (688627): main business is display test equipment (818 staff). Wafer Works (Shanghai) (688584): HELD for a human call (subsidiary of Wafer Works, which we hold, though separately listed; facts in rejected.tsv). Chippacking = Chipmore Technology, already held. Yj-semitech: not identified.

## Refusals met
- No HTTP 403/429/430, bot check or empty 202 this wave (refused.json stayed empty).
- No robots.txt answer (stayed away): www.fortune-semi.com, www.hhck-em.com, www.asem.cn.

## Not reached
- Longtu Photomask headcount (find its 2025 annual report on cninfo under another title or category).
- Extra sites for the 8 new records (V-Test test sites; Fortune's Nantong/Beijing/Shanghai plants; PERIC; Grandit; Aisen) from the annual reports' subsidiary sections.
- Chip startups with USD 50m+ rounds since 2024: most big names are already held. Unchecked leads: Point2 Technology, Mojo Vision (micro-LED, may be display), Lumai, Skorpios, Ubitium, Vaire, Swave Photonics, Phlux, Alcyon (the last five likely fail the bar on funding). Chinese names not checked against known_semi in this wave: Biren, Iluvatar CoreX, Lisuan, Xiangdixian, Houmo, Moffett, Sietium, Denglin and others (the check was started but its result was not read before the wrap-up).
- companiesmarketcap scan for Japan, Korea and Taiwan equipment and materials makers.
