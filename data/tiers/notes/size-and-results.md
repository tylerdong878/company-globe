# size/ notes: objective size and performance figures

Output: `size.jsonl` has 33 lines: 7 `list` records (153 entries) and 26 `fact` records. Every `match` value was checked
against known_firms.tsv; none failed. Helper scripts are `add.py` and `gen_cn_pi.py`. Downloads are in `dl1/` and `dl2/`.

## Conventions
- `metric` uses the task's names. Some figures are in EUR or GBP, so the `unit` field (`eur_bn`, `gbp_bn`) overrides
  the `_usd_bn` in the metric name. **Always read `unit`.** No currency conversion was stored. Notes give approximate
  USD only as our own estimate.
- I added one metric outside the list, `ebitda_usd_bn` (Citadel Securities 2025).
- Extra per-entry fields: `net_gains_2025_usd_bn` (LCH), `aum_dec2024_usd_bn` (With Intelligence), `one_year_change`
  (P&I), and `status` (China 2025 list).
- China AUM bands use `unit: "cny_band"` and string values such as "800亿+" (RMB 80bn or more) and "100亿+".

## What was searched or fetched (16 searches, ~40 fetches)
- **Prop / market makers.**
  - Reuters and Bloomberg April 2026 coverage: Jane Street $39.6bn 2025 net trading revenue. Bloomberg March 2026:
    Citadel Securities $12.2bn and $6.5bn EBITDA. Bloomberg and Reuters: HRT $12.3bn.
  - 2024 figures: Jane Street $20.5bn, Citadel Securities $9.7bn, and HRT about $8bn. HRT 2024 is flagged
    `explicit: false` because it rests on a search snippet whose page now returns 404.
  - Company releases: Optiver 2025 (EUR), IMC 2025, Virtu FY2025 SEC 8-K, Flow Traders FY2025.
  - XTX: Finance Magnates' summary of the Companies House accounts, combining three UK entities in GBP.
- **Hedge funds.**
  - LCH Investments / Edmond de Rothschild top-20 table to end-2025: full table, parsed from the Forbes Mexico HTML.
  - Bloomberg 2025 returns tally via Fortune: 33 funds. Business Insider supplied Point72, Verition and Jain Global.
  - AUM tables:
    - P&I, as of 30 Jun 2025, via RankiaPro.
    - With Intelligence Billion Dollar Club, as of Jun 2025.
- **China.**
  - 私募排排网 via Jiemian: 55 quant 百亿私募 at end-2025, with 26 named. A 2025 return ranking.
  - 21世纪经济报道 (Jul 2026): 71 quant 百亿私募 at end-Q2 2026, with 24 named in AUM tiers.
  - 东方财富 (Oct 2026): 159 百亿私募 at end-Q3 2026.

## Blocked or not found
- **Full LCH table for the prior year (to end-2024):** not collected. Only the 2025 release is recorded.
- **No public figures found for these firms:**
  - Jump Trading / Jump Crypto, SIG, Tower, DRW: none found in 2023–2026 coverage.
  - Wintermute: the Companies House PDF of its 2024 group accounts (10882520, filed 21 Dec 2025) is a scanned image.
    It could not be read without OCR, so it was skipped.
  - Da Vinci, and the UK accounts of Jump, Optiver UK and SIG: not attempted, for lack of budget.
- **Hedge fund returns not found for 2025:** Renaissance (RIEF/RIDA), Two Sigma, Man AHL, QRT, Squarepoint, Capstone.
- **AUM editions not captured:**
  - With Intelligence end-2025 table: it sits behind a download. The article says AQR became #1.
  - P&I 2026 edition (Oct 2026): its figures were not public. RankiaPro says D.E. Shaw is #1 and Millennium #2.
  - Institutional Investor Hedge Fund 100: not searched.
- **Full name list of the 55 (end-2025) or 71 (mid-2026) quant 百亿私募:** found only in images or behind data platforms.
  Both China lists are PARTIAL. Big names known to be in the group but not named in the end-2025 text include 九坤,
  衍复, 佳期, 鸣石, 龙旗, 量派, 因诺, 茂源 and 天演. These do appear in the mid-2026 tier list.

## Reliability
- **High: audited or company-published figures.**
  - Virtu (SEC 8-K), Flow Traders, Optiver, IMC.
  - XTX: Companies House accounts summarised by Finance Magnates. It is a sum of UK entities and may include
    intra-group flows.
- **Medium-high: private firms reported by Bloomberg or Reuters.** Jane Street, Citadel Securities and HRT figures
  come from bond documents or people familiar. Most articles say "trading revenue" without "net", except Reuters on
  Jane Street (explicitly net). Initial estimates can be revised.
- **High for what it measures: LCH.** Net gains to investors, net of fees, since inception. This measures longevity
  and scale, not quant skill. Most of the top 20 are discretionary funds.
- **Medium: Bloomberg and BI returns.** The figures come from people familiar and are marked as initial estimates.
  Net of fees is not stated; Bloomberg's year-end tallies are usually net.
- **Medium: AUM.**
  - P&I counts discretionary hedge fund assets.
  - With Intelligence uses its own estimates. The two disagree a lot: AQR is 51.0 in one and 77.6 in the other.
  - Neither is firm-wide AUM.
- **Medium: China.** 私募排排网 and QIML counts are consistent across outlets (55 at end-2025, 71 at mid-2026). Tier
  bands rely on industry estimates, because Chinese private funds do not publish AUM.

## Firms rated highly by these sources but not in known_firms.tsv
- **LCH top 20:** TCI Fund Management (#5, record $18.9bn gain in 2025), Elliott, Viking, Farallon, Lone Pine, Soros,
  Baupost, Appaloosa, Sculptor, Egerton, Davidson Kempner, Pershing Square, Caxton.
- **AUM lists:** Elliott, TCI, Adage, Goldman Sachs AM, Wellington, GoldenTree, PIMCO, Ruffer, D1. BlackRock appears
  as a whole, but our dataset has only BlackRock Systematic.
- **2025 returns:** Melqart, Discovery, Soroban, Anson, Dymon, Kite Lake, Pinpoint, Taula, FIFTHDELTA, New Holland,
  Boothbay.
- **China:**
  - 凌顶投资 (a returning quant 百亿私募, 2025).
  - Top-ranked 2025 百亿 performers 远信投资, 复胜资产 and 久期投资. These are discretionary, so excluding them is
    probably fine.
- Nearly all are discretionary or macro managers rather than quant firms.
