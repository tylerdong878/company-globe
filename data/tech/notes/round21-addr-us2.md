# addr_us2, wave 27: notes

## Method
- Karman Space & Defense: re-read https://www.karman-sd.com/contact (raw HTML) and https://karman-sd.com/company/locations/
  (found via page-sitemap.xml). Neither has street lines: the contact tabs hold only "City, ST zip" and the locations
  page only "City, ST". The wave-25 "lost street lines" were never there. No Karman rows written (rejected.tsv).
- work/sm.py: for the first 120 targets.tsv firms not in prior output, not barred and readable in the wave-25 crawl,
  read /sitemap.xml (one level of sub-sitemaps), took up to 3 URLs naming locations/offices/contact/facility/campus,
  and pulled JSON-LD streetAddress blocks plus "<number> <street> <City>, <ST> <zip>" lines. 76 of 120 sitemaps gave
  candidate URLs; 11 firms gave addresses, 4 of them in a target city.
- work/geo.py: one US Census batch POST (Public_AR_Current). Accept = Exact match, same house number, within 30 km.

## Output
- review_tech.jsonl: 3 firms / 5 set_coords (4 address: Lenovo Morrisville; MongoDB New York, Palo Alto, Boston;
  1 city: Konami Las Vegas "585 Konami Circle", Census no match).
- review_aero.jsonl: 1 firm / 1 set_coords (MDA Space Houston "18050 Saturn Lane, Suite 200", Census no match, city).
- rejected.tsv: Karman's 16 cities plus every target city of the 120 firms swept with no street line found.
- Both files pass check.py (0 issues).

## For a human to check
- Lenovo Morrisville: the address came from lenovo.com/dz/fr/about/locations/ (Algerian-French locale of the same
  global locations page); 8001 Development Drive matched exactly, 6.7 km from the pin.
- MongoDB New York matched 1633 Broadway, 5.7 km from the current pin (pin is likely a generic NYC point).

## Not reached
- Firms past the first 120 readable ones in targets.tsv; firms that 403 or bar us (see TASK.md list).
- Hits found but outside target cities (RTX Arlington HQ, Trimble Westminster, Ciena Hanover, onsemi Scottsdale,
  BWXT Canadian sites, Embraer Brazil): not target rows, not written.
- Sonaca "19879 ... San Diego 92159" and MongoDB Austin/San Francisco extracts were garbled (PO box / partial
  number); not used.

## Second batch (firms 121-260)
- work/sm2.jsonl: 140 firms swept the same way. Added review_aero BETA Technologies: South Burlington "1150 Airport
  Drive" and Plattsburgh "31 Colorado St." (both Census Exact, 2.2 / 3.8 km). Human check: both sit at civilian
  airports (Burlington Intl; Plattsburgh Intl, a former air force base now civilian); not military sites.
- Brex San Francisco "2261 Market Street STE 85844" matched but is the mail drop wave 25 rejected; not written.

## Third batch (firms 261-420)
- Started (work/sm3.jsonl) but stopped at the wrap-up call; its results were not geocoded or written. Review files restored to the checked state above. Firms 261+ in targets.tsv are not reached.
