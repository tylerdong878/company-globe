# careers_aero3, wave 30 (2026-12-20)

Short round (started 08:06 UTC, deadline 08:22). No web searches used. Every request went through `tools/t.py`
(robots.txt checked first per host, 1.1 s per host). Scripts and extracts are in `work/` (`scan.py` = careers-link
scan of the `no line` targets; `count.py` = board counts).

Started from wave 25's "Not reached" list: this round scanned the 100 `no line` targets (non-Chinese-state, not
robots-barred) for a careers link and a public job board, then counted the boards found.

## Records
- `careers.jsonl`: 8 lines, all for firms that had **no line** before (checked 2026-12-20):
  - **Carpenter Technology**: Workday `cartech.wd5/CTCExternal` (linked from its careers page); 90 jobs, 18 early
    (the board's `Intern/Co-op` worker-type facet), cities from the locations facet (Reading 37, Tanner 14, ...).
  - **Insitu**: Workday `insitu.wd1/Careers` (linked); 23 jobs, all Bingen; `jobs_early` null (no intern facet).
  - **Unusual Machines**: Greenhouse `unusualmachines` (linked); 20 jobs (Orlando 15, Torrance 5).
  - **Skyryse**: Greenhouse `skyryse` (careers page embeds a Greenhouse board); 26 jobs (El Segundo 23, Camarillo 3).
  - **constellr**: Greenhouse EU board `constellrgmbh` (the site's careers link); the EU boards API gave no JSON, so
    the 38 job IDs were counted on the board page; cities count each listed location of a posting.
  - **SRC Inc.**: Jobvite `src-inc` (linked); 76 job links; 15 listings show no location; a Ft. Bragg (military
    base) location (3) left out of `jobs_by_city`.
  - **Delair**: Teamtailor `delair` (the site's careers link); 20 jobs (Toulouse 13, Grenoble 5, Marseille 2), 3 stages.
  - **Helsing**: Ashby `Helsing`, 153 jobs. **Human check:** helsing.ai answered 429 to every request, so the board
    link was not seen on the site; kept because all postings name Helsing (the identical 153 postings are also on
    Greenhouse `helsing`, 153/153 name Helsing). `careers_status` is 429. Which board the site links now is unknown.
- `review.jsonl`: 5 records, 11 offices from board postings (2+ on-site postings per city), city-centre coordinates
  from English Wikipedia (precision city): Carpenter Technology (Reading, Tanner, Latrobe, Clearwater, McBee), SRC
  (Fairborn, San Antonio), Unusual Machines (Torrance), Skyryse (Camarillo), Delair (Grenoble, Marseille).
  `check.py` reports 0 issues. **Human check:** SRC Fairborn is the town next to Wright-Patterson AFB; the pin is the
  Fairborn city centre, not the base. Skyryse Camarillo (3 postings) is likely its airport hangar.
- `rejected.tsv`: 85 firms, reasons inside.

## What the scan saw (dead ends, don't repeat)
- Homepage refused us with 403: BAE Systems, Safran, Leonardo DRS, Melrose Industries, EDGE Group, Iridium.
- robots.txt bars our agent: Rocket Lab, Hexcel, Polska Grupa Zbrojeniowa (site), Diehl Defence (redirect to
  new.diehl.com barred). These stay out.
- helsing.ai: HTTP 429. Rafael and IAI: status 247 (bot wall). Intuitive Machines 302, Gilat 307 (redirect loops).
- Stellant Systems: iCIMS (no public count). EagleNXT: JazzHR page with no parseable links. Pipistrel: Textron Taleo.
- Roketsan: kariyer.roketsan.com.tr/jobs paginates 15 per page with no total.
- Guessed Greenhouse/Ashby/Lever slugs found nothing for Redwire, Kratos, AIRO, EOS, EHang, Innospace, Scanway,
  Terma, Intuitive Machines, Gilat, Iridium, Leonardo DRS, Hexcel, Loar, HEICO.

## Not reached
- The `no count` firms (Lockheed, GD, Rheinmetall, Fincantieri, ST Engineering, Elbit, Naval Group, ...) beyond
  wave 25's notes: no new route tried this round.
- Chinese state groups (AVIC, CSSC, CASIC, CSGC, Norinco) and Pivdenmash were skipped.
- Workday tenant guesses for 403 sites (BAE Inc., Leonardo DRS, Iridium) were not tried; a human could find their
  board links in a browser.
