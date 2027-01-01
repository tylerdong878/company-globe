# aero_cov, wave 6a: notes

`raw.jsonl` has 11 new records with 35 offices (5 address pins, 30 city pins):
- 4 propulsion_systems: Crane Aerospace & Electronics, Albany Engineered Composites, Barnes Aerospace, DCX Systems
- 5 spacecraft: NanoAvionics, Satlantis, Spacebel, Scanway, ISISPACE
- 1 defense_tech: Merlin Labs
- 1 aircraft: Volatus Aerospace

`rejected.tsv` has 32 rows. There is no `review.jsonl`, because no held record was corrected. I wrote no careers file
(the task did not ask for one). Every name was checked against `known_aero.tsv`, `known_ai.tsv` and
`rejected_before_aero.tsv`. Pages were read on 2026-12-09.

The validator `check.py` reads only review files, so I checked `raw.jsonl` with a script that uses the same rules:
key order, categories, wording and hype regexes, mojibake, product cap, no founders on units and one HQ office that
matches `hq_city`. It found 0 issues.

All fetching went through `tools/t.py`. I used 3 web searches: Crane A&E's HQ, ISISPACE's headcount and Kuva Space's
funding. The saved page-text extracts in `work/txt/` were deleted. `work/` keeps only the scripts, the two crawl logs,
`coords.json` and `geo.json`.

## Sources and how reliable they were
- **Firm sites (good):** headcounts the firms state themselves:
  - Crane A&E: "over 2000 employees" on its about page and "2,000+" on its home page. Its contact page says
    "2,800-employee strong"; I used 2,000, the lower figure.
  - NanoAvionics: "team of 250+" on its careers page.
  - Satlantis: "250+ People across the group". This is a `data-count` attribute in the careers page HTML; the text
    renders 0 until the page's script runs.
  - Spacebel: "some 120 workers" on its home page.

  The firms' pages also gave:
  - Crane A&E's locations page: "Corporate HQ Lynnwood, WA" and its nine production sites.
  - The site lists of Albany's AEC locations page and Barnes Aerospace's "What We Make" menu.
  - Scanway's NewConnect debut (October 2023) and its move toward the WSE Main Market.
  - DCX's offset and manufacturing role for defence OEMs, and its SEBI LODR and IPO/QIP investor pages. Its record
    says "Listed in India", following round 5's Data Patterns precedent.
  - Merlin's Q3 2026 investor letter on merlinlabs.com, which cites its 10-Q, warrants and share price.
- **stockanalysis.com company profiles (good for listings):** MRLN on Nasdaq, CMTL on Nasdaq, SVT on NYSE American
  (now a TransDigm subsidiary) and FLT on the TSX for Volatus, which has moved up from the TSXV. Its employee counts
  come from SEC filings, so I did not use them.
- **discoveryourspace.com/isispace/:** ISISPACE's first-person profile on a Dutch space-sector portal: "employs over
  125 specialist employees". It is undated.
- **Military Embedded Systems directory:** Crane A&E's street address (16700 13th Avenue West, Lynnwood).
- **Wikipedia:** NanoAvionics (founded 2014, 77% owned by Kongsberg) and Barnes Group (Apollo-owned since 2025). City
  coordinates come from en Wikipedia city pages. Wikipedia answered 429 once; I backed off 30 s and then paced
  requests 3 s apart.
- **Pins:**
  - US Census geocoder, exact match: Crane in Lynnwood, Barnes in Glastonbury, Merlin in Boston and NanoAvionics in
    Arlington.
  - postcodes.io: NanoAvionics' Didcot office (OX11 7AD).
  - Everything else is a city centre. Belgium outside Brussels, the Netherlands (PDOK is barred), Lithuania, Poland,
    India and Spain's Leioa (no house number) have no allowed geocoder.

## Blocked or refused
- **HTTP 403:** volatusaerospace.com/investors/ and globenewswire.com. A link filter followed a Merlin press-release
  link there by mistake; it is already known to refuse us and was not retried.
- **robots.txt:** taneja-aerospace.com disallows us, and hex20.com answered 522.
- **Rendered empty (script):** avantel.in and warpspace.jp.
- **Wikipedia:** one 429 (Innovative_Solutions_In_Space, not retried).

## Borderline calls for a human
- **Merlin Labs:** I added it under that name; earlier rounds rejected it as "Merlin". The Nasdaq listing is from
  stockanalysis.com, and Merlin's own page confirms it is public without naming the exchange. The HQ is
  100 Causeway St per merlinlabs.com/company; stockanalysis gives 129 South Street, Boston. The test facilities
  (Kerikeri NZ, Smithfield RI, Bedford MA) are not pinned under the test-site rule. Category defense_tech (founded
  2018; USSOCOM and AFRICOM contracts); aircraft would also fit.
- **Volatus Aerospace:** drone services, equipment, MRO and manufacturing, plus a Canadian defence contract for up to
  5,000 tactical ISR drones. Its largest line may be services, not hardware. The HQ is Vaughan, from stockanalysis's
  address; its contact page also lists Quebec and Sturgeon County AB sites. `founded` is null because stockanalysis's
  1987 probably belongs to a predecessor.
- **Units under criterion 4:**
  - Crane A&E (Crane Company, an industrial conglomerate).
  - Albany Engineered Composites (Albany International, mainly machine clothing).
  - Barnes Aerospace (Barnes Group, industrial).

  Barnes Group itself is part aerospace, so a reviewer may prefer a single Barnes Group record. Albany's sites include
  the Albany Safran Composites joint-venture plants.
- **NanoAvionics:** a unit record with parent Kongsberg Gruppen, which we hold. The task asked for a unit record, but
  the "big groups are listed whole" rule could fold it into Kongsberg.
- **ISISPACE:** the headcount comes from an undated self-description on a third-party portal; confidence medium.
- **Scanway:** listed on NewConnect, the WSE's alternative market. No founding year or headcount was read.
- **DCX Systems:** the exchange is not named on a page I read. Category propulsion_systems (build-to-print
  subsystems and harnesses for OEMs); defense_prime would also fit.
- **Rejected as human calls:**
  - Comtech: main business split.
  - GEOVIS: mostly geospatial software; 3,041 staff, STAR-listed.
  - Premier Explosives: defence share not read.
  - Inovor: its "60+" figure sits beside lorem-ipsum text.

## Not reached (next round)
- **Offices:**
  - Barnes Aerospace's Newton Abbot, East Hartford, Warren and Malaysia sites, and its MRO sites: Taoyuan, Dundee,
    Arkansas City.
  - Crane's Redmond site.
  - Satlantis's Florida and Cambridge offices (state and country not given).
  - Volatus's Quebec and Alberta sites.
- **West:** Bollinger (headcount), Astronautics (dated headcount), Amazon Prime Air (HQ), PPG Aerospace, Qarbon and
  Marotta (no criterion evidence found).
- **Asia-Pacific:** Kuang-Chi Technologies (SZSE 002625 filings), XAG (HKEX application proof), Astrobase, HEAD
  Aerospace, Viettel aerospace units, Azista BST Aerospace, and Premier Explosives' defence share.
- **GCAT seeds** (`gcat_*_left.tsv`): not opened; budget went to the named leads.
