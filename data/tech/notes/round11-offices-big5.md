# Wave 17: offices for large tech firms held with few (round 5), offices_big_tech5

Checked 2026-12-19, 05:19-05:28 UTC (deadline brought forward to 05:31). No web searches. Scripts in `work/`
(`probe.py` board-link scan, `fetch.py` page fetch + city-name scan, `follow.py` link follower, `wd.py` Workday probes,
`build_*.py` writers). Page text extracts in `dl/pages/` deleted after parsing.

## Added (review_tech.jsonl, 3 records, 51 offices; checker: 0 issues)
- Sage Group +24 from its own careers Locations page (sage.com/en-gb/company/careers/locations/), which gives street
  addresses for ~45 offices in 19 countries and names featured hubs (Newcastle HQ, Atlanta, London, Winnersh,
  Johannesburg, Frankfurt). Reliable. US addresses via Census geocoder, UK via postcodes.io postcode, rest city centre.
- Grab +13 from its own careers site country pages (grab.careers/en/locations/<country>/, 'Where we work from'):
  Beijing, Shenzhen, Cluj-Napoca (R&D centre), Hanoi, Da Nang, Bangkok, Chiang Mai, Pasig, Cebu City, Phnom Penh,
  Petaling Jaya, Bandung, Surabaya. City names only (Shenzhen High-Tech Park, Cluj Winners Office). Reliable for presence.
- Nuvei +14 from its own contact page 'Our offices' (nuvei.com/contact), street addresses for 21 offices.

## Borderline for a human
- Sage: Hillsboro OR (page calls it 'Portland', address '8860 NE Von Neumann Drive'); Census matched 'NW Von Neumann Dr',
  so pinned at city centre. Atlanta Census match gave ZIP 30308 vs page 30306 (same street address, kept). Madrid uses
  the current Moraleja address (closing Feb 2027; new Avenida de Manoteras 14 office opens Jan 2027). Paris office is in
  Puteaux and Johannesburg's in Midrand, kept under the city names the page uses. Left out Lawrenceville GA (closing)
  and Suwanee GA (opening June 2027).
- Grab: Philippines/Indonesia/Malaysia pages list many regional cities; only the larger ones taken. Driver centres
  (Singapore Tampines, Yangon Tarmwe) left out. Grab's held Bengaluru office address on its India page: Salarpuria Aura,
  Marathahalli (not written).
- Nuvei: 'Chicago Area' = Hoffman Estates IL, 'Ontario' = St. Catharines ON; Sydney address is Macquarie Park (left out).
- Evolution: hub Malta named without a city; not added.

## Blocked / dead ends (don't repeat)
- api.smartrecruiters.com robots.txt denies us (Entain's board is SmartRecruiters).
- www.revolut.com/careers 403. playtech.com/locations script-loaded. NICE Global Offices is an interactive map (not in
  HTML; /company/global-offices 404). Fanatics, Worldline (jobs.worldline.com), Check Point contact, Zoom about: no
  office lists in HTML. edenred.com/en/careers 404.
- Workday guesses failed (422/401): sage/Sage, grab/Careers, nice/NICE_Careers, amadeus/jobs, worldline/Worldline,
  edenred/Edenred. Don't guess these again.
- evolution.com/about/locations names studio countries/US states only.

## Not reached
Chinese firms' annual-report PDFs (JD, Xiaomi, Meituan, Baidu, Tencent, NetEase, Kuaishou, PDD, Trip.com), Revolut,
Swiggy, Bolt, Rakuten, LY, Kakao, Naver, Flutter, Entain home page, Amadeus, Advantech, Acer, Casio and the rest.
