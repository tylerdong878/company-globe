# profiles_aero, wave 22: notes

Deadline was moved to 11:35 UTC, so this round stopped early (about 11:31).

## What ran
- `work/wiki.py`: reads each target's English Wikipedia `/wiki/` page through `tools/t.py` (robots checked) and parses the
  infobox (Founded, Founders, Products, Website) plus "founded by" sentences in the lead; the infobox website is matched
  to our website to confirm the page. Results: `work/wiki.jsonl` (51 lines; 18 were HTTP 429 and 2 were 404).
- `work/site.py`: firms' own home/about pages, looking for JSON-LD `founder` and "founded by / co-founder" sentences.
  It reached 22 firms before it was stopped and found nothing usable.

## Blocked / dead ends
- **Wikipedia returned HTTP 429** after about 23 requests: many wave-22 agents were reading Wikipedia at the same
  time from one IP. The next round should space requests by 3 s or more, back off 30 s on a 429, and retry the 429 rows
  in `work/wiki.jsonl` (MBDA, PGZ, Naval Group, Turkish Aerospace, Melrose, MTU, CAE, Aselsan, BWXT, KNDS, MHI ADS,
  TKMS, Woodward, BEL, QinetiQ, Mazagon Dock, Sonaca, Latecoere, Diehl Defence, Cochin Shipyard, Pivdenmash,
  Aernnova, ITP Aero). 404s: Mercury Systems (try Mercury_Systems_Inc.?), Kawasaki Aerospace Systems Company.
- The big primes and state groups checked (AVIC, CETC, CSSC, CASIC, Airbus, Lockheed Martin, BAE, Safran, Leonardo,
  GE Aerospace, L3Harris, Fincantieri, Elbit, General Atomics, Kongsberg, Hensoldt, Navantia, ArianeGroup, Colt CZ,
  Sierra Nevada, Nammo, Roketsan, Patria, Chemring, Howmet, Curtiss-Wright) have **no founders in their Wikipedia
  infobox or lead**. Founder data will have to come from firms' own history pages, and for many there is none.

## Borderline calls for a human
- **RTX:** the infobox lists the founders of the predecessor firms (Raytheon 1922: Vannevar Bush, Laurence K. Marshall,
  Charles G. Smith; United Technologies: Frederick Rentschler). RTX dates from 2020, so not written.
- **Thales:** the infobox names Elihu Thomson. Thales dates from 2000, so not written.
- **Indra:** the Wikipedia infobox website is indracompany.com and ours is indragroup.com (the firm rebranded); it is
  the same firm, but the page had no founders anyway.

## Not reached
About 240 of the 291 targets: everything after row 64 of `targets.tsv` (most defense-tech and space start-ups, whose
founders are more likely on their own sites or on Wikipedia), and every `founded` gap.
