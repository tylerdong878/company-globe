# figures: semiconductors round 3 notes

`review.jsonl` has 33 `update` records, all setting `employees` (`python ../check.py review.jsonl semi`: 0 issues).
No founders, products, founded or drops this round. Web searches used: 0. All pages read on 2026-12-14.

## Sources and reliability

- **cninfo annual reports (16, high reliability).** I looked up each company's orgId with cninfo's topSearch and
  listed its annual reports with hisAnnouncement/query. I downloaded the FY2025 年度报告 from static.cninfo.com.cn,
  which has no robots.txt (404). The figure is 在职员工的数量合计 at 31 Dec 2025, which is the parent plus its main
  subsidiaries. I checked that parent + subsidiaries = total in every case. Companies: Amlogic, JCET, Rockchip,
  3PEAK, ASR, Hua Hong (from the revised STAR-market report of 华虹半导体有限公司), Awinic, GalaxyCore,
  GigaDevice, Ingenic, Loongson, Shanghai Belling, Fudan Micro, SmartSens, VeriSilicon and Wingtech.
- **Japanese company-outline pages (5, high).** Tokyo Ohka (consolidated, 31 Dec 2025), Micronics Japan
  (consolidated, 30 Jun 2026), Tazmo (consolidated, 31 Dec 2025), Resonac (consolidated, 31 Dec 2025) and Tera Probe
  (308, Mar 2026). Tera Probe's page doesn't say whether its figure is consolidated.
- **Taiwanese annual reports on the firms' own sites (8, high, but company-level).** The 從業員工 / "Employee
  Information" table covers the listed company itself, not the consolidated group. I used each table's latest
  column: Airoha, ESMT, GMT, Taiwan Mask, Weltrend, Macronix, LeRain and Scientech.
  - Macronix also lists 256 subsidiary employees. I didn't add the two figures together.
  - Scientech's report is the older 2025年報, so its figure is as of 31 Mar 2025.
- **Other annual reports.** Sivers (Annual Report 2025, 130 at year-end) and indie (2025 annual report on its q4cdn
  IR host, "approximately 800 full time employees" at 31 Dec 2025).
- **Borderline: Amtech.** Its 267 (30 Sep 2026) comes from the FY2026 Form 10-K PDF that amtechsystems.com hosts
  under /investors/sec-filings. It is the firm's own copy, but the figure's only source is an SEC filing. A human
  should decide whether to keep it.
- **FormFactor.** The 2,300 comes from its undated About Us page.

## Open calls settled

- **Kulicke & Soffa HQ: both.** The "2025 Annual Report on 10K" on investor.kns.com has a shareholder letter that
  says "Kulicke & Soffa is headquartered in Pennsylvania and Singapore". Its cover gives a Singapore 554369 address
  and "1005 Virginia Dr., Fort Washington, PA 19034 (Address of principal executive offices)". K&S is not in
  known_semi.tsv.
- **Resonac's largest line: Semiconductor and Electronic Materials.**
  - Its Jan–Sep 2026 earnings summary (resonac.com, e_tanshin2026q3_1.pdf) gives segment revenue of ¥500,750m,
    against ¥121,695m and ¥141,909m for two other segments.
  - I couldn't extract the fourth segment's table cleanly. It is far smaller than ¥500bn, judging by the narrative.
  - An IR notice of 2026-07-06 announces a partial spin-off of Crasus Chemical.
  - `materials` stays.
- **Tickers:**
  - indie: INDI is confirmed by its 2025 annual report cover ("Class A common stock ... INDI The Nasdaq Stock Market
    LLC").
  - Allegro: ALGM is confirmed by an allegromicro.com press release of 5 Nov 2026 ("(Nasdaq: ALGM)").
  - Ichor, Navitas and GSI are still unconfirmed. Their IR pages are rendered by script, or returned 403 for GSI.
  - Our records already carry these tickers, so nothing changed.
  - POET's 20-F, on its investor page, also confirms "POET" on the Nasdaq Capital Market.

## For a human

- **Wingtech: 3,548.** This is the number the 2025 report states. It is far below Nexperia's size. Nexperia may have
  been deconsolidated after the 2025 control dispute, but I did not check this.
- **Taiwan Mask** fell from 1,241 (2024) to 817 (2025) in its own table, which may reflect a restructuring.
- **LeRain** has 27 staff. It qualifies only by its listing.
- **MOSPEC** reports 23 staff at the parent company (31 Mar 2025, 114-year-report.pdf), while its plants sit in
  subsidiaries. I did not write this figure.
- **SkyWater's** q4cdn "annual report" slot now holds IONQ-2025-Shareholder-Letter.pdf, which is consistent with our
  IonQ parent.

## Figures not used

- Soitec: "more than 2,200 employees" (AGM 2025 document).
- Entegris: "~9,000 Employees" on its about page, which conflicts with "~7,700" from round 2.
- Weebit: its FY26 ESG report states growth of "23 employees (+47%)" but no total.
- Himax: 2,238 at 31 Dec 2025 in its 2025 Annual Report. Himax wasn't missing a headcount, so this could serve as an
  update.
- Phison and M31: the annual reports were found, but I didn't parse their employee tables (Phison's 2025 Annual
  Report is on phison.com/wp-content/uploads/2026/06/).
- POET: its 20-F text gave no headcount sentence I could match.

## Blocked or unusable

- **DART:** robots.txt disallows /dsaf001/main.do and /report/viewer.do, so I read no Korean filings.
- **TWSE:** doc.twse.com.tw, mopsov.twse.com.tw and emops.twse.com.tw disallow us.
- **robots.txt denials:** Innoscience's upload path, Powerchip's shareholder handbook and impinj.com.
- **No robots.txt answer:** alitech.com and cohu.com.
- **403:** investor.mks.com, investors.formfactor.com, ir.blaize.com, investor.axcelis.com and ir.gsitechnology.com.
- **Q4 IR sites:** most render their report lists by script, so the HTML had no PDF links. I tried to read Q4's
  JSON report feed, but my permission system refused the call. I did not run it or try to work around the refusal.

## Process

- **Background PIDs:**
  - cninfo 2033: finished.
  - ir_us 2083 and ir_intl 2084: finished.
  - about crawl 2119: stopped by me because it found little.
  - ir_asia 2854 and 2875: stopped by me (a regex fix, then a switch to the Taiwan-only run).
  - Taiwan crawls 3663, 3664 and 3665: finished.
  - about_us 3992: stopped by me at wrap-up.
- **Concurrent runs:** up to three crawls ran at once, on separate firm lists. A shared CDN host could have seen two
  requests within 1.1 s from different processes. robots.txt was obeyed throughout.
- **Downloads:** all PDFs were deleted after pdftotext. I kept only the extracts in `work/*.jsonl`.

## Not reached

- About 33 Korean firms. DART is barred, and their sites hold no 사업보고서.
- Most US mid-caps, whose IR sites are script-rendered or return 403.
- About 20 Taiwanese firms whose IR pages had no annual-report PDF link in their HTML.
- Ibiden, Stella Chemifa and TESEC: their outline pages had no headcount.
- The AI-chip startups.
- Founders and products. I did no work on them this round.
