# pins_us2, wave 23: notes

Source: US Census Geocoder only (geocoding.geo.census.gov; robots.txt checked by tools/t.py before each call).
1. Batch endpoint (addressbatch), prior-data/retry.csv (153 rows), benchmarks Public_AR_ACS2026 and
   Public_AR_Census2020, one POST each, 2026-12-19. Raw: out_acs2026.csv, out_census2020.csv.
   ACS2026: 11 Match / 6 Tie / 137 No_Match. Census2020: 11 Match / 5 Tie / 138 No_Match.
2. Single-address lookups (onelineaddress, Public_AR_Current) for the 4 Tie/named-building rows (oneline_out.json)
   and for the remaining No_Match rows (tools/oneline.py, raw oneline_all.jsonl).

Accept rule as in wave 22: Census Match, same house number and street, within 30 km of the current pin.

Accepted (2, both Census2020 "Exact"; ACS2026 and Current had matched them to the wrong street):
- Chemring, Salem NH: 1 Northeastern Blvd -> "1 NORTHEASTERN BLVD, SALEM, NH, 03079" (~2 km from pin). review_aero.jsonl
- Toast, Boston: 333 Summer Street -> "333 SUMMER ST, BOSTON, MA, 02210" (~1.5 km from pin). review_tech.jsonl

Matches already written in wave 22 (San Jose x2, AlphaSense LaSalle, Ducommun Stacey Rd, MTU Capital Blvd) came back
again in retry.csv; not repeated.

Rejected (rejected.tsv, 147 rows): No_Match on both benchmarks and on single lookup, plus:
- 1 Broadway, Cambridge (Humanoid, Cradle, Riverlane): Tie; single lookup only offers Broadway Ct / Broadway Ter.
- 116 15th St, Pittsburgh 15222 (Air): single lookup only in zips 15215/15229.
- 3280 Peachtree Road, Atlanta (Corpay): only Peachtree St NW / Peachtree Dr NE (no Peachtree Rd candidate).
- One Market Plaza, San Francisco (Autodesk): Census gives 1 Market St 94105. The building is commonly addressed
  as 1 Market St, but the street name differs from our address; left for a human.
- 10 W M.L.K. Blvd, Chattanooga: matches E M L King Blvd only (wrong side).
- 11733 East 33rd Street, New York: single lookup gives 33 New St (wrong).

For a human to check (carried from wave 22; not fixed here):
- Troy (840 W. Long Lake Road, Troy, MI 48098): match is 1,225 km from the current pin; office pinned far from Troy MI.
- Houston (600 Gemini St, 77058): valid match 33 km from the Houston pin (Clear Lake), over the 30 km cap.
- Rochester, NH (325 Corporate Drive, 03801): address is in Portsmouth (Pease); office city may be wrong.
- Addresses belonging to another city: "410 Townsend St, New York" (SF street), "64 North Row, Mayfair, Salt Lake
  City" (London; Census matched 64 N St SLC, rejected), "350 N. Orleans, Seattle" (Chicago), "354 Oyster Point Blvd,
  Chicago" (South San Francisco), "1 Wilton Park ... Grand Canal Street Lower, New York" (Dublin), "5 Pennsylvania
  Plaza, Detroit", "11733 East 33rd Street, New York", "64 Ct, Kansas City".
- Some targets' address field holds a label, not an address ("U.S. head office", "Cryo-test facility", studio names).

Not reached: named-building addresses (1 World Trade Center, Penn Plaza, Great America Pkwy) only got a literal
single lookup with no match; no other geocoder applies to US addresses under the brief, so they stay city-pinned.
