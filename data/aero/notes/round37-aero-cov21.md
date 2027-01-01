# aero_cov21 (wave 37) notes

Resumed 12:03 UTC after the usage reset (deadline 14:05); told to wrap up at about 12:20. Pages read via tools/t.py (robots-aware) on 2026-12-22;
helpers in work/ (a.py, scan.py, screen.py, ch.py copied from wave 36; r.py, kw.py, wpg.py new). Web searches used: 1 of 3.

## Outcome
- raw.jsonl: 2 records (checker: 0 issues).
  - Persistent Systems (New York; defense_tech, my call). Home-page JSON-LD: foundingDate 2007, founders Herbert B. Rubens (Founder & CEO) and
    David Holmer (Founder & CTO), HQ 601 West 26th St., Suite 905, New York 10001 (Census match). Fort Collins regional HQ 3528 Precision Drive
    (bought Oct 2026; own release 2026-10-29; Census match). Pinehurst NC office (company overview PDF 2025-08 and 2017 release) pinned at city
    centre from en.wikipedia. Products MPU5 and Wave Relay. Offices near Air Force bases (Minot ND, F.E. Warren WY, Montana) deliberately not pinned.
  - Exosens (Merignac; defense_prime, aligned with Theon International). exosens.com company overview: listed on Euronext Paris compartment A
    (EXENS), "over 2,000 employees", 12 R&D and production sites, EUR 468.2M revenue 2025, former Photonis group, aims for a "balanced split
    between its Amplification and Detection and Imaging activities by 2027"; about page: headquarters in Merignac. HQ at city centre
    (known_pins), address null. Products left empty (no named flagship products in the text read).
- rejected.tsv: 23 rows (Heven AeroTech is already held: Dulles, 154 staff).

## For a human to check
- Persistent Systems: employees null. Notability rests on its own 2024-04-02 release ("added 47 employees" in 2023, a "17 percent boost in
  employees"), which implies well over 50 but gives no total; a web search found only a third-party range. Drop it if a stated figure is required.
  Category defense_tech is my call (founded 2007, calls itself a "Defense Tech provider"; no venture funding seen).
- Exosens: defence-main is inferred from its Amplification (night-vision image intensifier tube) business being the larger half; category
  defense_prime follows Theon. founded null ("85+ years of experience", no year).
- Roxel: rejected as a wholly-owned MBDA subsidiary (since Dec 2024) but it runs as a distinct brand with 1,100 employees, founded Feb 2003,
  HQ Le Plessis-Robinson; if wanted as a record, pin only the HQ city (its sites are rocket-motor works).

## Sources and reliability
- Firms' own sites good (Persistent JSON-LD and WP REST posts; Exosens investor pages; Roxel corporate page). Census geocoder for both US addresses.
- Companies House: Windracers Ltd and Windracers Group Ltd accounts give no average headcount in their text layers; HAV accounts are scans.
- Robots denials: daveybickford.com, junghans-microtec.de, kraushamdani.com, oxford-space-systems.com.
- Wikipedia: 1 request (Pinehurst coordinates), no 429.

## Not reached
- A second scan batch (Applied Aeronautics, Skyfront, Silent Falcon, Vantage Robotics, PteroDynamics, Primordial Labs, Sentien Robotics,
  Supacat/SC Group, UAVTEK) was still running in the background at wrap-up (output to work/scan3.log, ends by its own 560 s timeout); not read.
- New names screened but not opened: Parrot? (held), Gentex defence share, Glock/SIG Sauer (firearms, likely civil-main), Elettronica/ELT Group,
  Intermarine details, Evolve Dynamics, Flare Bright, Vector Robotics, Kinetic Ascent, Watts Innovations, the real BlackSea Technologies (Baltimore USV maker).
- Persistent Systems headcount total; SkySafe funding total; HAV headcount (needs OCR); ARX Robotics recheck.
