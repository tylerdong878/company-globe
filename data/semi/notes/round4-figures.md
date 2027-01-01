# figures: semiconductors round 8 notes

`review.jsonl` has 63 `update` records: 60 set `employees`, 5 set `founded` (two records set both).
`python ../check.py review.jsonl semi`: 0 issues. Web searches used: 0. All pages read on 2026-12-14.

## Sources and reliability

- **cninfo FY2025 annual reports (42 firms, high).** Same method as round 3: topSearch for the orgId,
  hisAnnouncement/query (category_ndbg_szsh, 2026 filings) for the 2025年年度报告, PDF from static.cninfo.com.cn
  (no robots.txt on either host, 404). The figure is 在职员工的数量合计 at the end of 2025. I accepted a figure only
  when parent + main subsidiaries = total in the same table, read from the plain (non-layout) pdftotext stream, where
  the four cells come out in order. Two exceptions, explained in their `reason`: NCE Power (455) and Huate Gas
  (1,243), where the total is confirmed by the professional and education breakdowns but the parent/subsidiary cells
  did not add up as extracted.
  - Layout-mode text interleaves columns and gave wrong numbers at first (e.g. StarPower 46); none of those were written.
- **Firms' own sites (15 records, medium-high).** A small robots-aware crawl of the home page plus up to 11
  about/overview/IR pages per firm, matching employee phrases in en/zh/ko/ja. Figures are mostly from undated pages
  (taken as read on 2026-12-14); dates are given where the page states one (ALT end-2023, Zeus Jan 2026, PSI 2025,
  Amtech 30 Sep 2026, PSK beside CY2025 revenue).
  - "approximately" figures from the firm's own page were kept (Chipbond ~5,200, Unisem ~7,000); lower bounds
    ("over", "+", ">") were not.
- **Taiwanese annual reports on firms' own sites (3, high, company-level).** Fitipower, All Ring Tech and Wafer Works:
  the 從業員工 table's 114年 (end of 2025) column, accepted only when the category rows sum to the total. Raw
  pdftotext mode gives each year's column in order; layout mode does not.
- **TWSE open data** (openapi.twse.com.tw t187ap03_L, 上市公司基本資料): 成立日期 used for ALi's founding year. TWSE
  and TPEx ESG "人力發展" datasets have pay averages but no headcount, so they don't help with employees.

## For a human

- **Powerchip 8,000** is a round figure on its company profile ("two 8-inch and three 12-inch wafer fabs with 8,000
  employees"). Round 2 saw 7,000 in an undated infobox.
- **Tower 5,500** comes from its community-contribution page, not a report.
- **Wafer Works** also gives 2,411 at 30 Apr 2026; I used the year-end 2,301.
- **NCE Power / Huate Gas:** see their `reason` fields.
- **Taiwan and Korean firm-site figures** are usually company-level, not consolidated.

## Blocked or unusable

- **KIND (kind.krx.co.kr):** robots.txt returned a web-firewall "request blocked" page, so I treated KIND as blocking
  us and read nothing there. DART is barred. Korean figures came only from firms' own pages.
- **Korean codes on cninfo:** my code regex also sent the 6-digit KRX codes to cninfo's topSearch (about 40 wasted,
  harmless lookups). One collided: DB HiTek's 000990 is also a Shenzhen A-share code, and that company's report was
  downloaded. I removed the record; nothing about DB HiTek was written. Future scripts should filter by country.
- **Innoscience** uploads: robots.txt disallows /mtsc/uploads.
- **Script-rendered counters:** Inari Amertron and Phison show 0 in their HTML.
- My first crawl misparsed curl's status line (content types with a space), so 175 home pages read as status 0. I
  fixed it and re-crawled those firms; their hosts therefore received the home-page request twice, well over 1.1 s apart.

## Process

- **Background PIDs (all mine, all stopped or finished):**
  - cninfo 2272: stopped by me to change the parser.
  - cninfo 3000: stopped by me to save text windows.
  - cninfo 3724: finished.
  - crawl 2897: stopped by me after the status bug.
  - crawl 3966: stopped by me at wrap-up, after 130 of 202 firms.
- The TPEx dataset fetch ran once as a harness background task and finished.
- **Downloads:** all PDFs and text files were deleted after parsing. `work/` keeps the JSONL extracts: the cninfo
  windows (`cninfo3.jsonl`), the crawl snippets and the Taiwan windows.

## Not reached

- **Crawl:** about 72 firms, mostly Korean small caps after Zaram, and the AI-chip startups.
- **Korean firms:** about 85 still lack headcount. With DART barred and KIND blocking, only firms' own pages remain.
- **Taiwanese annual reports:** most Taiwanese sites did not link an annual-report PDF from the pages crawled. A
  targeted IR-page pass, run with the raw-mode table solver in `work/tw_solve.py`, should add more.
- **Japanese firms:** Ibiden, Stella Chemifa, TESEC and the others with no website. Neither the outline pages nor the
  crawl had headcount.
- **US mid-caps:** most need 10-K figures, which are barred unless the IR host carries an annual report.
- **Sustainability-report PDFs found but not parsed:**
  - MKS ESG report 2026
  - Ichor ESG 2025
  - Ampleon 2025
  - uPI 2025
  - Unisem IAR2025
