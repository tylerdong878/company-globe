# Wave 15, offices_big_semi_aero3 (2026-12-18, 10:47-10:58 UTC)

No web searches. Every request went through `tools/t.py` (robots.txt first, 1.1 s per host). Scripts in `work/`
(`lib.py` builds records; `pins.json` caches Wikipedia city coordinates). Derived page texts deleted.

## Records
- review_aero.jsonl, 7 records / 94 offices: Babcock International 12, Teledyne Technologies 20, Rolls-Royce 19,
  Textron 18, Honeywell Aerospace 4, Embraer 8, Elbit Systems 7.
- review_semi.jsonl, 2 records / 2 offices: SK hynix (Dalian), UMC (Kuwana).
- Both checkers: 0 issues. All pins are city centres (`precision: "city"`) from known_pins.tsv or the city's English
  Wikipedia page. Street addresses only for Babcock (copied from its page); no geocoder was run.

## Sources and reliability
- Babcock "Contact us" page, "Office locations" list (high; addresses as given).
- Textron "Our Locations" map page (high): the map data names each site and town; facility types are a filter only, so
  manufacturing/admin sites were chosen by name. No street addresses.
- Workday location facets (high for open postings, not headcount): Rolls-Royce (rollsroyce.wd3 /professional, 575
  postings, City facet) and the Teledyne FLIR board (flir.wd1 /flircareers, 845 postings) whose labels tag other
  Teledyne units "(TDY)". Cities with 2+ postings, picked by count up to the 25-site cap.
- English Wikipedia (medium): Honeywell Aerospace (Yeovil, Raunheim, Hlubočky, Penang), Embraer (Production bases and
  Subsidiaries sections), Elbit Systems (US facilities list flagged "incomplete" since 2023, plus Canada and UK
  paragraphs), SK Hynix (production facilities sentence), United Microelectronics Corporation (Fab 12M Kuwana).

## Decisions for a human
1. Teledyne: the board is Teledyne FLIR's Workday; it is not linked from teledyne.com (that careers page is JS-only).
   Postings name Teledyne units, so it was used. "Huntsville, AL (Arsenal)" (Redstone Arsenal) left out.
2. Rolls-Royce: Aiken SC (MTU America / Power Systems plant area, near Savannah River Site) kept as a town pin; Stennis
   (test site) and Meridian (naval air station customer site) left out. Berlin and Dahlewitz are both kept.
   Montreal combines Lachine, Côte de Liesse and Main Site labels.
3. Babcock: naval bases, dockyards and MOD sites left out (Clyde, Devonport UK and NZ, Rosyth, Bovington, Donnington,
   Osborne, Henderson WA, Le Cannet-des-Maures). "Hamilton" office is in Blantyre (G72), pinned at Hamilton.
   Auckland entry is the Westhaven site; Whangarei and Nelson are marine sites.
4. Textron: Kautex sites (Bonn, Troy) are on Textron's page; check whether Kautex is still Textron's. Bell sites on or
   beside bases (Ozark overhaul centre, Pax River) and all military-base, proving-ground and shipyard entries left out.
5. Honeywell Aerospace: Penang pinned at the Penang page coordinate (the state, not a city).
6. Elbit: the Wikipedia list is dated; Talladega and Fort Mill (armament-related) and San Jose (50% JV) left out.
7. Pin fix: known_pins.tsv is keyed by city and country only, so first lookups for Portsmouth (got Rhode Island),
   Troy (Alabama), Columbus (Ohio) and Arlington (Virginia) were wrong; all US/Canada pins were re-read from
   "<City>, <State>" Wikipedia pages and corrected before writing.

## Blocked / dead ends
- www.nxp.com answers 404 to our fetcher for every page (home included). Workday guesses 422 for NXP, L3Harris,
  Textron, Embraer, Teledyne, ST Engineering.
- l3harris.com/contact-us lists only HQ plus country names. stengg.com/en/contact/ has no addresses.
  careers.honeywell.com is an Oracle Recruiting site (JS), not tried. Vishay and Infineon locations URL guesses 404.

## Not reached
- L3Harris, NXP, ST Engineering (no usable source found), Leonardo, Chinese state groups, Tata Electronics, JCET,
  Shin-Etsu, HAL, Lam, Naval Group, Turkish Aerospace and lower-ranked targets. Synopsys (25) and onsemi (24) are at cap.
- Babcock US/UK/Canada addresses could be geocoded (postcodes.io, NRCan, Census) later.
