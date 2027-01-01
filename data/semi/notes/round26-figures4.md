# figures_semi4 (wave 30): headcounts for semi targets

Started 08:06 UTC (late start, ~16 min to the 08:22 deadline). Web searches: 0.

## Method
- `scripts/wiki4.py`, `wiki4b.py` (en.wikipedia /wiki/ infoboxes, 3.2 s spacing, 48 requests, no 429s) and
  `scripts/wiki4c.py` (ja/ko/zh.wikipedia, 17 requests, no 429s), extracting the employees cell and its cite_note refs.
  Output: `wiki4.jsonl`, `wiki4b.jsonl`, `wiki4c.jsonl`.
- `scripts/ch4.py`: Companies House search + iXBRL for Olix (the only UK target not covered in wave 25).
- `scripts/yuho4.py` + follow-ups: Stella Chemifa own IR pages (company/outline.html, ir/library.html, ir/securities/).

## Results
- No usable headcount. Every Wikipedia infobox figure found has no citation (or [citation needed]); listed in
  rejected.tsv: MKS 10,000 (2024), Veeco 1,091 (Dec 2021), SilTerra 1500, Global Unichip 800+ (2021), ASE 65,695 /
  約65,000, Vanguard 6943, Stella Chemifa 761 consolidated (31 Mar 2018), Episil 約1,500, LB Semicon 약 1,000여 명.
- en.wikipedia 404s (titles tried): ASE_Technology_Holding, Vanguard_International_Semiconductor, ChipMOS,
  ChipMOS_Technologies, WIN_Semiconductors, WIN_Semiconductors_Corp., Magnachip, MagnaChip, Alpha_and_Omega_Semiconductor,
  Alpha_%26_Omega_Semiconductor, KEC_Corporation, Stella_Chemifa, Sigurd_Microelectronics, PANJIT_International, Nepes,
  Silanna, BluGlass, MEMSCAP, Next_Biometrics, Micro-Mechanics_(Holdings), Greatek_Electronics, Signetics_(Korea).
  zh 404s: 世界先進積體電路, 穩懋半導體, 南茂科技, 矽格, 強茂, 精材科技, 超豐電子. ko pages for Nepes, Magnachip, KEC, SFA반도체
  and the zh Fujian Jinhua page have no employees row. en pages for Pragmatic and Paragraf have no infobox employees.
- Stella Chemifa: own outline page has no headcount (創業 1916年2月1日, 設立 1944年2月1日). Its FY2026 有価証券報告書 PDF
  (ir/securities/files/yhq4_2026.pdf) cannot be read: the local pdftotext lacks the Adobe-Japan1 CMap, so Japanese
  yuho PDFs give no text here (dead end for all Japanese yuho with this toolset). PDF deleted.
- Olix: Companies House OLIX COMPUTING LIMITED (15585099, inc. 22 Mar 2024, SIC 62090, St Albans) shows average 13
  employees in its first accounts (to 31 Aug 2025). First-period average and olix.com names no legal entity: rejected.

## For a human
- Stella Chemifa `founded` is 1944 (設立); its own outline page gives 創業 1916 (Feb 1916). Left unchanged.
- Olix: if a human confirms Olix Computing Limited is the olix.com company, the CH number is 15585099 (inc. 2024).

## Not reached
- Taiwanese sustainability-report PDFs (PANJIT, Sigurd, YoungTek, Episil, XinTec, GUC, CHPT), cninfo, ASX/SGX/Euronext
  annual reports, Korean DART-style reports on firms' own sites. Japanese yuho need a pdftotext with Japanese CMaps.

## Counts
- review.jsonl: 0 records (`python ../check.py review.jsonl semi`: 0 issues). rejected.tsv: 10 rows. Web searches: 0.
