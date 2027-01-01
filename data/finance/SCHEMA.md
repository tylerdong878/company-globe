# Finance dataset: schema

Banks, brokers and the firms that manage, raise and trade money: investment banks and brokers, universal and
commercial banks, asset and wealth managers, private equity and private credit, discretionary hedge funds, and the
exchanges and infrastructure markets run on. Quant, systematic, multi-strategy and prop-trading firms are in the quant
dataset, and fintech, payments and crypto companies in the tech dataset; AI-native, chip, aerospace, quantum and
biotech companies have their own datasets (`known_*.tsv`). The record format follows the AI dataset's
(`SCHEMA_ai.md`).

## Inclusion criteria

| `category` | What it covers |
|---|---|
| `investment_bank` | Investment banks and brokers: bulge-bracket and elite-boutique advisory and trading firms, and broker-dealers (Goldman Sachs, Morgan Stanley, Jefferies, Nomura, Evercore, Lazard, PJT Partners, Centerview Partners, Moelis, Perella Weinberg, Houlihan Lokey, Rothschild & Co). |
| `universal_bank` | Universal and commercial banks: the largest global and national banking groups (JPMorgan Chase, Bank of America, Citigroup, Wells Fargo, HSBC, Barclays, BNP Paribas, Deutsche Bank, UBS, Santander, Mitsubishi UFJ, ICBC, HDFC Bank, Royal Bank of Canada). Custody and trust banks count here (BNY, State Street, Northern Trust). |
| `asset_manager` | Asset and wealth managers: traditional, ETF, mutual-fund and private-wealth managers (BlackRock, Vanguard, Fidelity Investments, Capital Group, PIMCO, Amundi, T. Rowe Price, Invesco, Franklin Templeton, Schroders, Julius Baer, Pictet). |
| `private_capital` | Private equity and private credit: buyout, growth, infrastructure, private-credit and real-estate private-equity managers, and the largest venture firms (Blackstone, KKR, Apollo, Carlyle, Brookfield, EQT, CVC, Ares, Blue Owl, TPG, Warburg Pincus, Thoma Bravo, Partners Group, Sequoia Capital, Andreessen Horowitz). |
| `hedge_fund` | Hedge funds whose investment decisions are discretionary or fundamental only: long/short equity, global macro, credit, event-driven and activist funds run by people (Viking Global, Lone Pine Capital, Pershing Square, Third Point, Baupost Group, Davidson Kempner, Farallon, TCI Fund Management, Egerton Capital, Coatue). A fund already in `known_quant.tsv` stays in quant. |
| `market_infra` | Exchanges and market infrastructure: stock, derivatives and commodity exchanges, clearing houses and securities depositories, market-data and index providers, and credit-rating agencies (CME Group, Intercontinental Exchange, Nasdaq, LSEG, Deutsche Börse, Hong Kong Exchanges and Clearing, Japan Exchange Group, Euronext, Cboe, DTCC, Euroclear, S&P Global, Moody's, MSCI, FactSet, Fitch Ratings). |

A firm with several lines takes its largest by revenue, from its latest annual report's segment table. Record
borderline calls in NOTES.md.

**It must also be notable.** Include an active firm that meets at least one of these:
1. It is listed on a stock exchange with a market capitalisation of USD 5bn or more at some date in 2025 or 2026,
   from a source that states it (the exchange, the firm's investor pages, an annual report, a dated news report,
   companiesmarketcap.com).
2. Its assets under management are at least USD 100bn for an `asset_manager`, USD 20bn for a `private_capital` firm
   or USD 5bn for a `hedge_fund`, as a dated figure from the firm's own pages or a filing other than the SEC's (an
   annual report, a non-US regulator's register, a fund prospectus). SEC Form ADV regulatory AUM does not count: it is
   gross and includes borrowed money.
3. It has 2,000 or more employees, as a dated figure stated by the firm, its annual report or a company register.
   Floors ("2,000+", "over 5,000") and undated "about N" lines do not count.

**Exclude:**
- Quant, systematic, multi-strategy and prop-trading firms and market makers, which belong to the quant dataset
  (`known_quant.tsv`: Bridgewater, Man Group, Marshall Wace, Brevan Howard, Millennium, Citadel, Point72, Jane Street).
- Fintech, payments and crypto companies, which belong to the tech dataset (`known_tech.tsv`: Visa, Mastercard,
  PayPal, Stripe, Adyen, Robinhood, Interactive Brokers, Coinbase, Nubank, Revolut). A firm already in
  `known_tech.tsv` or `known_ai.tsv` stays there.
- Insurers (an asset manager owned by an insurer, such as PIMCO under Allianz, is in with `parent` set; the insurer
  is not), credit unions, and small regional, savings, cooperative and retail banks: such a bank is in only if it
  clears bar 1, or is unlisted with 10,000 or more staff.
- Consulting and accounting firms, central banks, development banks, sovereign wealth funds, public pension funds and
  family offices (note candidates in NOTES.md instead).
- Russian, Belarusian and Iranian state banks, any firm on a US (OFAC), UK or EU sanctions list, and firms that are
  defunct or were absorbed into another company.

**One record per company,** under its best-known name, with the group name in `aliases`. A subsidiary gets its own
record, with `parent` set, only if it recruits under its own brand from its own headquarters (PIMCO under Allianz,
Fidelity International apart from Fidelity Investments); a bank's investment-banking or asset-management division
stays inside the bank. An acquired firm that no longer operates as its own brand is left out.

## Sensitive sites (binding)

- Pin offices only: never data centres, cash or bullion vaults, cash-processing centres, or disaster-recovery and
  backup trading sites.
- Never pin a person's home, a family office or a registered-agent address.

## Line format

As `SCHEMA_ai.md`'s (the keys `name, aliases, native_name, website, category, tags, founded, hq_city, hq_country,
description, parent, funding_usd_bn, funding_note, employees, founders, products, notable_models, offices, sources,
confidence`), plus `aum_usd_bn` and `aum_note`, with:
- `description`: one or two plain sentences on what the firm does and for whom, at most 300 characters, no
  promotional wording.
- `products`: up to five flagship funds, platforms or services by brand name (iShares, Aladdin, Bloomberg Terminal,
  MSCI ACWI). Deals, share classes and named service desks are not products; `[]` when there are none.
  `notable_models` stays `[]`.
- `funding_usd_bn` stays null (fund commitments, AUM and balance sheets are not funding). `funding_note`: listed firms
  put the listing ("Listed on NYSE (BLK)"); a private firm says so ("Private partnership"); a division leaves it null
  and sets `parent`.
- `aum_usd_bn` / `aum_note`: for `asset_manager`, `private_capital` and `hedge_fund` firms, the latest assets under
  management the firm states, in USD bn, converted at the rate on the figure's date; `aum_note` gives the figure as
  stated, its date and source ("USD 11.6tn at 30 Sep 2025, Q3 2025 results"). Never SEC regulatory AUM. Banks,
  brokers and market infrastructure keep both null.
- `employees`: the latest headcount a dated source states (annual report, the firm's site, a register), never a
  range, a floor ("over 1,000") or a job-posting count.
- `offices`: HQ plus the firm's regional headquarters, major hubs and technology and operations centres, as its own
  pages list them: up to 15, or 25 for firms with 10,000 or more employees, 50 with 50,000 or more and 100 with 150,000 or more. Never retail branches,
  ATMs or wealth-advisor storefronts.
- `tags`, for example: `m_and_a`, `sales_trading`, `equity_research`, `prime_brokerage`, `retail_banking`,
  `corporate_banking`, `wealth_management`, `custody`, `etf`, `mutual_funds`, `fixed_income`, `buyout`,
  `growth_equity`, `infrastructure`, `real_estate`, `private_credit`, `venture`, `secondaries`, `long_short_equity`,
  `global_macro`, `credit`, `event_driven`, `activist`, `exchange`, `derivatives`, `clearing`, `market_data`,
  `index_provider`, `credit_ratings`, `public`, `division`.

## Several sites in one city; office caps

An office may carry an optional `"site"`: a short neighbourhood, campus or building name such as `"Kendall Square"`
or `"Building 92"` (not the city's name; at most 60 characters). Offices are one per city, except that a firm may keep
two or more offices in one city when every one of them has a different `site` and a street-level pin
(`"precision": "address"`, the building's coordinates) more than about 150 m from the others. Anything else in one
city (no label, a city-centre pin, pins closer than 150 m) collapses into one office. In a new firm's record, list
each site as its own office. To add a second site in a city a firm already has, use one review record: a
`set_coords` entry that gives the existing office its `site`, street `address`, `lat`, `lng` and
`"precision": "address"`, and the new office in `add_offices` with its own `site` and street pin. A `set_coords`
entry with a `site` targets that site (or labels the city's unlabelled office); without one it targets the city's
first office. `remove_offices` still drops every office in the city. Offices besides the HQ are capped by employees:
15; 25 at 10,000 or more; 50 at 50,000 or more; 100 at 150,000 or more (staging trims extra adds and the checkers
flag them).
