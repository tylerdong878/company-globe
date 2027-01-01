# aero_cov32 (wave 48) notes

Run 09:57-09:59 UTC (by `date -u`). The coordinator called wrap-up at about 09:59 (usage budget), so I stopped fetching at once. No background
processes were started. Every request went through work/lib.py (wave 47's wrapper with this folder's path and wave 48's refusal list
added): robots.txt via t.robots before each host, curl without -L, each redirect hop checked against the barred list and the domain-level
refusal memory (work/refused.json, still empty). Web searches used: 0 of 2. Wikipedia: 2 requests (one title), no 429. dl/ holds only the
robots cache; no pages were saved.

## Records
- raw.jsonl: 3 (Elroy Air, Quantum Space, Westmag). check_raw_aero.py: 0 issues.
- review.jsonl: none. rejected.tsv: header only (no candidate was checked and left out).

## Sources and reliability
- Elroy Air (elroyair.com, high): home-page JSON-LD (legal name, address 415 East Grand Ave #201, South San Francisco, founders Clint Cope
  and David Merrill), /company/history ("2016 Dave Merrill and Clint Cope found Elroy Air in San Francisco"), press release of 2026-12-02
  (merger with Inflection Point Acquisition Corp. VII closed; Nasdaq ELRY from 2026-12-03). HQ geocoded with the US Census geocoder
  (Public_AR_Current, street match "415 E GRAND AVE, SOUTH SAN FRANCISCO, CA, 94080"). No headcount found.
- Quantum Space (www.quantumspaceinc.com, high): home page banner "Begins Trading on New York Stock Exchange Under the Symbol QSPC"; /about
  (HQ 801 Thompson Ave, Rockville MD; manufacturing in Hawthorne CA; production at Tulsa International Airport, OK; Kam Ghaffarian, Kerry
  Wisnosky and Ben Reed each titled "Co-founder"; products Scout and Ranger). HQ geocoded with the Census geocoder (street match). Founded
  2022 from the English Wikipedia lead ("a company founded in 2022"). Hawthorne and Tulsa pinned at city centres from known_pins.tsv
  (the Tulsa site is at the civil airport; pinned at the city centre, not the airport). No headcount found.
- Westmag (www.westmag.com, medium): /series-a (2026-12-14: $80M Series A co-led by a16z and Lightspeed, "bringing the company to $94 million
  raised since 2025"; David Hansen "Founder and CEO", Jordan Sanders "Founder and COO"; factories in South San Francisco) and /about
  ("South San Francisco, CA"; footer "Western Magnetics Company"). No street address or founding year stated; HQ at city precision.

## For a human to check
- Westmag scope: it makes drone motors AND robot actuators; the Series A release leads with robot actuators, so its largest line may be
  robotics rather than aerospace. Written as propulsion_systems with confidence "medium"; drop it if robotics is judged the main business.
- Elroy Air founder spelling: JSON-LD says "David Merrill", the history page says "Dave Merrill"; I used "David Merrill".
- Quantum Space founded year rests on Wikipedia only (the firm's pages read did not state it).

## Not reached (start here)
- Norwegian legal-name screen (Eidsvoll Electronics, Vinghøg, Nordic Air Defence): not started.
- Wingtra founding year (review record) and VMZ Sopot headcount: not started.
- Headcounts for Elroy Air and Quantum Space (Elroy Air's /company/about-us and Quantum Space's investor site investors.quantumspace.us
  were not read).
- Covenant's own website (from earlier waves): still open.
- Held for a human per TASK, not written: Arxis (SEC-only source), Xage Security, Atomic Industries.

## Refusals and blocks met
- None. elroyair.com, www.westmag.com (westmag.com redirects there), www.quantumspaceinc.com, geocoding.geo.census.gov and
  en.wikipedia.org all answered HTTP 200.
