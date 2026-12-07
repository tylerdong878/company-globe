# Pay agent, round 2: notes

Outputs: `pay.jsonl` has 334 figures covering 72 known firms, all matched to known_firms.tsv. 71 of those firms have an intern or
new-grad figure. `lists.jsonl` has 4 comp rankings: levels.fyi EOY 2024 entry SWE, EOY 2025 entry SWE, EOY 2025 entry DS,
and the TraderMath graduate-base tiers. Scripts are in `scripts/` and raw downloads in `dl/`.

## What I searched / fetched
- **levels.fyi internship data**: `https://www.levels.fyi/js/internshipData.json` (gzip, 15,020 rows, years 2019 to 2027). It
  produced 206 records for 68 firms: median hourly per firm x role x year x city, years 2024 to 2027, plus each firm's latest
  2022/23 row when it had nothing newer (flagged "OLDER"). Titles map to intern_swe, intern_qr and intern_qt. The hourly figure
  is levels.fyi's own number, converted to USD by levels.fyi (monthly x 12/52/40).
- **levels.fyi End of Year Pay Reports 2024 and 2025**: parsed from data embedded in the pages (`var stats2024`, and the 2025 JSON).
  These are entry-level SWE and DS top-7 lists across all industries. Neither report has an internship table.
- **levels.fyi company pages**: I got only the Jane Street and Citadel SWE pages. Citadel has a single SWE level with median
  yoe 5, so it is recorded as level "all".
- **TraderMath** salary guides (updated 2026-09-28): the intern table and graduate base pay, both from firms' own ads, plus Da Vinci.
- **eFinancialCareers**, via WebFetch:
  - electronic-trading-summer-internship-pay (2026-08)
  - highest-paying-internships-finance (2026-07)
  - niche-quant-trading-internships (2025-03)
  - hft-interns-earning-60k (2025-09)
  - 2025-quant-interns-$5k/week (2025-01)
  - IMC $425k return offers (2025-08)
  - G-Research £200k juniors (2025-09)
- **OpenQuant** `/salaries` table: 6 rows only, undated. The blog post on quant pay dates from 2022 and has nothing by firm.
- **Quantt**:
  - internships guide (2026-08)
  - quant-trader-salary (2026-09)
  - UK salary guide (by role and firm type only, so not recorded)
  - Jane Street, Optiver and Jump firm guides, which hold the UK, London, Amsterdam and Sydney figures
- **Press**: Fortune (2026-07-10), on SIG, Jane Street and Citadel intern pay.
- Web searches used: 7 of the 12 allowed.

## Blocked / not found
- **levels.fyi company pages**: an AWS WAF challenge (HTTP 403/202) came back after about 3 requests. One later probe returned
  200, but the next request was refused again, so I stopped. Per-level SWE/QR/QT medians for most firms are therefore missing.
  The internship JSON and the report pages worked fine.
- **eFinancialCareers**: refuses curl (HTTP 405). Its pages read normally through WebFetch.
- **Wall Street Oasis**: compensation reports are paywalled, so I did not attempt them.
- **The Student Room**: the search found no threads with London pay figures.
- **Business Insider**: the search found no new-grad pay article.
- **GitHub and Google Sheets**: no 2024 to 2026 intern-pay compilation turned up. The quantprep 2022 repos are already in have_sources.
- **TraderMath NY "filed base pay"**: this table is H-1B data, which round 1 already covered and found misleading, so I skipped it.

## Reliability
- **levels.fyi internship list: medium.** It is crowd-sourced, many firms have only n=1 (only a few rows are
  "verified"), and figures can be stale or mislabelled. Outliers to discount:
  - Squarepoint QR London $11.54/h
  - Citadel Securities QT NY $34.62/h
  - DTL Singapore $14.42/h
  - Optiver "Amsterdam, Canada"

  It is still the best single comparable intern dataset: same units, many firms, 2026 and 2027 cohorts.
- **levels.fyi EOY reports: medium-high** for ranking. They show medians, but sample sizes are not given and the lists mix all industries.
- **TraderMath: high** for what firms advertise, because each figure comes from a job ad. It covers base pay only, has few firms,
  and overlaps with the job-board agent's data.
- **eFC: medium-high.** Most figures come from job ads or levels.fyi. The insider claims (IMC $425k, G-Research £200k) are
  unverified. eFC's "Optiver $30k+ per week" is probably a unit error, so I did not convert it.
- **Quantt guides: low.** They are estimates and contradict job ads; for example they put Jane Street's NY base at $200k when its
  ads say $300k. Use them only for UK, Amsterdam and Sydney colour.
- **OpenQuant: low.** It has 6 single submissions with no dates.
- **Conversions are ours.** Where a source gives a weekly or monthly figure, `hourly_usd` is our conversion (weekly/40, or
  monthly x 12/52/40), and the `notes` field says so. Non-USD figures are kept in `notes` with the USD fields left null, except
  where the source itself gave a USD figure.

## Candidate firms to add
- **InfiniteQuant**: a search snippet showed a Summer 2026 QR internship at $6k to $10k a month on SmartRecruiters. It is already in known_firms.tsv but I did not record a figure for it.
- **Spark Investment Management**: rated "niche/high-paying" by eFC. It is already in known_firms.tsv but has no aliases.
- **Unmatched levels.fyi intern companies** worth checking: Tsuru Capital, Seven Eight Capital, Bracebridge Capital, Farallon,
  Saguaro Capital Management, QuantCo, Talos Trading, Cleat Street Capital. None of them matched a known_firms name.
