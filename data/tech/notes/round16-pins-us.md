# pins_us, wave 22: notes

Source: US Census Geocoder batch endpoint (geocoding.geo.census.gov/geocoder/locations/addressbatch), benchmark
Public_AR_Current, one POST of 191 parsed rows, 2026-12-19 (robots.txt checked via tools/t.py first). No other
geocoder was used. Raw in/out: batch_in.csv, batch_out_current.csv, parsed.json, verdicts.json. Scripts in tools/
(geo.py parses and posts, evalm.py checks matches, write.py writes outputs).

Accept rule: Census "Match", same house number, same street (abbreviations, ordinals, LaSalle/La Salle allowed),
within 30 km of the current pin. Rejected by hand despite a Census match: wrong street or side (Embarcadero Center ->
The Embarcadero; First Stamford Place / Two Stamford Plaza -> Stamford Ave; 59th Pl S -> 59th Ave S; North Loop 1604
-> S Loop 1604; Fountain Plaza -> Fountain Park; 24th St 15222 -> S 24th St 15203; NE -> NW Von Neumann; Copley Place
-> Copley St; Northeastern Blvd -> Northwestern Dr; Summer St -> Sumner St; W MLK -> E M L King). Accepted by hand:
Stacey/Stacy Rd (Coxsackie, same zip), Capital/Capitol Blvd (Rocky Hill, same zip), North First St -> N 1st St (San Jose
x2), LaSalle -> La Salle (Chicago). Zip-only differences accepted where street and city matched (2345 Crystal Dr
22203->22202, 80 W Tasman 95131->95134, 2601 S Valley Pkwy 75056->75067).

Counts: 32 set_coords (ai 3, aero 12, semi 7, tech 10; quant and quantum none). 184 rows in rejected.tsv: 25 with no
house number or state, the rest Census No_Match/Tie or a rejected match. All four review files pass check.py.

For a human to check (data problems in our offices, not fixed here):
- Troy (840 W. Long Lake Road, Troy, MI 48098): Census match is 1,225 km from the current pin; the office is pinned
  far from Troy, Michigan (probably Troy, NY). Needs a re-pin.
- Houston (600 Gemini St, Houston, TX 77058): valid match 33 km from the Houston pin (Clear Lake), over the 30 km cap.
- Rochester, NH (325 Corporate Drive, zip 03801): the address is in Portsmouth (Pease); the office city may be wrong.
- Addresses that belong to another city: "410 Townsend St, New York" (SF street), "64 North Row, Mayfair, Salt Lake
  City" (London), "350 N. Orleans, Seattle" (Chicago), "354 Oyster Point Blvd, Chicago" (South San Francisco),
  "1 Wilton Park ... Grand Canal Street Lower, New York" (Dublin), "5 Pennsylvania Plaza, Detroit", "11733 East 33rd
  Street, New York", "64 Ct, Kansas City". These rows have the wrong address or city.
- Several targets' address field holds a label, not an address (e.g. "U.S. head office", "Cryo-test facility",
  studio names). Not pinned.

Not reached (deadline moved to 11:35 UTC): retrying the ~150 No_Match rows with Public_AR_ACS2026 and
Public_AR_Census2020 (retry.csv is ready for that: `python -I tools/geo.py <folder> Public_AR_ACS2026 retry.csv out.csv`),
and onelineaddress retries for named-building addresses (World Trade Center, Penn Plaza, Great America Pkwy).
