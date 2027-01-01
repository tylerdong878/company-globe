# Wave 9: more tech and software companies headquartered in the US and Canada (tech_cov_us)

## Method
- Candidates: the TASK's carry-overs from round 1, then US and Canada listed tech firms on companiesmarketcap.com's
  US list pages 1-8 and Canada page (read 2026-12-15), checked against every `known_*.tsv` and `rejected_before.tsv`.
- Notability for listed firms: market cap of $10bn or more in companiesmarketcap's per-company page (year-end 2025
  value or the current value on 2026-12-15).
- Founded, founders, HQ and products: English Wikipedia infoboxes (`/wiki/` pages, read 2026-12-15).
- Coordinates: city centres from the HQ city's English Wikipedia page (`precision: "city"`); no geocoder used.
- Scripts: `work/s1.py` (bulk fetch, background PID recorded in `work/s1.pid`), `work/build.py` (writes raw.jsonl).

## Output
- `raw.jsonl`: 27 records (all listed US firms), checker `check_raw_tech.py`: 0 issues. `rejected.tsv`: 24 rows.
- Records: The Trade Desk, DraftKings, Motorola Solutions, NetApp, Everpure (formerly Pure Storage), Supermicro, Corpay,
  Broadridge Financial Solutions, SS&C Technologies, Jack Henry & Associates, Verisign, Wayfair, Paycom, Bentley
  Systems, Manhattan Associates, Procore, Ubiquiti, Garmin, Trimble, Zebra Technologies, Ciena, F5, Unity
  Technologies, SailPoint, Roku, JFrog, SentinelOne.

## Sources and reliability
- **companiesmarketcap.com** (third-party aggregator, read 2026-12-15): US list pages 1-8 (`?page=N`; the old
  `/page/N/` paths now give 404) and the Canada page, plus each firm's `/<slug>/marketcap/` page, which gives
  year-end values and the current value (shown as 2026). Every record has its per-company URL in `sources`. Notability:
  year-end 2025 or 2026-12-15 value of $10bn or more. Some qualify only on the current value: Paycom ($10.76bn; end-2025
  $9.02bn), JFrog ($12.99bn; end-2025 $7.91bn), SentinelOne ($10.52bn; end-2025 $5.10bn). DraftKings (rejected in
  round 1) qualifies on end-2025 ($17.36bn) and The Trade Desk on end-2025 ($18.73bn) though both are now under $10bn.
- **Wikipedia infoboxes**: founded, founders, HQ city. Wikipedia answered 429 to several requests (NetApp, Jack Henry,
  Verisign, Roku and Paylocity first time; ClickHouse, Grafana Labs, Clio, Manhattan Associates later); the first
  four were re-read after a pause.
- **Firms' own pages**: manh.com/contact-us (Manhattan Associates HQ address, Atlanta), sailpoint.com/company (Austin
  address listed first under "Americas"), jfrog.com/contact-us and investors.jfrog.com (Sunnyvale office, "Founded in
  2008").
- **Greenhouse boards** (board name checked against the firm, posting URLs on the firm's domain or Greenhouse):
  thetradedesk, roku (weareroku.com), everpure, ubiquiti, verisign (only 16 jobs, no city with 2+ on-site), jfrog
  (join.jfrog.com), sentinelone. Two or more on-site postings make an office; remote postings ignored.
- **Coordinates**: HQ city centres from each city's English Wikipedia page (fetched 2026-12-15); other offices from
  round 1's `citycoords.json` (also Wikipedia city pages). No geocoder used; street addresses kept in `address`.

## Borderline calls for a human
- **Employees are null in every record.** Wikipedia infobox figures exist (for example Motorola Solutions 23,000,
  Garmin 23,000, SS&C 26,600, Broadridge 14,000, Corpay 11,800, Wayfair ~12,800, Trimble 11,500, Zebra 10,700, Ciena
  9,080) but their citations were not checked and are mostly 10-Ks on sec.gov. As a result, no record goes past 15
  offices.
- **HQ calls:**
  - Garmin is incorporated in Schaffhausen, Switzerland. Wikipedia gives Olathe, Kansas as its operations HQ, which is
    what we use (confidence medium).
  - JFrog: Sunnyvale is its US office per its contact and investor pages, and Netanya is its Israeli office. Neither
    page says "headquarters" (confidence medium). The Israel agent may also claim it. The board's "Tel Aviv/ Netanya"
    postings were not pinned to Tel Aviv.
  - SailPoint: Austin is listed first on its company page, but the page does not call it HQ (confidence medium).
    Its founding year is unclear on that page, and the Wikipedia title tried returned 404, so `founded` is null.
  - Manhattan Associates: Atlanta comes from the contact page address. No Wikipedia page was found, so `founded` and
    `founders` are null (confidence medium).
- **Categories:**
  - `big_tech` (devices and networking gear): Motorola Solutions (radios), Supermicro, Ubiquiti, Garmin, Zebra and
    Ciena.
  - `dev_cloud`: NetApp, Everpure, Verisign (DNS registry) and F5 (application delivery and security; it could be
    `security`).
  - `enterprise_software`: Trimble, whose software segment is now its largest. Unity is also here: like AppLovin in
    round 1, its revenue mixes a game engine with ads.
  - `consumer_internet`: DraftKings (betting apps) and Roku.
- **Names:** Pure Storage renamed itself Everpure in 2026 (Wikipedia infobox, companiesmarketcap "Everpure (P)"). It
  is recorded as Everpure with alias Pure Storage.
- **Founders:**
  - Trimble is "Charles Trimble et al." in the infobox, stored as ["Charles Trimble", "and others"].
  - Ciena's infobox lists "David Huber, Optelecom (company), and Kevin Kimberlin"; the company is left out.
  - Bentley Systems lists only Keith A. Bentley.
- **Products** are left empty where the infobox gives only categories ("Digital advertising", "Networking systems").

## Not reached
- Offices for the 20 HQ-only records: Motorola Solutions, NetApp, Supermicro, Corpay, Broadridge, SS&C, Jack Henry,
  Verisign, Wayfair, Paycom, Bentley, Manhattan Associates, Procore, Garmin, Trimble, Zebra, Ciena, F5, Unity and
  SailPoint. Most recruit on Workday or their own sites. No Greenhouse board was found for DraftKings, Unity, Procore,
  Wayfair, SailPoint, Corpay, Bentley, Ciena, F5, Trimble, NetApp, Motorola or Manhattan.
- Private firms named in TASK: ClickHouse, Grafana Labs, Clay, Checkr, PointClickCare and Clio still lack a sourced HQ
  city (see rejected.tsv). Rippling and the other private firms in round 1's list were not reached.
- Axon Enterprise is left for a human (category). Galaxy Digital was not reached.
- Data and information firms on the $10bn+ list were passed over as out of scope and not checked one by one: S&P
  Global, Moody's, MSCI, Verisk, TransUnion, Equifax, FactSet and Gartner.
