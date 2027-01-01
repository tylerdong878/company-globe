# aero_cov24 (wave 39) notes

Run 13:02-13:16 UTC. All pages through tools/t.py (robots-aware), read 2026-12-22. Scripts in work/ (mg.py, lib.py, wkl.py copied
from wave 38 with paths changed; new: br.py = Norwegian business register (data.brreg.no enhetsregisteret API, name search,
prints antallAnsatte = registered employees, founding date, address); geo2.py/geo3.py = US Census and France IGN geocoding).
Web searches used: 1 of 2. Wikipedia: 5 requests (Tau, Cleveland, Plattsburgh, Hønefoss, Mandal), no 429s. dl/ holds only the
robots cache; nothing else downloaded.

## New source worth reusing: Norway's business register (data.brreg.no)
`https://data.brreg.no/enhetsregisteret/api/enheter?navn=<name>` (URL-encode the name; an unencoded ø gave HTTP 400) returns JSON
with `antallAnsatte` (registered employees, with its registration date), `stiftelsesdato`, business address, NACE code and
`erIKonsern`. A company register counts for the 50-employee bar. The figure is the Norwegian legal entity only, so for groups
with foreign subsidiaries (Comrod, KSAT) I left `employees` null and used the figure only for notability.

## Records (raw.jsonl, 5) and sources
- Comrod (Tau, NO): company-history page (established in Norway 1948; group with Comrod AS, Comrod France SAS, Comrod Sweden AB
  (ex-WIBE masts), Comrod Inc.; "2025 Bridgepoint announced as new majority owner"); contact page addresses; brreg COMROD AS 233
  employees (2026-12-15). Offices: Tau HQ (city pin en.wikipedia Tau, Norway), Saint-Amand-les-Eaux (IGN housenumber match),
  Linköping (Comrod Mission Systems AB, city pin known_pins), Westlake OH (Census match).
- Eldis Pardubice (Pardubice, CZ): eldis.cz home: established July 1991, "> 350 employees" (floor: employees null, clears the bar),
  >100 radar installations in >30 countries; contacts: Dělnická 469, Pardubičky; CSG member (parent CSG, held). City pin known_pins.
  Written per this wave's TASK rule that an owned distinct brand goes in with its parent (wave 38 had rejected it).
- Kongsberg Satellite Services (KSAT, Tromsø, NO): ksat.no about-us ("More than 600" employees, floor -> null; owned 50/50 by
  Space Norway and Kongsberg Defence & Aerospace; KSAT established 2002); contact page offices Tromsø HQ, Oslo, Solna (Stockholm),
  Denver (Census match), Tokyo; brreg 585 employees. Ground stations (SvalSat, TrollSat, the Longyearbyen office at SvalSat) NOT
  pinned: offices only.
- Norsk Titanium (Oslo, NO): company page (founded 2007 by Alf Bjørseth and Petter Gjørvad; RPD process), contact page (Hønefoss
  Eggemoen Technology Center, Plattsburgh Production Center), investor page (Euronext Growth Oslo, ticker NTI, since 18 May 2021);
  brreg 53 employees (2026-06-13; null in record since US staff are outside it). Plattsburgh: no Census match for 123 Industrial
  Blvd (all three benchmarks) -> city pin. The Plattsburgh Defense & Qualification Center (44 Martina Circle) was not pinned.
- Radionor Communications (Trondheim, NO): radionor.no (military tactical broadband radios, BLACKBEAM and I-BEAM data links),
  contact (Travbanevegen 2, 7061 Trondheim); brreg 90 employees (2026-12-15, single entity, so used), registered 2000-06-12
  (founded 2000 from the register). City pin known_pins.

## For a human to check
- Categories: Comrod and Radionor as propulsion_systems (components/radios sold to others, as wave 38's Elsight); Eldis as
  defense_prime (radar maker, CSG member) - could be propulsion_systems. KSAT as spacecraft (ground segment).
- Comrod parent "Bridgepoint": the firm's history line says Bridgepoint was "announced as new majority owner" in 2025.
- KSAT parent left null (50/50 joint venture of Space Norway and Kongsberg Defence & Aerospace, a Kongsberg Gruppen unit; held).
- Comrod founded 1948 (Norway); the same page says the company was first incorporated in France in 1946.
- Maritime Robotics (153 employees, uncrewed surface vessels, partly defence) rejected as out of scope: a human may prefer to add it.

## Rejected (rejected.tsv) - the useful ones
- STM: the one web search found only Revelio Labs model estimates (LinkedIn-derived) and job-board guesses; still no stated
  dated headcount.
- Vestdavit: vestdavit.com redirects to Fairbanks Morse Defense (absorbed). Fairbanks Morse Defense itself: no headcount on its
  about/locations pages (not added; candidate if a stated headcount turns up).
- Umoe Mandal: brreg 182 employees, military shipbuilder (in scope like other shipyards), but umoemandal.com robots.txt bars us.
- Robots-barred: granta-autonomy.co.uk, novaer.com.br, umoemandal.com. Refusal: apogeo.space (HTTP 202 empty body).
- No stated headcount/funding: Spin.Works (est. 2006), Desaer (founded 2017, ATL-100 not flown), Flight Design, EID (founded 1983,
  Cohort main shareholder), Zero 2 Infinity, Aistech (EUR 8.5m of a planned EUR 30m Series B), Innova Space (JS shell).
- Out of scope: Critical Software (software services, 9 industries), Meopta (optics), Arktis (radiation detectors),
  Norsk Elektro Optikk, Mjøs Metallvarefabrikk. Below the bar per brreg: Griff Aviation (30), Elfly (26), Aviant (25), Oshaug (47).

## Not reached
- Delta V Space (no domain found), Angel Wings, Intra Defense Technologies (domain unknown), Sky Eye Systems (OMA subsidiary),
  CIAC headcount (ciac.gov.co home has none), Wingtra founding year/founders, OMA's Cascina site.
- More brreg screening of Norwegian defense suppliers (Chemring Nobel is a held Chemring unit; Vinghøg and Eidsvoll Electronics
  gave no register hit by name).
- EID headcount: grepped Cohort plc Annual Report and Accounts 2026 (cohortplc.com PDF, deleted after grep) for EID with
  employees/people/staff/headcount: no per-subsidiary headcount found.
