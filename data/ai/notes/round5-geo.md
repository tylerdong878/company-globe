# Round 5, geo: exact pins and street addresses (2026-12-06)

Outputs: `review-ai.jsonl` (61 update records) and `review-quant.jsonl` (13 update records): 141 `set_coords` and 13
`add_offices`. Every record has `sources` (the address source, plus the geocoder query URL when a pin was taken) and a
`reason` that names, for each office, the geocoder, the match type, the query date and how far the pin moved.
I used 3 of the 10 web searches and about 75 tool calls. Nothing was geocoded with Photon or Nominatim.

## Counts

| | Offices | Detail |
|---|---|---|
| Task 1: city-centre pin replaced by an address pin | **62 of 311** (48 AI, 14 quant) | JP 17, HK 10, CA 9, GB 8, FR 7, US 5, ES 3, CH 2, BE 1 |
| Task 1: attempted, no acceptable match | 14 | listed below |
| Task 1: not attempted | 235 | CN 100 (skipped as told); SG 10 (OneMap terms, see below); NL 3 (PDOK robots); 18 rows in countries with a service but no street number or postcode, or a mail drop (GB 6, US 5, JP 3, HK 3, CA 1: for example "Old Street, London", "東京都大田区"); 104 rows in countries with no open official geocoder we can use (IN 29, KR 13, DE 12, AE 11, AU 7, ZA 5 and others) |
| Task 2: address found, pinned at address precision | **35** | GB 14, US 12, FR 3, CA 2, JP 2, CH 1, ES 1 |
| Task 2: address found, kept at city precision (address text added, pin unchanged) | **44** | DE 7, IN 4, SG 3, CN 3, CA 3, AU 3, GB 3, US 2, SE 2, KR 2, IL 2, TW 2, plus one each in BR, NL, DK, IT, RS, IE, UA, PL |
| Task 2: new offices listed on the firm's own page (`add_offices`) | **13** | Databricks 9 (Cambridge MA, Denver, Mexico City, Frankfurt, Riyadh, Zagreb, Pune, Gurugram, Ramat HaSharon), Superhuman 2 (Mountain View, Warsaw), Recursion Montreal, Cresta Madrid |
| Task 2: offices still without an address | 470 of 549 | 27 of the 97 firms got at least one address |

## Geocoders: robots.txt, terms and use

Each robots.txt was fetched in its own step (`tools/common.py`, RFC 9309; ClaudeBot, anthropic-ai, Claude-Web and `*`
must all be allowed). Requests were spaced at least 1.1 s per host and sent with User-Agent `company-globe-research/0.1`.

| Service | robots.txt | Terms (as read or as published) | Used? |
|---|---|---|---|
| postcodes.io (UK) | 404, so no rules | Free, open-source service over ONS Postcode Directory data (Open Government Licence). The `/about` page was 404; terms are from the service's published docs | Yes. Unit-postcode centroid = address precision, as the brief allows |
| GSI address search, msearch.gsi.go.jp (JP) | 404, so no rules (www.gsi.go.jp's robots.txt redirects to the HTML homepage) | GSI content terms (CC BY 4.0-compatible, credit "国土地理院"). The terms page failed to load in Python (legacy TLS) and printed nothing useful through curl | Yes |
| HK Address Lookup Service, www.als.gov.hk | 200, but the body is the HTML app page, so no rules | Government service listed on DATA.GOV.HK, free to use. Terms not fetched | Yes |
| OneMap search (SG) | 200, `Disallow:` empty, so allowed | **The OneMap Terms of Use say anyone who wants to "use or start building your own Web Application(s) using the API and the Data" must register and accept the Developer Agreement.** We have not registered | **No.** Owner's decision: register (an account, no personal data from me), or keep SG at city precision |
| IGN Géoplateforme, data.geopf.fr/geocodage (FR) | 404, so no rules | Licence Ouverte (Base Adresse Nationale); documented limit 50 requests/s. The docs page redirected to cartes.gouv.fr, which I did not fetch | Yes |
| api-adresse.data.gouv.fr (FR) | **`User-agent: * Disallow: /`** | n/a | No; used its Géoplateforme successor instead |
| PDOK Locatieserver (NL) | **`Disallow: /bzk/locatieserver/*`** | n/a | No. NL offices stay at city precision |
| CartoCiudad (ES) | Redirects to an HTML portal, so no rules. Python's TLS check failed on the chain, so requests went through curl, which verified the certificate normally | IGN Spain open data (CC BY 4.0). The "acerca de" page had no terms text | Yes |
| geo.admin.ch SearchServer (CH) | 200; the API path is allowed | Read: "The acquisition and use of data or services is free of charge, subject to the provisions on fair use" | Yes |
| NRCan Geolocation Service (CA) | geogratis.gc.ca allows `/services/geolocation/` (it bars only `/api/*?*` and the like); redirects to www.geolocator.api.geo.ca, whose robots.txt is 404 | Open Government Licence – Canada. Terms not fetched | Yes. Only `INTERPOLATED_POSITION` hits with the house number were accepted (street-range interpolation, not rooftop) |
| Brussels UrbIS, geoservices.irisnet.be (BE) | 404, so no rules | Brussels regional open data. Terms not fetched | Yes (1 office) |
| US Census geocoder | 404, so no rules | Public US government service; no key | Yes, see the note on benchmarks |
| DAWA, api.dataforsyningen.dk (DK) | 401, so no rules | **The API now answers 401 Unauthorized (token needed)** | No |
| Not tried (key required, no open service known, or no time) | | DE (BKG geocoder needs a key), KR (juso.go.kr and VWorld need keys), TW (TGOS key), AU, IE, IN, IL, AE and others | No |

**Census benchmarks.** `Public_AR_Current` (the default) failed today on many addresses it should match: 1000 Massachusetts Ave
Cambridge, 1823 El Camino Real Redwood City, 725 Cool Springs Blvd Franklin. `Public_AR_Census2020` matched them. I
queried Current first, then `Public_AR_ACS2026`, then `Public_AR_Census2020`, and each reason names the benchmark
that matched. Six Task 1 pins and some Task 2 pins come from the 2020 benchmark.

**Acceptance rule.** The hit must match the street and number (or the full UK postcode) and lie within 30 km of the
current pin.
- Census: the matched street (number, name and suffix) must equal the query exactly. That rejected "1 BROADWAY CT" for
  1 Broadway, "4 THE EMBARCADERO" for 4 Embarcadero Center, and "725 COOL SPRINGS CT" for 725 Cool Springs Blvd.
- GSI: the hit must reach at least the 番 (block) in the right 丁目. Eight Tokyo hits stop at the block, not the
  building number; the reasons say which.
- ALS: the building number and street, or the building name, must match. SmartMore's "Wireless Centre (Building 3E)"
  matched ALS "BUILDING 3E, 3 Science Park East Avenue".

## Task 1: attempted but not pinned (left as they are)

- **CA:**
  - Darktrace Vancouver, 1055 W Georgia St: NRCan gave only the street centroid.
  - Spellbook St. John's, 99 Airport Rd: NRCan matched 99 Airport Blvd in Gander, 210 km away.
- **US:** the Census has no match in any benchmark for these campus, plaza or named-building addresses:
  - 5201 Great America Pkwy (FuriosaAI, d-Matrix)
  - 2600 Great America Way (Tenstorrent)
  - 24 Frank Lloyd Wright Dr (LG AI Research)
  - 200 and 250 Vesey St (Qure.ai, SoundHound)
  - 1 Pennsylvania Plaza (Writer)
  - 1 World Trade Center (Epoch Capital)
  - 1 Evertrust Plaza (Mesh Capital)
  - 300 First Stamford Place (Trexquant)
  - Wrong street only: 1 Broadway, Cambridge (Cradle); 4 Embarcadero Center (Cubist SF).
- **GB, not geocoded:**
  - FASHN AI's "71-75 Shelton Street, Covent Garden" is a well-known mail-drop address. A human should check whether
    it is a real office.
  - Granola, Model ML, Reflection AI, Tessl and Luminance give no postcode, so postcodes.io can't be used.
  - Synthesia's "Regent's Place" did get a pin, through Companies House (see Task 2).
- **JE:** Tudor's St Helier postcode JE2 3QL is not in postcodes.io (404).

## Task 2: sources and decisions

**Sources that gave addresses:**
- Firm pages:
  - Databricks office-locations page (31 offices)
  - Darktrace, Parloa, Graphcore, Lightricks, Samsung Research, Ai2, PhysicsX, C3 AI and MetaX contact pages
  - Cresta and Sarvam site footers; the Superhuman and Recursion careers pages
  - Imprints: Waymo Germany, Agile Robots
  - Legal notices and terms: Mistral (Paris registered office, and a Palo Alto address); the Zhipu (Z.ai) footer
- Job boards:
  - Anthropic Greenhouse posting: "our San Francisco office (500 Howard St)"
  - Harvey Ashby posting: Toronto, iQ Offices, 302 Bay Street
  - Legora Ashby postal address: Stockholm, Vasagatan 16
- Filings: UK Companies House registered offices, see below.

**Decisions for a human:**
1. **Companies House registered offices used for London pins (7):**
   - Anthropic: 9th Floor, 107 Cheapside, EC2V 6DN
   - CoreWeave: Phosphor, 133 Park Street, SE1 9EA (the same building as Cresta's listed London office)
   - Helsing: 27 Mortimer Street, W1T 3BL
   - ElevenLabs: Floor 4, 33 Broadwick Street, W1F 0DQ
   - Wayve: 230 York Way, N7 9AG
   - PhysicsX: Victoria House, 1 Leonard Circus, EC2A 4DQ
   - Synthesia: 20 Triton Street, Regent's Place, NW1 3BF

   None is a known formation-agent address, but a registered office can be a law firm's address. Each reason says so.
2. **Companies House addresses rejected:**
   - Formation agents or mail drops: OpenAI UK (Suite 1, 7th Floor, 50 Broadway), Scale AI Ltd (71-75 Shelton St),
     Applied Intuition UK and Ineffable (3rd Floor, 1 Ashley Road, Altrincham), Legora Ltd (an accountant in Ruislip),
     Poolside (a residential address and 50 Broadway).
   - Not London: Harvey AI UK (Cheltenham), C3.ai UK (Bristol).
   - A shared Alphabet service address: DeepMind Technologies and Waymo UK, both at 280 Bishopsgate.
   - Unclear, so skipped: Mistral AI UK (11 Old Jewry), Glean UK (14th Floor, 33 Cavendish Square), DeepL UK
     (6th Floor, One London Wall), Cognition Labs AI UK (1 Lackington Street).
3. **Anthropic Dublin:** the privacy policy gives the *registered* address of Anthropic Ireland, Limited: 6th Floor,
   South Bank House, Barrow Street, Dublin 4. It is kept at city precision.
4. **Mistral Palo Alto (325 Lytton Ave, Suite 300):** the consumer terms give this as the Mistral AI Inc. address for
   copyright notices. It is pinned (Census), but it may be a notice address rather than an office.
5. **Cohere London:** Cohere's blog says it "is moving to 100 New Oxford Street", which I kept as the address at city
   precision (no postcode is given). Companies House still has Fourth Floor, 51 Great Marlborough Street, W1F 7JT.
6. **Pins kept at city precision although an address was found:**
   - Postcodes not found in postcodes.io: Parloa London W2 1AY and Graphcore Bristol BS1 6BP.
   - Census no match: Databricks New York (5 Bryant Park) and Recursion New York (66 Hudson Blvd E).
   - NRCan no number match: Databricks and Superhuman Vancouver, Harvey Toronto, Recursion Montreal.

**Addresses rejected:**
- Mail drops: Superhuman Platform Inc. at 2261 Market St #85232 (grammarly.com/contact); Anthropic PBC at 548 Market
  St PMB.
- Nvidia Austin, 5707 Southwest Pkwy: a colocation partner's data centre.
- Databricks lists its "Washington, DC" office at a McLean address, so only McLean was set. Its "New Delhi" office is
  in Gurgaon, so it was added as Gurugram.
- **Unitree:** our "Shenzhen" target has no address. The contact page gives Building 1, Fengda Creative Park, No. 88
  Dongliu Road, Binjiang District, **Hangzhou**, which is the HQ we already hold. Is our Shenzhen office real?
- Pony.ai's page shows only Shanghai (Jiading) addresses, not Guangzhou ones.

**Possible changes not made:**
- Graphcore's contact page also lists Beijing, Shanghai and Shenzhen, with no addresses shown.
- Superhuman's page lists Kyiv (address added) as well as Mountain View and Warsaw (added).
- Recursion mentions a Toronto hub with no address. Not added.
- Cohere's Ashby board has Edmonton and Victoria postal addresses (2–3 postings each), probably public-sector roles.
  Not added.
- Reflection AI's Ashby addresses (SF 140 New Montgomery St, NY 61 9th Ave, London 2 Pancras Square) and Legora's
  (NY 838 Broadway, Denver, Chicago) are for cities outside the target lists.

## Not reached, or nothing usable found

- **Big firms whose sites, job boards and filings gave nothing for the listed cities:**
  - Nvidia (65 offices), OpenAI, Google DeepMind, Meta Superintelligence Labs, Amazon AGI, Google Research and
    Microsoft AI. Divisions' offices would mean using the parent's address, which is a human decision as in round 2.
  - Waymo (apart from Munich), Scale AI, Applied Intuition, Zoox, Aurora, Crusoe, Nuro, SpaceX SI, Figure, Cognition,
    Glean, Writer, DeepL (non-HQ), Etched, Poolside, Inflection, Reka, SSI and AI21.
  - Most Chinese HQs: DeepSeek, MiniMax, Moore Threads, Cambricon, Biren, Enflame, Iluvatar, Baichuan, StepFun,
    01.AI and others. Their pages gave only ICP lines or news.
- **Blocked or skipped:**
  - wayve.ai (robots 202) and helsing.ai (robots 429). Their job boards and Companies House were used instead.
  - The barred sites (upstage.ai, humansand.ai, reflection.ai, insilico.com) were not touched.
  - Hosts surfaced mid-crawl without a robots step (app.mokahr.com, talent.deepseek.com, talent.baidu.com,
    careers.lightricks.com, chat.stepfun.com, help.elevenlabs.io, jobs.ashbyhq.com, bit.ly) were not fetched.
  - The SpaceX Greenhouse board timed out (very large) and was skipped.
- **Web searches:** 3 (Mistral, Glean, Cohere). Only Cohere's and Mistral's gave usable addresses.

## Files

- `review-ai.jsonl`, `review-quant.jsonl`: the outputs. `work/acc.json` is the same data before serialisation.
- `work/t1_results.jsonl` and `work/t1_us.jsonl`: every Task 1 query with its candidates. `work/t1_unresolved.json`
  holds the misses.
- `work/t2_decisions.json`: every Task 2 address with its source.
- Candidate dumps: `work/site_cands.jsonl` (site crawl), `work/board_cands.jsonl` (Ashby, Greenhouse and Lever) and
  `work/ch.jsonl` (Companies House).
- `work/robots.json`: robots status per host, with the text.
- `tools/`: `common.py` (robots and polite fetch), `geo.py` (geocoders), `task1.py`, `task1_us.py`, `build_t1.py`,
  `crawl2.py`, `boards.py`, `ch.py`, `decide.py`, `build_t2.py` and `records.py`. Run them with `python -I`.
- No raw pages were saved: pages were parsed in memory.
