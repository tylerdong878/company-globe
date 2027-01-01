# careers_aero17, wave 51 (2026-12-27)

Started 12:18 UTC (22 minutes to the 12:40 deadline). Fetcher: tools/t.py directly (barred_hosts.txt check, no
automatic redirects, RFC 9309 robots). Scripts in work/. No web searches, no sub-agents, no background processes.
One Wikipedia request (Baltimore, for city-centre coordinates). No geocoder calls (no street addresses on the boards).

## Log
- Eve Air Mobility: one retry of https://eveairmobility.izirh.io/ as TASK asked: still the IZIRH maintenance page. Rejected.
- targets.tsv: after removing firms in prior-rejected and prior-output files, only 9 untouched rows were left. AeroEdge
  and Nippi are on the never-contact list (rejected, not contacted). The other 7 were all read:
  - AnySignal (new line): Ashby 'anysignal' (slug from the BOARD variable in its careers page script). 35 postings, all
    Los Angeles on-site, all name the firm. One (Forward Deployed Engineer, published 2025-10-28) is over a year old and
    left out, giving 34. Los Angeles is the HQ we already list.
  - AEVEX (new line): Greenhouse 'aevexaerospace', linked from aevex.com/careers. 42 postings, 1 intern. review adds
    Baltimore (13 roles; several say "onsite position at our Baltimore, MD location") and Tampa (7, on-site
    manufacturing and planning roles) at city precision.
  - Powerus (new line): its own server-rendered careers page, 'Open roles 79' (Rock Hill 71, Charlotte 4, New York 1,
    'United States' 3). review adds Charlotte (4 roles; the page header lists Charlotte, NC as a location).
  - Hoffmann Propeller (new line): 6 roles, all Rosenheim, on its own /en/jobs page.
  - Marine Alutech (new line): 3 roles on its Finnish /rekry/ page (linked from /careers/); no locations.
  - Lyntris (new line, no count): https://lyntris.jobboardhq.com (linked 'Apply Now'). Page 1 of 4 (20 rows) is
    server-rendered; pages 2-4 need an ASP.NET postback, which t.py cannot send (JSON POST only). The total is 61-80,
    not exact, so jobs_total is null.
  - Applied Aerospace & Defense (new line, no count): Join Us links an AppOne search for PCX Aerostructures (6 sites)
    and a page for Billerica and Cincinnati. Huntsville (HQ), Stockton and White Salmon have no board. Partial, so no count.
- KAI: koreaaero.recruiter.co.kr is a Next.js page that loads its notice list by script. Rejected again.

## Sources and reliability
- Live and reliable: AnySignal's Ashby posting API (published dates up to 2026-12-23) and AEVEX's Greenhouse API
  (updated 2026-11-30 to 2026-12-16). Every posting on both names the firm.
- The firms' own server-rendered pages (Powerus, Hoffmann, Marine Alutech) have no posting dates. Treat their
  counts as current listings.
- Coordinates: Tampa and Charlotte from ../known_pins.tsv; Baltimore from its English Wikipedia page (39.28944, -76.61528).

## Refused or blocked
- None met. No 403, 429, bot-check or robots denials this wave.

## Human checks
- AEVEX: Washington DC (6), McLean (4) and Herndon (2) roles are analyst, SIGINT and client-facing roles that may sit at
  customer sites, so I added no offices there. One posting is at Cannon AFB (a base): left out of jobs_by_city and never
  pinned. Baltimore includes one 'Baltimore; Remote' posting (14 in all). The Tampa office may be AEVEX's Global Solutions
  site. I did not confirm a street address.
- AnySignal: 'Associate Embedded Software Engineer' was not counted as early-career.
- Powerus: role links go to LinkedIn job pages, which I did not open. The 79 is the firm's own page count.
- Lyntris: the board mixes Lyntris and Vitesse postings (Vitesse appears to be a Lyntris unit; it is the firm's own
  linked board). A human could read pages 2-4 for the exact total.

## Not reached
- Elbit: one look at https://elbitsystemscareer.com/ (App Router page, no __NEXT_DATA__ or API host in the HTML); rejected again.
- Hanwha's recruiter sites, Magellan Europe page 2 (postback), Creotech's multi-city postings,
  ELT (blocked host): not tried for lack of time. Senior plc was skipped as TASK said (smartrecruiters.com refused us).
- Every other targets.tsv row was a dead end in an earlier wave (see prior-rejected files). I did not retry them.
