# Wave 15, ai_offices2: offices for AI firms held at their HQ only, round 2 (2026-12-18 UTC)

## Method
- New angle versus wave 12 (which read only boards linked from homepage HTML): `tools/scan15.py` reads (a) the
  Greenhouse/Lever/Ashby slug our AI careers data already holds (`data/ai/careers/careers.jsonl`, found from each
  firm's own careers page in earlier rounds) and (b) guessed slugs (domain stem, name joined) on all three public
  board APIs, for every non-China target not barred, robots-banned or rejected by wave 12. All requests via
  `tools/t.py` (robots.txt first, 1.1 s per host; one thread per board host). Extracts only in `work/scan15.jsonl`;
  no pages saved. Background PID recorded in `work/pids.txt`.
- A guessed board counts only if its postings name the firm and the postings fit the firm's business (same-name check
  by eye on titles). A city counts with 2+ on-site or hybrid postings (Ashby/Lever workplace type; Greenhouse
  location names containing "remote" dropped). Cities already in our offices table are skipped.
- Pins: city centres from `../known_pins.tsv` (`precision: "city"`); cities without a pin there were left out.
- Web searches: 0.

## Results (wrapped up at the coordinator's request, about 11:01 UTC)
- `work/scan15.jsonl`: 96 boards answered (careers.jsonl slugs plus guesses) of 571 queued slug lookups; most show only
  the HQ city already held. `work/scan15b.jsonl`: a second guess pass for 54 bigger firms (15 boards answered).
- `review.jsonl`: offices for Path Robotics (San Francisco), Valkai (San Francisco), HiddenLayer (Lisbon) and Zipline
  (Ann Arbor, Kigali, Abidjan, Lagos); see checker output. `rejected.tsv`: same-name traps and field/test sites.
- Pins: known_pins rows used only when the posting's state/province matches the pin's region (US/CA/AU), per the
  coordinator's heads-up; all pins written are city centres.

## Sources and reliability
- Greenhouse `company_name` and Ashby/Lever description text confirm the board is the firm's; generic names still
  collide (Turing, Essential, Sail), so every guessed board was checked by posting titles.
- Own-site spot checks: AI21 Labs careers lists only Tel Aviv-Yafo and US Remote; Preferred Networks' company page
  gives only the Otemachi, Tokyo head office; Sakana AI and Inception Labs careers pages named no other city.

## Decisions for a human
- Valkai: 17 on-site postings all in San Francisco while our HQ is New York; the HQ may be San Francisco.
- Zipline: Dallas-Fort Worth (21 postings, Zipline's Texas operations) may hold a real office; left out as mostly
  field/construction roles. Lagos/Kigali/Abidjan include roles shared across African countries; Kigali has a Country
  Director and regulatory roles, Abidjan finance and customer-relations roles.
- Outrider Henderson (vehicle assembly roles, state not stated) and Blitzy 'Kirtane Baugh' (likely Pune): unchecked.

## Not reached
- Firms with no Greenhouse/Lever/Ashby board found (most China, Japan, Korea targets; Workable/Comeet/HRMOS boards).
- Workday location facets for larger firms; own-site locations/contact pages beyond the four spot checks.
- NOPIN cities (no pin in known_pins, e.g. Dallas-Fort Worth, Dunwoody, Henderson) were not geocoded via Wikipedia.
- Web searches: 0. Background scan PID 433 ran once and exited on its own.
