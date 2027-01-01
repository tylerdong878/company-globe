# aero_cov33 (wave 49) notes

Run from 10:59 UTC (by `date -u`). Every request went through work/lib.py (wave 48's wrapper, path changed): robots.txt via t.robots
before each host, curl without -L, each redirect hop checked against the barred list and the domain-level refusal memory
(work/refused.json). No background processes. Web searches used: 1 of 2 (Covenant's website).

## Progress log (appended as I go)
- 11:03 Norwegian legal-name screen on brreg (data.brreg.no): EIDEL AS = Eidsvoll Electronics (61 employees registered 2026-12-15,
  single entity, not in a group) -> written as "Eidel". Vinghøg (VINGHØG / VINGHOG / VINGH) and Nordic Air Defence: no entity -> rejected.
- 11:05 defenserounds.com rows with USD 20-50M rounds (wave 47's dr_rows.jsonl, work/flt2.py): 4 new names (Beacon Photonics,
  Rangeview, Oraqon Labs, North Vector Dynamics), none with a stated USD 50M+ total or 50+ staff -> rejected.
- 11:06 Covenant: web search found no own site; covenant.industries = near-empty page (refusal), covenantindustries.com -> covenant.com
  (robots bars us), businesswire.com (no robots answer). Still not written.
- 11:07 Wingtra founding year: Zefix REST is robots-disallowed; de.wikipedia has no Wingtra page; wingtra.com/company/ states no year. Open.
- 11:08 New bulk lead source: Tectonic Defense WordPress REST (www.tectonicdefense.com/wp-json/wp/v2/posts, robots-allowed): 500 post
  titles Feb-Dec 2026 in work/tc_rows.jsonl. Screened funding titles against known_*.tsv and prior rejected (work/scr.py).
- 11:10 Written: Terra Industries (Abuja), Poseidon Aerospace (San Francisco). Rejected: Isembard (robots bar), Valarian (scope),
  Greenjets (below bar).
- 11:12 Written: Vatn Systems (Bristol RI; total USD 76.5M stated on vatn.com; Tiverton RI testing facility NOT pinned). Rejected: Govini (scope).
- 11:13 Payload Space WordPress REST (payloadspace.com/wp-json/wp/v2/posts?search=..., robots-allowed): ~900 titles in work/pl_rows.jsonl;
  every space firm with a USD 40M+ round since 2025 is already held except Cailabs and Sophia Space (both rejected, see rejected.tsv).
- 11:13 review.jsonl: Quantum Space Hawthorne site set to its street address (investor site; Census street match).
- 11:15 brreg NACE screen (naeringskode filter + fraAntallAnsatte=40; the register now uses SN2025 codes: 30.310 civil and 30.320
  military aircraft/spacecraft, 26.510 instruments). New: ROBOT AVIATION AS (55 employees, 2026-12-14) -> written as Robot Aviation.
  The SN2025 codes are still sparsely assigned (one firm each in 30.310/30.320), so this screen is far from complete.
- 11:20 Wikipedia category screen (Category:Unmanned_aerial_vehicle_manufacturers, 53 members; Category:Defence_companies_of_Norway, 6):
  my wrapper flagged the second (short) page as a bot check, so I sent Wikipedia nothing more. The page had its normal content (6 names
  parsed), so this is very likely a false positive of the "<400 words + 'captcha' in a script" heuristic; no 429 was seen.
  Unheld names checked on their own sites: Windracers, WhiteFox Defense (no headcount/funding stated), Swift Engineering (HTTP 202
  refusal), Simrad Optronics (now Rheinmetall Nordic) -> all rejected.

## Records
- raw.jsonl: 5 (Eidel, Terra Industries, Poseidon Aerospace, Vatn Systems, Robot Aviation). check_raw_aero.py: 0 issues.
- review.jsonl: 1 (Quantum Space: Hawthorne set_coords to 12605 S Van Ness Ave). check.py: 0 issues.
- rejected.tsv: 17 rows.

## Sources and reliability
- data.brreg.no (Norway's business register API, high): registered employees with dates. EIDEL AS 61 (2026-12-15), ROBOT AVIATION AS 55
  (2026-12-14); both single entities not in a group (erIKonsern false), so the figures are used as employees.
- eidel.no (high): JSON-LD foundingDate 1966 and founder Erik Olsson; about page ("fully owned by Molver AS since 2023"); contact page
  (HQ Smed Hagens veg 11, Eidsvoll; office Sørumsgata 5, Lillestrøm). Norway has no allowed official geocoder, so both are city pins
  (en Wikipedia Eidsvoll and Lillestrøm coordinates).
- terraindustries.co (high): JSON-LD (foundingDate 2024; locations Abuja, Accra, London; alternate name TerraHaptix) and careers page
  ("headquartered in Abuja, Nigeria, with an international office in London. Our second factory, in Accra, Ghana"). Founders and the
  USD 52M seed close from tectonicdefense.com (2026-08-17 and 2026-04-20 articles).
- poseidonaero.com (high for facts, medium for HQ): own releases of 2026-09-08 (USD 60M Series A, dateline SAN FRANCISCO) and 2025-11-05
  ("Founded in 2024 by David Zagaynov and Parker Tenney", dateline San Francisco). Tectonic (2026-09-09) says total funding "over $70M"
  (a floor, so funding_usd_bn left null).
- vatn.com (high): home ("$76.5M Raised from defense-focused investors"), about (founded 2023; founding team Nelson Mills, Freddie Mills,
  Geoff Manchester, Dan Hendrix), contact (HQ Bristol, RI; testing facility Tiverton, RI, not pinned as a test site).
- robotaviation.com (high): about ("Founded in 2008", base at Eggemoen Aviation & Technology Park near Hønefoss), contact
  (Flyplassveien 22, 3514 Hønefoss), capabilities (SkyRobot family, SkyView ground station). The register entity dates from 2020-09-03.
- investors.quantumspace.us (the firm's Q4 investor site, high) and the US Census geocoder (street match) for the Quantum Space review.
- Lead lists: defenserounds.com deal pages (wave 47's rows), tectonicdefense.com and payloadspace.com WordPress REST title lists (both
  robots-allowed; titles only used as leads, facts taken from article bodies or the firms' own pages).

## For a human to check
- Poseidon Aerospace HQ: "San Francisco" rests on the datelines of its own two releases and Tectonic's "Bay Area-based"; no street
  address stated anywhere read (confidence medium).
- Terra Industries funding_usd_bn 0.052 copies the stated USD 52M seed-round total (three tranches, Jan-Aug 2026); no other equity
  round was found, but no source says "total funding".
- Vatn Systems: some of its AUVs carry payloads ("smart torpedo" coverage); only the Bristol HQ city is pinned. Category defense_tech.
- Eidel: category propulsion_systems (electronics and sub-systems sold to space and defence primes), following Radionor's precedent;
  defense_tech is arguable. Founded 1966 per the firm; the register entity is from 1979.
- Robot Aviation: category defense_tech (military ISR drones, founded 2008); aircraft is arguable (it calls the platform dual-use).
- Covenant: covenantindustries.com redirects to covenant.com, whose robots.txt bars us; covenant.industries gave a near-empty page. If
  covenant.com is the firm's site, the robots rule means it stays out.
- Cailabs (rejected): optical ground stations for laser comms are now its lead line, but it also sells industrial-laser and fiber
  products, and the 2025 EUR 57M included EUR 37M of EIB financing. A human may decide scope and notability.
- VMZ Sopot: TASK asked for a headcount review, but VMZ Sopot is not in known_aero.tsv (wave 17's record seems not to have been merged),
  so there is no record to review. Not re-written.

## Not reached
- Wingtra founding year: Zefix's REST API is disallowed by robots.txt; de.wikipedia has no page; wingtra.com/company/ and /careers/ state
  no year. Still open.
- Headcounts for Elroy Air (/company/about-us read: none stated) and Quantum Space (investor overview read: none stated): none found.
- More of the brreg NACE screen: the SN2025 codes (30.310, 30.320) are still sparsely assigned; firms coded under other codes
  (instruments 26.510 was read; communications equipment etc. not) were not screened.
- The rest of Wikipedia's UAV-maker category (UAVision, Swiss UAV, Nostromo Defensa, Yuneec, Danish Aviation Systems, Applied
  Aeronautics, BETA UAS, AeroDreams, SkyWin) and the Nordic defence/aerospace categories (blocked by my own refusal flag).
- North Vector Dynamics' own site (not read).

## Refusals and blocks met
- covenant.industries (near-empty 200), www.flyposeidon.com (near-empty 200), www.swiftengineering.com (HTTP 202), en.wikipedia.org
  (botcheck flag, very likely false positive, see above). Robots bars: www.isembard.com, covenant.com (via covenantindustries.com),
  www.zefix.ch API; no robots answer: www.businesswire.com, terraindustries.ng, www.poseidon.aero.
