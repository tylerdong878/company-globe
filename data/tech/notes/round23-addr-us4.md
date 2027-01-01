# addr_us4, wave 29: notes

Started 07:49 UTC with a 07:59 deadline, so this was a short manual pass.

## Method
- Read each firm's own pages through tools/t.py (robots-aware). Geocoded with the US Census onelineaddress endpoint
  (Public_AR_Current). Accepted a match only with the same house number and within 30 km of the current pin.
- work/fp.py read the homepage, /about and /careers (footer text) of the next 25 firms in targets.tsv after the
  25 biggest. It found no street line that names a target city. All 25 are in rejected.tsv.

## Output
- review_tech.jsonl: 2 firms, 5 set_coords. check.py reports 0 issues.
  - Zebra Technologies Greenville WI: W6369 Levi Drive (JSON-LD on zebra.com/locations). Census matched
    'W6369 LEVI DR, GREENVILLE, WI, 54942' 1.4 km from the pin. precision address.
  - IBM: Cambridge '314 Main Street, MA 02142' (address, 2.3 km); Albany '257 Fuller Rd, NY 12203' (address,
    7.3 km); San Jose '555 Bailey Ave' (Census no match, city); Yorktown Heights '1101 Kitchawan Rd' (Census no
    match, city). All four come from the research.ibm.com/labs/<site> pages.

## For a human to check
- IBM San Jose: research.ibm.com/labs/almaden prints 555 Bailey Ave (IBM's Silicon Valley Lab address). The
  Almaden Research Center itself is on Harry Road, so check which site the San Jose pin is meant to show.
- IBM Albany 257 Fuller Rd is the Albany NanoTech complex (a research campus, not a sensitive site). It is 7.3 km from the old pin.
- Zebra Greenville is a grid-style (W-prefixed) address. Census matched it exactly to a TIGER range.

## Blocked / dead ends
- Salesforce office-locations page: none of the target cities appear in its text (the list is likely rendered by JavaScript).
- Qualcomm /company/contact, Oracle global contact page, and a guessed Intel locations URL gave no street lines.
- Zebra Kenosha and Chicago are not on zebra.com/locations.

## Not reached
- Most of targets.tsv. Next candidates: Microsoft (Atlanta, New York), Coupang (5 US cities), Intel (5),
  Oracle (9), Qualcomm San Diego, Salesforce (8). Also the firms after #50 in targets.tsv order.
  The research.ibm.com/labs/<site> pattern worked well. Similar per-site lab or campus pages are worth trying for
  other large firms.
