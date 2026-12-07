# New firms: round 3 notes

Output: `new_firms.jsonl` holds 3 records: AFBI, Tsuru Capital and Linden Shore.

## Method

- I grepped `known_firms.tsv` for every candidate name, alias and guessed domain before researching it.
- I fetched firm homepages, contact and office pages with curl, guessing the domains. Raw pages are in `dl/`.
- I used the SEC IAPD JSON API (`api.adviserinfo.sec.gov/search/firm`) and the FINRA BrokerCheck API to check
  registration status. An adviser whose registration is "Terminated" or "ERA - Withdrawn" and that has no live website
  was treated as wound down.
- I downloaded AFBI's Form ADV PDF and extracted its offices, staff numbers and AUM.
- I geocoded addresses with Photon, 4 requests at about 1 per second, checking `countrycode`.
- I used all 10 web searches.

Nothing was blocked apart from LinkedIn (404 and 403). A few guessed domains failed to connect and I didn't retry
them.

## Included

| Firm | Category | Evidence | Confidence |
|---|---|---|---|
| AFBI (AFBI LP) | multi_strategy | Its site (afbilp.com) calls it a "quantitative multi-manager macro firm". Form ADV, amended 2026-09-22, gives RAUM $2.34bn, 22 employees, HQ at 200 Vesey St, 24th Floor, NYC, and one other office at 605 Lincoln Rd, Ste 303, Miami Beach. SEC-registered since 2024-10-02. | high |
| Tsuru Capital | prop_trading | Its site (tsurucapital.com/en, updated 2024-11-21) says "proprietary trading fund focused on options market-making", software in Rust. Only office: Holland Hills Mori Tower RoP #605, 5-11-1 Toranomon, Tokyo. The building was geocoded with Photon. Founding year and headcount aren't published. | high |
| Linden Shore (Linden Shore LLC) | crypto_quant | Its site says "Quantitative proprietary trading", "Trading 24/7/365", offices in "United States" and "Asia" (no cities named). A Handshake job post says it trades "a broad range of digital assets globally" and is located in New York, NY. Founded 2018 comes only from Bouncewatch, an aggregator, which also gives conflicting headcounts (18 vs "30+"), so `employees` is null. The Asia office is left out because its city is unknown. | medium |

## Already in the dataset (skipped)

- Marquette Partners, Tanius Technology, Edgestream Partners, Evergreen Statistical Trading and Boerboel Trading are
  all in `known_firms.tsv`.
- **Alpha Labs Capital** is AlphaLab Capital, which renamed itself Caladan (Pyth and Wellfound profiles). Caladan is
  in the dataset. Suggest adding the alias "AlphaLab Capital".
- **WorldQuant Millennium Advisors (WMA)** is the WorldQuant–Millennium joint venture that manages outside capital,
  about $30bn per Hedgeweek (2026-07-02, https://www.hedgeweek.com/worldquant-millennium-advisors-grows-assets-to-nearly-30bn/).
  It has no separate IAPD registration (searches return only Millennium Management), and I found no website or office
  of its own. Suggest adding the aliases "WorldQuant Millennium Advisors" and "WMA" to WorldQuant rather than creating
  a new firm.

## Excluded

**Defunct or wound down:**

| Firm | Reason |
|---|---|
| Eisler Capital | Discretionary macro, with no distinct systematic business found. All five SEC entities (US, UK, Malta, Jersey, DIFC) are INACTIVE; the US registration was terminated 2025-12-15. The domain doesn't resolve. |
| Seven Eight Capital | SEC registration terminated 2025-01-29; the domain is parked. |
| Jocassee Quantitative (Charlottesville, VA) | SEC registration terminated 2024-01-30; no website. |
| Saguaro Capital Management (Chandler, AZ) | Exempt reporting adviser status withdrawn (SEC 2023, Arizona 2025-07-01); its domain is for sale; no evidence of quant activity. |
| Ergoteles (Ergoteles LLC / Ergoteles Capital) | A systematic market-neutral equity firm in NYC (founded 2012), but its SEC registration was terminated 2024-02-22, the last ADV is from 2023, and co-founder Amit Manwani left in 2024 to start Quantessence. Likely wound down. Re-check if a tier list shows it hiring in 2025–26. |
| Cutler Group LP (San Francisco options market maker since 1994) | Its broker-dealer registration (CRD 31730) was terminated 2024-07-16. cutlerllc.com is a placeholder page showing only a "Business Continuity Plan" link, last edited 2024-06. cutlergroup.com belongs to an unrelated vanity maker. |
| Athena Capital Research | Known for the 2014 SEC HFT case, with nothing current found. athenacr.com doesn't resolve. |
| Galois | Galois Capital, a crypto fund, closed after FTX; its IAPD record is INACTIVE. |
| Byte Trading (London crypto market maker, founded 2021) | Its domain registration has expired. CB Insights reports Hex Trust acquired it in Feb 2025; that is the only source. |

**Not in scope:**

| Firm | Reason |
|---|---|
| Statar Capital (Miami) | Discretionary, fundamental and relative-value natural-gas futures fund. Its own media page lists "Fundamental, Relative Value, Natural Gas Trading". |
| Pace Stock Broking / PACE Group (India) | Its careers page lists HFT and quant research roles in Gurugram and Delhi, but its core business is retail broking and wealth management (700+ people, 300+ locations). That falls under the retail-broker exclusion. This is a judgment call if the user wants Indian broker HFT desks. |
| Cleat Street | Algorithms for sports-betting and prediction markets ("nearly $1 billion profitably deployed into sport betting markets"); its privacy policy describes sports analytics. Not financial markets. This is a judgment call if prediction-market makers become in scope. |
| Talos Trading | talostrading.com is the login app of Talos, a crypto trading-technology vendor. No separate prop firm was found. |

**Unidentified:** Ginkgo LLC, SVL, Fast Forward, MQI, QBR, Tricore and Mostrum.

- Ginkgo LLC: no trading firm found; ginkgollc.com is a parked domain.
- Mostrum: mostrum.com is an Italian software house.
- Tricore: tricorecapital.com is parked.
- SVL: one search found nothing.
- Fast Forward, MQI and QBR: not searched (out of budget).

## Source reliability

- **Highest:** firm sites and SEC IAPD/Form ADV, which cover AFBI, Tsuru and the registration status of the excluded
  firms.
- **Medium:** Handshake job posts.
- **Low:** aggregators (Bouncewatch, aum13f, CB Insights); I used them only for founding year and context.
