# Aero wave 6a, aero_offices: more sites for firms we hold at one or two offices (2026-12-09)

Output: `review.jsonl`, 44 update records with 132 `add_offices`, all `precision: "city"` with pins from the city's
English Wikipedia page. Where the source gave a street address it is kept in `address`. `python ../check.py review.jsonl aero`
reports 0 issues. No web searches, about 45 tool calls. Every request went through `tools/t.py` (robots.txt first,
1.1 s per host). `dl/robots/` was deleted at the end.

## Where the offices came from

| Source | Records | Offices |
|---|---|---|
| Public job boards (Workday, Greenhouse, Ashby, Workable, Personio, Rippling, Breezy, Pinpoint) | 11 | 34 |
| Firm's own locations, contact, about or profile pages | 33 | 98 |

- **Boards** (`tools/boards.py`, `boards2.py`; results in `work/boards.jsonl` and `boards2.json`). An office needs 2+ on-site postings in the city.
  - Leidos: 14 sites, from its Workday tenant `leidos/External`. Capped at 15 with Reston.
  - Oshkosh Defense: Spartanburg, from Oshkosh Corporation's Workday board filtered to the hiring company "Oshkosh Defense LLC".
  - Destinus: 7 sites.
  - Reflex Aerospace and HyImpulse: Munich, Ottobrunn and Glasgow, from Personio `search.json`.
  - Overland AI, PDW and Blue Water Autonomy: from Rippling.
  - Zeno Power: Washington DC, from Breezy. Its 4 postings say "Washington, DC", which settles round 5's doubt about whether "Washington" meant the state or DC.
  - Impulse Space (Boulder) from Pinpoint; Terran Orbital (Santa Maria) from Greenhouse.
- **Firm sites** (`tools/crawl.py` crawled the homepage plus 3 location or contact links for all 259 targets; `tools/deep.py` re-read 30 pages in full).
  - Biggest additions: GMV (12 sites), ELT Group (8), Jamco (6), Bittium (6), Aernnova (6), Beyond Gravity (7), Senior plc (5) and Turkish Aerospace (4).
  - Others with 1 to 4 sites each: MHI ADS, Elbit, CSG, Mazagon Dock, Data Patterns, Paramount, Firstec, FN Herstal, MilDef, MIDHANI, SKY Perfect JSAT, Air Industries, APT Satellite, Contec, Creotech, Saildrone, Diamond, SABCA, Figeac Aéro, GomSpace, Agnikul, Panasonic Avionics, NEC Space Technologies, Interstellar and Deutsche Aircraft.

## Reliability

- **Firm locations and contact pages:** high. These include Turkish Aerospace's iletişim page, MHI's works page, GMV's localización page, ELT's global presence page, Bittium's locations page and Beyond Gravity's locations page.
- **Job-board city facets:** good evidence that the firm works in a city, weaker evidence that it has an office there. Leidos postings in a city are often at customer sites, so for a prime its top-posting cities stand in for "best-known sites".
- **Wikipedia city centres:** as in earlier rounds.

## Decisions for a human

1. **Leidos board link.** The Workday tenant `leidos.wd5/External` is my guess. careers.leidos.com, which the homepage links, runs on Workday (round 4), but this round the careers host gave no tenant link in its HTML. The postings are Leidos's own. I left out these cities as base-adjacent or classified-customer sites: Annapolis Junction, Odenton, Fort Meade, Shiloh (Scott AFB) and Norfolk.
2. **Teledyne.** `flir.wd1.myworkdayjobs.com/flircareers` (819 postings, many "(TDY)" labels) looks like Teledyne's group board. It is not linked from teledyne.com (the careers page is 404), so it was not used. Its facet has Goleta, Billerica, Waterloo, Wilsonville, Camarillo and others.
3. **Paramount Group HQ.** Its contact page lists "Headquarters ... 1086, Nicosia, Cyprus" and calls Midrand "Regional headquarters africa". Nicosia was added as an office; the HQ was not moved.
4. **Impulse Space "Boulder County".** The board's city field says Boulder, but postcode 80027 is Louisville/Superior CO. Pinned at Boulder per the city field.
5. **Beyond Gravity Decatur.** The site labels it "Decatur/AL" with the postal line "AL 35673 Trinity". Pinned at Decatur. The Austrian, Finnish and Portuguese sites were cut off in my read and not added.
6. **Deutsche Aircraft Leipzig.** The final assembly line is "being built", per the contact page. Added. Creotech Bremen and Saildrone Copenhagen rest on the firms' own news lines.
7. **Senior plc.** Added only the businesses named after a city (Cape Town, Kassel, New Delhi, Olomouc, UPECA Tianjin). It sold its Aerostructures business in January 2026, so its UK and US aerostructures sites may be gone.
8. **Destinus.** Payerne (14 postings) and Valkenburg (3) left out as airfield or test sites. Katwijk aan Zee (10) and Born (4) added as ordinary towns.
9. **MHI ADS.** Only Nagoya Aerospace Systems Works and its Tobishima Plant were added. Komaki South sits at Nagoya Airfield, which is shared with an air base. Kobe, Nagasaki and Sagamihara appear under "Space & Defense" on the works page, but the text did not tie them clearly to the segment.
10. **Existing pin to recheck.** Hellenic Aerospace Industry's Tanagra office is next to Tanagra Air Base. Its plant address is Schimatari.
11. **Not pinned for lack of coordinates.** Continental Aerospace's St. Egidien facility (its Wikipedia page has no coordinates) and GMV Harwell (Wikipedia answered 429 twice).

## Blocked or skipped

- **Ukraine:** the 6 Ukrainian targets were not crawled. Wartime defense plants are not pinned.
- **Munitions India:** its sites are ammunition factories, some in cantonments, so none were pinned.
- **robots.txt disallows us or gives no answer:** CSSC, CASIC, GIDS, Diehl (new.diehl.com), Roketsan, SNT Dynamics, GRSE, ARCA, CETC, China South Industries, Havelsan, Norinco, PAL Indonesia, Plasan, SAMI, Divergent.
- **Other refusals:** 403 from ASC and EDGE; HTTP 247 from IAI and Rafael; redirect loop at Intuitive Machines.
- **Script-rendered pages with no sites in the HTML:** Viasat locations, Exail, Eutelsat offices, Kawasaki global network, Subaru, IHI, Hanwha Systems, Hyundai Rotem, KAI, AIDC.

## Not reached

- **Crawl extracts for rows 184-259 were not reviewed.** These are the small firms from Pixxel and Rocket Factory onwards, plus the 1-office tail from Aalyria to Williams. Their extracts are in `work/crawl.jsonl` for a later round.
- Rows 0-183 were read only at the depth of my filters, so more sites may be on pages I didn't open fully. Candidates: KNDS, Hanwha, ITP Aero, Bombardier, De Havilland and Liebherr.

## Files

- `review.jsonl`, `rejected.tsv` (42 lines), `NOTES.md`.
- `tools/`: `t.py` (unchanged), `crawl.py`, `view.py`, `deep.py`, `boards.py`, `boards2.py`, `build.py`.
- `work/`: `crawl.jsonl` (short text extracts per page, no raw HTML), `boards.jsonl`, `boards2.json`, `spec_boards.json`, `spec_sites.json` (the hand-checked decisions), `wiki.json` (pin cache), `deep*.json`.

## Second pass (2026-12-09)

Output: `review2.jsonl` has 11 update records with 32 `add_offices`. All are city pins from English Wikipedia; addresses are kept where the page gave them. `python ../check.py review2.jsonl aero` reports 0 issues. Offices already held, or already added in `review.jsonl`, were skipped. No web searches; about 10 tool calls. `tools/build2.py` is `build.py` writing to `review2.jsonl`.

- **Crawl extracts for rows 184-259 reviewed.** New sites, all from the firms' own pages:
  - Loar Group: 15 operating companies with street addresses, from its Companies page.
  - Quantum Systems: 4 (Moorpark, Redbank QLD, Berlin, Rheinbach).
  - Space Pioneer: 2 (Xi'an propulsion R&D centre, Zhengzhou engine base; short extract from a Chinese page).
  - One each: Kacific (Wellington), UVision Air (Munich), InSpace (Yongin), Allen Control Systems (Alexandria VA), Impulse Space (Washington DC, "D.C. Office Opening"), SWISSto12 (Foster City), Raphe mPhibr (Noida).
- **Beyond Gravity:** 4 more sites from the part of its locations page I didn't reach in pass 1 (Vienna, Berndorf, Tampere, Lisbon). It now has all 12 locations the page names.
- **Unused boards rechecked:**
  - Teledyne's `flir` Workday board is still not linked from any page we can read (teledyne.com has no careers link in its HTML; teledyneflir.com redirects to a 403). Not used.
  - HawkEye 360's office entries have no postings, Wisk's board is empty and Axiom's postings are all in Houston. Nothing added.
- **For a human:**
  - Kacific's Australian office line is cut to "... Hill, NSW 2880" (probably Broken Hill).
  - Loar's JSON-LD names New York (450 Lexington Ave) while its companies page lists White Plains.
  - GMV Harwell is still unpinned (Wikipedia 429 twice more).
- Rejected leads are in `rejected2.tsv` (19 lines). The 6 Ukrainian targets were not crawled. No background processes were started in this pass.
