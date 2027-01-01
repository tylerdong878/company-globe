# careers_aero5, wave 33 (2026-12-20)

Started 09:25 UTC, paused at the usage limit, resumed 13:12 UTC (deadline 13:36). All fetches through tools/t.py (robots checked per host). Scripts in work/; raw downloads deleted after parsing. No web searches used.

## Records
- `careers.jsonl`: 13 lines (each repeats the firm's existing fields from careers_current.jsonl and appends to its evidence).
  - **Bombardier**: 1,044 postings counted from https://jobs.bombardier.com/sitemap.xml (its own SuccessFactors site; /services/ search API is barred by robots.txt). jobs_early 88 (intern/stagiaire/new-grad titles). jobs_by_city from the city at the start of each job URL: Dorval 522, Saint-Laurent 225, Wichita 76, Colón 44, Mississauga 31, Windsor Locks 28, Red Oak 25, Westerham 15, Pointe-Claire 14, Tucson 10, Paris 10, Dallas 9. **Human check:** French and English versions of a Québec posting have separate IDs, so the count may include some pairs.
  - **Skyroot Aerospace**: Zoho Recruit board skyroot.zohorecruit.in (linked from its careers page), 49 published postings, all Hyderabad.
  - **Spacebel**: 14 offers on its own career site (3 list pages); Hoeilaart 6, Liège 5, Labège 3, Brussels 1, Toulouse 1; jobs_early 1.
  - **Arianespace**: Teamtailor board talent.arianespace.com (linked from its careers page): no postings in the list and an empty RSS feed, so jobs_total 0. **Human check:** confirm 0 rather than a list loaded by script.
  - **Baykar**: own careers site states "148 TOPLAM AÇIK POZİSYON"; internships on a separate tab not counted; no city breakdown.
  - **Space Forge**: Workable account 456510 (embedded on its careers page), widget API: 14 postings, all Cardiff.
  - **NanoAvionics**: department list on its careers page sums to 25 positions; the open application is left out, so 24.
  - **UVision Air**: 14 Comeet position links rendered in its careers page, minus the general "Apply Here" entry = 13. The Comeet token in the page was not used.
  - **SWISSto12**: 5 roles listed on its careers page, all Lausanne (4 via HiBob, 1 via a LinkedIn posting link, not fetched).
  - **Gilmour Space Technologies**: 10 distinct myrecruitmentplus job IDs linked from its careers page.
  - **CPI Aerostructures**: 7 job-opening pages linked from its own careers page.
  - **Aura Aero**: its offers page reads "23 résultat(s)" (12 cards shown per page, so no city breakdown).
  - **Piper Aircraft**: iRecruit list (OrgID I20200305, linked from its careers page) reads "All Openings (96)"; jobs_early 6 = Internship (5) + Manufacturing - Entry Level (1).
- `review.jsonl`: 0 records (check.py: 0 issues). Not reached: Bombardier offices from the sitemap cities (Red Oak TX, Windsor Locks CT, Westerham UK, Colón MX, Opa-locka FL, Fort Wayne IN, Tucson AZ, Abu Dhabi, Singapore): compare with our office list before adding.
- `rejected.tsv`: 26 firms with reasons.

## Sources and reliability
- Own-site counts (Baykar, NanoAvionics, Spacebel, CPI, Aura Aero, SWISSto12) are what the page states on 2026-12-20.
- Board APIs (Workable widget, Zoho embedded list, SuccessFactors sitemap) are live snapshots.
- Dead ends (robots): Paycom (paycomonline.net), CIPHR iRecruit (mbapeople), Paycor, UltiPro search endpoint, northropgrumman.com/careers, Bombardier /services/. Panasonic's careers.na.panasonic.com robots.txt gave no answer (stay away).

## Not reached
- Latitude: 10 job cards but 11 apply.hollo.io links on https://www.latitude.eu/jobs/ (left for a human; 2 intern titles seen; all listed cities Reims except one at Vatry, a test site).
- Kinéis (paginated post list), Skyrora, Satlantis, PLD Space, Dhruva Space, and the rest of targets.tsv from Nara Space onward (KT SAT, Quickstep, Kacific, Liebherr-Aerospace, Subaru, Kinéis, MD Helicopters ...), plus the big Asian state groups (AVIC, CETC, CASIC, CSSC) and HAL, Aselsan, Hanwha.
