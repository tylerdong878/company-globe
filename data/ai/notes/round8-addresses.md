# Round 8, addresses: street addresses for city-level offices (2026-12-07)

Outputs:
- `review.jsonl`: 41 AI update records with 46 `set_coords`: 41 pinned at the street address, 5 with new address text kept at
  city precision.
- `quant_review.jsonl`: 2 quant records: AJO Vista HQ move (`hq_city`) and B2C2 Zielona Gora address text (city precision).
- `python ../check.py review.jsonl ai` and `python ../check.py quant_review.jsonl quant`: 0 issues each.
- Web searches: 0. Tool calls: about 40.

## Counts

| | Pinned at address | Address text, city pin kept |
|---|---|---|
| AI | **41**: US 23, GB 9, CA 4, CH 2, FR 2, JP 1 | **5**: US 3 (Blitzy, ChipAgents, Tutor Intelligence), ES 2 (Biorce, Theker) |
| Quant | 0 | 1 (B2C2 Zielona Gora, PL) |

Sources of the 41 pins:
- the firm's own pages: 26
- SEC EDGAR business addresses: 12, all from 2025-26 filings
- Companies House registered offices: 2 (Axelera AI Bristol, Tessl)
- address text already in our record, newly geocoded: 1 (Owkin Geneva)

Companies House also confirmed two site addresses (Buildots, Luminance Cambridge).

Wikipedia infoboxes gave **0** pins (see below).

Coverage of the 343 `new_since_r6` rows (287 firms):
- 82 offices had a candidate address; 46 got a record.
- The rest show no street address on the firm's pages or in EDGAR or Companies House, or only a mail drop.
- 59 of the 287 firms have no website in our data, so only EDGAR and Companies House could cover them.
- Rows whose address text was already in our record and still had no geocoder match were left alone. Writing the same text
  again at city precision would change nothing. They are listed under "Not reached".

## Method

The round 6 tools were copied into `tools/` and adapted. Their originals are in `prior-tools/`.
- `tgt.py` reads the new `targets.tsv`.
- `crawl.py`: the round 6 site crawl, run on the new rows only. It covered 201 firms with a website and fetched 2,056 pages:
  home, careers, contact, about, imprint, legal, privacy, terms, offices, linked contact/legal pages and JSON-LD `address`.
  Big-tech divisions and round 5–6 dead ends were skipped: Nvidia, Meta, Amazon, Google, DeepMind, Microsoft, Apple, IBM,
  Salesforce, ServiceNow, Zoox, Crusoe, Glean, Writer, Inflection, Poolside, SSI, Databricks, Grammarly, Darktrace,
  SenseTime and SoundHound.
- `sec.py`: EDGAR entity search on efts.sec.gov, then data.sec.gov submissions, for every firm with a new US row. Divisions
  and dead ends were skipped. It returned 97 entity records. A record counted only if:
  - the entity name matched the firm's name or domain label, plus at most one suffix word such as AI, Labs or Inc
  - the business city equalled a target city
  - the latest filing was on or after 2024-12-07
  - the address had no `#NNN` suite, PMB, box, apartment or mail drop (2261 Market St, 548 Market St, 169 Madison Ave,
    440 N Barranca Ave and the other BAD-list addresses)
- `ch.py`: Companies House web search for the 30 firms with new GB rows. Each match was decided by hand; see below.
- `wiki.py`: English Wikipedia `/wiki/` pages for every HQ row: 186 firms, 323 requests, 1.3 s apart, with 429 backoff
  (none was needed).
  - The page was the Wikipedia URL in the firm's own `sources`. Otherwise it was a guessed title (`Name`, then
    `Name_(company)`), used only if the infobox website matched the firm's domain.
  - Only the infobox "Headquarters" line was used.
- `extract2.py` and `parsers.py` (round 6 per-country regexes) build `work/cands.json`. `prefilter.py` holds the hand
  rejections. `geocode.py` applies round 6's acceptance rule:
  - US Census: exact number, street and suffix.
  - GB: full unit postcode on postcodes.io.
  - CA: NRCan interpolated house number.
  - FR and CH: house number on the right street.
  - ES: portal number.
  - JP: GSI to the 番 block, checked by hand.
  - Every hit must lie within 30 km of the current pin.
- `geocode_retry.py` re-ran failed queries with corrected forms. For example, NRCan needs the province: "225 King St W,
  Toronto, ON".
- `build.py` writes the outputs. Run every tool with `python -I`.
- Robots: as in round 6, `common.py` fetched each host's robots.txt in its own request before the first request to that
  host, and again after redirects. ClaudeBot, anthropic-ai, Claude-Web and `*` must all be allowed. A 4xx means no rules;
  a 5xx, 202, 429 or no answer means stay away. Requests were at least 1.15 s apart per host (1.3 s on Wikipedia), with
  User-Agent `company-globe-research/0.1`. The brief's barred hosts are refused in code (plus fluidstack.io). 252 hosts
  were checked.
- No raw pages were saved. Every page was parsed in memory, and only short extracts went to `work/`.
- Geocoders used: Census, postcodes.io, NRCan, IGN Géoplateforme, geo.admin.ch, CartoCiudad and GSI. No Photon, Nominatim,
  OneMap, PDOK, DAWA or api-adresse.

## Sources and reliability

| Source | Reliability |
|---|---|
| Firm contact, legal and privacy pages | High for the address. Privacy-policy addresses can be registered offices (noted per record) |
| EDGAR Form D business addresses (2025-26) | Medium–high. Each matched firm's Form D date lines up with a funding round already in our `funding_note`: 7AI 2025-12-04, Walden 2026-07-15, XBOW 2026-03-19, CScale 2026-10-01, Overland 2026-02-03 and others. Startups move often |
| Companies House registered offices | Medium. Used only when not a known agent address, and named as registered offices in `reason` |
| Wikipedia infoboxes | Gave only city-level HQ lines for these firms |
| Official geocoders | High. Census and NRCan hits are interpolated, not rooftop |

## Decisions for a human

1. **Registered offices used as pins:**
   - Conduct: 42 Berners Street, W1T 3ND. Its privacy policy calls this the registered office, and Companies House adds
     "Floor 6".
   - Tessl: 210 Pentonville Road, N1 9JY, the registered office of TESSL AI LIMITED. It matches the address text we
     already held.
   - Axelera AI: 6th Floor, Bull Wharf, Redcliff Street, Bristol BS1 6QR, the Companies House address of the UK
     establishment BR025605.
2. **Possible serviced or flexible offices, pinned because the firm or its filing names them:**
   - CScale: 2 Palo Alto Square, Suite 100
   - Uniphore London: Suite 01-105, 71-91 Aldwych
   - Uniphore New York: 575 Fifth Ave, Suite 08-157
   - C3.ai Minneapolis: 225 South 6th St, "Office# 39-133"
   - Neural Concept Paris: myCowork, 54 Rue Greneta
   - Heidi Health New York: 41 E 11th St, which may be a WeWork building
3. **Pinned by hand:**
   - C3.ai Minneapolis: Census matched "225 6TH ST S" for 225 South 6th St. Same number and street, with the directional
     after the street name.
   - Turing Tokyo: GSI matched 平和島六丁目1番, the block, for the site's 東京都大田区平和島6丁目1-1.
4. **Two addresses in one city:**
   - Triomics: the contact page gives 599 Broadway, 9th Fl., which was used. The home page footer still gives 1 World Trade
     Center, Ste. 46C, the address already in our record.
   - RBC Borealis Toronto: the careers page lists both 777 Bay Street, Suite 2700 (our record) and 88 Queens Quay W, Floor 7.
     NRCan matched only Queens Quay. The page doesn't say which is the main office, so nothing was changed.
   - Avoca: the privacy policy says "55 5th Street", the subject-rights page "55 5th Ave". The Ave version was used.
5. **Rejected candidates:**
   - Runware: Dns House, 382 Kenton Rd, Harrow, an accountant's address (as in round 6).
   - HiddenLayer: 14900 Avery Ranch Blvd "Box 201", Suite C200, Austin. The box suggests a mailbox.
   - Daytona: 224 W 35th St Ste 500 #297, a mailbox number.
   - Robovision Davie: 4474 Weston Rd #1088, a mailbox number.
   - EDGAR mail drops: Decagon, General Compute and Reactor (2261 Market St); OpenRouter (169 Madison Ave #2404); Positron
     (1695 Meadow Wood Ln #228, as flagged in round 6); MatX and Doppel (440 N Barranca Ave, Covina).
   - Companies House:
     - formation agents: 1 Ashley Road, Altrincham (Reflection AI, Ineffable, Recursive Superintelligence, Latent Labs,
       Inherent Laboratories); 86-90 Paul St (Tessl Ltd, Wordsmith AI)
     - DP Data Protection Services at 16 Great Queen St (Recraft AI)
     - "c/o" addresses (Heidi Health)
     - 280 Bishopsgate, Alphabet's shared address (Isomorphic Labs)
     - offices outside the target city: Graphcore (Bramhall), Salience Labs (Thame), Dexory (Wallingford)
     - same-name companies: Cohere Limited (Plymouth), Olix, Granola, Orbital, Agon, Callosum Communications
   - Not used for lack of corroboration: BOLTZ LTD (26 Britannia Street, WC1X 9JD, King's Cross, which fits our "King's
     Cross" text but is not linked from boltz.com, whose robots rules blocked our crawl), CALLOSUM LTD (56 Leman Street) and
     SOLVEAI UK LTD (12 New Fetter Lane).
6. **EDGAR business cities that differ from our HQ city.** These are possible moves for a human to check; nothing was changed:
   - Groq LLC: 2700 Zanker Road, Suite 150, San Jose (Form D 2026-07-24). We hold Mountain View.
   - Tenstorrent Holdings: 7717 Southwest Pkwy, Austin (Form D 2026-09-09). We hold Santa Clara.
   - Qualified Health PBC: 1180 San Carlos Ave, Suite 311, San Carlos (Form D 2026-07-29). We hold Palo Alto.
   - Pathos AI, Inc.: 600 W. Chicago Ave., Suite 510, Chicago (Form D 2026-11-19). We hold New York.
   - Armadin, Inc.: 1600 E El Camino Real, Menlo Park (Form D 2026-10-15). We hold Palo Alto.
   - Arcade AI (Burlingame) and Arize AI (Mill Valley): 2025 filings at what look like home addresses. Not used.
   - CADDi: Caddi Technologies, Inc. gives 2801 Alaskan Way, Ste 302, Seattle (Form D 2025-03-10). We hold Chicago and Tokyo.
7. **Wikipedia:** of 186 firms, 33 had a usable infobox "Headquarters" line. None named a street and number in the target
   city. The only street address, Insilico Medicine's "1000 Massachusetts Avenue, Cambridge, MA", is not its Hong Kong HQ
   row. Most of these firms are young and have no page, or their infobox gives only the city.

## Quant open questions

- **Brevan Howard.** The contact page (read 2026-12-07) lists London, Jersey, Geneva, New York, Austin, Hong Kong, Singapore,
  Abu Dhabi and Bengaluru.
  - **Not listed: Tel Aviv, Chicago and Dubai.**
  - Tel Aviv is still backed by IAPD: Brevan Howard (Tel Aviv) Ltd, CRD 323961, Form ADV 2026-03-30, 17 Its'hak Sadeh.
  - Chicago (167 North Green Street) and Dubai (Index Tower) have no current support from the firm's page or IAPD.
  - The page's Bengaluru address reads "IndiQube Ecoworld Campus 32, Bhoganahalli Village, Varthur Hobli, Bengaluru 560105".
    We hold "RMZ Ecoworld Campus 32, Bellandur". It is the same campus; the text could be updated.
  - IAPD also lists Brevan Howard (Israel) Limited in Ramat Gan, but its ADV is from 2017.
- **Verition.** The contact page lists Greenwich, Norwalk, New York, Chicago, Miami, London, Dubai, Hong Kong and Singapore.
  **Not listed: Houston (2925 Richmond Ave) and Dallas (100 Crescent Court).**
- **Capula.** The contact page lists London, Hong Kong, Tokyo, Singapore and New York.
  - **Not listed: Miami Beach, Geneva and Abu Dhabi.**
  - Abu Dhabi is still backed by IAPD: Capula Investment Management (ME) Limited, CRD 341256, Form ADV 2026-03-24, Unit 2,
    Floor 27, Al Khatem Tower, ADGM.
  - IAPD shows no Miami or Geneva entity.
- No office was removed. These pages list offices without saying any has closed, so the brief's test for a removal (the
  firm's page shows the office is gone) isn't met. A human should decide.
- **Squarepoint.** The locations page (read 2026-12-07) lists Bangalore, Boston, Chicago, Dubai, Geneva, Hong Kong, Houston,
  Jersey, London, **Santa Monica**, Madrid, Milan, Montreal, New York, Paris, Singapore, Warsaw and Zug.
  - It gives no addresses in the page text.
  - **It does not list Los Angeles (our 515 South Flower Street, Floor 19), Denver or Shanghai.** So the firm's own page
    supports Santa Monica, not downtown LA. The LA record may be an older or second site; a human should decide whether to
    drop it.
  - IAPD (Squarepoint Ops LLC, CRD 172116, ADV 2026-11-27) and EDGAR give only 250 West 55th Street, New York. EDGAR also
    has Squarepoint (DIFC) Ltd at ICD Brookfield Place, Unit L29-07, Dubai.
  - No US street address was found for Boston, Chicago or Santa Monica.
- **AJO Vista.** The home page gives one address under "Find us": 230 South Broad Street, 20th Floor, Philadelphia, PA 19102.
  The about page says "offices in Philadelphia and Boston". IAPD (CRD 139061, ADV 2026-09-15) now names the adviser "AJO
  Vista, an Emerald company", with its main office at 3175 Oregon Pike, Leola, PA, not Boston. **`quant_review.jsonl` moves
  the HQ to Philadelphia** and keeps Boston as an office. The Emerald affiliation is new to us and may belong in the
  description; it was not added.
- **QRT US.** robots.txt for qube-rt.com answered 202 again, so the site was not read.
  - IAPD has only Qube Research & Technologies Limited, London (CRD 304552).
  - EDGAR has only the London 13F filer and Cayman funds; "QRT Management LLC" (460 Park Ave) is a 2010 filer, not QRT.
  - No US street address was found.
- **B2C2.** The home and contact pages list London (HQ), New York, Tokyo, Luxembourg, Singapore and "Poland (Technology Hub)".
  - The New York entry gives only a Delaware registered office (Dover, DE 19901), so it is not usable.
  - **Paris and Lisbon are not listed.**
  - The Zielona Gora address (Międzyrzecka 12, 65-127 Zielona Góra) went into `quant_review.jsonl` at city precision.
  - Luxembourg conflict: the home page says 33 Boulevard Prince Henri, L-1724 (our record), and the contact page says
    1, Rue Jean Piret, L-2350.
- **GSR.** Its pages give only GSR Digital LLC's registered address at 101 Hudson Street, Jersey City (held already). There
  is no New York street address, and nothing in IAPD or EDGAR.
- **BHFT.** bhft.com's home page is rendered by script: there are no office names or addresses in its HTML, and BHFT has no
  IAPD or EDGAR entity. Nothing found.
- Quant rows in `targets.tsv` that the TASK didn't list (Cubist SF, Trexquant, Ellington, Futures First) gave nothing new:
  - Cubist SF: Census matches "4 The Embarcadero", not 4 Embarcadero Center.
  - Trexquant: Census matches 300 Stamford Ave, not 300 First Stamford Place.

## Blocked or skipped

- Robots said stay away (5xx, 202, 429 or no answer):
  - lighton.ai (500), standard.ai (202) and tenstorrent.com (429)
  - www.qube-rt.com (202)
  - rinna.co.jp and telexistence.com (DNS failure)
- Robots rules blocked some pages on arena.ai, boltz.com, hark.com, openrouter.ai, parallel.ai, reactor.inc,
  vergegenomics.com, wabi.ai, assemblyai.com, meshy.ai, parloa.com and town.com.
- efts.sec.gov and api.adviserinfo.sec.gov return 403 for robots.txt, which counts as no rules; their APIs answered.
  www.sec.gov was not touched.
- Job boards were skipped (the `boards` agent's task).

## Not reached, or no usable match

- **No geocoder match. The address text is already in our record, so nothing was changed:**
  - Agility Robotics (4698 Truax Dr SE, also its 2026 EDGAR address)
  - C3.ai Huntsville; Cradle and Humanoid at 1 Broadway, Cambridge (Census gives "1 Broadway Ct")
  - Darktrace and Databricks Vancouver (1055 W Georgia: street centroid only)
  - FuriosaAI, d-Matrix and iPronics (5201 Great America Pkwy); Tenstorrent (2600 Great America Way)
  - Graphcore Bristol (BS1 6BP) and Parloa London (W2 1AY): not in postcodes.io
  - Humanoid Burnaby; Ideogram Toronto; LG AI Research Ann Arbor
  - Luminance Dallas (3090 Nowitzki Way) and Vancouver (333 Seymour St)
  - MatX; Neural Concept Northville (Census gives "S Main St")
  - Qure.ai and SoundHound (Vesey St); Recursion New York
  - RBC Borealis Montreal and Vancouver; Robovision Ghent (UrbIS covers Brussels only)
  - Spellbook St. John's (NRCan gives Gander); Superhuman Vancouver; Uniphore Palo Alto; Writer
- **Nothing found** (no address on the firm's pages, or no website) for the remaining new rows. These include most HQ rows
  of 2025-26 startups without websites in our data (Accrual, Bretton AI, depthfirst, Dulo, Engram, Giga, Medra and others),
  the big-tech divisions, and Saronic's non-HQ sites, Shield AI's and HappyRobot's new offices.
- Not repeated: round 6's 599 older rows. Round 6 already ran the same crawl and EDGAR passes on them.

## Files

- `review.jsonl`, `quant_review.jsonl`: the outputs.
- `tools/`: `common.py`, `textutil.py`, `geo.py`, `parsers.py`, `tgt.py`, `crawl.py`, `sec.py`, `ch.py`, `wiki.py`,
  `quant.py`, `quant2.py`, `extract2.py`, `prefilter.py`, `geocode.py`, `geocode_retry.py` and `build.py`.
- `work/`:
  - candidate extracts: `site_cands.jsonl`, `sec_cands.jsonl`, `ch.jsonl`, `wiki_cands.jsonl`, `quant_pages.jsonl`
    (short extracts only)
  - `cands.json`, `geo.json`, `geo_retry.json` and `geocache.json`
  - `ch_ok.json`, the Companies House allowlist
  - `robots_*.json`, and the `*.out` and `crawl.log` logs
