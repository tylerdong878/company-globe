# China: quant firms as employers (round 3)

## Bottom line

No public source ranks Chinese quant firms *as employers* (no 校招 第一档/第二档 or T0/T1 list was readable).
Student tier talk lives on Zhihu, 小红书, 一亩三分地 and OfferShow, and none of these could be read. What exists:

- **Media groupings.** Reporters name the firms leading campus hiring as 头部 / 顶级 / 量化大厂 (3 sources in
  `lists.jsonl`, all from 2026, each a single unordered group).
- **Category pay.** There are pay benchmarks by firm category (头部 / 百亿 / smaller / 外资).
- **Firm-specific pay.** Only a few firms have their own figures: 九坤 Ubiquant, 天演 Tianyan, 半鞅 Banyang, 合绎 Heyi
  and 幻方 High-Flyer. They are in `pay.jsonl` (36 rows).

USD conversions assume 7.10 CNY/USD.

## What was searched

- Web searches (10): 量化私募 校招 薪资 / 年薪 应届生 / 实习 日薪 / 白菜 SP SSP / 梯队 第一档, and 外资量化 上海 校招.
  Some were restricted to nowcoder, zhihu, 1point3acres, liepin and maimai.
- Media fetched:
  - 每经 (2026-10)
  - 36氪 reprint of 每经 (2024-01)
  - 财联社 (2026-03)
  - 上海证券报 via 天天基金 (2026-11)
  - 证券时报 via 凤凰网 (2026-10)
  - 华尔街见闻 资事堂 (2026-05)
  - 界面 (about 2021-07)
  - 脉脉 (2023-11)
  - 红星/虎嗅 (2026-07; global, not China-specific, not recorded)
- **nowcoder (牛客)** is the best find. The page `https://www.nowcoder.com/enterprise/<id>/salary` is public and embeds
  `__INITIAL_STATE__` JSON with self-reported 薪资爆料 cards: company, job, "35Kx16"-style salary, city, edu level and a
  timestamp. 九坤 (id 10424) gave 8 cards, 6 of them from Oct–Nov 2026. 佳期 (id 2931) gave none.
  - I could not find the IDs for other firms: company search is client-side and its API endpoints return 404.
  - **Next step:** get nowcoder enterprise IDs for 幻方, 明汯, 衍复, 灵均, 宽德, 世纪前沿 and others, then run
    `scripts/nc_salary.py` on each salary page. This is the most promising route to firm-by-firm campus pay.
- **猎聘 company job pages** show posted ranges without login. 幻方 (`m.liepin.com/company-jobs/8663645/`) shows
  50-70k·14薪 for experienced QRs. Liepin keyword search is JS-rendered and came back empty.

## Blocked or unusable

- zhihu.com: 403 on the answer that tiered 头部私募（幻/九/衍） at 60-150万/yr. It is not in Wayback.
- 1point3acres thread-1124534 ("量化实习工资抖包袱", which reportedly lists intern 日薪 by firm, e.g. 九坤 1000-2000,
  衍复 800-1500): 403 and not archived. It is worth a manual look.
- stcn.com: connection reset.
- 小红书, OfferShow and Boss直聘: not tried, since they need login or the app.
- nowcoder post 24651d7f ("九坤等头部量化私募…", 2025-05) returned an empty shell.
- GitHub code search: no hits for Chinese firm names.

## Reliability

- **Media (每经, 财联社, 上证报, 证券时报, 华尔街见闻):** credible as reporting, but most figures are generic. Firm-specific
  numbers come from the firms' own recruiting posters (天演 6万+/month intern, 半鞅 5000/day, 合绎 800-1500/day), so they
  are top-of-range marketing, not typical offers.
- **nowcoder cards:** anonymous and self-reported, with no likes or comments. The 2026 cards were all posted at about
  10:00 and have a blank workType, so the new_grad level is my inference (they were posted in the 27届 offer season).
  Treat them as indicative only. Still, a 九坤 QR earning 35K–67K/month × 15–16 months (0.56–1.0M CNY) matches the
  media's 50–80万 total and up.
- **Old (pre-2023, flagged):** 九坤 2020 SP 100万 / SSP 200万, and 幻方 1000/day intern (2021).
- **Recruiter posts on nowcoder:** left out of `lists.jsonl`. Examples are the 2022 引流 list (九坤、佳期、乾象、衍复、灵均、
  明汯、赫富、涵德、黑翼, "965, wlb") and the 2022 AUM list with notes such as "天演…据说奖金非常丰厚".
- **Foreign firms' China offices:** no figures specific to Optiver Shanghai, Jane Street HK, Citadel Securities
  Shanghai, Tower, WorldQuant or Two Sigma China were found. The only figure is a headhunter's 外资量化 起步两三百万/yr
  (证券时报 2026-10), with no firm named. Optiver Shanghai's FutureFocus posting lists pay as "未明确".

## Candidate firms to add

- 淡水泉 (Greenwoods): discretionary, not quant, so skip.
- 夕泰投资: mentioned only in passing, not quant-confirmed.
- All other firms named (半鞅, 合绎, 顽岩, 波克, 玄元, 启林, 因诺, 蒙玺, 会世, 大岩, 思勰) are already in known_firms.tsv.
