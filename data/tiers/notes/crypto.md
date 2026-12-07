# Crypto firms: employer evidence (round 3), notes

Checked 2026-11-30. Used about 55 tool calls and 10 web searches (two of the searches were refused because of their domain filters).

## Outputs

- `lists.jsonl` (2 sources):
  - `quantt-2026-11-firm-pages-entry-pay-bands`: Quantt's estimated entry-level pay band from all 116 `/quant-firms/` pages. 62
    pages carry a band, which gives 8 tiers. Every page uses the same template, so the firms can be compared directly.
    - **Wintermute** gets $150K–300K. That is the same band as Flow Traders, below XTX and DRW ($200K–350K), and below Jane Street,
      HRT and Jump ($300K–500K).
    - The crypto pages for Amber Group, Cumberland, Galaxy, Paradigm and Talos have no band.
  - `techinterview-2026-07-wintermute-interview-guide`: says Wintermute's pay is "comparable" to Jump Crypto, Citadel Securities
    crypto and Jane Street crypto, and higher than Galaxy for senior trading roles. **Low credibility:** it cites no sources and
    reads as generated text.
- `pay.jsonl` (107 rows). Ranges are stored as two rows, `stat` low and high. FX rates are stated in each row's `notes` and were
  assumed by me: EUR 1.16, GBP 1.34, HKD 0.128.
  - **Posted pay, 71 rows:**
    - Taken from the firms' own Greenhouse, Lever and Ashby APIs, or from tradermath.org firm pages, which summarise the firms' ads.
    - Firms: Wintermute (NY traders, $210–240k base), Cumberland (DRW ads, software engineers $175–225k), Galaxy (quant trader
      Associate/VP $150–200k), FalconX (trader $106–167k), Group One (quant researcher $175–225k, trading analyst $100–120k, intern
      $35/h), Geneva (interns $30–40/h), Valkyrie (quant researcher $155–190k, junior software engineer $140k), Wincent (software
      engineers €80–150k, quant research intern €5,000/month), Flowdesk, Amber, Humbility, Midpoint.
    - Non-quant roles (compliance, legal, sales, business development, design) were dropped.
    - Three Valkyrie ads were created between 2018 and 2022 and are still listed. Their rows are flagged OLD.
  - **Wintermute only:**
    - The Quantt and techinterview estimates.
    - 2021 UK accounts as reported by Share Talk (2023-01): $83m paid to 36 UK staff, an average of $2.3m. It is older and
      second-hand.
  - **levels.fyi intern file:**
    - Crypto quant firms in it: Tokka Labs and Wincent, one row each, and both rows are already in `data/tiers/pay.jsonl`, so
      they are flagged DUPLICATE. Galaxy has 2 rows but no pay figure.
    - Exchanges, with `match` null as comparators only: Coinbase ($50–60/h SWE in SF/NYC), Gemini, Circle, Ripple, BitGo,
      Anchorage and Binance.
    - Not in the file: Wintermute, Jump Crypto, GSR, FalconX and Cumberland. Jane Street's file rows carry no crypto tag.
- `careers.jsonl` (105 rows): all 100 crypto_quant firms plus Geneva Trading, Group One Trading and Valkyrie Trading. Wintermute and
  B2C2 were already crypto_quant.
  - Coverage: 55 careers URLs, and open-role counts for 25 firms. `in_round2` marks the 8 firms already in
    `data/careers/careers.jsonl`.
  - The five named firms:
    - Wintermute: Lever `wintermute-trading`, 18 roles, 0 early
    - B2C2: Greenhouse `b2c2@eu`, 5 roles
    - Geneva: Greenhouse `genevatrading`, 12 roles, 4 early
    - Valkyrie: Lever `valkyrietrading`, 5 roles
    - Group One: applicantpro `group1`, 11 roles. Counts come from Kadoa because applicantpro has no public API.
  - Cumberland's 15 roles are DRW postings with "Cumberland" in the title, taken from Kadoa.
  - Jump Crypto has its own Greenhouse board `jumpcrypto` with 2 London campus crypto researcher roles.
  - Three slug-probe matches were wrong and were rejected:
    - Dexterity (`lever:dexterity`): a robotics company
    - Raven Trading (`greenhouse:raven`): Raven StealthCo, a biology company
    - Reform (`ashby:reform`): a start-up in San Francisco
  - Tools: `careers/careers.py` is the round-2 script, repointed. `scripts/build.py` builds the three files, and
    `scripts/quantt.py` scrapes the Quantt pages.

## Searched, and what was blocked

- **Blind:**
  - `anybody-heard-of-wintermute`, `crypto-prop-trading-shopscrypto-market-makers` and `crypto-prop-shop-vs-established-hft` all
    return HTTP 402 to WebFetch.
  - None of the three has a web.archive.org snapshot.
- **Reddit, Blind and WSO through the archive:**
  - Prefix CDX queries filtered on crypto words returned a 504 or nothing.
  - The Reddit crypto threads we know of are already in `have_sources`.
  - WSO: no crypto thread found.
- **Search filters:** WebSearch refuses reddit.com and businessinsider.com as domain filters.
- **eFC:**
  - `hft-pay-london` (2026-03) is already a source. It says only that Wintermute "paid more than" HRT and Jump, with no figure.
  - The 2021 article on crypto pay covers Coinbase only.
  - No eFC, Bloomberg, The Block or CoinDesk article on GSR, Keyrock or Flowdesk graduate pay, or on Wintermute bonuses, turned up.
- **Lever:** Wintermute's Lever API and hosted pages carry no pay text. The $210–240k figure comes from the tradermath listing.
- **Not used:**
  - The Google Sheet "tier list" (`1saqKNeo…`) ranks crypto *investors* for token deals, not employers.
  - Quant Blueprint's salaries page has no crypto firms.

## Reliability

1. Posted ranges in the firms' own ads: high. These are mostly US roles, and the levels are mixed.
2. tradermath listings: medium-high. They quote the ads' own wording.
3. Quantt bands: medium-low. They are estimates, but on one consistent scale.
4. Share Talk 2021 accounts: medium. It is a secondary report of a filing, and older.
5. techinterview.org: low.

## Coverage verdict

There is still **no real employer tier list of crypto firms**.

- **Wintermute:** now has enough comparing sources (the existing eFC article, Quantt and techinterview) plus posted pay.
- **Galaxy and Jump Crypto:** one weak comparison each (techinterview) and some posted pay.
- **Cumberland, FalconX, Group One, Geneva and Valkyrie:** only posted pay, which compares directly with tradfi postings, e.g.
  Five Rings and HRT graduate base of $300k at quantblueprint.com/salaries.
- **GSR, B2C2, Keyrock, Auros, Portofino, Amber, QCP and Presto:** no pay or comparison found. Their US and UK ads state no ranges.

## Candidate firms to add

These come from sources that are not employer evidence:

- Paradigm: a crypto RFQ venue, labelled "Crypto Market Maker" by Quantt
- Talos: trading technology
- Bastion Trading: already in the dataset, as prop_trading. A search snippet describes it as a Hong Kong crypto trading firm
  founded in 2014 by ex-JPMorgan, UBS, Morgan Stanley and Optiver traders, so consider re-categorising it.
- None of these is a strong candidate.
