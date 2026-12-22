# Street-level pins for US AI offices: notes (2026-12-02)

## Counts (385 city-centre offices at 174 firms in targets.tsv)

| Outcome | Offices | Where |
|---|---|---|
| Upgraded to a street address from the firm's own page, a job posting or an SEC filing | **69** (55 firms) | `review.jsonl` |
| Upgraded, but the division is pinned at its parent's HQ or parent's only office in that city (**decision for a human**) | **8** (4 firms) | `review_inferred.jsonl` |
| Address found, but the Census geocoder can't match it | **12** | `unmatched.tsv` |
| Rejected: the only address found was a registered agent | **13** offices (10 firms rejected an agent address in all) | below |
| Rejected: the only address found was a virtual mailbox (PMB / mail-drop suite) or a "c/o" address | **12** | below |
| Address found, but in a different city from our pin, so not written | **11** | below |
| No usable street address found | **260** | |

- Of the upgrades:
  - **HQs:** 38 of 92.
  - **San Francisco:** 11 of 73.
  - **New York:** 18 of 86.
- Every written pin is a Census `Match`, and its matched city equals the target city. One exception: Draftwise's "New York" office is in Brooklyn, a borough of New York City.
  - CoreWeave Philadelphia is a Census `Non_Exact` match. It matched "111 Independence Mall" for "111 S Independence Mall E", the same building.
- Web searches used: **0** of 6. Tool calls: about 50.

## Method and sources

1. **robots.txt:** fetched for about 370 hosts in its own step (`tools/robots.py`) before any other request.
   - Every later request, including each redirect hop, was checked against the rules for `*`, ClaudeBot, anthropic-ai and Claude-Web (`tools/common.py`).
   - Hosts that turned up mid-crawl got their own robots step before a re-run.
2. **Firm sites** (`tools/crawl.py`), three passes:
   - homepage plus its privacy, terms, legal, contact, about and careers links
   - guessed `/privacy`, `/terms`, `/contact` and `/legal`
   - `sitemap.xml` pages matching contact, legal, privacy, terms, DPA or office
   - Addresses came from regexes plus JSON-LD `PostalAddress`. Pages were parsed in memory and never saved.
   - The sitemap pass gave the most finds: terms, DPA and contact pages.
   - **Reliability:** high when the page names the firm's own entity, for example "Data importer: Pinecone Systems, Inc., 1375 Broadway".
   - DPA and sub-processor pages also list *other* companies' addresses (Datadog, Netlify, AWS, Google and others in the HappyRobot, Photoroom, Synthesia, H Company and Mistral pages). Only lines naming the firm itself were used.
3. **Job boards:** Greenhouse (`/offices`, `/jobs?content=true`), Ashby posting API (`postalAddress.streetAddress` and description text) and Lever.
   - These gave 1X, Assort Health, Baseten, Crusoe Arvada, Encord, Fireworks, Lambda Bellevue, Legora Chicago/Denver, Luma, Owkin, Photoroom and Vapi.
4. **SEC EDGAR** (`tools/sec.py`):
   - Firms were matched to `Archives/edgar/cik-lookup-data.txt`, which robots.txt allows. It was parsed in memory and not saved.
   - Business addresses come from the `data.sec.gov/submissions/CIK##########.json` header, which robots.txt allows (404). Our User-Agent was accepted.
   - **Decision for a human:** the brief said "SEC filings for public companies". I also used **Form D** headers for private firms: Ambience, Apptronik, Augment Code, Groq San Jose and Reality Defender. CodeRabbit, Crusoe and Modal also have firm pages. Each record cites the filing type and date.
   - Public-company headers used: Aurora, Agility Robotics (Form 3, 2026-11), May Mobility (S-4, 2026-11), CoreWeave, and Amazon, Alphabet and Meta in the inferred file.
   - Form D addresses older than 2023 were not written (see stale leads below).
5. **Geocoding:** Census batch endpoint (`addressbatch`, `Public_AR_Current`), with one-line retries for misses.
   - Street addresses only: suites and building names were stripped, and "One Market Street, Spear Tower" was sent as "1 Market St".
   - Full addresses are kept in `address`.

## Rejected addresses

- **Registered agents** (Delaware 1111B S Governors Ave, 8 The Green, 1007 N Orange St, 1401 Pennsylvania Ave, 251 Little Falls Dr, and Dover 1151 Walker Rd):
  - Anakin (Austin)
  - Conveo (NY, SF)
  - Decart (SF, NY)
  - Granola (SF, NY)
  - Prime Intellect (SF, NY; site and SEC)
  - Lovable (SEC; NY, SF, Boston)
  - Juicebox (SEC "JuiceBox LLC", which may not even be the same company)
  - Also seen alongside real addresses: HappyRobot (privacy policy), Legora (SEC) and Hub Labs (251 Little Falls Dr).
  - Also ignored: "1625 N Market Blvd Suite N112, Sacramento" and "400 R Street, Sacramento". These appear in many terms pages but are the California consumer-complaint unit, not firm offices.
- **Virtual mailboxes (not offices):**
  - 548 Market St PMB: Anthropic, EvenUp, Pinecone SF, Standard AI (SEC)
  - 2261 Market St STE: Decagon (site and SEC), Domu, Artisan, Tavus, Model ML
  - Reka AI: 530 Lawrence Expy PMB, Sunnyvale
  - Inflection AI: 455 Market St PMB, SF; our pin is Palo Alto
  - H Company NY: 1411 Broadway "c/o Orbiss Inc"
  - Not target cities, but also mailboxes: Abridge (Philadelphia PMB), ElevenLabs NY (169 Madison Ave #2484), Deepgram (548 Market), Snorkel (2261 Market).
  - SoundHound's SEC header is now a Claymont, DE mailbox (2093 Philadelphia Pike #1968). Its terms page (dated May 2022) still gives HQ 5400 Betsy Ross Dr, Santa Clara, which I used. **Check that it's still current.**

## Different city from our pin (not written; fix the office city?)

- **Basecamp Research** "Boston": 238 Main St, Cambridge MA (contact page).
- **WhiteLab Genomics** "Boston": 238 Main St, Cambridge MA (contact page).
- **Cradle** "Boston": 1 Broadway, Cambridge MA (job posting).
- **Hub Labs** "San Francisco" HQ: 1950 University Ave Suite 578, East Palo Alto (privacy policy).
- **Hume AI** "San Jose": 51 Madison Ave, Floor 31, New York (contact and privacy pages). Our San Jose office may be wrong.
- **Figure AI** "Santa Clara": 3960 N First St, San Jose (privacy policy). SEC 2024 gives 1247 Elko Dr, Sunnyvale.
- **Magic** "New York" HQ: SEC Form D 2024-09 gives 1000 Sansome St Suite 200, San Francisco.
- **Playground** "New York" HQ: its terms give 10990 Wilshire Blvd Suite 1025, Los Angeles.
- **Jasper** "Austin": 3001 Bee Caves Rd Suite 100A, Rollingwood TX, a separate town next to Austin (privacy/CCPA pages).
- **Roboflow** "San Francisco"/"New York": 500 Locust St #104, Des Moines IA (terms; SEC 2024). The HQ may be Des Moines.
- **CoreWeave** "Dallas": its Greenhouse offices list 5215 N O'Connor Blvd, **Irving** TX. Also listed: Breinigsville PA, Cheyenne WY, Miami FL and Wall Township NJ, none of them in our data.
- **Offices our records may lack:**
  - Aurora: 280 N Bernardo Ave, Mountain View (privacy policy)
  - Applied Intuition: 145 E Dana St, Mountain View (terms)
  - Cresta: HQ 100 S Murphy Ave Ste 300, Sunnyvale
  - Liquid AI: 314 Main St, Cambridge MA (privacy policy)
  - Lightmatter: HQ 250 Bryant St, Mountain View
  - Agility Robotics: 640 Fifth Ave, NY (press release)
  - Kore.ai: San Mateo and New York offices (about page)

## Conflicts and choices

- **Legora NY:** I used the privacy policy's Legora, Inc. address, 11 Madison Ave. A job posting says 838 Broadway.
- **Owkin NY:** I used 119 W 24th St (contact page and job posting). The about-page JSON-LD says 110 E 25th St.
- **Lightmatter Boston:** I used 100 Summer St Suite 1500 (contact page). The terms say 60 State St and SEC 2024 says 61 Chatham St.
- **Small differences, firm's current page used:**
  - Vapi: Suite 1100 (job posting) against Suite 1000 (SEC)
  - Uniphore: Building 2 (site) against Building 4 (SEC 2022)
  - Weights & Biases: 400 Alabama St (site) against 1479 Folsom St (SEC 2023)
- **Latent Health SF:** the terms call 703 Market St its "registered office". It isn't a known agent address, so I kept it; a human should check it.
- **Stale SEC leads not written:**
  - Kore.ai (2021; its privacy page gives the same Orlando address, which I used)
  - Inflection AI (2022, 650 Page Mill Rd)
  - Runway (2022, 79 Walker St NY)
  - Perplexity (2023, 341 Moultrie St, apparently a house)
  - Hugging Face (2019, 81 Prospect St Brooklyn)
  - Sesame Labs (2022, entity unclear)
- **Other oddities:**
  - Augment Code's site footer reads "(c) 2026 Harness, Inc. All rights reserved", which may mean Harness acquired it. Worth checking.
  - SpaceX Super Intelligence's terms list only Austin (800 W Cesar Chavez St) and Sacramento; neither matches our Palo Alto, Seattle or Memphis pins.
  - Snorkel's contact page has a garbled NY address ("11733 East 33rd Street"), so I skipped it.
  - Darktrace's US contact page lists no SF office.

## review_inferred.jsonl (decision for a human)

These divisions have no stated office address, so they are pinned at an address of the parent company:
- **At the parent's HQ:**
  - Amazon AGI, Seattle: 410 Terry Ave N (Amazon SEC header)
  - Google Research, Mountain View: 1600 Amphitheatre Pkwy (Alphabet SEC header)
- **At the parent's only listed office in that city** (about.google locations, salesforce.com locations):
  - Google Research: Atlanta, Cambridge, Pittsburgh and Seattle
  - Google DeepMind: Cambridge
  - Salesforce AI Research: Palo Alto, 502 Emerson St
- Apple MLR (One Apple Park Way), Meta MSL (1 Meta Way) and Microsoft AI (One Microsoft Way) belong in the same class. Census doesn't match them, so they are in `unmatched.tsv`.
- Not written, because Google has 2–4 offices in each of these cities: Google DeepMind Mountain View and New York, and Google Research Mountain View (non-HQ), Sunnyvale, SF, New York and LA.
- Microsoft Research's three labs and Samsung Research America's two offices come from the divisions' own lab and location pages, so they are in the main file.

## Census no-match (`unmatched.tsv`)

- **Campus and plaza addresses with no TIGER range:**
  - 5201 Great America Pkwy (FuriosaAI, d-Matrix)
  - 2600 Great America Way (Tenstorrent)
  - 727 Gibraltar Dr, Milpitas (Graphcore)
  - 1001 Page Mill Rd (Uniphore)
  - 1 Canal Park, Cambridge (Deep Genomics)
  - 1 Pennsylvania Plaza (Writer NY)
  - 4698 Truax Dr SE, Salem (Agility HQ)
  - Apple Park Way, 1 Hacker Way and One Microsoft Way
- **CoreWeave Sunnyvale:** "100 Mathilda Pl" snapped to "100 Mathilda Ave", a different street, so I rejected it.
- No other geocoder was used. These need a human decision, or the firm's own map coordinates.

## Blocked or skipped

- **robots.txt unavailable or challenged:**
  - helsing.ai and physicalintelligence.company: 429
  - ayarlabs.com, standard.ai and wayve.ai: 202 bot challenge
  - midjourney.com: 403
  - These are treated as disallowed.
- **robots.txt disallows our agents on pages we wanted:** insilico.com, maymobility.com (May Mobility came from SEC instead), reflection.ai, upstage.ai, iubenda.com, app.vanta.com, app.surgehq.ai, static.lightricks.com, facebook.com, sec.gov `/cgi-bin/` and efts.sec.gov (403).
- **Page 403s:** perplexity.ai legal pages.
- **api.ashbyhq.com robots.txt returns 401.** Under RFC 9309 that counts as "unavailable, may crawl", which matches earlier rounds' use of the posting API. Flagging it in case the owner wants a stricter reading.
- **Not reached:**
  - State business registries. The CA and NY registries are JavaScript apps, and apps.dos.ny.gov refused the connection.
  - Pending hosts from the sitemap pass: trust.poolside.ai, security.pinecone.io, ir.aurora.tech, app.hub.xyz and research.snorkel.ai.
- **Large firms whose fetched pages and job posts give no street addresses** for the target cities: Nvidia (14 offices), Scale AI (10), Waymo (8), Databricks (8), Anthropic (6 non-HQ), OpenAI (4), Perplexity (6), Harvey, Sierra, Cohere, ElevenLabs, LangChain and Zoox's non-HQ sites.
- No raw pages were saved. The robots.txt copies were deleted after the run; `work/robots/index.json` keeps the status per host.

## Files

- Outputs:
  - `review.jsonl`
  - `review_inferred.jsonl`
  - `unmatched.tsv`
- `work/`:
  - `cands*.jsonl`: every address candidate with its URL and a short context
  - `sec*.jsonl`: EDGAR header addresses
  - `crawl.log`
- `tools/`: `robots.py`, `crawl.py`, `extract.py`, `sec.py`, `build.py` (geocoding and output).
