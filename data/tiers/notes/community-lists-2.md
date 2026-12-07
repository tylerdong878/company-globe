# Community tier lists, round 2: notes

Output: `lists.jsonl` has 10 records, none of them in have_sources.txt. Raw pages are in `dl/`; scripts are in `../community_scripts/`.
Budget used: about 58 tool calls and 6 web searches.

## What was searched

- **Reddit, via web.archive.org only.**
  - CDX queries on thread slugs matching tier, ranking or prestige: r/quant returned 90 URLs and r/quantfinance 33.
  - CDX queries matching crypto or firm lists: r/quant and r/quantfinance, 2022 onward.
  - CDX queries matching quant terms: r/csMajors, 2023 onward.
  - About 25 thread snapshots fetched with `web/<ts>id_/`.
  - CDX quirk: curl needs `-g`, because the `[a-z]` in a filter regex is otherwise read as a URL glob.
- **Blind (teamblind.com).** Fetched directly with curl; the pages are public and carry JSON-LD with the post text, date, comment count and per-comment upvotes. 13 posts read.
- **GitHub.**
  - northwesternfintech/2026QuantInternships has 2,542 stars but no tier column.
  - CNCoderhunter/2026QuantInternships is a 0-star fork with no tiers.
  - Neither was recorded.
- **Hacker News (Algolia API):** nothing relevant.
- **Substack:** LLMQuant and Young & Calculated were checked. Young & Calculated sorts firms by business model, not by tier, so it was not recorded.
- **Google Sheets:** one public sheet (`1saqKNeo9...`) is a crypto *investor* tier list for token founders, not employers. It was skipped.
- **YouTube, LinkedIn, TierMaker:** searches returned no readable tier text.
  - The one TierMaker list found is the Discord image on r/quant, read from the image itself.
- **Crypto:** web searches return only SEO "top market makers" listicles, which rate the firms as liquidity providers and not as employers. Those were skipped. Crypto employer opinion came from four r/quant and r/quantfinance threads.

## Blocked or empty

- reddit.com redirects to login, so no direct requests were made.
- Some Wayback snapshots were Reddit's "Please wait for verification" page, including r/quantfinance "quant firms ranked by open-source activity" (1v2gehk) and r/quant "2025 HF return ranking is out" (1q22m8f).
- Several r/quant tier threads were removed by moderators (14pe7lk, 15h3rey, 13yzaks) or deleted by their authors (y4b2ns, w73taf).
- CDX timed out (504) for r/cscareerquestions every time, and the Archive went briefly offline for r/leetcode.
- One Blind post (crczl1jd, "only 3 prestige tiers") no longer exists.

## Reliability, best first

1. **reddit-rquant-2025-05-london-hf-rankings**
   - 202 upvotes and 109 comments. It states a method and gives a pay band for each tier.
   - Replies push back hard and in detail: Marshall Wace is placed too high, G-Research too low, Man Group, Verition and Eisler too high, GSA too low, and CFM should not be ranked.
   - Best new evidence for European hedge funds.
2. **reddit-rquant-2025-10-cs-discord-tiermaker**
   - The most-upvoted post found (505 upvotes, 145 comments), but the list comes from an anonymous Discord, mixes in big tech and states no method.
   - Its top tier (RenTech, Radix, TGS, Arrowstreet, PDT) is unusual: Arrowstreet sits that high nowhere else.
   - A 2026-07 Blind repost was mocked in the replies.
   - Use only as weak prestige evidence aimed at SWEs.
3. **blind-2022-12-niche-quant-trading-firms**
   - Pre-2023 (flagged), but well received. Useful because it places small firms: Boerboel, Spark, Ansatz, Edgestream, Evergreen, Tanius, Dexterity, Nebula.
4. **blind-2024-09-highest-paying-quant-firms**
   - A comp claim from one reply (19 upvotes) naming XTX, TGS, Radix, Five Rings, Aquatic and PDT. Aquatic's place was disputed.
5. **Four crypto groupings (2024–2025, 4 to 52 upvotes each), all low-engagement name lists:**
   - Wintermute and GSR come up repeatedly as the "top" or "reputed" crypto market makers.
   - Jump Crypto is the arm most often named among TradFi firms, followed by Cumberland (DRW).
   - One reply (2 upvotes) says "DWF is dogshit".
   - None is a real tier list.
6. **blind-2024-02-list-of-trading-firms**
   - 75 firms but explicitly not a ranking. Use it to check coverage and candidate firms only.
7. **blind-2025-12-company-tiers-by-ratings**
   - Built from Blind's employee ratings. Jane Street sits in Tier 0 at 4.7, the only quant firm on the list.

General pattern: the replies under every community tier list on Reddit and Blind mock tier lists ("Tell me you're an intern", "ppl really like putting stuff into tiers"). The most credible content tends to sit in detailed corrections from replies.

## Candidate firms not in known_firms.tsv

- **Tradfi:**
  - Eisler Capital: London, Tier 2 in the London list.
  - Cutler (likely Cutler Group, an options market maker).
  - Athena Capital Research.
  - Linden Shore LLC.
  - Jocassee Quantitative.
  - Ginkgo LLC.
  - MQI, QBR, Tricore, Mostrum, Ergoteles and Galois: names from the Blind list, still unidentified.
- **Crypto:**
  - SVL, described as "ex-Jump guys".
  - Alpha Labs Capital.
  - Alphanonce.
  - Byte Trading.
  - Fast Forward.
- **Parent firms:** BlackRock (parent) and Blackstone, which appear only in the Discord list.
- **Matches to verify:**
  - "Sunrise" was matched to Sunrise Futures.
  - "Fasanara Investments" was matched to Fasanara Digital.
