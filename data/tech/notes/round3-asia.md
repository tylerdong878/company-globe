# Tech dataset, Asia-Pacific (wave 9): notes

Output: `raw.jsonl` (14 records, checker 0 issues), `rejected.tsv` (65 candidates). Parsed data in `out/`
(`mc_country.json`: companiesmarketcap country lists fetched 2026-12-15; `wiki9*.json`: Wikipedia infobox rows with
the citation behind each employee figure; `f2.json`: firm-site extracts). No raw pages kept. Scripts: `mc.py`, `w1.py`
(prior round's infobox parser, slowed to 2.5 s per page after 429s), `build.py`, `add2.py`, `add3.py`, `f2.py`.

## Records and where each figure comes from

| Record | Criterion | Figure, source, date |
|---|---|---|
| Hikvision | 1 | market cap $49bn (companiesmarketcap China list, fetched 2026-12-15); 42,685 staff (2021, Bloomberg profile cited by Wikipedia); founded 2001, founder Gong Hongjia (Wikipedia infobox, which also lists "HIK Information Technology", an entity) |
| KE Holdings | 1 | $20bn (companiesmarketcap China list); founders and 2018 founding from Wikipedia; 116,344 staff (2023) uncited, left null |
| Accton Technology | 1 | $27bn (companiesmarketcap Taiwan list); HQ Zhubei, founded Feb 1988 (Wikipedia); 3,242 staff undated, left null |
| Advantech | 1 and 3 | $17.8bn (Taiwan list); 9,044 staff (2025 shareholder annual report PDF on advcloudfiles.advantech.com, via Wikipedia) |
| JD Health | 1 | $15bn (China list); parent JD.com; 3,118 staff (2023) uncited, left null |
| Unisplendour | 1 | $11bn (China list); parent Tsinghua Unigroup (Wikipedia); 19,186 staff (2023) uncited, left null |
| Anker Innovations | 1 | $11bn (China list); HQ Changsha (China Daily, May 2019, cited by Wikipedia) |
| Inspur | 1 | Inspur Electronic Information (000977.SZ) $10.3bn on companiesmarketcap tech list (2026-12-14) and about $10bn on the China list (2026-12-15) |
| OBIC | 1 | $17bn (Japan list); HQ 東京都中央区京橋2丁目4番15号 and founding 8 Apr 1968 from obic.co.jp/company/about.html; OBIC7 from business_overview.html |
| Kingsoft | 3 | "~7,000" staff (2018, ir.kingsoft.com/business-overview, cited by Wikipedia): approximate and old, so confidence low |
| Animoca Brands | 2 | $5bn, January 2022 (Nikkei Asia) |
| ShareChat | 2 | $3.7bn, December 2021 (Mint); HQ Bengaluru from Wikipedia article text; founders from Wikipedia's unicorn list |
| Upstox | 2 | $3.4bn, November 2021 (Business Standard); Mumbai 400013 address from upstox.com footer (read on a 404 page of the site); founders from Wikipedia's unicorn list |
| Mobile Premier League | 2 | $2.3bn, September 2021 (Moneycontrol); HQ, founders, 2018 from Wikipedia |

All market caps are companiesmarketcap.com live values (robots allows), so criterion 1 rests on December 2026 values.
All pins are city centres (`precision: "city"`) from the prior round's `cities.json` (English Wikipedia coordinates) or
fetched now (Zhubei, Hong Kong, Bengaluru). Nothing was geocoded. Offices are HQ only: no time to read careers pages.

## Borderline calls for a human

- **Category fits:** Hikvision (video-surveillance devices), Advantech (industrial PCs), Accton (network switches,
  largely built for other brands), Anker (chargers and smart hardware), Inspur and Unisplendour (servers, networking)
  were put in `big_tech` as hardware makers. Accton and Inspur are close to the ODM/contract-manufacturer line used to
  reject Foxconn, Quanta and Wiwynn. KE Holdings is a housing-transaction platform whose revenue is largely brokerage
  services; it is `consumer_internet` like REA Group. Kingsoft is `enterprise_software` (WPS-type office software) though
  games are a similar share of revenue; not checked.
- **Inspur:** the record covers the Inspur group (Wikipedia's page, HQ Jinan, founded 1983); the qualifying listed
  entity is Inspur Electronic Information Industry, kept as an alias. A merge may prefer the listed entity's name.
- **Advantech HQ:** set to Taipei from "Founded 1981 in Taipei" in the infobox; the article text mentions a
  "headquarters campus" without a city in our extract.
- **Mobile Premier League:** India's 2025 online-gaming law hit real-money gaming firms; the record assumes MPL still
  operates. Check before publishing.
- **SHEIN:** in `rejected_before.tsv` (no valuation source) so not re-checked, but companiesmarketcap's China list now
  shows "SHEIN Global Holdings" at $12bn (2026-12-15), which would meet criterion 1. Worth a re-check next round.
- **Zhejiang Century Huatong** ($12.5bn, games) also qualifies on market cap but its HQ was not confirmed.

## Blocked or not reached

- Wikipedia returned 429 for several pages at 1.2 s spacing; slowed to 2.5 s. WeDoctor and Sky Mavis stayed unread.
- No en Wikipedia page under tried titles: Akulaku, Groww, PB Fintech, Full Truck Alliance, Hundsun, Sangfor, Qi An
  Xin, M3, Chehaoduo, Infra.Market, Eruditus, Zhejiang Century Huatong. "Hello_Inc." is a different US company.
- Mynt/GCash: GCash's Wikipedia page states valuations but no HQ city in the infobox; not written.
- Akulaku's site gave no HQ text.
- Not reached: offices beyond HQ for every record; Ant Group, Honor, Kingdee/Hundsun figures; Korean and Japanese
  private firms (SmartHR, Musinsa post-2021 rounds, Toss) needing non-barred valuation sources.
