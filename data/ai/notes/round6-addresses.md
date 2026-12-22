# Round 6, addresses: street addresses and pins for offices without one (2026-12-06/07)

Outputs:
- `review.jsonl`: AI firms (exact names from `known.tsv`)
- `quant_review.jsonl`: quant firms (exact names from `data/quant_firms.json`; `known_quant.tsv` is not in this folder)

The first brief named these files `review-ai.jsonl` / `review-quant.jsonl`. The coordinator's resume message named them
`review.jsonl` / `quant_review.jsonl`, so I used the newer names and wrote no second copy.

Every record is an `update` with `set_coords` (matched to our office by city + country_code) and, in two cases,
`add_offices`. Each office's part of `reason` names the address source, the geocoder and benchmark, the match type,
the distance from the old city pin and the query date. `sources` holds the page or API URL the address came from and
the geocoder query URL. No Photon, Nominatim, OneMap, PDOK, DAWA or api-adresse was used.

## Counts

| | Records | Pinned at address | Address text, city pin kept | `add_offices` |
|---|---|---|---|---|
| AI | 62 | **72** (US 35, GB 21, FR 6, CA 4, JP 2, ES 2, HK 1, CH 1) | **9** (US 5, CA 2, BE 1, ES 1) | **2** (US 2) |
| Quant | 11 | **10** (US 5, GB 3, CH 1, JP 1) | **2** (ES 2) | **0** |

Targets: 891 offices at 392 firms (AI 260 firms / 670 offices, quant 132 firms / 221 offices; US 552, GB 125, CA 56, HK 33, JP 36,
FR 39, CH 29, ES 17, BE 4). Candidates of any kind were found for about 110 offices. The rest show no street address on the
firm's pages, its job boards or SEC filings, or only a mail drop.

Address sources for the pinned offices: the firm's own site (most), Ashby posting addresses, SEC EDGAR / Form ADV, and four
Companies House registered offices. The two `add_offices` are Humanoid San Diego (8910 University Center Ln) and Luminary
New York (1450 Broadway), both from current Ashby postings.

The tools used about 40 tool calls in the first session and about 25 after the resume. No web searches.

## Method

1. **Site crawl** (`tools/crawl.py`): for 354 of 392 firms with a usable website, up to 14 pages each (home, careers,
   contact, about, imprint, legal, privacy, terms, offices, plus linked contact/legal pages). Lines that name a target
   city and look like a street address were kept (`work/site_cands.jsonl`, 248 lines).
2. **Job boards** (`tools/boards.py`): Ashby, Greenhouse and Lever for every firm. I used the slug from the careers URL,
   or guessed the domain label / name. A guessed board counted only if its postings name the firm or its domain.
   Ashby `postalAddress` fields gave most of the usable addresses (`work/board_cands.jsonl`).
3. **SEC** (`tools/sec.py`, `tools/sec2.py`): IAPD firm JSON (api.adviserinfo.sec.gov) for quant advisers matched to
   `iapd_index.tsv` by website or name, and EDGAR entity search (efts.sec.gov) plus data.sec.gov submissions for every
   firm with a US target. The second pass took looser entity names but required the business city to equal a target
   city and a filing in 2024 or later. www.sec.gov was not touched.
4. **Companies House** (`tools/ch.py`): web search for every firm with a GB target (`work/ch.jsonl`).
5. **Parsing and geocoding** (`tools/extract.py`, `tools/geocode.py`, `tools/manual_geo.py`): per-country regexes pull
   addresses out of the snippets. Each was then sent to the country's official geocoder. A hit was accepted only if it
   matched the street and number (US Census: exact number + street + suffix after normalising; FR/ES/CH/BE: house or
   portal number on the right street; CA: NRCan `INTERPOLATED_POSITION` starting with the number; GB: full unit
   postcode via postcodes.io; JP: GSI down to the 番 block in the right 丁目; HK: ALS building name or number + street)
   and lay within 30 km of the old city pin. `tools/verify.py` re-checks every pin against the city's existing pin and
   that the city is named in the address.
6. **Hand decisions** (`tools/manual.py` -> `work/manual.json`): rejections, conflicts between sources, and addresses
   the regexes missed. `tools/build.py` writes the outputs. Run the tools with `python -I`.

Robots: each host's robots.txt was fetched in code before its first request (`tools/common.py`; ClaudeBot,
anthropic-ai, Claude-Web and `*` must all be allowed), with at least 1.1 s between requests per host and User-Agent
`company-globe-research/0.1`. 423 hosts were checked. Twelve gave a 5xx, 202 or no answer and were left alone: qube-rt.com,
fluidstack.io, davincitrading.com, physicalintelligence.company, gscap.com.br, standard.ai, lighton.ai,
telexistence.com, rinna.co.jp, cohencapitalmgt.com, nebularesearch.com and bit.ly. Robots rules also blocked pages on
wintermute.com, town.com and jumptrading.com. Barred hosts (upstage.ai, reflection.ai, humansand.ai, insilico.com,
odyssey.ml, simile.ai, generalintuition.com, wayve.ai, helsing.ai) were skipped in code. Round 5's dead ends (Nvidia,
Meta, Amazon, Google Research, Microsoft, Salesforce, ServiceNow and Apple sites) were not re-crawled.

Web searches used: 0.

## Decisions for a human

1. **Companies House registered offices used as pins:** PolyAI (Sheldon Square, W2 6HY), Microsoft Research Cambridge
   (21 Station Road, CB1 2FB, the lab's own building) and Seven Points Capital UK LLP (1 Fore Street Avenue, office
   03-121, a serviced office). I also used InstaDeep's postcode NW1 3BF: its site gives 1 Triton Square and Companies
   House gives the same building with the postcode. None is a known formation-agent, accountant or law-firm address.
2. **Addresses from the firm's own legal text, which may be registered offices:**
   - DeepL UK Ltd, 6th Floor, One London Wall (round 5 had called this one unclear)
   - Nscale, Level 5, 16 New Burlington Place
   - LO:TECH, 101 New Cavendish Street
   - Cosine, 81 Rivington Street
3. **EDGAR Form D business addresses pinned:**
   - Flapping Airplanes, 350 California St (2026-02); FalconX, 1850 Gateway Dr (2026)
   - Dexterity, 1205 Veterans Blvd (2026); Goodfire, 1265 Battery St (2026)
   - Shield AI, 600 W Broadway (2026); Positron, 1695 Meadow Wood Ln #228 (2026; '#228' may be a mailbox)
   - Magic AI, Inc., 1000 Sansome St (2024-09); Lambda, Inc., 2565 3rd St #244 (2024-02)
   - From the second EDGAR pass: B2C2 Securities, LLC (B2C2's US broker-dealer), 22 Cortlandt St (2026); Runway Fund 1, LP,
     79 Walker St (2024-02; Runway AI Inc.'s 2022 Form D gives the same street); Kbit Convergence Fund LP, 10089 Willow Creek
     Rd (2026)
   - Agility Robotics (public company, 2026 filings): 4698 Truax Dr SE, Salem had no Census match and was kept at city precision
   - Toyota Research Institute, 4440 El Camino Real (13F-NT, 2026)

   A Form D gives the principal place of business on the filing date. Startups move often.
4. **Conflicts settled:**
   - Photoroom: Ashby's 12 Rue Charlot was used, not the head office in the legal notice (229 rue Saint-Honoré).
   - Nabla: 22 rue Chapon (home page and head office) was used. The legal notice also names a "French head office" at
     8 rue de Londres.
   - Owkin: HQ 14-16 bd Poissonnière. The contact page also has a Paris lab at 8 rue Maria Helena Vieira da Silva.
   - Moonvalley: 1050 King St W (terms) was used, not the privacy policy's "1 King St W, 4800-238" postal-box address.
5. **Our office cities that may be wrong:** Humanoid's Ashby board gives Cambridge MA (1 Broadway, 22 postings) and
   Burnaby (6060 Silver Dr) where we hold "Boston" and "Vancouver". I changed neither. Its San Diego office was added.
6. **Rejected:**
   - Scale AI's NY and Seattle candidates were vendor addresses on its subprocessor list.
   - The Greenhouse board `lovable` belongs to a different company (offices named Cheddar, TechCrunch, Rate My
     Professors).
   - Runware's address (Dns House, Harrow) is an accountant's.
   - Old or residential EDGAR addresses: Perplexity (2023, a house), Gamma (2022, an apartment), Sesame
     Labs (2022), Nebula R&D ("225 5th Ave, 10L"), Tanius and Hard Eight (2014 broker-dealer filings).
     The second pass also dropped same-name entities: Reflection Games, Caladan Bio and Outset Global Trading.
   - Inflection AI's 650 Page Mill Rd is a law firm's address.
   - Mail drops seen on firm pages and skipped: 2261 Market St (fal, Decagon, Black Forest Labs, Domu), 548 Market St
     (Braintrust, Pinecone, EvenUp), 169 Madison Ave (Synthesia, AssemblyAI, OpenRouter, Mirage, Luma),
     447 Sutter St #973 (Multiverse SF), 347 5th Ave Suite 1402-700 (GSR NY), 8 The Green Dover.
   - GDPR representatives (VeraSafe, DP Data Protection Services at 16 Great Queen St) and "c/o" addresses (H Company NY
     c/o Orbiss).
   - Companies House entries at formation agents (71-75 Shelton St, 1 Ashley Road Altrincham, 167-169 Great Portland
     St, 86-90 Paul St, 128/124 City Road, 27 Old Gloucester St, 78 York St, 5 New Street Square, 50 Broadway, Temple
     Back Bristol, Cogency Global). Same-name companies were also rejected.

## Not reached, or nothing usable

- Most of the 891 target offices had no address on the firm's site, boards or filings. This includes nearly all
  offices of Nvidia, Google DeepMind, Meta, Amazon AGI, Google Research, Microsoft AI, Waymo, Zoox, Aurora, Crusoe,
  Applied Intuition (US), Scale AI, OpenAI and Anthropic, as round 5 also found.
- Divisions (DeepMind, Meta, Amazon, Google, Microsoft, Apple, IBM, Salesforce, Snowflake, ByteDance) were skipped in
  EDGAR: their filings carry the parent's address, which is a human decision.
- No geocoder match: EliseAI and Ideogram on Bay St, Toronto (NRCan returned rural highways); MatX (490 E Middlefield
  Rd); Uniphore (1001 Page Mill Rd); Kodiak Lancaster and Odessa TX; GSR Málaga; ETS Pozuelo; Ultralytics Madrid
  (CartoCiudad matched number 10 for 11); Conveo Antwerp (UrbIS is Brussels only). These keep their address text at
  city precision.
- Hong Kong and Japan: few firms show an address in a form the geocoders accept. Only Appier HK, Applied Intuition
  Tokyo, Kore.ai Tokyo and Invesco Tokyo were pinned.

## Files

- `review.jsonl`, `quant_review.jsonl`: the outputs.
- `work/`: candidate files (`site_cands.jsonl`, `board_cands.jsonl`, `sec_cands.jsonl`, `sec2_cands.jsonl`, `ch.jsonl`),
  `cands.json` (parsed), `geo.json` (every geocoder try with its verdict), `geocache.json`, `manual.json`, `robots.json`
  and logs. These are short extracts. No raw pages were saved: every page was parsed in memory.
- `tools/`: the scripts named above.
