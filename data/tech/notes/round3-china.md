# Wave 9, tech coverage: Chinese tech firms (notes)

Output: `raw.jsonl` (14 records, checker 0 issues), `rejected.tsv` (41 candidates). Parsed research data is in `out/`
(`mcap_cn.json` China/HK rankings, `mcap_hist.json` and `s3.json`/`s7.json` per-company market-cap history,
`wiki1.json` en Wikipedia infoboxes, `technode.json` TechNode valuation hits). No raw pages kept.

## Records and the figure behind each (all market caps from companiesmarketcap.com, read 2026-12-15)

| Record | Notability | Other figures |
|---|---|---|
| Hikvision | market cap $49.0bn (hikvision/marketcap, 2026-12-15) | employees 42,685 (2021), en Wikipedia citing bloomberg.com/profile/company/002415:CH; founded 2001, founders "HIK Information Technology; Gong Hongjia" (en Wikipedia infobox); HQ address 555 Qianmo Road, Binjiang (zh Wikipedia) |
| JD Health | $14.9bn now, $24.1bn end-2025 (jg-health/marketcap) | founded Feb 2014, HQ Beijing, parent JD.com (en Wikipedia); 3,118 staff (2023) uncited, so employees null |
| Anker Innovations | $11.0bn now (anker-innovations/marketcap) | founded Sep 2011, founder Steven Yang, HQ Changsha (en Wikipedia); Shenzhen R&D centre address from zh Wikipedia |
| Unisplendour | $10.6bn now, $10.1bn end-2025 | founded 18 Mar 1999, HQ Beijing, subsidiary H3C (en Wikipedia); 19,186 staff (2023) uncited, so null |
| Inspur Information | $10.3bn now, $14.0bn end-2025 (inspur/marketcap, 000977.SZ) | HQ Jinan, parent Inspur Group (en Wikipedia "Inspur" page, which covers the group); founded left null |
| Alibaba Health | $10.66bn end-2025 ($5.6bn now) | founded 2014, HQ Beijing, parent Alibaba Group (en Wikipedia); 1,560 staff (2023) uncited |
| Giant Network | $12.72bn end-2025 ($5.4bn now) | founded 18 Nov 2004, founder Shi Yuzhu, HQ Xuhui, Shanghai (zh Wikipedia); 1,529 staff undated, so null |
| miHoYo | 5,000 employees (2022), en Wikipedia citing mihoyo.com about page | founders Cai Haoyu, Liu Wei, Luo Yuhao; founded 2012 (company, 13 Feb 2012; studio Jan 2011); HoYoverse office in Singapore (zh Wikipedia) |
| Full Truck Alliance | $11.68bn end-2025, $11.47bn end-2024 ($9.7bn now) | founded 27 Nov 2017, founder Wang Gang, Yunmanman HQ address in Nanjing (zh Wikipedia "满帮") |
| Dahua Technology | "+23,000" staff (2023), en Wikipedia citing tidenews.com.cn/news.html?id=2482128 | market cap $7.2bn now, $8.9bn end-2025; founded 2001, founder Fu Liquan, HQ Hangzhou (en Wikipedia); employees null because the figure is "N+" (wave-8 convention) |
| Century Huatong | $12.15bn now, $18.0bn end-2025 (zhejiang-century-huatong/marketcap) | HQ Shaoxing, Zhejiang and auto-parts origins (zh Wikipedia lead); Shaoxing pin from en Wikipedia page coordinates |
| Animoca Brands | valued at $5bn, January 2022 (Wikipedia unicorn list citing Nikkei Asia) | founders Yat Siu, David Kim, HQ Cyberport, Hong Kong (en Wikipedia); founded left null |
| Hello Inc. | valued at $5bn, March 2021 (Wikipedia unicorn list citing Bloomberg, 2021-03-10) | founded 2016, HQ Shanghai, founder-CEO Yang Lei, website hello-inc.com (zh Wikipedia "哈啰出行") |
| Guazi | valued at $10bn, July 2021 (Wikipedia unicorn list citing DealStreetAsia) | HQ Beijing (zh Wikipedia "瓜子二手车"); website, founded, founders not found |

## Sources and reliability

- **companiesmarketcap.com** (robots allows): China and Hong Kong country rankings (pages 1-6 of China, page 1 of HK)
  and per-company pages, whose "market cap history" table gives year-end values; used for criterion 1. Good bulk source.
  Several A-share firms (Kingsoft Office, Hithink RoyalFlush, Hundsun, Sugon, Kingdee, Insta360, Tongcheng) were not in
  the first 600 China rows and guessed slugs redirected, so they had no market-cap source and are in `rejected.tsv`.
- **en Wikipedia infoboxes**: founded, founders, HQ, parent. en.wikipedia returned 429 from about 07:15 UTC, so
  Century Huatong, Full Truck Alliance, Hithink and Lilith pages were not read there. zh Wikipedia pages filled gaps
  (only short extracts printed).
- **Wikipedia's unicorn list** (parsed rows with citations from wave 8's `prior-tools/out/unicorns2.json`): Animoca Brands, Hello and Guazi valuations; the cited articles themselves were not opened, so Hello and Guazi have confidence low.
- **TechNode WordPress REST search** (5 queries on valuation): mostly AI, autonomous-driving, beverage and Shein items;
  no new Chinese private tech firm at $2bn+ in the six categories came out of it.
- Firm about pages (hikvision.com, dahuatech.com, mihoyo.com, hoyoverse.com): the fetch script timed out with no output,
  so no office lists from firms' own pages; every record holds the HQ only (plus Anker Shenzhen and miHoYo Singapore).

## Borderline calls for a human

- **Categories:** Hikvision and Dahua (video-surveillance hardware), Anker (consumer electronics), Inspur Information
  (servers) and Unisplendour (networking via H3C) are put in `big_tech` as hardware makers. Full Truck Alliance is
  `consumer_internet` (freight marketplace), as are JD Health and Alibaba Health (online pharmacy), which have `parent` set.
- **Anker HQ:** en Wikipedia gives Changsha, zh Wikipedia gives Bao'an, Shenzhen. HQ set to Changsha, Shenzhen kept as an office.
- **Full Truck Alliance HQ:** zh Wikipedia lists two HQs (Yunmanman in Nanjing, Huochebang elsewhere, cut off in the extract);
  HQ set to Nanjing, confidence low. Website (fulltruckalliance.com) was not fetched.
- **Century Huatong:** website unknown (null), founders and founding year not found; confidence low.
- **Inspur Information:** the en Wikipedia page is the Inspur Group's; the website is the group's (inspur.com).
- **Unisplendour/Hikvision parents:** Wikipedia names Tsinghua Unigroup and CET HIK Group; `parent` left null because
  both are listed operating companies under state-linked holding groups.
- **Hikvision employees** (42,685) date from 2021; zh Wikipedia's 59,689 is undated and uncited, so not used.
- **miHoYo** qualifies only on exactly 5,000 staff (2022).
- **Year-end 2025 market caps** on companiesmarketcap's company pages could resolve earlier rejections (Bilibili,
  Kanzhun, Vipshop, Kingsoft, Sangfor, 360 Security, Yonyou); not re-checked here as they are in rejected_before.tsv.
  SHEIN Global Holdings (0625.HK) appears in the China ranking at $12.0bn.

## Not reached

Office lists from careers pages, private-firm valuations (XTransfer, Hypergryph, Lilith),
and the A-share software firms that companiesmarketcap does not list.
