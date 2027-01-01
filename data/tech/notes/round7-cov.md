# Wave 13, tech coverage 3 (tech_cov3)

Run 2026-12-17 14:02-14:12 UTC, ended early by the coordinator's wrap-up order (usage cap). I used 2 of the 5 allowed web searches and spawned no background processes.
Scripts are in `work/`: chk.py checks names against every known_*.tsv and rejected_before.tsv; c2.py reads the cmc category pages; u1.py parses the Wikipedia unicorn list; w1.py reads Wikipedia pages with their citations; f1-f3.py read firm pages, job boards and geocoders; build.py writes the outputs.
I kept no raw pages. Parsed extracts are in `out/`.

## Output
- `raw.jsonl`: 6 records, and the checker reports 0 issues:
  - Genesys: 14 offices.
  - Algolia: 6.
  - Exabeam: 8.
  - DriveWealth: 4.
  - Tradeshift: 6.
  - TradingView: 4.
- `rejected.tsv`: 24 rows.

## Sources and reliability
- **companiesmarketcap.com** category pages (software, internet, tech in 3 pages, video-games) read 2026-12-17. The electronics, payment and cybersecurity URLs returned 404.
  - 261 rows were at $10bn or more. Every tech firm among them is already held or was rejected before; the new non-tech names are in rejected.tsv.
  - I also screened the 456 unseen $10bn+ rows of `prior-tools/cmc_rows.json` (Asia, LatAm, Middle East). None is a tech firm in scope.
- **Genesys** (high). genesys.com/company: "More than 6,000 Genesys employees" and the HQ at 1302 El Camino Real, Suite 300, Menlo Park. The en-gb newsroom release of 12/06/2021 gives "$580 Million in Funding at $21 Billion Valuation". Offices come from genesys.com/global-offices. The Workday board (genesys.wd1, 193 jobs) confirms the countries. Founders and founding year come from en Wikipedia's text.
- **Algolia** (high). Its own release (algolia.com/about/news, 2021-07-28): $150M Series D at a $2.25bn post-money valuation, "total funding to $315 million", HQ San Francisco with offices in New York, Atlanta, Paris, London and Bucharest. algolia.com/about says "800+ Employees". Greenhouse `algolia` has 21 jobs (Paris 8, London 6, New York 3).
- **Exabeam** (high). SecurityWeek, 2021-06-01: a $200M round "that values the company at $2.4 billion". exabeam.com/contact lists the offices and the HQ at 385 Interlocken Crescent, Suite 1050, Broomfield. The LogRhythm merger (2024) comes from Wikipedia's text, citing SecurityWeek and SiliconANGLE. Founders are from the Wikipedia infobox (no inline citation).
- **DriveWealth** (medium). Locations and HQ (28 Liberty Street, New York) come from drivewealth.com/contact. Hyderabad rests on 6 postings on Ashby `drivewealth` (29 jobs, Chicago 15). The $2.85bn (Aug 2021) valuation comes from the Wikipedia unicorn list, whose citation is a Bloomberg article. I didn't open that article or find a DriveWealth release.
- **Tradeshift** (medium). Offices come from tradeshift.com/contact. The $2.7bn (Mar 2021) valuation comes from the unicorn list, which cites Bloomberg (not opened). Founders are from en Wikipedia.
- **TradingView** (medium). From en Wikipedia: HQ New York; offices in London, Málaga and Tbilisi; founders; and "In October 2021 ... valued at $3 billion", citing quote.rbc.ru and a second reference, both in `sources`. tradingview.com/about gave no facts.
- **Geocoders.** US Census matched these addresses:
  - Exabeam Broomfield
  - DriveWealth New York and Chicago
  - Tradeshift San Francisco
  - Genesys Boston

  Genesys Menlo Park, Carmel and Durham missed on all three benchmarks. postcodes.io gave SL6 4FL, EC2Y 9DT and SW1H 0DB; these are postcode centroids, marked precision "address".

## For a human to check
- **City pins.** The wrap-up came before I could fetch the city pages from Wikipedia. Every `precision: "city"` pin therefore reuses the coordinates our own dataset already holds for that city: the most common city-precision pin with the same city name and country code in data/**/*.json. Please spot-check them.
- **Dropped offices.** Three listed offices had no such pin and were dropped: Genesys Carmel IN (its Indianapolis-area office), Genesys Brest (Guipavas) and Exabeam Schiphol (Haarlemmermeer).
- **Headcount floors.** Genesys employees 6000 is the site's "More than 6,000", and Algolia 800 is "800+". Both are floors; set them to null if floors are not accepted. Genesys qualifies on its $21bn valuation either way.
- **Genesys Paris office.** It is pinned as Issy-les-Moulineaux (its address) or as Paris, whichever pin existed.
- **Algolia HQ.** The JSON-LD on algolia.com gives a Palo Alto postal address (3790 El Camino Real, Unit #518, which looks like a mailbox). I kept San Francisco from the 2021 release and Wikipedia.
- **TradingView.** The founders are Russian-born and the valuation citation is RBC, but the firm is HQ'd in New York and lists no Russian office, so I kept it. Drop it if a human reads it as Russian.
- **Tradeshift** is filed as `enterprise_software` (e-invoicing and procurement); the unicorn list calls it fintech. Its San Francisco address (Suite 405 #327) looks like a mail drop. Stockholm was skipped because the listing is a P.O. box, and the Qatar coworking desk was skipped too.
- **Board links.** I didn't confirm that the DriveWealth Ashby and Algolia Greenhouse boards link from the firms' own sites; they were matched by slug and posting content.
- **Rejected on region only.** Coupang (Seattle HQ, $31bn on cmc) and Netskope (Nasdaq NTSK, $14bn) are in rejected_before.tsv only because they were outside an earlier agent's region. Both clearly meet the tech schema and are not held. I left them alone because TASK.md says not to re-check rejected_before, but they are the strongest adds for a future round.

## Not reached
- **Bloomberg-cited unicorn rows** to confirm from each firm's own release:
  - DriveWealth, Tradeshift and TradingView (confirmation only; already written).
  - TiendaNube/Nuvemshop $3.1bn (Aug 2021).
  - Age of Learning $3bn (Jun 2021; edtech, scope call).
  - MessageBird/Bird: its Oct 2021 round, since the row shows Oct 2020.
- **Other unicorn rows:** Oura (earlier rejection cites a San Francisco HQ and an $11bn valuation; re-check scope as a device maker), EasyA ($2.5bn 2024; the cited release was not read), bKash (weak source), Mynt/GCash (earlier rejection; re-check).
- **Uncited rows from wave 12** still open: Branch, Articulate, SpotOn, HoneyBook, BitSight, Nextiva, Mural, Blackwall.
- **Offices** beyond the contact pages: Genesys has more listed (São Paulo, Mexico City, Madrid, Tel Aviv and others), and TradingView's careers page was not read.
- **Employees** for Exabeam, DriveWealth, Tradeshift and TradingView.
