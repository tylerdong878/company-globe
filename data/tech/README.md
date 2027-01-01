# Tech and software dataset

**534 companies · 4,434 offices · 803 cities · 95 countries** (59 research rounds, 2026-12-14 to 2027-01-01)

Technology companies that hire software engineers at scale. `SCHEMA.md` has the inclusion rule. In short, a company
must be in one of six categories and be notable, meaning any of these:
- listed, with a market capitalisation of $10bn or more at some date in 2025 or 2026
- private and valued at $2bn or more at a round or share sale since 2021
- 5,000+ staff

AI-native companies stay in the AI dataset and chip companies in the semiconductor dataset. Parent groups whose AI
labs are there (Google, Microsoft, Meta, Amazon, Alibaba, Tencent, ByteDance) are here. IT services, telecom carriers,
banks, exchanges and Russian or Belarusian companies are out.

## Coverage

| Category | Companies |
|---|---|
| `consumer_internet`: consumer apps, marketplaces, e-commerce, travel, mobility, delivery, social, streaming, games, betting | 103 |
| `enterprise_software`: business software and SaaS | 84 |
| `fintech`: payments, card networks, neobanks, brokerages, crypto exchanges | 69 |
| `big_tech`: platform groups and hardware makers | 43 |
| `security`: cybersecurity | 23 |
| `dev_cloud`: cloud, databases, observability, developer tools | 19 |

Headquarters: United States 157, China 38, United Kingdom 17, Germany 15, India 13, France 11, Japan 11, others 79.
207 are listed. 342 have a website, 323 a founding year, 286 founders, 216 products and 183 a headcount. Careers
(`careers.json`): 236 companies, 227 careers links and 170 open-role counts (about 44,300 postings).
140 offices (96 of them HQs) are pinned at street level through official geocoders; the rest are city centres
(`precision: "city"`), with the street address kept where a source gave one.

## Round 1 (2026-12-14/15)

Four agents split the world by headquarters: US and Canada listed (`raw/t1_us_listed.jsonl`, 85), US and Canada
private (`raw/t1_us_private.jsonl`, 48), Europe, Israel, the Middle East, Africa and Latin America
(`raw/t1_europe.jsonl`, 69) and Asia-Pacific (`raw/t1_asia.jsonl`, 58). Notes are in `notes/round1-*.md` and
rejections, with reasons, in `rejected/t1_*.tsv` (250 in all).

- **Notability:** market caps from companiesmarketcap.com; valuations from the firms' own announcements and
  Wikipedia's lists of unicorn startups, kept only where a cited source isn't barred. Many seeds were rejected for
  that reason alone (Rippling, Gusto, Discord, Airtable, Shein, Ant Group, PhonePe, Razorpay and others): their
  valuations trace only to TechCrunch, Forbes, CNBC, Reuters or CB Insights.
- **Sources:** links to sites whose robots.txt bars us (Bloomberg, the LA Times, Bizjournals, Yahoo Finance and
  others), which the agents saw only as Wikipedia citations, were removed from `sources` at merge, since we didn't
  read those pages; the facts rest on Wikipedia and the firms' own pages.
- **Offices** come from the firms' careers and location pages and their Greenhouse, Lever, Ashby and Workday boards
  (two or more on-site postings make an office), up to 25 per firm with 10,000+ staff and 15 for the rest.
- **Parents:** Wiz (Alphabet, closed March 2026), Brex (Capital One, April 2026), LinkedIn and GitHub (Microsoft),
  Booking.com (Booking Holdings), Wolt (DoorDash), Flipkart (Walmart), GoCardless (Mollie).

## Round 2 (2026-12-15)

- **Careers** (`careers/careers.jsonl`, notes `notes/round2-careers.md`): 179 firms, 170 careers links and 94 open-role
  counts (about 20,000 postings) from Greenhouse, Ashby, Workday, Lever, Oracle HCM and Tencent's own API. 32 boards
  were found by guessing their slug and kept because 68–100% of their postings name the firm; six same-name boards
  were rejected (Adyen, Toast, Block, SoFi, Chime, Eternal). Oracle, SAP, Mercado Libre and 20 others bar us in
  robots.txt. Samsung's count is its US board only; Fanatics', Visma's and Rakuten's were dropped as one-region boards.
  The boards add 30 offices (`review/t2-careers.jsonl`).
- **Offices** (`review/t2-offices.jsonl`, notes `notes/round2-offices.md`): 350 offices for 34 HQ-only firms (Sony,
  Nokia, Ubisoft, Nexi, Spotify, Booking.com, Palo Alto Networks, Apple, Alibaba, Wise and others) from their own
  location and contact pages and Workday facets; 4 duplicates of cities already held were dropped at merge.

## Round 3 (2026-12-15)

Wave 9 and its two follow-ups ran 19 tech agents in about 40 minutes. Merge-time calls are in `rejected/t3_merge.tsv`.
- **Coverage** (`raw/t2_*.jsonl`, notes `notes/round3-{us-listed,europe,asia,china,leads}.md`): 81 new companies.
  US and Canada listed (27: The Trade Desk, DraftKings, Motorola Solutions, NetApp, Everpure (formerly Pure Storage),
  Supermicro, Broadridge, SS&C, Garmin, Trimble, Roku, SentinelOne and others); Europe (25: Hexagon, Evolution,
  Flutter, Experian, Sage, Embracer, Entain, Edenred, HelloFresh, AVEVA, DATEV, Odoo, Software AG, Acronis and
  others); Asia-Pacific and China (21: Hikvision, Dahua, KE Holdings, JD Health, Alibaba Health, miHoYo, Anker, OBIC,
  Kingsoft, Upstox, ShareChat and others); and round 1's leads (8: Shein, Bilibili, Kanzhun, Hithink RoyalFlush,
  Grafana Labs, Checkr, PointClickCare, Clio). Betting firms (DraftKings, Flutter, Entain, Evolution, Playtech) are
  in `consumer_internet`. Accton (a white-box switch maker, the same contract-manufacturing line as Wiwynn) and Elm
  (closer to IT services) were left out. Rippling's valuation is still sourced only to a barred site, and
  ClickHouse and Clay have no HQ city in any source.
- **Offices** (`review/t3-offices-*.jsonl`, notes `notes/round3-offices-*.md`): 393 sites for held firms. The biggest firms
  from their own office lists, recruiting APIs and Workday facets: Oracle, Samsung, Cisco, HP Inc. and others. HQ-only
  firms: ZTE 23, IBM's research labs, Dell and Fortinet from their Oracle Recruiting boards, Visma 15, Klarna 14,
  Comarch 14, Procore 13, Acronis 13 and the new US firms' Workday facets (Motorola, F5, SS&C, Trimble, Broadridge,
  Ciena). Amazon's, HPE's and FIS's board offices were dropped: their own sites bar us in robots.txt. Cisco, Google and
  HP Inc. have no sourced headcount, so they stay at the 15-site cap.
- **Headcount** (`review/t3-figures*.jsonl`, notes `notes/round3-figures*.md`): 55 headcounts. From the firms' own
  pages and reports: Datadog, Atlassian, HubSpot, Spotify, Visa, Fiserv, Motorola, Grab and Amazon. From HKEX and
  cninfo filings: Alibaba 133,073, Meituan, KE, Baidu, NetEase, Kuaishou, Trip.com, Dahua and others. Constellation
  Software's figure was read only on an archive copy, and Inspur's covers only its listed unit, so both were dropped.
- **Careers** (`careers/careers.jsonl`, notes `notes/round3-careers*.md`): 78 lines. Counts for Salesforce, Cisco,
  IBM, Dell, Nokia, Mastercard, PayPal, Motorola Solutions, Rakuten, Snowflake, Edenred, HelloFresh and others, from
  Workday, Oracle HCM, Greenhouse, Lever and the firms' own job APIs. Boards found by guessing were kept where 60%+ of
  postings name the firm. 13 firms with working boards stay out because their own sites bar us (eBay, HPE, FIS,
  Netflix, Instacart, Pinterest, Reddit, Figma, Airbnb, SumUp, Vinted, ServiceNow, Amazon).

## Round 4 (2026-12-16)

- **Coverage** (`raw/t4_world.jsonl`, notes `notes/round4-world.md`): Sharp, Casio and Nuvei, from a sweep of large
  listed and private firms outside the US, Europe and China. Left out at merge (`rejected/t4_merge.tsv`): Recruit
  Holdings (staffing is its largest segment), Naspers (a holding company whose internet assets sit mostly in Prosus)
  and Ricoh, Seiko Epson, Brother and Konica Minolta (printers and office equipment, out of scope as Canon was).
- **Offices** (`review/t4-offices-hq.jsonl`, notes `notes/round4-offices-hq.md`): Wayfair's six corporate offices from
  its careers Locations page and Jack Henry's 12 sites from its careers location picker.
- **Headcount and founding years** (`review/t4-figures3.jsonl`, notes `notes/round4-figures3.md`): 19 headcounts
  (Salesforce 83,000, Paychex, Broadridge, Zebra, Odoo, F5, Bentley, Klarna, Kraken and others) from the firms' own
  reports and pages, and 8 founding years.
- **Careers** (`careers/careers.jsonl`, notes `notes/round4-careers5.md`): counts for CoStar 408, Adyen 230, Block 174,
  Cohesity 163, Chime 76, FICO 73, SoFi 61 and DraftKings 52, and 3 offices from their boards
  (`review/t4-careers5.jsonl`). Toast's Greenhouse count was left out because its own careers site bars its job API,
  and Guidewire's because its robots.txt answered 429.

## Round 5 (2026-12-17)

- **Street-level pins** (`review/t5-hqaddr.jsonl`, `review/t5-pins-*.jsonl`, notes `notes/round5-hqaddr.md`,
  `notes/round5-pins-*.md`): HQ street addresses for 120 firms from their own contact, legal and privacy pages, 84 of
  them pinned to the building; and 63 more offices whose address we held, all through official geocoders (US Census, Japan GSI, postcodes.io, NRCan, IGN, CartoCiudad, geo.admin.ch, ALS), each a street-and-number match within 30 km of the old pin. 140 offices
  (96 HQs) are now at street level, up from 2.
- **Offices** (`review/t5-offices-hq2.jsonl`, notes `notes/round5-offices-hq2.md`): 61 sites for Ericsson, Dassault
  Systèmes, Sharp, OBIC and Evolution from their own location pages. Sharp's HQ moves to Osaka, per its own Main
  Locations page; Ericsson's Boise office (its Cradlepoint subsidiary) was left out.
- **Headcount** (`review/t5-figures4.jsonl`): Palo Alto Networks 22,000, Allegro, SailPoint, Icertis, Acronis, Grafana
  Labs and Pleo, from their own pages; Pro Medicus' founding year.
- **Profiles** (`review/t5-profiles.jsonl`, notes `notes/round5-profiles.md`): founders for 17 firms and products for
  10, from Wikipedia and the firms' own JSON-LD.

## Gaps

- **123 companies have only their headquarters**, among them Meta, ServiceNow, Uber, Shopify and Ericsson, many of
  round 3's new firms and most Japanese and Korean firms: their sites block automated fetches, render in JavaScript
  or have no public job board.
- **Headcount for 161:** Wikipedia's employee cells are mostly uncited or cite SEC filings; ranges and floors ("4,000+")
  were left out unless the firm itself states them.
- **Careers:** 108 companies have no careers line and 57 have a link but no count (Microsoft, Apple, Lenovo, Ericsson,
  Huawei, ByteDance, Alibaba, Booking Holdings and others).
- **Holds:** ClickHouse and Clay (no HQ city in any source), Rippling (valuation only on a barred site), Akulaku and
  Mynt (no confirmed HQ city). SHEIN-style re-checks of `rejected/` rows are worth repeating as market caps move.

## Open questions

- **HQ calls:** PDD Holdings is at Shanghai (its principal office may be Dublin), Trip.com at Singapore, Airwallex at
  Singapore (it describes dual HQs with San Francisco), Atlassian at Sydney (its own "Global HQ"), Miro at Amsterdam.
- **Scope calls:** Kalshi and Polymarket (prediction markets) are in `fintech`; the schema excludes stock exchanges.
  Cohesity, Druva and Veeam (backup) are in `security`. Electronic Arts is listed with a note that it was taken
  private in 2026.
- **Stale valuations:** Stripe shows its March 2023 round, Epic Games its April 2021 one; later figures were found only
  on barred sites.

## Round 59 (2027-01-01, wave 70)

One agent, no new firms. 132 offices for 13 firms we held: Kingdee +24, Trip.com +21, Topicus.com +16, OfBusiness +15, Booking Holdings +14, NICE +12, Flutter +11, Constellation Software +6.
