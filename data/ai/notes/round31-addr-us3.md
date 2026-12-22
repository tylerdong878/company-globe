# addr_us3, wave 28: notes

## Method
- prior sm3.jsonl (wave 27, firms 261-420): 77 firms swept; its only hits (Mercor SF, Deepgram SF, Owkin NY/Paris)
  are outside the firms' target cities, so nothing to geocode from it.
- work/sm.py (wave-27 sm.py, time-capped): swept every remaining readable, not-barred, not-yet-swept targets.tsv firm
  (335 firms: work/sm4.jsonl 220 + work/sm5.jsonl 115; the list ended there). Sitemap contact/location pages,
  JSON-LD streetAddress and "<no> <street> <City>, <ST> <zip>" lines.
- work/dp.py: for all 642 swept firms (waves 27 + 28) with no target-city hit, fetched /locations, /offices, /contact,
  /contact-us directly (robots-aware t.py). This direct-path probe found most of this wave's rows.
- Geocoding: US Census batch (Public_AR_Current); accept Exact, same house number, within 30 km.
- Garbled regex fragments (Workday, Veeva, BlackSky) were re-read in context from the same pages and geocoded.

## Output
- review_ai.jsonl: 2 firms / 2 set_coords (Listen Labs San Francisco 85 2nd St, address; Dexory Nashville
  131 Crestline Crossing Unit 530, Census no match, city).
- review_tech.jsonl: 4 firms / 6 set_coords (Age of Learning Glendale, address; Zebra Buffalo Grove address,
  Holtsville "1 Zebra Plaza" no match city, Morris Plains "116 American Rd" Non_Exact city; Workday Atlanta, address;
  Veeva Philadelphia, address).
- review_aero.jsonl: 1 firm / 2 set_coords (BlackSky Tukwila and Albuquerque, both address).
- All three pass check.py (0 issues). rejected.tsv: every swept firm/city with no usable street line.

## For a human to check
- Zebra Buffalo Grove: zebra.com/locations lists two Buffalo Grove sites (1377 Barclay Blvd and 2550 Millbrook
  Drive); the first was used.
- Workday Atlanta matched 11.4 km from the old pin (old pin was a generic Atlanta point; office is in Buckhead).
- Veeva Philadelphia: the page marks it a coworking office.
- BlackSky Albuquerque: page prints ZIP 87100; Census matched 2155 Louisiana Blvd NE at ZIP 87110. Commercial
  office building, not a base.
- Dexory Nashville: page says "131 Crestline Crossing, Unit 530, Nashville 37209"; Census found no match, pin kept.

## Rejected on purpose
- GC AI (2261 Market St Ste 10388) and EvenUp (548 Market St, PMB 69706): mail drops. Vast Mojave (1413 Flight Line):
  at Mojave Air & Space Port, a flight-test site, not pinned. Visa "8999 ... 94128": looks like an SFO PO box. Air:
  garbled fragment. Zebra Greenville "W6369 Levi Drive": grid-style address, not sent to Census.

## Not reached
- Firms the wave-25 crawl could not read (err) and robots-barred firms (TASK list) were not swept.
- Firms whose sites list addresses only on pages not named locations/offices/contact (careers, about, footer only),
  or render addresses with JavaScript, give no hits with this method; a per-firm manual pass would be needed.
