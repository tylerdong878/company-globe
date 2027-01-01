# careers_aero14, wave 46 (2026-12-26)

Started 09:23 UTC. Fetcher: work/f.py (copy of wave 45's no-auto-redirect wrapper around tools/t.py; every hop checked against refusal memory, the BRIEF bar list and robots.txt; wave-46 bars added; a near-empty HTTP 200 body is marked as a refusal). No web searches, no sub-agents, no Wikipedia, no geocoders.

## Log
- Wisk Aero: written with jobs_total 0 per TASK (three earlier reads of 0 on the firm-linked Workday board); not refetched.
- Milkor: 34 roles from its own careers page (https://milkor.com/careers/): Centurion/Pretoria 11, Cape Town 23 (under 'Milkor Integrated Systems'); jobs_early 3. review adds a Cape Town office (city pin from known_pins.tsv).
- Jamco: 4 (3 mid-career roles at Tachikawa + 1 new-graduate 総合職 opening for March 2027 graduates); jobs_early 1.
- Aernnova: 12 roles from its own server-rendered careers list (the 'Banco de Talentos (PCD)' talent-pool entry excluded); jobs_early 3. review adds Madrid (2 roles).
- Rejected: Avibras (email only), ASMAR (CV form only), TEI (kariyer.tei.com.tr robots.txt gave no answer), SKY Perfect JSAT (script-built portal), GMV (Cornerstone, needs an embedded token), Naval Group (JS challenge page, a refusal), Elbit (script-built page), Mercury and Albany (ADP MyJobs, not read before wrap-up).

## Sources and reliability
- Milkor, Aernnova and Jamco's own careers pages are server-rendered and list each role with a location: reliable.
- Wisk Aero: no fetch this wave; written as 0 on the TASK's instruction, based on three earlier reads.

## Refused or blocked (met this wave)
- www.naval-group.com: HTTP 200 obfuscated JS challenge (bot check). Recorded in work/refused.json; no further requests.
- kariyer.tei.com.tr: robots.txt gave no answer (status 0), so it was not contacted further.
- No 403/429/430/202 answers. Redirects followed (each hop checked): www.tei.com.tr/tr/kariyer -> /kariyer -> kariyer.tei.com.tr (stopped at robots).

## Human checks
- Milkor: the 'Centurion / Pretoria' heading is shown as Centurion (HQ city). jobs_early 3 counts only roles the page aims mainly at graduates. Cape Town office comes from the 'Milkor Integrated Systems' heading (recruitment@mis.milkor.com). Milkor makes weapons among other things (its page lists an 'R&D Engineer (Weapons)' role), but it is not a firearms or munitions-only maker, and the TASK named it as a lead.
- Jamco: the new-graduate opening (for March 2027 graduates) is counted as 1 role. Drop it if new-graduate programme pages should not count.
- Aernnova: several listed roles are dated 2025 but are still on the page. Ourense has 2 production-operator postings and we have no Ourense office. It was not added because known_pins.tsv has no Ourense pin and there was no time to read the city's Wikipedia page. Getafe has 1 posting, which is too few for an office.
- Wisk Aero: written as 0 on instruction; not re-read this wave.

## Not reached
- Mercury Systems and Albany Engineered Composites: ADP MyJobs boards. myjobs.adp.com/robots.txt serves the app's HTML (so no rules). The board is script-built and needs ADP's public staffing API, which was not tried.
- Elbit (its Next.js API was not explored), GMV (Cornerstone), Naval Group (refuses us).
- The remaining targets.tsv rows (Chinese state groups and others), plus the carry-overs from earlier waves: Magellan Europe page 2, Creotech, ELT, Eldis Pardubice, AeroEdge (barred) and Nippi (barred).
- Wrap-up was called at about 09:30 UTC. No web requests were sent after that, and no background processes were started.
