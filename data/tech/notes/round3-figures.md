# Tech headcounts and founded years (wave 9, tech_figures): notes

Output: `review.jsonl` (31 records: 28 `employees`, 4 `founded`; checker `python ../check.py review.jsonl tech`: 0 issues),
`rejected.tsv` (154 targets left without a headcount, each with the reason). Parsed research data is in `out/`
(`wiki.jsonl` = en Wikipedia infobox employees cell + resolved citations for all 182 targets; `site.jsonl`/`site2.jsonl` =
headcount phrases from each firm's homepage, about, company and careers pages; `ch.json` = Companies House lookups).
No raw pages are kept. Scripts: `wk.py`, `site.py`, `site2.py`, `chpdf.py`, `vf.py`, `add.py`, `rej.py`.

## Sources and reliability

- **Firms' own pages (most records):** 22 figures were read today (2026-12-15) from the firms' careers/about pages:
  Datadog, PTC, Interactive Brokers, Wise, Verkada, Mirakl, Veeam, Snyk, GoodLeap, Miro, Wealthsimple, Deliveroo,
  Wolt, MongoDB, HubSpot, Atlassian, Coinbase (dated 30 Sep 2026 on the page), NinjaOne, Relex, Mercury, Kraken
  Technologies, Kaseya. These pages are undated: "N+", "over N" and "more than N" are recorded as N, as TASK.md says.
  The date in `reason` is the retrieval date.
- **Investor documents (verified by reading the PDF):** Spotify 7,284 FTEs at end of Q3 2026 (Q3 2026 shareholder deck,
  q4cdn); Constellation Software ~64,000 at 31 Dec 2024 (its 2025 Annual Information Form, a Canadian filing; the live
  csisoftware.com link 404s, read through web.archive.org); Eternal 8,244 at FY24 end (Zomato Annual Report 2023-24 on
  BSE). Eternal: Wikipedia's 4,440 comes from the same report but is a narrower count; we used the report's
  "overall headcount" sentence. A newer FY25/FY26 report would be better.
- **Wikipedia infobox with a dated citation:** ASUS 17,000+ (asus.com/about-asus, as cited).
- **Founded** (only where missing): Lalamove 2013, East Money 2005, REA Group 1995 (en Wikipedia infoboxes), Relex 2005
  (relexsolutions.com/about).

## Borderline calls for a human

- **Zoho 19,000+ and Epic Games 4,000+** come from en Wikipedia infoboxes whose dated citations (Indian Express,
  15 Oct 2026; Variety, 24 Mar 2026) are not barred, but both sites' robots.txt bar our crawler, so we could not read the
  articles. Drop them if Wikipedia alone isn't enough.
- **Wise:** wise.com/careers says "over 8,000+ people" (recorded as 8,000). Wise plc's FY2024 results gave 5,499 (cited on
  Wikipedia). The careers figure is newer but undated.
- **Coinbase 4,200+** is dated 30 Sep 2026 on its about page; it may be a floor.
- **Kraken Technologies "over 2,000"** is undated on kraken.tech/about.
- **REA Group:** the page says "almost 2,000 people across three continents". This is an upper bound and was not
  recorded.

## Dead ends (don't repeat)

- **Most US big tech:** en Wikipedia infobox headcounts (Amazon, Google, Apple, Meta, Cisco, HPE, HP, Dell, Adobe,
  Salesforce, Visa, PayPal and others) carry **no inline citation**, or they cite a 10-K/20-F (sec.gov, q4cdn copies of the
  10-K, annualreports.com). None was used. Their own homepage, about and careers pages state no headcount, or they
  block us (403: CoStar, DoorDash, Mastercard, PayPal, Rubrik, Toast, GoDaddy, Chime, ADP, Global Payments, Nykaa,
  Roper; robots: Airbnb, Pinterest, Figma, Reddit, SumUp, Instacart, Fortinet, FIS, Xiaohongshu, Vinted; robots unanswered:
  about.instacart.com, careers.fortinet.com, careers.rubrik.com).
- **Companies House PDFs are scanned images:** Wise Ltd (ex-Wise plc), Deliveroo Ltd, GoCardless, Thought Machine Group,
  Kraken Technologies and Checkout Ltd file accounts as PDF only (no iXBRL), and pdftotext gets no text from them.
  OCR would be needed.
- ir.netease.com 403; indianexpress.com and variety.com robots-deny; druva.com Corporate-Fact-Sheet.pdf 404.
- Wikipedia figures citing Forbes, CNBC, Business Insider, Calcalist, craft.co or tickerstat were dropped (SAS,
  Plaid, Miro, Deel, Stripe, Wiz, Workday, Verkada, Veeam, Contentful).

## Not reached

- Annual or ESG reports of non-US listed firms on their own IR sites: Alibaba, Baidu, LG Electronics, NetEase, Kakao,
  Meituan, Kuaishou, Trip.com, Sea, Grab, Paytm, Nykaa, Allegro, Klarna, WiseTech, Pro Medicus, REA, Tencent Music.
  Also cninfo for East Money. These are the best next source.
- Founded years for Pro Medicus, WiseTech, Carta, AlphaSense, Fivetran, Contentsquare, Notion, Doctolib, Faire,
  Pleo, Back Market, Pendo, Postman, QuintoAndar, Kavak, Dream Games, Highspot, Ualá and Xiaohongshu. Their en
  Wikipedia pages are missing or have no "Founded" row.
