# Tech and software dataset: schema

Technology companies that hire software engineers at scale: big tech groups and hardware makers, business software,
consumer internet and games, fintech, cloud and developer tools, and cybersecurity. AI-native companies, chip
companies, aerospace and quantum companies have their own datasets (`known_*.tsv`). The record format follows the AI
dataset's (`SCHEMA_ai.md`).

## Inclusion criteria

| `category` | What it covers |
|---|---|
| `big_tech` | The largest platform groups and hardware makers: phones, PCs, devices and networking gear (Google, Apple, Microsoft, Amazon, Meta, Tencent, Alibaba, ByteDance, Baidu, Samsung Electronics, Sony, Huawei, Xiaomi, Lenovo, Dell, HP, IBM, Cisco). |
| `enterprise_software` | Business software and SaaS: ERP, CRM, HR and payroll, finance, design and engineering software, collaboration, commerce platforms for merchants (Salesforce, SAP, Oracle, Adobe, ServiceNow, Workday, Intuit, Autodesk, Atlassian, Shopify, Rippling, Canva, Figma, Notion, Zoho). |
| `consumer_internet` | Consumer apps and sites, marketplaces, e-commerce, travel, mobility, delivery, social, streaming and games (Netflix, Uber, Airbnb, DoorDash, Spotify, Booking Holdings, Pinterest, Reddit, Roblox, Electronic Arts, Epic Games, Meituan, PDD, JD.com, Grab, Sea, Mercado Libre, Coupang, Nintendo). |
| `fintech` | Payments, card networks, neobanks, brokerages, crypto exchanges, lending and financial software (Stripe, Visa, Mastercard, PayPal, Block, Adyen, Robinhood, Coinbase, Revolut, Nubank, Ant Group, Klarna, Ramp, Plaid, Wise, Kraken). |
| `dev_cloud` | Cloud infrastructure, databases and data platforms, observability, developer tools, communications APIs and CDNs (Snowflake, MongoDB, Datadog, Cloudflare, Confluent, GitLab, Vercel, Supabase, Twilio, Elastic, Akamai, JetBrains, Grafana Labs). |
| `security` | Cybersecurity (Palo Alto Networks, CrowdStrike, Fortinet, Zscaler, Okta, SentinelOne, Check Point, Wiz, Cato Networks, Snyk, 1Password, Tanium, Armis). |

A firm with several lines takes its largest by revenue (Oracle: `enterprise_software`; Amazon: `big_tech`). Record
borderline calls in NOTES.md.

**It must also be notable.** Include an active firm that meets at least one of these:
1. It is listed on a stock exchange with a market capitalisation of USD 10bn or more at some date in 2025 or 2026,
   from a source that states it.
2. It is private and was valued at USD 2bn or more at a funding round or share sale since 2021, from solid news or
   the firm's own announcement that states the valuation.
3. It has 5,000 or more employees, as stated by the firm, its annual report, a company register or a dated source.

**Exclude:**
- AI-native companies whose main product is AI models or AI apps: they're in the AI dataset (Databricks, Scale AI,
  Palantir if it's in `known_ai.tsv`). Parent groups whose AI labs are in the AI dataset (Google, Microsoft, Meta,
  Amazon, Apple, Alibaba, Tencent, ByteDance, Baidu) do belong here.
- Chip companies (semiconductor dataset), IT services, outsourcing and consulting firms (Accenture, TCS, Infosys,
  Capgemini), telecom carriers, media and publishing groups, banks, insurers, stock exchanges and asset managers.
- Russian and Belarusian companies, and firms that are defunct or were absorbed into another company.

**One record per company,** under its best-known name, with the group name in `aliases` (Google: aliases
`Alphabet`). A subsidiary gets its own record, with `parent` set, only if it recruits under its own brand from its
own headquarters (LinkedIn and GitHub under Microsoft, Booking.com under Booking Holdings). An acquired firm that no
longer operates as its own brand is left out.

## Line format

As `SCHEMA_ai.md`'s (the keys `name, aliases, native_name, website, category, tags, founded, hq_city, hq_country,
description, parent, funding_usd_bn, funding_note, employees, founders, products, notable_models, offices, sources,
confidence`), with:
- `description`: one or two plain sentences on what the firm makes and for whom, at most 300 characters, no
  promotional wording.
- `products`: up to five current flagship products by the firm's own names (Search, YouTube, Android; AWS, Prime).
  `notable_models` stays `[]`.
- `funding_usd_bn` / `funding_note`: total equity raised for private firms, from a source that states a total; the
  latest valuation, with its month, goes in `funding_note` ("Valued at $91.5bn in February 2025"). Listed firms keep
  `funding_usd_bn` null and put the listing in `funding_note` ("Listed on Nasdaq (GOOGL)").
- `employees`: the latest headcount a dated source states (annual report, the firm's site, a register), never a
  range or a job-posting count.
- `offices`: HQ plus the firm's main offices and engineering hubs, as its own careers or locations pages list them:
  up to 15, or 25 for firms with 10,000 or more employees, 50 with 50,000 or more and 100 with 150,000 or more. Engineering offices before sales offices;
  no data centres, warehouses, retail stores or fulfilment centres.
- `tags`, for example: `search`, `cloud`, `devices`, `phones`, `pcs`, `networking`, `crm`, `erp`, `hr_software`,
  `design_software`, `collaboration`, `ecommerce`, `marketplace`, `social`, `streaming`, `games`, `travel`,
  `mobility`, `food_delivery`, `payments`, `card_network`, `neobank`, `brokerage`, `crypto_exchange`, `lending`,
  `database`, `data_platform`, `observability`, `devtools`, `cdn`, `identity`, `endpoint_security`,
  `network_security`, `cloud_security`, `public`, `division`.

## Several sites in one city; office caps

An office may carry an optional `"site"`: a short neighbourhood, campus or building name such as `"Kendall Square"`
or `"Building 92"` (not the city's name; at most 60 characters). Offices are one per city, except that a firm may keep
two or more offices in one city when every one of them has a different `site` and a street-level pin
(`"precision": "address"`, the building's coordinates) more than about 150 m from the others. Anything else in one
city (no label, a city-centre pin, pins closer than 150 m) collapses into one office. In a new firm's record, list
each site as its own office. To add a second site in a city a firm already has, use one review record: a
`set_coords` entry that gives the existing office its `site`, street `address`, `lat`, `lng` and
`"precision": "address"`, and the new office in `add_offices` with its own `site` and street pin. A `set_coords`
entry with a `site` targets that site (or labels the city's unlabelled office); without one it targets the city's
first office. `remove_offices` still drops every office in the city. Offices besides the HQ are capped by employees:
15; 25 at 10,000 or more; 50 at 50,000 or more; 100 at 150,000 or more (staging trims extra adds and the checkers
flag them).
