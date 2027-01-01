# Wave 8: tech, listed US and Canada (tech_us_listed)

**Output:** `raw.jsonl` has 85 records: 63 from the seed list plus 22 other listed US and Canada tech firms worth $10bn or
more. `rejected.tsv` has 13 rows. The scripts are in `work/` (`build.py` and `build_lib.py` produce `raw.jsonl`; `gaz.py`
is the city gazetteer). The checker (`check_raw_tech.py`) reports 0 issues.

## Sources and how reliable they are
- **Wikipedia infoboxes** (`/wiki/` pages, fetched 2026-12-14) supplied founded, founders, HQ, listing and product lists.
  They are good for founders and dates. Most infobox **employee figures carry no inline citation**, or cite a 10-K on
  sec.gov, so by the brief's rule they were **not used**.
- **Employees** come only from the firms' own pages:
  - Microsoft: 223,000 as of 2026-09-30 (news.microsoft.com/facts-about-microsoft).
  - Oracle: 141,000 (oracle.com/corporate).
  - Intuit: 18,200 at the end of FY2025 (intuit.com/company).
  - IBM: "270,000+" (ibm.com/about). Stored as 270000.
  - Booking Holdings: "24,000+" (bookingholdings.com factsheet). Stored as 24000.
  - Snowflake: "more than 10,000" (snowflake.com about page). Stored as 10000.
  - Every other firm has `employees: null`. As a result, firms with 10,000+ staff but null employees were capped at
    15 offices plus HQ. A human may want to add headcounts from annual reports on the firms' IR hosts.
- **Notability:** firms with null employees need a market cap, which comes from companiesmarketcap.com (US list pages
  1-8 and the Canada page, read 2026-12-14). For firms now under $10bn, its per-company pages give year-end values:
  - Snap: $13.51bn at end-2025.
  - HubSpot: $21.09bn.
  - Figma: $19.10bn.
  - Circle: $20.67bn.
  - Zillow: $16.89bn.
  - EA: $51.21bn.

  This is a third-party aggregator. Borderline cases are noted in rejected.tsv.
- **Offices (job boards):**
  - Greenhouse: 34 boards. Each board's name matches the firm, and the posting URLs mostly point to the firm's own
    careers domain.
  - Lever (Veeva) and Ashby (Snowflake).
  - Workday: Salesforce, Adobe, Workday, CrowdStrike, Mastercard, PayPal, HP, HPE, Zillow, eBay, Zoom, Cisco, Snap, Expedia,
    Visa, Fiserv, FIS, PTC, Guidewire, CoStar and Chewy.
  - amazon.jobs city facets (Amazon).
  - The Oracle Cloud recruiting API (Oracle).

  Rule applied: two or more non-remote postings in a city make an office. Offices are ordered by posting count.
- **Offices (firms' own pages):**
  - Google: about.google/company-info/locations, which lists street addresses.
  - Microsoft: the careers locations page.
  - Netflix: the jobs.netflix.com locations page (30 offices).
  - EA: the careers locations page.
  - Intuit: the careers locations page.
  - Expedia: careers.expediagroup.com/locations.
- **Coordinates:** all pins are city centres (`precision: "city"`) taken from the cities' English Wikipedia pages.
  Street addresses that a source gives are kept in `address` (Googleplex, IBM Armonk, Mastercard Purchase, Uber, Okta,
  Affirm, Chime, Instacart, Autodesk). These were not geocoded.
  - The first pass reused city pins from the repo's AI, aero, quant and semi office CSVs. `work/geo2.py` then re-read
    all 143 cities in use from Wikipedia. Two pins changed: Columbus had been given Columbus, Georgia's pin, and Noida
    moved slightly.

## Blocked or skipped
- Barred by robots.txt:
  - The Microsoft and Netflix Eightfold job APIs.
  - api.smartrecruiters.com, so ServiceNow and Visa's SmartRecruiters board were not read. Visa's offices came from its
    Workday board instead.
  - fortinet.com contact pages.
  - servicenow.com, whose robots.txt did not answer.
  - hpe.com, whose robots.txt did not answer.
- HTTP 403: cisco.com, dell.com, akamai.com, adobe.com fast facts, ebayinc.com and autodesk.com.
- Uber's careers pages returned 406.
- LinkedIn hosts were not tried, as the brief says. LinkedIn's record is HQ only, from Wikipedia.
- The Meta (metacareers) and Apple (jobs.apple.com) pages are rendered in JavaScript, and Apple's search API returned 0
  results.
- These records have only HQ and no other offices: Apple, Meta, ServiceNow, Uber, Shopify (which says it is "remote, by
  design"), Palo Alto Networks, Fortinet, Autodesk, Dell, Twilio and Instacart (both post remote-only roles), Circle,
  Akamai, Docusign, LinkedIn, GitHub, Arista, Interactive Brokers, ADP, Carvana, Roper, Constellation, Paychex, Global
  Payments, Tyler, FICO, Dynatrace, Nutanix and GoDaddy.

## Borderline calls for a human
- **Atlassian:** rejected because its own contact page says Sydney is its Global HQ.
- **Booking.com:** left to the Europe agent.
- **Confluent:** rejected because it is now owned by IBM.
- **Electronic Arts:** included. It was taken private in 2026 (Wikipedia: PIF 93.4%, Silver Lake 5.5%, Affinity 1.1%), and
  its `funding_note` says so. It is now private, so the US-private agent may also list it.
- **HQ calls:**
  - Hewlett Packard Enterprise: HQ "Spring", following Wikipedia's "Spring, Houston, Texas".
  - Block: HQ Oakland. Wikipedia says it has no headquarters and gives Oakland as its principal office.
  - Coinbase: HQ San Francisco, per Wikipedia, although the firm describes itself as remote-first.
  - Snowflake: HQ Menlo Park, per Wikipedia.
  - Gen Digital: HQ Tempe, with Prague added as a second HQ city from the infobox.
- **Categories:**
  - Toast: `fintech`, since payments are its largest line.
  - Akamai: `dev_cloud`, following the schema's example, although security may now be its largest line.
  - CoStar: `consumer_internet` (marketplaces), although its data business is about as large.
  - FICO: `fintech` (credit scoring).
  - AppLovin: `enterprise_software` (adtech).
- **Office evidence:**
  - Mastercard: Workday's "Purchase, New York" strings also counted toward New York, so the New York office count is
    inflated, though the office is real.
  - Fiserv: "Berkeley Heights, NJ" false-matched Berkeley, CA, and was dropped.
  - CoStar: Richmond, VA (CoStar Tower) was added by hand from unmatched Workday strings.
  - Global Payments: its old TSYS Workday board was not used, because TSYS's issuer business moved to FIS.
  - CoStar's Greenhouse board "Co–Star" belongs to a different company and was ignored.
- **Founded years:** these copy the Wikipedia infobox, which gives the founding date of the current legal entity:
  Dell Technologies 2016, HP Inc. 2015, HPE 2015 and PayPal 2000.
- **Not read directly:** for Figma (founded 2012, Dylan Field and Evan Wallace) and Circle (founded 2013), the infobox
  gave no founded row. The figures are from the cited Wikipedia articles' text and should be confirmed.

## Not reached
- Seeds left HQ-only (see above). Employees for most firms.
- Further listed candidates: Motorola Solutions, NetApp, Pure Storage, Super Micro, Unity, Corpay, Broadridge, SS&C, Jack
  Henry, Equifax, Verisign, Descartes, Toast peers. Coupang has a Seattle HQ but runs mainly in Korea; it was left to the
  Asia-Pacific agent.
