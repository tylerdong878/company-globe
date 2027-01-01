# offices_aero_b (wave 51) notes

Task: more offices for aero firms held with only their HQ, continuing wave 50's offices_aero_a. Started 12:18 UTC
(deadline 12:40), so this was a short pass.

## Method
- Fetcher: tools/t.py only (barred_hosts check, no automatic redirects, RFC 9309 robots). Each 3xx was checked and
  followed by hand (ffg-flensburg.de -> /de/, hoffmann-prop.com -> /en, merlinlabs.com/careers -> /careers/).
  One-off scripts in work/ (s1-s18.py); no background processes; no raw pages saved.
- Target selection: targets.tsv minus wave 50's review and rejected files and its "checked, no new office" list left
  10 firms: FFG, AeroEdge, AEVEX, APSI, Powerus, EDePro, AnySignal, COMAC, FAdeA, Hoffmann Propeller (APSI, COMAC and
  FAdeA were in wave 50's checked list, so skipped). Then wave 50's "not attempted" items: Havelsan's office pages,
  Exosens, Merlin Labs. Quick extra checks: Quickstep, York Space Systems, iQPS, ACSL, ArkEdge Space, Axelspace.

## Results (review.jsonl: 3 records, 3 add_offices, 2 set_coords; checker 0 issues)
- Powerus: HQ street pin (885 Paragon Way, Rock Hill, SC 29730; own company page; US Census Public_AR_Current
  match, range 801-899) and a Charlotte, NC office from its own careers page (4 full-time Charlotte postings, none
  marked remote/hybrid; New York had 1, left out).
- Havelsan: Cyberjaya (HAVELSAN Malaysia Sdn Bhd regional office, own news page dated 07.12.2026) and Jakarta (office
  opened 2 December 2026, own news page dated 03.12.2026). Wave 50 left Malaysia out for lack of a city; the newer
  page names Cyberjaya. Pins from known_pins.tsv. "Our Global Presence" page shows only country flags (about 30
  countries served), not offices: nothing taken from it.
- iQPS: HQ moved (own company page, JSON-LD dateModified 2025-10-10: 所在地 福岡市中央区長浜1-1-1 KBCビル 8F; history
  says the HQ moved to Nagahama in June). set_coords via Japan GSI (長浜一丁目１番１号 matched). Its new R&D base
  "Q-SIP" (in operation since March 2025) has no address on that page: not added.

## Borderline calls for a human
- AEVEX treated as a munitions maker (its homepage lists the Atlas Loitering Munition and Precision Strike UAS), so
  HQ city only, matching wave 50's call on Stark. If a human decides otherwise, its own news pages name facilities in
  Murrieta, CA (aircraft modification) and Tampa, FL (UAS production), plus "new facilities in Florida and Virginia"
  (article titles seen on its homepage; pages not read).
- Powerus makes drone interceptors ("attritable airpower & counter-UAS"); not treated as a munitions maker. Its HQ is
  also its 300,000 sq ft manufacturing facility. The Charlotte postings include a Facility Security Officer.
- Havelsan's Cyberjaya office is run by its Malaysian subsidiary, but Havelsan's own page announces it as its
  regional office, so it is pinned as Havelsan's.
- AeroEdge's Tokyo Satellite Office sits inside WORK STYLING (a shared/serviced office): left out as serviced office.

## Sources and reliability
- Firms' own pages (company, contact, careers, news): reliable, all dated 2026 or (c) 2026.
- api.ashbyhq.com posting API (AnySignal, linked from its careers page): reliable, all 35 roles in Los Angeles.
- Japan GSI geocoder: 1 lookup (iQPS, street-and-number match).
- US Census geocoder: 2 lookups (Powerus matched; Merlin's HQ already address-pinned, no change).
- No refusals this wave. No Wikipedia requests. No web searches.

## Not reached / no result
- No new office: AnySignal, Hoffmann Propeller (single Rosenheim facility), FFG (Flensburg only; subsidiaries and the
  Bundeswehr PPP sites GÜZ and Kappel not pinned), Exosens (countries only), Merlin Labs (test sites only; roles load
  by script), Quickstep (Bankstown only), York Space Systems (Wix JS page), AeroEdge (serviced office only), ACSL
  and ArkEdge (HQ only), Axelspace (script-rendered).
- EDePro: rocket-motor maker, HQ city only, not contacted.
- Not attempted: iQPS's Q-SIP address, Merlin's job board endpoint (in a page-specific JS chunk), annual reports of listed firms (DCX,
  Unimech, SASMOS, iQPS, ACSL) that might list plants; AEVEX facility pages (pending the human call above).
