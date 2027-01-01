# addr_us, wave 25: notes

## Method
1. `work/crawl.py` (robots-aware via tools/t.py, 24 threads, one host per firm): for each firm in targets.tsv (barred
   list from TASK.md skipped) read the homepage, follow up to 4 same-site links whose path names
   locations/offices/contact/facilities, and regex-match "<number> <street> <City>, <ST|State> <zip>" for each target
   city. 840 firm records (work/crawl.jsonl); 130+ homepages readable, 21 robots denials, ~13 HTTP 403/404/429.
2. `work/crawl_b.py`: for readable firms with no hit, tried /locations, /contact-us, /contact, /about/locations,
   /company/locations (652 firms, work/crawl_b.jsonl). Only 9 more firms gave addresses.
3. `work/geo2.py`: 75 candidate addresses, one US Census batch POST (Public_AR_Current, 2026-12-20); no-match rows
   retried on Public_AR_ACS2026 and Public_AR_Census2020 (no gains). No other geocoder used.
4. `work/evalw.py` + `work/write.py`: accept = Census Match, same house number, same street, within 30 km of pin.

## Output
- review_tech.jsonl 8 firms / 23 set_coords (20 address, 3 city); review_aero.jsonl 11 / 24 (21 address, 3 city);
  review_semi.jsonl 7 / 8 (all address); review_ai.jsonl 3 / 3 (2 address, 1 city). All pass check.py.
  City-precision rows keep the current pin and record the street address from the firm's page (Census no match/tie).
- rejected.tsv: 1,943 office rows (firm / city, why).

## Hand calls (rejected despite a Census match)
- Salesforce Dallas "2300 N. Field Street" -> Census N FIELD BLVD (street type differs).
- Snowflake Bellevue "1646 123rd Ave NE" -> Census 123RD AVE SE (wrong side).
- Microsoft New York 677 Fifth Ave: Microsoft Store retail page, not an office.
- Brex SF "2261 Market St STE 85844", EvenUp SF "548 Market St PMB 69706", H Company NY "1411 Broadway c/o Orbiss":
  mail drops / care-of addresses, not offices.
- Vast Mojave "1413 Flight Line": Mojave Air and Space Port site (spaceport/test site), not pinned.

## For a human to check (accepted, borderline)
- Tyler Technologies, Salt Lake City: "460 West 50 North" matched "460 50 N" (Census drops the W prefix), same zip.
- Arm, San Diego: page says "13500 Evening Creek N."; Census matched 13500 EVENING CREEK DR, 27.6 km from the
  downtown pin (Rancho Bernardo area).
- Broadridge, El Dorado Hills: page "Robert J Matthews"; Census "ROBERT J MATHEWS PKWY" (spelling).
- IQE, Greensboro: extract read "6696 North Carolina 494 Gallimore Dairy Road"; set to 494 Gallimore Dairy Road
  by hand (Census exact match, 13.9 km).
- Moog Cleveland (749 Miner Rd, 44143) is in Highland Heights, 20.3 km from the Cleveland pin.
- Sierra Nevada Corporation (Hagerstown, Vandalia, Beavercreek, Folsom, Arlington) and Kratos (Colorado Springs):
  company offices/hangars in commercial parks or airports, not bases; a human may still want to confirm.
- Zip-only differences accepted: Snowflake Boston 02110->02210, MKS Beaverton 97005->97003, Terran Orbital Santa
  Maria 93454->93455.

## Not reached / limits
- Most big firms (Intel, Oracle, Sony, Lockheed, Boeing, RTX, GD, Nvidia, etc.) either 403 us, bar ClaudeBot, or
  render locations with JavaScript; the regex found nothing on their HTML. Workday/careers boards, PDFs and
  annual reports were not tried. Karman Space & Defense's contact page lists cities with zips but the extract lost
  the street lines (regex misaligned); worth a targeted re-read.
- Telesat Bethesda extract ("500 North ...") was garbage; not used.
