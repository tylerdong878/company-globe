# Sites agent, aero round 4 (sites2): notes

## Output
- `review.jsonl`: 12 update records, 77 `add_offices` (at most 15 per firm, none in a city the firm already holds).
  `python ../check.py review.jsonl aero` reports 0 issues.
- `rejected.tsv`: sites and firms checked and left out, with reasons.
- `work/`: scripts, `sites.py` (the chosen sites with source page and address), `geo.json` (pin cache: how each pin
  was made), `pins.json` (city pins already in the aero/AI/quant datasets), `sitemaps_*.json`, `boards.json`.
  Raw downloads (`dl/`) are deleted.

| Firm | Sites added | Source |
|---|---|---|
| Leonardo DRS | 15 | leonardodrs.com/locations/* (one page per site, with street address) |
| Latécoère | 15 | latecoere.aero/implantation/* (one page per site) |
| Saab | 15 | saab.com US and UK contact pages (addresses); Wikipedia Saab Bofors Dynamics, Saab Kockums |
| Chemring | 11 | chemring.com business-unit pages (address blocks) |
| Daher | 4 | Wikipedia Daher |
| Austal | 4 | Wikipedia Austal (service centres) |
| Magellan Aerospace | 4 | magellan.aero/location/* page titles |
| Hindustan Aeronautics Limited | 3 | Wikipedia HAL |
| Cohort plc | 2 | cohortplc.com business pages |
| Pilatus Aircraft | 2 | Wikipedia Pilatus |
| ITP Aero, Hexcel | 1 each | Wikipedia |

## Pins
- US street addresses: US Census geocoder (Public_AR_Current), kept as `precision: "address"` only when street and
  number matched (24 sites). Bridgeton, Germantown, Toone missed and use Wikipedia city pins. Salem NH matched a
  different street (Northwestern Dr for Northeastern Blvd), so it is a city pin.
- UK addresses: postcodes.io postcode centroids, marked `precision: "address"` (7 sites: Chemring Salisbury, Stevenston,
  Poole; Saab Fareham, Farnborough, Westbury, London). A postcode centroid is within a street or two of the address;
  downgrade to city if that is too loose.
- Everything else: a city pin already in our datasets, or the city's English Wikipedia page. No Photon or Nominatim.

## Sources and how reliable they were
- Good, current, firm-owned: Leonardo DRS location pages, Chemring business pages, Saab US/UK contact pages,
  Latécoère implantation pages (page titles name the town; the body text is mostly boilerplate).
- Wikipedia: fine for Daher, Pilatus, Austal, HAL, Saab Kockums / Bofors Dynamics, ITP Aero, Hexcel; single sentences, some dated
  (Hexcel Casablanca 2018, ITP Ajalvir 1990, Austal service-centre list undated).
- Magellan location pages name the entity (Blackpool, Greyabbey, Bangalore, Tumkur) but not the address; only places
  with an unambiguous name were pinned.

## Borderline calls for a human
- Leonardo DRS Huntsville (Redstone Gateway, beside Redstone Arsenal): city pin only.
- Leonardo DRS Ottawa: the site is at 2500 Solandt Road, Kanata (part of Ottawa); named Ottawa.
- HAL Nashik and Kanpur divisions sit next to air force stations (AFS Ojhar, Kanpur/Chakeri); pinned at the city
  centres, which are 10-20 km away. Remove if the policy is stricter for state-owned military aircraft plants.
- Chemring Stevenston (Ardeer) and Toone (Kilgore Flares) are energetics/flare plants; they are firm-owned and named
  publicly, so pinned (Stevenston via postcode).
- Saab Farnborough is at Cody Technology Park (QinetiQ's commercial park), a postcode pin.
- Latécoère Milmort (TAC unit) is pinned and named as Herstal (Milmort is a section of Herstal; no English Wikipedia page).
- Latécoère Belgaum is named Belagavi (the Wikipedia title). Liposthey and Gimont are small towns; their pins are from
  their own Wikipedia pages.
- Austal's Darwin and Cairns service centres and Muscat: from one Wikipedia sentence; Muscat may be a support office.

## Not reached
About 120 of 133 targets still get no new sites: the big ones without a usable public site list this round are Leidos,
L3Harris, Teledyne, Howmet, Viasat, KNDS, Diehl Defence, Senior plc, HEICO, TransDigm, Bombardier, Oshkosh Defense,
ST Engineering, Turkish Aerospace, Aselsan, Roketsan, Baykar, Hyundai Rotem, KAI, CSG, PGZ, the Chinese groups (AVIC, CSSC,
CASIC, CETC, Norinco, CSGC; not attempted) and the Japanese divisions. Good next sources: Howmet's and Senior's annual
reports (plant lists), Teledyne and Leidos 10-K "Properties" from their investor sites, Bombardier's annual report, the
HAL website's division pages, KNDS Deutschland/France own sites.

## Blocked / skipped
- Iridium robots.txt returned 403 (treated as no rules) but not used. www.knds.de, www.knds.fr, heico.com, aselsan,
  tusas and koreaaero serve an HTML page for robots.txt (soft 404). Not retried: Northrop, BAE Systems, Safran.
- No FinSMEs, LinkedIn, SEC or other barred sites. No web searches used.
