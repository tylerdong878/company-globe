# profiles_aero2, wave 25: notes

Ran 03:07 to about 03:20 UTC, 2026-12-20. No web searches, no barred or blocking sites, no sub-agents, no package installs. All fetches through `tools/t.py` (robots-aware).

## What ran (scripts in work/)
- `wiki2.py` / `wiki3.py`: the wave-22 Wikipedia infobox reader, spaced 3.1 s per request, stop after two 429s, cutoff 03:18.
  First pass retried the wave-22 429 rows (MBDA ... ITP Aero) and continued down targets.tsv; I then restarted it (`wiki3.py`)
  on firms with a missing `founded` or start-ups (founded 1990+) missing founders. Output: `work/wiki2.jsonl`. No 429s seen.
  Result: the big primes and state groups again have no founders in the infobox or lead; most start-ups have no
  English Wikipedia page (404). Nothing from Wikipedia was usable this round.
- `site2.py`: firms' own home, /about, /about-us, /company pages, looking for "founded by / co-founder" and founding years
  (`work/site2.jsonl`). Gave Allen Control Systems, JOUAV, Satlantis founders and EagleNXT, Air Industries Group years.
- `prod.py`: for 30 firms missing products, fetched home, /products, /solutions and checked candidate product names
  against the page text (`work/prod.jsonl`); I then printed the context of each hit before writing a record.
- `fd.py`: founded-year sentences and JSON-LD `foundingDate` on more about-style pages for firms with no `founded`.

## Sources and reliability
- Firms' own pages only for every record written. Product names were checked in page context (e.g. ThinKom's homepage
  says "ThinAir GT product line" and "ThinSat and ThinPack product lines").

## Borderline calls for a human
- **Air Industries Group founded 1941:** from the homepage tagline "Since 1941", not a "founded in" sentence.
- **Loft Orbital products YAM-3, YAM-6:** these are its named satellites (it hosts customer payloads on them), not a sold product line.
- **Satlantis founders:** only Juan Tomás Hernani is named as co-founder, so the list ends "and others".
- **BlackSky products:** only two names (BlackSky Spectra platform, Gen-3 satellites).
- Founders already present for Scout AI, Smack Technologies, Xona Space Systems and Blue Water Autonomy; they are targets only for `founded` (or products), which their pages do not state.
- **MD Helicopters founded:** its history page lists "1955 Hughes Tool Company Aircraft Division Founded"; MD Helicopters as a firm dates from a later sale, so no year was written.
- **Albany Engineered Composites / Barnes Aerospace:** Wikipedia and own-site years and founders belong to the parents (Albany International 1895; Barnes Group 1857, Wallace Barnes); divisions, so not written.
- **APT Satellite, Naval Group, ASC, Hellenic Aerospace, Hanwha Systems:** Wikipedia "founders" are governments, ministries or predecessor firms, not people; not written.

## Blocked / dead ends
- robots.txt bars us: Ovzon, Ramon.Space, Triumph Group. No answer from robots.txt: Divergent Technologies, China Satellite Network Group. Mahindra Aerospace robots.txt gave 522. 403: Parker Aerospace, Subaru Aerospace Company.
- Script-rendered pages gave no product names: Firestorm Labs, Turion Space, KT SAT (/products is 200 but empty text), ICEYE, Wing, Hubble Network, LeoLabs, Vannevar Labs.
- Wikipedia: about 120 requests at 3.1 s spacing, no 429s; nearly every start-up title 404s on English Wikipedia.

## Results
- `review.jsonl`: 9 records (products 4: ThinKom, GomSpace, BlackSky, Loft Orbital; founders 3: Allen Control Systems, JOUAV, Satlantis; founded 2: EagleNXT, Air Industries Group). Checker: 0 issues.
- `rejected.tsv`: 174 firms checked and left out, each with a reason.

## Not reached
- Products for most of the ~120 firms missing them: deeper product-family pages and sitemaps were not read this round.
- Founders for state groups and primes (no source names any) and for start-ups without Wikipedia pages whose sites list founders on pages other than home/about/company (team, leadership pages).
- Non-English Wikipedia pages (ja/ko/zh/tr/pl) for Asian and Turkish firms were not tried.
