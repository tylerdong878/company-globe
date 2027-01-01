# Aero wave 8, aero_offices: more sites for firms we hold at one or two offices (2026-12-14)

Output: `review.jsonl` has 14 update records with 66 `add_offices`. `python ../check.py review.jsonl aero` reports 0 issues.
One office has `precision: "address"` from the US Census geocoder (KNDS USA, 30 Millrace Dr, Lynchburg VA, a street-and-number
match). The other 65 are city pins from each city's English Wikipedia page, with the source's street address kept in
`address` where the source gave one. No web searches, about 42 tool calls. Every request went through `tools/t.py` (robots.txt
first, 1.1 s per host; `boards8.py` also holds a per-host lock so parallel threads keep that spacing). No background
processes were started. `dl/robots/` was deleted at the end.

## New kinds of source this round

Rounds 6 and 7 read homepages, contact links and sitemaps. This round used:
- **Careers-site location pages.** Viasat's `careers.viasat.com/ourlocations` and the Teamtailor "locations" pages
  (Exotrail, MilDef). Earlier rounds found Viasat's corporate locations page script-rendered.
- **Live job boards** for the firms in `data/aero/careers/careers.jsonl`, which wave 7's careers round had matched but whose
  city counts weren't used: Rippling (Forterra, Aalyria, Astra, Boom), Gem (JetZero, Firestorm), Oracle HCM work-location facets
  (Hispasat), Greenhouse (Saildrone, Electra, DroneShield), Ashby (Allen Control Systems, Uforce, BRINC) and Lever (Kepler).
- **Structured data in raw HTML.** KNDS's `knds.com/de/standorte` holds every subsidiary's address in embedded JSON. Earlier
  rounds called KNDS script-rendered.
- **Subsidiaries' own sites** for Terra Drone (Unifly, Terra Drone Indonesia, Terra Drone Arabia), reached from Terra Drone's Global page.
- **Wikipedia infoboxes of subsidiaries** for Teledyne (Teledyne FLIR, DALSA and e2v).

## What was added

| Firm | Offices | Source |
|---|---|---|
| Viasat | 26: Tempe, Germantown, Chennai, Hyderabad, Farnborough, Amsterdam, Austin, Beijing, Boston, Brasília, Canberra, College Station, Dublin, Houston, Lafayette LA, Lausanne, Marlborough MA, Melbourne, Mexico City, New Orleans, North Sydney, Rio de Janeiro, San Jose, Stavanger, Tampa, Washington DC | careers site locations page |
| KNDS | 13: Munich, Versailles, Bourges, Roanne, Saint-Chamond, Limoges, Hamburg, Konstanz, Remscheid, Mülheim an der Ruhr, Stockport, Lynchburg (address pin), Singapore | knds.com locations page (addresses) |
| Hispasat | 5: Arganda del Rey, Alcobendas, Bogotá, Rio de Janeiro, Lurín | Oracle job-board work locations and the contact page's demo-room list |
| Terra Drone | 4: Antwerp (Unifly), Jakarta, Bandung, Riyadh | Global page and subsidiary sites |
| DJI | 3: Los Angeles, Frankfurt, Tokyo | dji.com/contact |
| Saildrone | 3: Dubai, Washington DC, Abu Dhabi | Greenhouse `saildroneinc` (embedded on its jobs page) |
| Teledyne Technologies | 3: Wilsonville, Waterloo ON, Chelmsford | Wikipedia infoboxes of Teledyne FLIR, DALSA and e2v |
| Forterra | 2: East Palo Alto, Arlington VA | Rippling board |
| Exotrail | 2: Massy, Toulouse | Teamtailor locations page |
| One each | Allen Control Systems (Pflugerville), Aalyria (London), JetZero (Wichita), MilDef (Hüllhorst), Denel (Kempton Park) | Ashby, Rippling, Gem, Teamtailor, contact page |

## Reliability

- **High:** KNDS (street addresses on its own page), Viasat (its own list of locations), Terra Drone's subsidiaries' addresses,
  and the job-board cities with 3 or more on-site postings.
- **Medium:**
  - DJI's contact page gives city-only "Address:" lines for support offices.
  - Teledyne's three sites come from Wikipedia, not teledyne.com.
  - Hispasat's Lurín and Rio de Janeiro rest on the contact page's demo-room list, plus 1 posting for Rio.
  - Aalyria's London rests on 2 "Hybrid (London, GB)" postings out of 5 with city London.
  - JetZero's Wichita rests on 2 postings.
  - MilDef's Hüllhorst count (about 6 postings) is inferred from how often the name appears on the jobs page beyond the filter lists.

## Decisions for a human

1. **Viasat has 26 new cities**, all from its own careers locations page. Viasat isn't a prime, so no cap applies, but you may want to trim. Beijing, Brasília and Canberra are offices, not facilities.
2. **Hispasat.**
   - Arganda del Rey ("CSS Arganda", 19 postings) is its satellite control centre, a ground station and not a military or test site. Lurín (Peru) is a teleport.
   - Alcobendas has 7 postings and may now be the head office, so check whether the held "Madrid" HQ is current.
   - "México" in the demo-room list was not added because the page doesn't name the city.
3. **Exotrail.** Its careers site lists Massy and Toulouse but not Palaiseau, which we hold as HQ. The HQ may have moved to Massy, the neighbouring commune.
4. **KNDS.**
   - Versailles is the Satory site (13 route de la Minière), next to the Satory military camp. It is pinned at Versailles city centre.
   - Bourges is KNDS France's own site. The DGA range near Bourges was not pinned.
   - The ammunition subsidiaries were left out under the 15-site cap.
   - Tulle has no pin, because our parser found no coordinates on its Wikipedia page.
5. **Saildrone UAE.** The Dubai (4) and Abu Dhabi (3) postings could be customer-side roles.
6. **Firestorm Labs, Rome NY** (2 postings): not added, because Rome NY hosts the AFRL Rome research site.
7. **Held pins that look like launch or test sites**, which this task's rules exclude: Gilmour Space's Bowen (Bowen Orbital Spaceport), Stoke Space's Cape Canaveral, and the Mojave sites held for Astrobotic and Inversion Space. Not changed here.

## Blocked or not reached

- **robots.txt:** SuccessFactors' `/services/recruiting` API on jobs.bombardier.com and careers.eutelsat.com is disallowed. ITP Aero, FN Herstal and Bombardier list their jobs only through script.
- **No answer or no content:** Eve Air Mobility's robots.txt gave no answer. Gilat returned 307 with no content.
- **Locations script-rendered:** ITP Aero's locations page names countries only. Arianespace's contact page holds no office text. ST Engineering's contact URL is 404.
- **Not reached:** TransDigm, HEICO, Parker, Triumph, Honda Aircraft and Héroux-Devtek (blocked in earlier rounds; no new source found within budget).
- **Not reached:** the robots-blocked Chinese, Turkish, Israeli and Gulf state groups. Wikipedia would be a new source for them, but there was no budget.
- **Not reached:** the Ukrainian targets and Munitions India, skipped by rule.
- **Not tried:** HRMOS (Axelspace, iQPS), dvinci (Deutsche Aircraft), Hibob (Volocopter, SWISSto12), Comeet (UVision) and Paylocity/ADP boards.

## Files

- `review.jsonl`, `rejected.tsv` (45 rows), `NOTES.md`.
- `tools/`:
  - `t.py` (unchanged).
  - `boards8.py` (new): counts board and page locations, with modes json, ashby, rx, text and links.
  - `slugs8.py` (new): tries Greenhouse, Lever and Ashby slugs.
  - `raw.py`: copied from wave 7.
  - `build8.py`: wave 7's `build3.py`, with the website taken from `targets.tsv`.
- `work/`: `j*.json`, `r*.json` and `s1.json` (request lists) and `*.out` (short extracts, no raw HTML). Also `spec1.json` and `spec2.json` (hand-checked decisions) and `wiki.json` (pin cache).
