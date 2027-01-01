# Wave 9b, tech leads left by wave 9 (tech_cov_leads)

Output: `raw.jsonl` 8 records (`check_raw_tech.py`: 0 issues), `rejected.tsv` 8 rows. Parsed extracts in `out/`
(no raw pages kept); scripts in `work/` (s1-s6 fetch, build.py writes raw.jsonl). All reads 2026-12-15.

## Records and the figure behind each

| Record | Notability | Other facts |
|---|---|---|
| Shein | companiesmarketcap shein-global-holdings: $12.08bn (Dec 2026) | en Wikipedia: founded Oct 2008 (Nanjing), founder Chris Xu, HQ 112 Robinson Road, Singapore; "16,000+ (2024)" staff not used (N+ and uncited) |
| Bilibili | companiesmarketcap: $10.14bn at end-2025 ($5.10bn now) | en Wikipedia: founded 26 Jun 2009, founder Xu Yi, HQ Shanghai |
| Kanzhun | 5,346 employees (2023), en Wikipedia citing the firm's 2023 Annual Report on ir.zhipin.com | market cap end-2025 $9.83bn (under $10bn); founded 16 Jan 2014, founder Peng Zhao, HQ Beijing |
| Hithink RoyalFlush | 5,492 employees (2023), en Wikipedia citing the 2023 Annual Report (copy on file.finance.sina.com.cn) | founded 24 Aug 2001, founder Yi Zheng, HQ Hangzhou; products Tonghuashun, iFinD |
| Grafana Labs | $3bn valuation, Aug 2021 (Bloomberg, via Wikipedia's unicorn list) | HQ New York: privacy policy postal address 165 Broadway, 23rd Floor (Census geocoder match); founders from grafana.com/about/grafana-labs/ |
| Checkr | $4.6bn valuation, Aug 2021 (Bloomberg, via unicorn list) | HQ San Francisco: privacy policy address 1 Montgomery St (Census match); Denver office from Greenhouse board `checkr` (3 Denver-only plus 12 Denver/SF postings) |
| PointClickCare | US$4bn valuation, Jan 2021 (Globe and Mail, via unicorn list) | privacy policy: "headquarters in Mississauga, Ontario"; 5570 Explorer Drive; Toronto office from contact page (wave 9 read); Dave Wessinger "Co-Founder and CEO" |
| Clio | "$5-billion valuation" (BetaKit, 2026-06-10) | "Burnaby, BC-based" (BetaKit 2026-05-14, 2026-06-10); New York office (BetaKit 2026-06-05); Jack Newton co-founder (BetaKit 2026-04-02) |

## Sources and reliability

- companiesmarketcap per-company pages: good; its `search.do` returned empty bodies, and slugs insta360,
  hithink-royalflush, kingsoft-office are 404, so the A-share firms still have no market-cap source.
- en Wikipedia infoboxes and the List of unicorn startup companies (946 rows parsed; citations read from the page).
  The cited Bloomberg and Globe and Mail articles were not opened.
- Firms' own pages: rippling.com (JSON-LD addresses), clickhouse.com, grafana.com, checkr.com, pointclickcare.com
  privacy/about pages worked; clio.com returned 403 on every page; clay.com/privacy has no address.
- SiliconANGLE REST search returned 403 (blocked); TechNode search gave no market values; BetaKit search worked.
- US Census geocoder: both street addresses matched (165 Broadway came back with ZIP 10007).

## Borderline calls for a human

- Kanzhun and Hithink qualify only on 2023 headcount from annual reports cited by Wikipedia (not opened by us).
- Shein HQ is Singapore per Wikipedia; it was founded in Nanjing. Confidence medium.
- Grafana Labs HQ: the privacy page gives a postal address in New York but does not say "headquarters".
- Clio: BetaKit also calls it "Vancouver-based" (2026-06-05); HQ set to Burnaby. The $5bn valuation's round month is not
  stated, so funding_note says "reported June 2026". The New York office is called a US headquarters in BetaKit's URL.
- Categories: Kanzhun `consumer_internet` (recruitment marketplace); Hithink `fintech` (financial data and trading app);
  Checkr, PointClickCare, Clio `enterprise_software`.
- Checkr: 2 Nashville postings not added (on-site status not checked). Founders and founding years left empty for
  Checkr, Grafana Labs (prior round mentions 2014 as Raintank, unsourced here), PointClickCare and Clio.
- ClickHouse: notable, but its only address is a law firm's c/o address in Redwood City; Wikipedia says "incorporated in
  San Francisco" and "headquartered in the San Francisco Bay Area". Rejected; a human could accept San Francisco.
- Rippling: rippling.com JSON-LD lists San Francisco (430 California Street), New York, Seattle, Austin, Sydney
  (Barangaroo), Bengaluru, Dublin, London, Minneapolis and more; only the notability source is missing (TechCrunch).

## Not reached

Market caps for Kingsoft Office, Hundsun, Kingdee, Insta360 and Tongcheng Travel (no exchange page tried: SSE/SZSE
and HKEX market-data pages are script-driven); office lists for Shein, Bilibili, Kanzhun and Hithink.
