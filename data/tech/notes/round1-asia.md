# Tech dataset, Asia-Pacific HQs (wave 8): notes

Output: `raw.jsonl` (58 records, checker: 0 issues), `rejected.tsv` (62 candidates). Research data from each step is
kept as parsed JSON in `out/` (Wikipedia infobox rows and citations, crawled city mentions, job-board counts,
companiesmarketcap rankings, unicorn-list rows with their citations). No raw pages were saved. `raw.jsonl` was
written in one pass by `build.py` at the end, so the progressive saving happened in `out/`, not in `raw.jsonl`.

## Sources and how reliable they were

- **English Wikipedia infoboxes** (`w1.py`): founded, founders, HQ, products, listing. Employee figures were used only
  when the infobox cites a dated source, and that source's URL is in `sources`. Figures citing only sec.gov, or a
  third-party copy of a 20-F (annualreports.com, macrotrends), were dropped: Alibaba, Baidu, PDD, DiDi, Tencent Music,
  Futu, MakeMyTrip. JD's 776,682 cites the 20-F linked from JD's own IR site. JD also files its annual report in
  Hong Kong, so the figure does not rest on the SEC alone.
- **ja/ko/zh Wikipedia** (`w8.py`): Rakuten 29,419 (EDINET securities report, 31 Dec 2025) and LY Corp 29,863
  (LY IR PDF, 31 Mar 2026) have URLs. For Nintendo (8,666, 31 Mar 2026) and CyberAgent (8,150, 30 Sep 2025), ja
  Wikipedia cites the securities reports but gives no URL, so the ja Wikipedia page is the recorded source. Most
  zh/ko figures were uncited and were not used.
- **companiesmarketcap.com** (robots allows): market caps on 2026-12-14, used for criterion 1. These are live values,
  and some firms fell below $10bn by December 2026 (Krafton, Info Edge, MakeMyTrip, Bilibili) although they were
  probably above it in 2025. No 2025 source was found for those, so they are in `rejected.tsv`.
- **Wikipedia's unicorn list**: valuations were used only where the cited source is not barred: dealroom (ByteDance),
  AFR (Airwallex), The Information (Xiaohongshu), Nikkei Asia (Lalamove), Business Standard (Dream Sports), Economic
  Times (CARS24, Zerodha) and Moneycontrol (BharatPe). Many APAC valuations there cite TechCrunch, Forbes or CB
  Insights (Razorpay, Toss, CRED, Ola, OYO, BrowserStack, Daangn, Yanolja, Kurly, Shein, Canva), so those valuations
  were not used.
- **Firm sites** (`w2.py` crawler with gazetteer, `w7.py` facts): good office lists from Tencent (who-we-are lists
  about 30 office cities), Lenovo (locations), Samsung Research (global R&D network), Atlassian, Zoho and Xero
  (addresses), NetEase Games (global teams), Rakuten (branch-office map), CyberAgent (access), Trend Micro (contact),
  WiseTech (contact), Pro Medicus (contact), Baidu (contact), Grab careers.
- **Job boards** (`w3.py`): Airwallex (Ashby, 528 postings) and Xero (Ashby, with office addresses). Paytm's Lever
  board (191 postings) names Paytm in its postings. These boards gave office cities with two or more postings. The
  Coupang, Agoda, Krafton, OKX, Binance and InMobi boards were read but not used.

## Blocked or empty

- robots.txt disallows the paths we needed: canva.com (careers, about, newsroom), nintendo.co.jp corporate outline,
  ir.bilibili.com, zomato.com/careers, kakao.com location page, investor.lenovo.com.
- robots.txt unreachable, so we stayed away: makemytrip.com, kuaishou.com, career.mi.com, futuholdings.com,
  acer-group.com.
- 403: krafton.com, sony.com corporate pages, ir.baidu.com, ir.jd.com, investor.pddholdings.com, meesho.com,
  capcom IR, ir.zhipin.com, ir.kuaishou.com, ir.netease.com, ir.mi.com.
- Bot challenge (202): zepto.com. Server error (500): transsion.com.
- Script-rendered pages with no text: antgroup.com, didiglobal.com, corporate.jd.com, careers.tencent.com, careers.trip.com.
- SiliconANGLE's REST search returned nothing useful for APAC valuations.

## Borderline calls for a human

- **PDD Holdings:** the HQ is set to Shanghai from Wikipedia. The en.wikipedia "PDD_Holdings" page resolves to the
  Pinduoduo article. PDD Holdings' principal executive office is reported as Dublin, but this was not checked, because
  its IR site gave 403. The Europe agent may also list it, so the merge should pick one.
- **Trip.com Group:** the HQ is Singapore, from Wikipedia ("principal executive offices: Singapore; administrative
  offices: Shanghai"). Shanghai is listed as an office.
- **Airwallex:** its site describes "dual headquarters" in Singapore and San Francisco. The HQ is set to Singapore.
- **Atlassian:** its contact page calls Sydney the "Global HQ" and San Francisco the "US HQ", so the HQ is Sydney. A
  US-listed agent may also include it.
- **Lenovo:** the HQ is Beijing. The locations page says "headquarters in Beijing, China, and North Carolina, USA";
  the company is incorporated in Hong Kong.
- **Categories:** Naver is `big_tech`, like Baidu; Kakao is `consumer_internet`. Konami, Capcom, Nexon, Nintendo
  and Sega Sammy are `consumer_internet` (games). For Sega Sammy and Konami, games are taken to be the largest
  business, but segment revenue was not checked.
- **Subsidiaries with their own records:** Flipkart (parent Walmart), Tencent Music (parent Tencent, separately
  listed) and REA Group (parent News Corp). Sea is one record that covers Shopee and Garena.
- **Approximate headcounts kept as stated:** ByteDance c. 120,000 (SCMP, Aug 2025), Huawei "approximately 213,000"
  (huawei.com) and Acer ~12,000 (2025 sustainability report).
- **"N+" headcounts left null:** Zoho 19,000+, Atlassian 12,000+, ASUS 17,000+ and LG Electronics 75,000+. Notability
  for these comes from that statement or from market cap.
- **Weak headcounts:** vivo's 40,000 comes from a 2023 blog (techsgenie.com), so its confidence is low. OPPO's 40,000
  comes from oppo.com's about page (retrieved 2024 per Wikipedia). Nexon's 7,067 is from December 2021.
- **Founders:** Wikipedia's ASUS and Acer founder lists include names that look like vandalism ("Luca D. M." and
  "Lemuel Girma"), so those names were left out. Samsung Electronics has `founded` left null because the infobox gives
  1938, which is the founding of the Samsung group. LY Corp's founded value is 1996, from its own overview page
  (Yahoo Japan's founding), although the merged company dates from 2023.
- **Office lists:** Tencent's page lists about 30 cities with no office types. The record keeps 24 plus the HQ and
  leaves out Osaka, Auckland, Cairo, Frankfurt, Warsaw and Washington DC. Lenovo's locations list includes Moscow,
  which was left out. Paytm's office cities come from its job board and include field roles. Trend Micro's are
  mostly sales offices.
- **Coordinates:** all pins are city centres (`precision: "city"`) from each city's English Wikipedia page. Street
  addresses are kept in `address`. Nothing was geocoded.

## Not reached

- These qualify on valuation from non-barred sources, but their HQ city was not confirmed: Upstox ($3.4bn, Nov 2021,
  Business Standard), ShareChat ($3.7bn, Dec 2021, Mint), Akulaku ($2bn, Feb 2022, Tech in Asia) and Mynt/GCash ($2bn,
  Nov 2021, SCMP).
- Inspur Electronic Information (market cap $10.3bn on 2026-12-14; a server maker).
- Chinese unicorns: Chehaoduo/Guazi, Hello, Animoca Brands, Polygon, OfBusiness, Udaan.
- Kingdee, Hundsun and Qi An Xin: no figures were found.
- Offices beyond the HQ for most Chinese firms and for Sony, Nintendo, Canva, Flipkart, Kakao, Naver and Sea, whose
  own pages were blocked or script-rendered.
- These firms probably qualify but need a non-barred source: Shein, Ant Group, Zepto, PhonePe, Razorpay and Toss.
  Their own press pages would be the place to look.
