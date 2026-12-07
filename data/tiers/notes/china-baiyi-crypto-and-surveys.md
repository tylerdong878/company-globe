# Round 11, tiers: notes

Checked 2026-12-02. I used about 70 tool calls and 12 web searches.

Outputs:
- `lists.jsonl`: 15 sources. None of them is in `have_sources.txt`.
- `pay.jsonl`: 7 figures.
- `scripts/`:
  - `match.py` maps Chinese names to `known_firms.tsv`.
  - `build1.py`, `build2.py` and `build3.py` write the records.
  - `txt.py` strips HTML.
- `dl/`: text extracts, plus the Eastmoney Q2 infographic (`em0630_tbl.jpg`), which is the evidence for the biggest record. Raw HTML has been deleted.

## Part 1: second sources for the 51 single-source firms

**26 of the 51 now have at least one new source.** Every match was checked against `known_firms.tsv` by `build3.py`.

**China: 20 firms.** One source does almost all of the work:
- **eastmoney-2026q2-baiyi-quant-aum-tiers.** This is the Eastmoney (东方财富 Choice) infographic "百亿量化私募2026Q2管理规模一览", published 2026-07-01.
  - The article text gives only the count in each AUM band: 4, 8, 6, 11, 9 and 35.
  - The infographic image names all 73 managers, and I read the names from it.
  - That gives second sources to Axiomquant, Beiyang, Bopu, Chaoliangzi, Dadao, HighFort, Innovation AM, Kilosun, Liangdao, Lu Min Tou, Qianxiang AM, Qianyan, Quantinv, Ruiliang, Shengfeng, Turing, Wenbo, Xiaoyong, Zhengding and Zhicheng Zhuoyuan.
  - 宽投资产 is matched to Quantinv, not JoinQuant (聚宽): the substring hit on 聚宽投资 was false.
  - Four names are unmatched and may be new firms: 腾胜投资, 展弘投资, 通怡投资, 博润银泰.

Four smaller 2026 百亿-band groupings back it up:
- 界面 2026-05: 27 of 71 named.
- 财联社 2026-09: 8 of 18 newcomers named.
- 私募排排网/新浪 2026-10: all 17 Q3 newcomers named. Most are discretionary funds; only 博普 and 华年 are quant.
- 上海证券报 2026-11: the 4 October newcomers.

**Crypto: 6 firms** (GSR, DWF Labs, Cumberland, Jump Crypto, Galaxy, EchoTrade). All the new sources are weak:
- **KuCoin blog, 2026-04.** "Top 4": Wintermute, DWF, GSR, Jump/Cumberland. It is an exchange's marketing blog and states no method.
- **Gitnux, 2026-11.** A scored top 10 that is "co-funded by several of the vendors assessed", with affiliate links. It is the only new source for Galaxy.
- **DailyCoin via edgeX, 2026-09.** Top 5 with no method.
- **Analytics Insight, 2025-06.** Partner-content byline.
- **Blockonomi, 2026-10.** A four-firm comparison that looks like an EchoTrade press release. It is the only new source for EchoTrade, so consider leaving it out.
- All of these rate the firms as liquidity providers, not as employers. That fits the earlier finding that crypto has no employer rankings.

**Still single-source: 25.**
- 3Red, Eagle Seven, HAP, Centiva, Voloridge, Grasshopper, Capstone, Graham, Scientech, Eqvilent.
- GMO, PanAgora, Man Numeric, Jacobs Levy.
- iRage, Dolat, Estee, NK Securities, Optimus Prime, Ebullient.
- Kronos, Peanut.Trade.
- Abama, JoinQuant, Parigain, XY Investments. These four are not in the Q2 百亿 list, so they were probably below 100亿 at mid-2026.

## Part 2: newer sources

- **efc-2026-ideal-employer-hedge-funds** (2026-11-30, about 19k voters). Only the top 3 are published: Citadel, Point72, RenTech.
  - The 2026 electronic-trading edition is not out yet: the guessed URL returned 404.
- **SEEK Top100 2026** (Australia). This is the successor to the GradConnection Top100, and gradconnection.com/top100/2026 now redirects to au.seek.com.
  - Only a winner and alphabetical finalists are published, with no ranks or sample size.
  - Investment Banking & Trading category: Citadel Securities won; the finalists include Optiver and SIG.
  - Small Internship category: IMC won.
  - I recorded each award as two tiers, winner above finalists.
- **WSO 2022 "Prop trading tier list?"** Two reply tier lists, read through web.archive.org because the live page returns 403.
  - They are OLD and place none of the 51 target firms.
  - They do add order among Chicago mid-tier firms: Belvedere, Transmarket, Gelber, Valkyrie, Wolverine, Old Mission, Group One.
- **Pay.**
  - Business Today, 2026-08-26, citing Bloomberg, on India intern pay: Quadeye, Graviton, IMC and Optiver.
    - This is the same Bloomberg story as the Multibagg records we already hold. Use it as corroboration and don't count it twice.
    - I halved the two-month figures to get monthly ones; the notes say so.
  - eFC, 2026-02: IMC US interns at $20k a month (from Levels.fyi), and one Jane Street Hong Kong graduate at $508k in 2024.
  - The Star/Bloomberg, 2025-09: IMC India interns at up to INR 1.25m a month.

## Blocked or dead ends

- **web.archive.org CDX:** it returned 502, 503 and 504, or timed out, on every try, with and without filters. No new Reddit threads from 2026-06 onwards could be listed, so Reddit/Wayback coverage of community lists is missing this round.
- **HTTP 403:** wallstreetoasis.com (new this round), cryptonews.com, dwf-labs.com, alpha-maven.com.
- **Paywalls:** IPE Top 500 2026 is members-only. P&I Best Places 2025 has no full winners list online; press releases name only the firms that issued them.
- **Kadoa location pages** (Chicago, New York, Boston, Mumbai, Gurgaon, Bangalore, Dubai): fetched, but they track only large firms. Of our targets, only PanAgora appears (Boston #7, 1 role). Since earlier Kadoa sources carry w=0, I didn't record them.
- **Tokenomist market-maker volume leaderboard:**
  - Rows 16–44, which include Kronos, Galaxy, DWF and Peanut.Trade, have no data.
  - The row order isn't sorted by volume.
  - I didn't record it.
- **Not employer lists, skipped:**
  - Quant Blueprint's "top 100 firms" page is an unranked directory.
  - businessesestate.com "Top 10 HFT in India" lists only global firms and states no method.
- **Indian domestic shops** (iRage, Dolat, Estee, NK, Optimus): two searches found no tier list or ranking. The Bloomberg/Star story mentions Optimus Prime, Estee and iRage only as HFT brokers or firms that are scaling up.
- **US mid-size prop shops and quant asset managers:** searches returned only lists we already hold (QuantVPS, Wall Street Quants, Quant Blueprint).

## Reliability, best first

1. **eastmoney-2026q2.** Complete AUM bands from a data vendor, and the band counts in the image match the text. It measures size only.
2. **efc-2026 hedge funds.** A large poll, but only 3 firms are published.
3. **cls, jiemian and cnstock China groupings.** Mainstream financial press using 私募排排网/AMAC data, but most of the lists are partial.
4. **SEEK 2026 awards.** A student vote, but the results are coarse, with no ranks.
5. **私募排排网/新浪 2026-10.** The vendor's own column; the vendor also distributes funds.
6. **WSO 2022 replies.** Single posters, and old.
7. **The crypto listicles.** Promotional. The Gitnux list is partly vendor-funded.

## For a human to decide

- **Completing eastmoney-2026q3.** Its record in `have_sources` is partial: the 100–150亿 band is unnamed. The Q3 article almost certainly carries the same kind of infographic, which would name all firms. Reading it would give a third source to most of the China firms above.
- **Dropouts from the 百亿 band.** These are noted in the records' `notes` but not recorded as tiers:
  - 上海证券报, 2026-10-20: fell below 100亿 in Q3 — 上海睿量, 海南盛丰, 国源信达, 量魁, 睿璞, 天算.
  - 2026-11-15: fell out in October — 超量子, 上海合骥, 上海德贝 and 15 discretionary firms.
  - Decide whether a "fell below 100亿" placement should count.
- **Weak crypto sources.** Decide whether they should count at all: KuCoin, Gitnux, DailyCoin, Analytics Insight and Blockonomi. If none of them counts, all 6 crypto firms stay single-source, and the total of firms with a second source drops from 26 to 20. Galaxy and EchoTrade each rest on one vendor-funded or promotional page.
