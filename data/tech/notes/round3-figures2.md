# Tech headcounts, wave 9c (tech_figures2): notes

Output: `review.jsonl` (employees records, checker `python ../check.py review.jsonl tech`), `rejected.tsv`.
Scripts in `s/` (`fig.py` cninfo + HKEXnews, `ir.py` non-US IR sites, `us.py` US ESG pages, `wk2.py` non-English
Wikipedia infoboxes, `add.py` writes review records). Parsed snippets in `out/*.jsonl`; all PDFs were deleted after
text extraction.

## Sources and reliability

- **cninfo annual reports (A-shares), very reliable:** the 2025 annual report's staff table, '报告期末在职员工的数量合计'
  (employees in service at 31 Dec 2025), for Anker, Dahua, Inspur, Unisplendour, East Money, Giant Network and Century
  Huatong. Search via cninfo's public `topSearch/query` + `hisAnnouncement/query` (robots.txt 404 = no rules), PDFs
  from static.cninfo.com.cn. Each total was checked against the table's own 合计 rows (job function and education sums).
  `pdftotext -layout` scrambles these tables; plain mode lists labels then numbers in order.
- **HKEXnews annual and interim reports, very reliable:** `prefix.do` gives the stockId, `titleSearchServlet.do`
  (t1code 40000) lists reports. 2026 interim reports gave figures at 30 Jun 2026 (Bilibili, KE, Baidu, NetEase, JD
  Health, Shein) or 30 Sep 2026 (Alibaba FY2027 interim). Meituan's and Kuaishou's interim reports say only 'no material
  change', so their 2025 annual reports (31 Dec 2025) were used.
- **Firms' own report PDFs:** WiseTech Global Annual Report 2026 ('~5,500 team members', 30 Jun 2026); Grab ESG Report
  2025 (12,012 full-time employees).

## Borderline calls for a human

- **Trip.com and Tencent Music:** figures come from their 2025 Annual Reports on HKEXnews. These are HKEX filings, but
  their text follows the firms' US 20-F wording. Drop them if an HKEX copy of 20-F content counts as an SEC filing.
  (Baidu, Bilibili, KE, NetEase, Alibaba use HK-specific interim reports, which have no SEC counterpart.)
- **Inspur:** 6,896 is the listed Inspur Electronic Information (000977) only; our record's website is inspur.com
  (the wider Inspur Group, which is much larger). Drop or re-scope if the record means the group.
- **Meituan 111,298 and Kuaishou 24,202** are full-time employees at 31 Dec 2025; both 2026 interims report no material change.
- **Grab:** 12,012 full-time employees only; 1,242 fixed-term and 3,956 agency workers left out.
- **WiseTech '~5,500'** is approximate (the report's regional chart sums to about 5,497).
- **JD Health 6,018** excludes part-time staff and interns, as the report states.
- **LG Electronics:** the 2025-26 Sustainability Report implies about 48,900 (45,984 = 94.1% of all employees) but
  states no total, so nothing was recorded.

## Dead ends (don't repeat)

- Script-rendered IR pages with no PDF links in HTML: kakaocorp.com/ir, obic.co.jp/ir, about.allegro.eu, promed.com.au,
  rea-group.com investor centre, sea.com, ir.fulltruckalliance.com. 403: ir.futuholdings.com, nykaa.com, cisco.com csr
  pages, dell.com ESG reports page. 500: futuholdings.com/en/esg.
- Non-English Wikipedia infoboxes (de/fr/sv/nl/lt/tr/zh/he/ko/ja) for the European and Asian private firms gave only
  old (2020-2023), undated or uncited figures; most of the European firms have no linked de/fr page at all.

## US ESG / impact reports (second half of the run)

- Recorded from the firms' own ESG reports: Motorola Solutions (~23,000, 2025 Corporate Responsibility Report), Visa
  (~34,100 at FY2025 end, 2025 Corporate Responsibility and Sustainability Report), Fiserv (38,161 at year-end 2025,
  2025 Sustainability and Impact Report workforce table), Amazon ('more than 1.5 million full- and part-time employees',
  2025 Amazon Sustainability Report) and Tyler Technologies ('more than 7,700+ team members', undated
  corporate-responsibility page).
- **Borderline:** Amazon's 1.5 million is a 'more than' floor and includes part-time staff; Motorola's is
  'approximately'; Tyler's is undated.
- Checked without a total: HP Inc. (sustainable-impact page), Zebra (sustainability report has percentages only),
  Cloudflare (2024 Impact Report gives hires, not headcount), Netflix (ESG page links only an old carbon study), eBay
  (only an assurance statement linked), Broadridge 2026 Sustainability Report (US diversity data only), Electronic Arts
  (sustainability page has no total; its 2026 report PDF was not read), Arista, Ciena, Bentley, Expedia, Palo Alto
  Networks (no report PDF in HTML).
- Blocked or missing: Cisco, Dell, Adobe, Autodesk, Akamai, NetApp, Supermicro (403); Uber (406); HPE and ServiceNow
  (robots.txt unanswered, so not fetched); guessed ESG URLs 404 for Garmin, Salesforce, Workday, CrowdStrike, Zillow,
  Gen Digital, Trimble, F5, Docusign, Take-Two.

## Not reached

- Annual reports for Pro Medicus, REA Group, Allegro, OBIC (有価証券報告書), Kakao and Paytm need direct PDF URLs (their
  IR pages are script-rendered). LG Electronics' Korean business report (사업보고서) would give a stated total.
- US firms past the first ~37 ESG pages tried; European private firms (Celonis, Personio, Doctolib and others) have no
  annual report source we can reach; UK Companies House PDFs for the big UK firms are scans (wave 9 note).
