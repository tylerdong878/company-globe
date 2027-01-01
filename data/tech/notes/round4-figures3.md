# Tech headcounts and founded years, wave 10 (tech_figures3): notes

Output: `review.jsonl` (25 records: 19 `employees`, 8 `founded`; Contentsquare and Back Market have both; checker: 0 issues), `rejected.tsv`
(targets checked and left without a headcount, with the pages tried). Scripts in `s/`: `esg.py` (fetches ESG, about,
press and careers pages through t.py, follows ESG or report PDF links, greps headcount phrases and JSON-LD
`foundingDate`), `pdfgrep.py` (downloads a PDF after robots checks on every redirect hop, extracts text, deletes it),
`ch.py` (Companies House search and filing list), `add.py` (writes review records). Parsed snippets are in
`out/*.jsonl`. No PDFs or raw pages are kept.

## Sources and reliability

- **Firms' own report PDFs (dated, most reliable):** Paychex 2026 Corporate Responsibility Report (~17,600),
  Salesforce FY26 Stakeholder Impact Report (83,000), Jack Henry 2026 Sustainability Report (over 7,200, FY2025),
  Flix 2025 ESG Report (5,421 headcount at 31 Dec 2025, from an ESRS workforce table that sums by region, gender and
  age), Back Market Impact Report '24 (700+).
- **Firms' own about, press and company pages (undated; the date in `reason` is the day we read them, 2026-12-16):**
  Zebra (~10,700), Odoo (8,000+), F5 (6.5k+, beside FY26 revenue), Bentley (5,500), Cegid (5,000), Broadridge
  (over 15,000), Celonis (3,000+), Klarna (3000), Glovo ("3K"), Kraken (2,900+), Checkout.com (2000+), Carta (1900+),
  Contentsquare (1,500), Pendo (850+). "N+", "over N" and "~N" are recorded as N.
- **Founded:** JSON-LD `foundingDate` on the firm's own site (AlphaSense 2011, Animoca Brands 2014, SailPoint 2005,
  Postman 2014, QuintoAndar 2013) or the site's own text (Contentsquare 2012, Back Market 2014, WiseTech Global 1994).

## Borderline calls for a human

- **Glovo "3K Employees"** is a rounded figure; **Klarna "3000"** is from its press page key figures, undated.
- **Salesforce 83,000** comes from the sentence "We activate our 83,000 employees" in the FY26 report.
- **Back Market 700+** is from the US edition of its 2024 impact report, so it may be old.
- **Broadridge** gives "over 15,000 associates"; prior notes said its sustainability report has US data only.
- **Deel** was rejected: deel.com/about says "4,000+ team members", but the same text says "in just under four years",
  which dates it to about 2023.

## Blocked or dead ends (don't repeat)

- Companies House: big UK groups still file scanned PDFs. WorldRemit Group Limited (Zepz, 12257809) 2025 group accounts
  gave 72 characters of text. HiBob, IFS, Rapyd and Blockchain.com matches are UK subsidiaries or other firms.
- api.bseindia.com annual-report API: 403 Access Denied (Paytm, Nykaa). Not retried.
- Robots-deny: docs.sailpoint.com and the imgix host (SailPoint ESG PDFs), drop-assets.ea.com (EA 2026 Sustainability
  Report), sas.com, xiaohongshu.com, salesforce.com/content/dam paths (the en-us/wp-content path is allowed).
- 429: guidewire.com, sentinelone.com, ifs.com, personio.com, contentful.com, kalshi.com. 403: draftkings.com,
  cohesity.com, rubrik.com, clio.com, getir.com. No answer: manh.com.
- Reports read without a total: Zscaler 2025 CR report, Icertis ESG report (July 2026). Procore's 2023 ESG PDF has no text layer.

## Not reached

- A last batch (OBIC, LG Electronics, Kakao, Allegro, Futu, Pro Medicus, DiDi, Constellation, Lalamove, Trendyol,
  Sea, REA, Inspur, Guazi, Hello) finished just after wrap-up was called. Its output (`out/esg7.jsonl`) was not reviewed and
  nothing from it was recorded. OBIC's Japanese company profile (従業員数) is the best lead there.
- Most US big tech (Cisco, Apple, Google, Meta, Dell, Adobe and others) still have no allowed source. Many guessed ESG
  URLs returned 404 (Nutanix, Block, Samsara, Corpay, SS&C, Dayforce, Twilio and others).
