# funds agent: notes (round 2)

Scope: employer rankings and standing for hedge funds, multi-managers, systematic asset managers, CTAs and crypto quant firms.
Outputs: `lists.jsonl` (39 sources), `size.jsonl` (43 facts). All `match` values were checked against known_firms.tsv (61 distinct firms matched, no bad matches).
Budget: about 60 tool calls, 11 web searches.

## What was collected

| Source | Records | Reliability |
|---|---|---|
| **eFC Ideal Employer 2025-26 full report (PDF, Oct 2025)** | 8 top-10 tables: hedge funds, electronic trading, compensation, rewarding careers, culture & integrity, wellbeing, young people, asset management | Good for perceived prestige: 15k+ votes, method stated (2:1 first/second-choice weighting, log down-weighting of low-vote firms). It is a perception survey. The PDF was found on a public alumni-site copy (alumni.monaco.edu); eFC gates the original behind a form. This fills the gap where round 1 had only the top 3-4. |
| eFC 2023 hedge funds article | top 4 (Citadel, Bridgewater, RenTech, Millennium) | Article only; the full 2023 and 2024 tables were not found. |
| **Built In Best Places to Work 2025 and 2026** (Chicago, NYC, Boston, Austin; all sizes, midsize and large) | 20 rankings | Moderate. Companies opt in and are scored on comp, benefits and programme data the companies submit themselves. Rank = page order. Only prop firms and Citadel appear (DRW, Belvedere, Wolverine, PEAK6, HRT, Optiver, Citadel Securities, Citadel, Simplex). No hedge funds, CTAs or crypto firms. |
| **SG CTA Index 2026 and 2025 constituents** (20 largest CTAs open to investment) and **SG Trend Index 2026 and 2025** (10 largest trend followers) | 4 groupings | High as a size signal: the index provider's own rule and PDF. The PDF goes back to 2014 if older years are wanted. |
| **LCH Investments Top 20 Great Money Managers to end-2025** (table image via Hedge Fund Alpha, Jan 2026) | 1 ranking + AUM and gains facts | High; a long-running and widely cited estimate. It ranks lifetime dollar gains, and the list is mostly discretionary firms. |
| **P&I largest hedge fund managers** (assets at 30 Jun 2025, reproduced by Rankia Pro, Nov 2026) | 1 ranking (20) + AUM facts | Good. It copies a paywalled P&I table. |
| P&I Largest Money Managers 2025 PDF | AUM facts for Dimensional, Man Group and Acadian | High. No other quant specialist appears in the text. |
| **HFM / With Intelligence Hedge Fund Performance Awards US 2025 and 2026** | 2 groupings | Moderate. Funds enter themselves and a panel judges them. Winners include D. E. Shaw, Citadel, Millennium, Graham, Magnetar, WMA, Schonfeld, Verition, AQR (Management Firm of the Year 2026), Metori and Global Sigma. |
| Quant Enthusiasts Substack (Jul 2026) | per-head facts: Jane Street 2025 net trading revenue $39.6bn, about 3,500 staff, "close to $9m profit per head"; HRT about $12.3bn revenue with about 900 staff; Citadel Securities about $12.2bn revenue | Low to moderate. A secondary blog, paid post (preview only), that gives no inline sources. |
| EEA ops-finance page (2026): crypto market-maker share bands (Wintermute 20-30%, Cumberland 20-25%, GSR and B2C2 15-20% each) | 1 ranking, `explicit: false` | Low to moderate. The bands are unsourced, and the page itself says no reliable public leaderboard exists. |
| CoinGape top crypto market makers 2026 | 1 ranking | Low. A listicle with likely paid placement (EchoTrade ranked #1). Included for coverage only. |

## Blocked or not found
- **r/quant thread 1op3gov (PnL per head):** Wayback has no capture under any host variant (reddit.com, www, old, np, new, the comments short link, redd.it; CDX prefix searches). Wayback was briefly "temporarily offline" during the first attempt; later checks show the service up but no snapshot exists. Per the brief I did not fetch reddit.com or redlib mirrors. **No per-firm figures from the thread.**
- **eFC:** curl gets HTTP 405 (bot block). WebFetch read the 2023 hedge-fund and 2025 asset-management articles. The eFC report page is gated.
- **Fortune / GPTW Best Workplaces in Financial Services 2025** (large and small/medium): fetched, with no quant or trading firms on either list. Nothing was recorded.
- **Not searched (budget):** Crain's Best Places to Work, Glassdoor/Comparably awards, Vault, EuroHedge/HFM European awards (the 2025 page held little text), Risk.net awards, BarclayHedge AUM tables (not public), and the full eFC 2023-24 and 2024-25 report PDFs.
- **Kaiko:** publishes depth and concentration by exchange, not by market maker. No public market-maker ranking from Kaiko, The Block or CoinDesk was found.
- The HFM US Quant Awards stopped after 2022, so they were not recorded (too old).

## Candidate firms to add (rated or listed by sources, not in known_firms.tsv)
- **AFBI** (2026 SG CTA Index member, AFBI Multi-Strategy 10 Vol)
- **PIMCO** (Trends Managed Futures; member of the SG CTA and SG Trend indices; HFM winner)
- **Statar Capital** (HFM US CTA/Managed Futures 5y winner in 2025 and 2026)
- **WorldQuant Millennium Advisors (WMA)** (HFM 2025 Quantitative >$1bn winner; WorldQuant–Millennium JV)
- **BeLiquid Agency** (crypto; low-quality source)
- Not quant, but present in the rankings: Elliott, TCI, Viking, Farallon, Capula (already in known), GoldenTree, Davidson Kempner, and Coinbase / Binance (which rank in eFC's fintech, wellbeing and rewarding-careers tables).
