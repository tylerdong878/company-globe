# Editorial / career-site / regional lists: notes

Output: `lists.jsonl`, with 22 records and 327 firm placements. Helper scripts are in `tools/` (`add.py` checks every
`match` against known_firms.tsv names). About 55 tool calls were used, 12 of them WebSearch.

## What was searched
- Global career and prep sites: Quant Blueprint, QuantVPS, QuantVault, WallStreetQuants, Quantvero, OpenQuant
  (blog), QuantInsti, Navnoor Bawa (Substack), Quant Enthusiasts (Substack, paywalled, so not recorded).
- eFinancialCareers Ideal Employer surveys (electronic trading 2023 and 2025; hedge funds 2024 and 2025), plus its
  London HFT pay piece (2026-03) and its APAC expansion piece (2025-11).
- China: 华尔街见闻 (the original 2018 四大天王, and the 2026Q1 梯队 reshuffle), 界面 (the 2024 四大天王 headline),
  东方财富 (2026Q3 百亿 AUM bands), 私募排排网 via Sina (2025-01 return rankings).
- Europe: Quantt (London), eFC London pay. India: QuantInsti. APAC: Kadoa Singapore (job-count ranking), eFC APAC,
  tradermath HK (no firm ranking there).

## Blocked, missing or partial
- **OpenQuant:** no prestige tier list found on openquant.co. The only ranking is a 2023 intern hourly-pay table
  taken from Levels.fyi.
- **eFinancialCareers:** the article text names only the top 3 or 4 firms. The full top-10 tables are images or in
  linked pages that were not captured.
- **eFC London pay article:** the 20-firm table was not in the text, so it is recorded as a partial grouping with the
  stated comparisons in its notes.
- **Not found:** Business Insider, Vault, Built In (unranked "firms to know" lists only) and Glassdoor or Comparably
  lists that include quant firms. None of these were pursued further.
- **Chinese employer tiers:** no career-oriented tier list (校招 第一档/第二档) was found outside Zhihu and 脉脉, and
  those were not fetched. All China records measure AUM size or fund returns, not employer quality.
- BNN Bloomberg redirected to its homepage, so the article on Sydney graduate pay was not retrieved.
- No Paris, Zug or Amsterdam-specific ranking was found. Amsterdam firms appear only within the global and London lists.

## Reliability, from strongest to weakest
1. **eFC Ideal Employer** (4 records). Reader surveys of 7.5k to 15k people with the sample stated. They measure
   perception, and only partial lists were captured.
2. **私募排排网 return rankings and 东方财富 / 华尔街见闻 AUM bands.** These use stated data rules from a data
   vendor. AUM figures are self-reported ranges, and returns are redacted so only the order is shown.
3. **QuantVPS, Quant Blueprint, QuantVault, WallStreetQuants.** Explicit editorial tiers from prep or vendor sites.
   None has a scoring method. Each disclaims that it is not a measured ranking.
4. **Quantvero** (a 25-firm ordered list). This is a small blog, its profile numbers conflict with its own table, and
   it should be weighted low.
5. **Navnoor Bawa.** The tiers are by base pay and role, not by firm.
6. **OpenQuant intern pay.** This is 2023 data from Levels.fyi.
7. **Groupings: QuantInsti India, Quantt London, eFC APAC, Kadoa Singapore.** These show regional presence or job
   counts, not quality. The QuantInsti India list is the only India source, and its numbered lists are not described
   as rankings.

China naming: "量化四大天王" was 九坤/幻方/锐天/致诚卓远 in 2018. In the 2024 界面 headline it is 灵均/幻方/明汯/九坤.
In 2026 the 800-900亿 top band is 幻方/九坤/明汯/衍复. In 2026Q3 it is the "量化六巨头", which adds 世纪前沿 and 鸣石.
WizardQuant (宽德) is #1 on the 1-year return ranking but is not named in the captured AUM-band text of either 2026
article.

## Firms rated highly by sources but not in known_firms.tsv
Every quant firm named by these sources matched our dataset. The only unmatched names are non-quant or
traditional managers:
- **WallStreetQuants "Big Names":** Coatue, Third Point, Maverick (Capital), Guggenheim, Highbridge,
  AllianceBernstein.
- **Passive AM and banks**, which were left out of the tiers: PIMCO, Fidelity, State Street, and the banks.
- **Kadoa Singapore:** PIMCO, Wellington, Brookfield, NBIM.

## Mapping judgment calls
- Point72/Cubist → Cubist in Quant Blueprint, and → Point72 in Quantvero and WallStreetQuants.
- Man Group (Man AHL) → Man Group in QuantVPS.
- BlackRock → BlackRock Systematic.
- Vatic Investments → Vatic Labs, which is an alias in our data.
- Dolat Group → Dolat Capital, also an alias.
- Walley → Walleye Capital.
- 念空念觉 → Goku Technology.
- 均成资产 → Parigain Asset Management (Juncheng).
