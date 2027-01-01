# careers_aero11, wave 41 (2026-12-24)

I started at 16:01 UTC. At about 16:07 the coordinator told me to wrap up because the usage budget was nearly spent. I sent no web requests after that and stopped my one background scan (task bjp2l8px3) by its task ID.

Every fetch went through work/f.py, a copy of wave 40's helper. It wraps tools/t.py, which obeys robots.txt, and it checks a per-host refusal memory (work/refused.json) before every request. I used no web searches, no sub-agents and no geocoders. I made three English Wikipedia requests, 3.2 s apart, and got no 429. I deleted the raw downloads in dl/raw after parsing them.

## Outcome
- **careers.jsonl: 1 line**
  - **Israel Shipyards: 7 roles, jobs_early 0.** The English /career/ page links "Explore Positions in Israel" to the Hebrew page https://www.israel-shipyards.com/he/קריירה/. That page is rendered on the server and lists 7 roles. Each role has a "מידע נוסף" (more information) entry and an apply button. The postings name no city, so jobs_by_city is null. The existing fields are repeated, and the old evidence follows " | earlier: ".
- **review.jsonl: 1 record (Cohort plc, 3 offices added).** `check.py` reports 0 issues.
  - St Neots: from MASS postings, 3 on-site and 2 hybrid.
  - Lincoln: from MASS postings, 2 on-site.
  - Barnstaple: from SEA postings, 5 single-site.
  - The pins are city centres from the English Wikipedia pages for Lincoln, England, St Neots and Barnstaple.
  - We already list Cohort at Theale, Kiel and Bristol.
- **rejected.tsv: 1 row (Cohort plc, no group-wide count).**
  - Cohort's HQ vacancies page says it has no open roles.
  - Subsidiary counts I could read: MASS 35, SEA 21, EID 6 Teamtailor postings (the page also has LinkedIn links), MCL none listed (it asks for CVs by email).
  - Chess Dynamics and EM Solutions could not be read (see Refused below), so I could not make a complete sum.

## Sources and reliability
- **MASS and SEA:** both use Eploy boards (careers.mass.co.uk and careers.sea.co.uk), linked from the subsidiaries' own careers pages, which cohortplc.com/careers links to. Each board states its total ("35 Vacancies" and "21 Vacancies"). Later pages load only through an ASP.NET postback, so I read page 1 of each (12 rows each). The office evidence comes from page 1 only. Reliable.
- **Israel Shipyards' Hebrew page:** the 7 apply buttons match the 7 "more information" blocks. Reliable.

## Human checks
- **Corsham was left out on purpose.** MASS has 5 on-site postings in Corsham, and at least one needs Developed Vetting. They may be at MOD Corsham, which is a sensitive government site. Someone should decide whether a Corsham city pin for Cohort/MASS is acceptable.
- **Beckington was not added.** SEA's postings there all say "Any site (Barnstaple, Bristol, or Beckington)", and none names Beckington alone.
- **Barnstaple on-site status:** one of the five Barnstaple rows (Electrical/Mechanical Inspector) shows "Hybrid" in a later field. Even without it, Barnstaple has four on-site postings, which clears the 2-posting bar.
- **Possible false refusal:** my bot-check regex marked aeroedge-recruit.com (AeroEdge's recruiting site, HTTP 200) as refused. Like the Llay case in wave 40, this may be a false positive. I followed the "when unsure, treat as refusal" rule and sent it nothing more.

## Refused or blocked (never contact again this wave)
- **www.chess-dynamics.com:** robots.txt bars /careers (ROBOTS_DENY).
- **www.emsolutions.com.au:** answered /about/careers/ with HTTP 202 and a 185-byte body (challenge-like), so I treated it as a refusal.
- **aeroedge-recruit.com:** flagged by the bot-check test (see Human checks).
- I contacted none of the hosts listed in BRIEF.md.

## Partial scan, not turned into records (data seen, unverified)
- **PZL Mielec:** https://pzlmielec.pl/kariera/oferty-pracy (HTTP 200) carries an eRecruiter marker (system.erecruiter.pl) and 14 job-like links. I did not count them.
- **Radionor:** https://radionor.no/about-us/career/ (HTTP 200) has 1 job-like link.
- **KP Labs:** https://www.kplabs.space/career (HTTP 200) has 5 job-like links.
- **Comrod:** https://www.comrod.com/about/careers/ (HTTP 200) has 3 job-like links.
- **Eldis Pardubice:** https://www.eldis.cz/en/career (HTTP 200) has no job links in its HTML.

## Not reached
- **Scan stopped at wrap-up:** Embention, Kongsberg Satellite Services and Norsk Titanium were never scanned. PZL Mielec, Radionor, KP Labs and Comrod were scanned (see above) but not counted.
- **Cohort subsidiaries:** MASS and SEA later pages (postback paging), so jobs_by_city is incomplete; ELAC SONAR's /career/alle-stellen list was not fetched; EID's per-posting cities were not read.
- **Carried over from earlier waves:**
  - Magellan's Europe page 2 (one role, behind a script postback).
  - Creotech's multi-city postings.
  - Heckler & Koch per-city counts (39 karriere.heckler-koch.com/jobposting pages).
  - ELT per-city counts. Its role pages are on career5.successfactors.eu, which is on our block list, so they cannot be read.
- **The rest of targets.tsv:**
  - Every other no-line firm was rejected by an earlier wave (see prior-rejected-*).
  - The ~148 firms with a link but no count were not touched.
