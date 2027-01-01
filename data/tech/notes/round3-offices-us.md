# Wave 9: tech offices for US and Canadian firms with three sites or fewer (tech_offices_us)

Checked 2026-12-15. Output: `review.jsonl` (`add_offices` only), `rejected.tsv`, this file. Scripts in `work/`:
`probe.py`..`probe5.py` (probes), `build.py` (decisions and review lines), `patch.py` (added IBM labs and FIS to
build.py). Probe results in `out/probe*.json`, Dell on-site counts in `out/dell_onsite.json`, extracted page text in
`out/pages/`, Wikipedia city pins in `out/wikicoords.json`. `python ../check.py review.jsonl tech`: 0 issues.

## Sources and reliability

- **Oracle Recruiting Cloud boards (new kind of source this round), read through the public
  `hcmRestApi/.../recruitingCEJobRequisitions` API, every requisition paged:**
  - Dell: jobs.dell.com redirects to `enterpriseplatform.dell.com/hcmUI/CandidateExperience/en/sites/careers`
    (site number `careers`), 691 postings; only `WorkplaceType` "On-site" (482) counted, "Field" and remote left out.
    Work-location names on the board carry street addresses (kept in `address` for Austin, Chennai, Santa Clara,
    Hopkinton, Singapore). Bukit Mertajam (Penang) may be a factory; factories are allowed for hardware makers.
  - Fortinet: `edel.fa.us2.oraclecloud.com`, site `CX_2`, 1,139 postings; postings open "Join Fortinet". Remote left
    out; 486 postings have no workplace type and were counted as on-site.
- **Workday facets:** Global Payments (`tsys` tenant, site `TSYS`, 546 postings; a posting's hiringOrganization is
  "Global Payments Process Centre Inc."), Cohesity (`cohesity.wd5`, `Cohesity_Careers`, 164; only facets marked
  "(Office)" or "Cohesity - <city>"), FIS (`fis.wd5`, `SearchJobs`, 472; facets are FIS site codes such as
  "US WI MKE 4900", which I read as city names: MKE Milwaukee, CMH with GA Columbus Georgia, PHL MANI Manila).
- **Wikipedia:** IBM Research page (Laboratories section, "as of 2021" list of 19 facilities plus lab sections).
- **Pins:** all `precision: "city"`; cities already in the repo's datasets reuse those pins, the rest come from the
  city's English Wikipedia page (wgCoordinates or the geo span). No geocoder used.

## Borderline calls for a human

- Caps: firms with null `employees` (Dell, Fortinet, Global Payments, Cohesity, FIS) were held to 15 sites as in
  earlier rounds, though Dell, Fortinet, Global Payments and FIS have well over 10,000 staff; each reason lists the
  cities left out. Ordering is by posting count, not office type (the boards don't say which sites are R&D;
  Fortinet's Ottawa and Sophia Antipolis R&D sites fell below the cap).
- Global Payments: Cincinnati, Jeffersonville and Denver are probably Worldpay sites (acquired in 2026).
- FIS: Columbus GA is probably the issuer business bought from Global Payments; facet "US MA CAT 10" (14 postings)
  left out because the city code is unclear; Columbus OH left out because the review key is city + country.
- IBM: Kawasaki stands for "Shin-Kawasaki"; Daresbury (Hartree Centre campus) and Hursley are villages; Melbourne lab
  is described in the past tense and not added. Source date: Wikipedia's list says "as of 2021".
- Cohesity: Heathrow FL and Roseville MN are former Veritas offices.

## Blocked or empty this round

Meta (metacareers JS), ServiceNow (robots.txt no answer), SAS (robots disallow; careers.sas.com robots no answer),
Akamai, Infor, Arista, ADP, Paychex (Workday tenants answer 422 for every site name tried; pages without lists),
Autodesk (Workday Ext has 3 postings), Booking Holdings (corporate board only Norwalk and New York). See rejected.tsv.

## Not reached

Uber (careers 406 in earlier rounds, not retried), Shopify ("remote by design"), Twilio and Instacart (remote boards),
Carvana, Circle, Constellation, Roper, Bilt, Deel, GitHub, Highspot, Hopper, Kalshi, Kraken, LinkedIn (barred),
Polymarket, Wealthsimple, and the two- and three-site firms other than IBM and FIS (Booking Holdings checked).

## Job-board probe (end of round)

Ashby/Greenhouse/Lever slugs for Kalshi, Polymarket, Kraken, Hopper, Circle, Carvana, Deel, Bilt, GitHub, Cloud
Software Group (`out/probe6.json`): Kalshi and Polymarket post only New York (already listed); Kraken, Hopper and
Circle post remote or country-level roles; Carvana's 1,509 Greenhouse postings outside Tempe look like inspection and
reconditioning centres (left out; a human could look for corporate offices); Bilt, GitHub and Cloud Software Group
slugs returned nothing.
