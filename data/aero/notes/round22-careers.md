# careers_aero, wave 22 (2026-12-19)

Deadline was moved to 11:35 UTC mid-run, so this round is short. No web searches. Every request went through
`tools/t.py` (robots.txt checked first per host, 1.1 s per host). One background crawl (PID 742, `scripts/crawl.py` over
`scripts/batch1.tsv`, 60 `no count` targets) was stopped by PID at the deadline after 16 firms.

## Records
- `careers.jsonl`: 1 line. Teledyne Technologies: its careers page (https://www.teledyne.com/careers) now carries a
  'Find Teledyne Jobs' button to https://flir.wd1.myworkdayjobs.com/flircareers/jobs (Workday tenant `flir`). 844 postings
  (under the 2,000 cap; facets sum to 844), read 2026-12-19. Earlier rounds saw no Workday link (round 12) or a 404 (round 5).
  **Human check:** the board is on the Teledyne FLIR tenant; the page labels it Teledyne's job search and the postings span
  Teledyne units (Huntsville, Rancho Cordova, Goleta, Waterloo, Bromont ...), so it was taken as group-wide. jobs_early left null.
- `review.jsonl`: 0 lines (no new offices proposed; primes take offices from their own pages).
- `rejected.tsv`: 9 firms, reasons inside.

## Dead ends seen this round (don't repeat)
- Lockheed Martin: only lockheedmartin.eightfold.ai (robots bars); lockheedmartinjobs.com/search-jobs redirects to a 404.
- General Dynamics: gd.com/careers/job-search -> gd.com/careers/search/ (Next.js, client-side search index named
  `searchCareersIndex`); its backing index host was not identified in time. Worth one more look next round.
- Textron: careers.textron.com links textron.taleo.net/careersection/textron; Taleo robots and REST not checked in time.

## Crawl of careers pages (depth 1), markers found
- Rheinmetall (https://www.rheinmetall.com/de/karriere/aktuelle-stellenangebote): ATS markers recruitmentplatform, scout
- ST Engineering (https://www.stengg.com/en/careers/): ATS markers apply., jobs2web, successfactors
- Fincantieri (https://www.fincantieri.com/en/people/work-with-us/open-positions): ATS markers recruitmentplatform
- Elbit Systems (https://elbitsystemscareer.com/): ATS markers none
- Teledyne Technologies (https://www.teledyne.com/careers): ATS markers myworkdayjobs
- Naval Group (https://www.naval-group.com/en/join-us): ATS markers none
- Turkish Aerospace (https://kariyer.tusas.com/): ATS markers kariyer.net
- General Atomics (https://sjobs.brassring.com/TGNewUI/Search/Home/Home?partnerid=25539&siteid=5313): ATS markers apply., applynow, applytojob, brassring, eploy, hotjob
- Aselsan (https://www.aselsan.com/en/career): ATS markers none
- DJI (https://we.dji.com/index_en.html?site=brandsite&from=nav): ATS markers none
- CSG (https://csg.com/en/career): ATS markers pracuj
- EchoStar (https://www.echostar.com/careers): ATS markers apply., icims
- Hanwha Aerospace (https://www.hanwhaaerospace.com/kor/careers/talent.do): ATS markers none
- Viasat (https://careers.viasat.com/): ATS markers none
- Baykar (https://kariyer.baykartech.com/tr/): ATS markers none
- Navantia (https://www.navantia.es/en/careers/): ATS markers none

## Not reached
Everything else in `targets.tsv` (about 290 firms), including the no-line Chinese state groups (robots or .cn rules in
earlier rounds), BAE/Safran/Melrose (403 in earlier rounds) and Northrop (robots bars).
