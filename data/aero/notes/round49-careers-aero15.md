# careers_aero15, wave 49 (2026-12-26)

Started 10:59 UTC. Fetcher: work/f.py, a copy of wave 46's no-auto-redirect wrapper around tools/t.py. It checks every redirect hop against the refusal memory, the BRIEF bar list (wave 47-48 bars added) and robots.txt. The near-empty-200 refusal rule applies to HTML only, not JSON. No web searches, no sub-agents, no geocoders. Wikipedia was used only for city-centre pins (6 pages, 3 s or more apart).

## Log (appended as I went)
- Kela Technologies: 60 roles from its Comeet board (linked from kela.io/careers). By city: Tel Aviv 28, Washington 13, Los Angeles 12, Abu Dhabi 4, Gan HaShomron 1. jobs_early 1. All four cities are already listed offices.
- Quantum Space: 52 roles from the Greenhouse board quantumspacellc, which the homepage links (53 postings minus a general-interest application). Multi-site postings count in each city they name. All cities are known.
- Elroy Air: 7 roles from its Lever board, all in Byron, CA (2 on-site, 5 hybrid). review adds Byron (Wikipedia pin).
- Maris-Tech: 2 roles from its own 'Join us' page. The page gives no locations.
- Quantum Systems: 214 roles from the Recruitee feed career.quantum-systems.com/api/offers/ (216 offers minus a working-student pool and an unsolicited-application entry). review adds 9 offices: Tallinn, Brasov, Göppingen, Landshut, Weßling, Munich, Rostock, Bucharest and London. Kyiv (24 roles) is held for a human.
- Irving Shipbuilding: 53 roles from the J.D. Irving Oracle Recruiting site (CX_5003), filtered by its own Organizations facet to 'Irving Shipbuilding'. The firm's careers page links to that view. Halifax 36, Dartmouth 17.
- Volant Aerotech: 9 roles from its own join page: Shanghai 7, Zigong 2. Both are already listed offices.
- Arianespace: 0 (its Teamtailor site reads 'Aucune offre pour le moment').
- EagleNXT: 0 (the JazzHR iframe on its careers page reads 'There are no open positions at this time.').
- Optics11: 23 roles, all in Amsterdam, from the Recruitee feed optics11.recruitee.com/api/offers/. Every offer has company_name 'Optics11'. Its careers page loads a Recruitee widget for company 82626.
- Parrot: 2 roles (parrot.com/en/jobs redirects to parrot.recruitee.com; the public API is disabled, so the count is from the page's own app data).
- Wingtra: 8 roles from Lever wingtra-2, named in its careers page script. Zurich 7, remote 1.
- Robin Radar Systems: 22 roles from Ashby robin-radar, which its careers site uses. Delft 19, Dulles 3 (all hybrid). review adds Dulles (Wikipedia pin).
- Elsight: 5 roles, server-rendered on its careers page by the Comeet WP plugin. Ramat Gan 4, 'Other' 1.
- Rejected this wave: Mbryonics, Nilesat, Radionor, SatVu, Norsk Titanium, Embention (partial/barred), Mercury Systems and Albany (ADP needs a session token), Fincantieri (Lumesse robots), Evektor-Aerotechnik (same-name trap), York (Paycor), SpinLaunch (404), Lanteris (no answer), Aircraft Industries, Elbit, Van's (404), Stellant (iCIMS robots no answer).
- Also rejected: Senior plc (SmartRecruiters page shows only the first locations and roles; partial), Amazon Leo (no unit facet on amazon.jobs), PLD Space (403), Rheinmetall (Nuxt, script-loaded search).

## Sources and reliability
- Job-board feeds are reliable live counts as of 2026-12-26: Greenhouse (Quantum Space), Lever (Elroy Air, Wingtra), Ashby posting API (Robin Radar), Recruitee offers feeds (Quantum Systems, Optics11), Comeet (Kela; Elsight through its WP plugin), Oracle Recruiting requisitions (Irving Shipbuilding), JazzHR (EagleNXT) and Teamtailor (Arianespace).
- Firms' own server-rendered pages (Maris-Tech, Volant, Parrot's Recruitee app data) give no posting dates. Treat their counts as current listings, not dated openings.
- City-centre pins: Tallinn, Munich, Bucharest and London come from ../known_pins.tsv. Byron CA, Brașov, Göppingen, Landshut, Weßling, Rostock and Dulles VA come from the English Wikipedia infobox coordinates (7 requests, 3 s or more apart, no 429s).

## Refused or blocked (met this wave)
- www.pldspace.com: HTTP 403 on /en/careers, recorded in work/refused.json; no further requests.
- emea3.recruitmentplatform.com (Fincantieri's Lumesse list): robots.txt disallows our agent.
- careers-stellantsystems.icims.com and www.lanteris.com: no answer (status 0).
- Barred-list stops, all caught before any request: www.yorkspacesystems.com/careers redirected to recruitingbypaycor.com (barred); apply.workable.com (SatVu); finn.no (Radionor, Norsk Titanium); embention.net (Embention); www.dorbit.space (in the bar list from an earlier no-answer).
- ADP MyJobs (Mercury, Albany): no refusal, but requisitions need a session token, which the token rule forbids.
- No 429 or bot-check pages. No background processes were started.

## Human checks
- Quantum Systems: Kyiv has 24 on-site roles. I did not add a Kyiv office (defence production in Ukraine); a human should decide. Its 'QFI Gilching' (Quantum Frontline Industries) roles are counted under Gilching. Rostock is added on 1 on-site and 2 hybrid roles.
- Robin Radar: Dulles is added on 3 hybrid roles (no strictly on-site ones). Drop it if hybrid should not count toward the 2-on-site rule.
- Elroy Air: all 7 roles are in Byron, CA, and none in South San Francisco (our HQ). Its HQ may have moved; I did not change it.
- Irving Shipbuilding: the count is the J.D. Irving group board filtered by its own 'Irving Shipbuilding' organization facet, reached through the firm's own 'Apply Now' link; it is not the parent's whole board. I did not add Dartmouth (17 roles) as an office, because it may be a yard site. jobs_early 10 counts 2 student work terms and 8 Engineer-in-Training roles.
- Kela: the 4 'UAE' roles are shown as Abu Dhabi, the city the firm's careers page gives for them. Comeet gives only the country.
- Quantum Space: postings that name several sites count in each city, so jobs_by_city sums to more than jobs_total.
- Parrot: only 2 offers in its Recruitee app data, one with the bare title '(H/F)'. This looks low for a 542-person firm; a human may want to recheck it.
- Volant: 9 roles with no dates. They may be a standing list.

## Not reached
- Denel and FNSS careers pages (prepared, not fetched at wrap-up). Scanway's kariera page lists role-like sections; I could not tell its structure in time.
- Senior plc's full SmartRecruiters paging; Heart Aerospace, Eve, Merlin, Smack, Digantara and Unimech (no board markers in their pages); Elbit's other Next.js chunks; Rheinmetall's Nuxt job API.
- Chinese state groups (AVIC, Norinco, CSSC, CASIC, AECC, CETC) and the remaining Korean and Japanese group-recruit targets.
- Carry-overs: Magellan Europe page 2, Creotech multi-city postings, ELT per-city counts (blocked host), Eldis Pardubice.
- Wrap-up was called at about 11:26 UTC. No web requests were sent after that.
