# Wave 9c, ai_offices_hk: offices of listed and pre-IPO Chinese AI firms from their HKEX filings (2026-12-15)

## Method

1. `tools/hk1.py`: HKEX active-stock list (`www1.hkexnews.hk/ncms/script/eds/activestock_sehk_e.json`) to find stock
   ids. Targets listed in Hong Kong: MiniMax 0100, UBTech 9880, iMotion 1274, Wenge AI 1956, Airdoc 2251, Minieye 2431,
   Biren 6082.
2. `tools/hk2.py`: HKEXnews title search (`/search/titleSearchServlet.do`) for each firm's Global Offering
   prospectus and annual and interim reports (`work/hkdocs.json`).
3. Pre-IPO firms: HKEX application-proof indexes (`/ncms/json/eds/app_<year>_sehk_e.json`) matched SmartMore,
   Joinsilicon, Tage iDriver, Silicon Intelligence, Synyi, SiliconFlow and DataCanvas (1st-submission Application
   Proofs, 2026).
4. `tools/hk3.py` downloads each PDF (robots.txt checked; 1.5 s apart), runs `pdftotext -enc UTF-8 -layout`, NFKC,
   and deletes the PDF. `tools/hk4.py` prints the Business > Properties section; `tools/hk5.py`/`hk6.py` print
   sentences pairing an office/R&D/factory word with a city. Extracted text was deleted afterwards.
5. `tools/build9.py` (copied from prior-tools, region now taken from our ai offices table for that city):
   specs in `work/spec1.json`, `work/spec2.json`. City pins reuse our existing pins; new cities (Liuzhou, Xiamen, Wuxi,
   Jiujiang, Shijiazhuang, Changsha, Jiaxing, Chizhou, Tokyo, if not already held) from English Wikipedia
   (`work/wiki.json`).

## Results

`review.jsonl`: **8 update records, 25 offices added**; `python ../check.py review.jsonl ai`: 0 issues.
`rejected.tsv`: 12 firms checked with nothing (more) to add. Web searches: 0.

| Firm | Added | Source |
|---|---|---|
| UBTech Robotics | Beijing, Liuzhou, Xiamen, Hangzhou, Wuxi, Jiujiang, Shijiazhuang | Annual Report 2025 (2026-04-14): offices list + ESG scope of offices and factories |
| MiniMax | Beijing, Chengdu, Shenzhen, Chongqing | Prospectus 2025-12-31, Properties |
| Minieye | Beijing, Shanghai, Wuhan, Nanjing, Suzhou (R&D centres), Guangzhou (production base) | 2025 Annual Report (2026-04-30); prospectus 2024-12-17 |
| Wenge AI | Shanghai, Shenzhen | Prospectus 2026-06-17, Properties |
| SmartMore | Tokyo (office), Shenzhen and Jiaxing (production facilities) | Application Proof 2026-03-16 |
| Biren Technology | Hong Kong | Prospectus 2025-12-22 (data-security disclosure) |
| Airdoc | Changsha (owned manufacturing base) | 2025 Annual Report (2026-04-29) |
| Tage iDriver | Chizhou (owned assembly site) | Application Proof 2026-05-20 |

## Sources and reliability

| Source | Reliability |
|---|---|
| HKEX prospectuses and annual reports (firm's own filings) | High; Properties sections often omit cities (Biren, iMotion, Joinsilicon, Synyi, SiliconFlow, DataCanvas) |
| HKEX Application Proofs | Medium-high: the firm's own draft filing, marked "draft, incomplete and subject to change" |

## Decisions for a human

- **Biren Hong Kong:** only evidence is "the Company's employees in its Hong Kong office" in a data-security passage.
- **Tage iDriver Chizhou** and **Airdoc Changsha** are owned production/assembly sites (hardware makers), not offices.
- **SmartMore** facts come from a draft Application Proof; Shenzhen/Jiaxing are production facilities.
- **Minieye Guangzhou** comes from the 2024 prospectus (production began Q3 2024); the 2025 Annual Report was not
  checked for it.
- **UBTech:** Jiujiang and Shijiazhuang appear in both the employee-location list and as factories; Kunming (2023
  prospectus) left out.

## Blocked or limited

- No blocks: www1.hkexnews.hk robots.txt allowed the search servlet, JSON indexes and PDFs.
- pdftotext printed "Unknown character collection 'Adobe-CNS1'" for Chinese glyphs; English text was intact.

## Not reached

- Moore Threads, Enflame, CloudWalk and Megvii (STAR Market, SSE filings), and unlisted targets with no HKEX filing.
- Synyi's Guangdong and Jilin offices (no city named); the 2nd-submission/PHIP versions of the Application Proofs.
