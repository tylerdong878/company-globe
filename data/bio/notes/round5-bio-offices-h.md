# wave 57, bio_offices_h: notes

Every request went through tools/t.py. No web searches. scripts/disc.py and scripts/geo.py were copied from
wv56 bio_offices_e and repointed to this folder (grep shows no other wave's folder in them).

## Written so far (details in each record's reason)
- STADA (13): Sustainability Report 2025 PDF on its own CDN (production sites and development hubs). Employees set to 12,375 (31 Dec 2025).
- Ipca Laboratories (13): Annual Report 2025-26 plant list and R&D centres. Bharikhola (South Sikkim) not pinned (no city page).
- Sino Biopharmaceutical (4): own profile page names R&D/production bases (Shanghai, Guangzhou, Nanjing, Lianyungang); no street addresses.
- RemeGen (3): own contact page (Beijing, Shanghai, South San Francisco).
- ICON plc (23): own office-locator data file; 23 of 74 cities chosen.
- Neuland Laboratories (5): own contact page (Units II and III, Princeton, Tokyo, Lugano).
- Arcus Biosciences (1): Brisbane, CA office from its contact page.
- H.U. Group (1): Akiruno (H.U. Bioness Complex) from its Integrated Report 2026.
- Natco Pharma (5): own facilities page (embedded page data); Kothur and Mekaguda not pinned (no city page).
- Hanmi Pharmaceutical (2): own location page (Hwaseong R&D Center and Paltan plant; Pyeongtaek plant).

Totals: review.jsonl has 10 records, 70 offices added and 1 employee figure (STADA). `python ../check.py review.jsonl bio`: 0 issues.
rejected.tsv: 29 barred-site targets (not contacted) and 46 firms checked with no office added.

## Sources and reliability
- Firms' own pages, report PDFs on their own sites or CDNs (STADA's 07.cdn.stada.com, Ipca, H.U. Group) and ICON's own
  office data file (iconplc.com/sites/default/files/ICON_offices_01.11.json, which its office-locator page loads). Reliable.
- Job boards (Greenhouse, Lever, Ashby) read for 30 US/UK biotechs through scripts/boards.py: every hit sat in cities we
  already hold, so no office came from a board.
- City pins from known_pins.tsv or English Wikipedia (dl/geo.jsonl; about 30 Wikipedia requests at 3 s spacing, no 429s).
  US street pins by US Census matches (ICON x7, RemeGen, Neuland). No other geocoder used.

## For a human to check
- ICON plc: 23 of 74 office cities were chosen (cap 25). Some are suites in office parks; Utrecht (Regus) was dropped,
  Moscow and Minsk skipped. Lenexa, Salt Lake City, San Antonio and Groningen hold Phase I clinics (human trials, not
  animal work). Blue Bell had no Census match (city pin).
- Neuland Princeton (116 Village Blvd, Suite 312) sits in Princeton Forrestal Village, which also houses a serviced-office
  centre; not checked as a serviced office. Lugano is given with no street address.
- Ipca: Hingni plant pinned at Wardha city; Ranu plant pinned at Padra; Bharikhola (South Sikkim) not pinned.
- STADA: Miyun is a district of Beijing, pinned at the Miyun District centre with city "Miyun". Preston and Turda are
  read as production sites from the report's sentence on planned solar "at our production sites".
- Natco: Kothur (formulations) and Mekaguda (API) not pinned; crop-health (agrochemical) units at Attivaram left out.
- Sino Biopharmaceutical: the four cities come from one profile sentence naming R&D and production bases; no addresses.
- Hanmi: two Hwaseong sites share one city entry.

## Blocked / not reached
- New refusals this wave: peptidream.com (403 on /en/company/group/) and genmab.com (403 on ir.genmab.com); both are in
  refused_hosts.txt.
- Script-rendered with no usable text: Genmab, Granules, Eris (pages and annual-report list), Avantor (redirects to
  vwr.com), Menarini site lists, Lal PathLabs annual-report list. Guessed Workday tenants (Avantor, Genmab, Vir, Denali,
  Menarini) all answered 404/422; I stopped guessing.
- Not reached: Granules' and Eris' annual reports (no PDF link found), Genmab's annual report (IR site refused),
  Vimian's site types, Fujirebio's overseas sites for H.U. Group (no towns in the report).

Raw downloads (dl/pages, dl/pages2, dl/pdf) were deleted after parsing; dl/ keeps disc.jsonl, boards.jsonl, geo.jsonl,
the logs and robots files.
