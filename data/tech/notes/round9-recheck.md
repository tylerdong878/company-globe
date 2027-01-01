# Wave 15: rejected_recheck (rechecking earlier rounds' left-out candidates)

## What was done
- Screened all 467 rows of `targets.tsv` against every `../known_*.tsv` (names and aliases, normalised), via
  `tools/screen.py` -> `screen.out`: 61 already known, 24 partial-name matches (checked by hand: 9 are known firms or
  office notes, the rest are different companies), 382 not in our data.
- Worked the biggest tech names first. Wrote 5 new tech records to `raw_tech.jsonl` (checker: 0 issues):
  Amdocs, NICE, Oura, Flutterwave, Proofpoint. No ai, aero, semi or quantum records were reached (the ai/aero rows are mostly
  small startups and office notes).
- `rejected.tsv`: 78 lines (dataset, name, reason): 61 already known, 9 resolved partial matches, 8 checked and left out (some are unsettled, see reasons).
- No web searches used.

## Sources and reliability
- Amdocs: www.amdocs.com/contact (worldwide office list with street addresses; HQ 625 Maryville Centre Drive, Suite 200,
  Saint Louis, MO 63141). Wikipedia infobox for founded 1982, founders (Avinoam Naor, Boaz Dotan, Morris Kahn) and
  employees 26,969 (2025). That employee figure is uncited in the infobox (probably from the 20-F, an SEC filing):
  **a human should confirm it from a non-SEC source** (investors.amdocs.com answers 403; amdocs.com/about has no
  figure). Wikipedia gives HQ as Chesterfield, Missouri; the firm's own contact page says Saint Louis, MO 63141, which
  I used (Census matched the street address). US offices pinned at street level via the Census geocoder (St. Louis,
  Plano, Alpharetta, Champaign, Bellevue, Jersey City, El Dorado Hills); the others are city pins with the street
  address kept. Dropped São Carlos (Brazil) because no city coordinates could be read in time. Borderline: earlier
  rounds called Amdocs "largely IT services"; it sells telecom billing/CRM software plus managed services. I filed it
  as enterprise_software; a human should decide.
- NICE: nice.com/company/about-us ("Our 9,600+ NiCE employees", read 2026-12-18; stored as 9600). Wikipedia for founded
  1986, HQ Hoboken (cited there to a lease article) and products. Only two offices (Hoboken HQ, Ra'anana from the
  Wikipedia photo caption "NiCE headquarters, Ra'anana"); nice.com has no locations page (/company/locations 404) and
  the Workday board guess failed (401). Founders left empty (not found in a fetched source). Earlier round flagged
  that NiCE Ltd is Israeli-incorporated: a human should confirm the HQ choice (Hoboken vs Ra'anana).
- Oura: Wikipedia (founded 2013 in Oulu, founders, HQ San Francisco, offices London, Helsinki, Los Angeles, San Diego,
  San Francisco, Oulu); ouraring.com/about-us ("1,200+ Employees"); Fierce Healthcare (Dec 2024: series D "boosts
  Oura's valuation to $5.2 billion"); Greenhouse board `oura` confirms SF, London, Helsinki, Oulu, San Diego postings.
  The $11bn (Oct 2025) valuation is cited only to CNBC (barred) and bizjournals (robots denies), so funding_note uses
  the $5.2bn Dec 2024 figure; total raised ($1.5bn by May 2026) is cited to the Guardian, whose robots denies us, so
  funding_usd_bn is null. Category is borderline: Oura is a consumer device maker (filed consumer_internet, tag devices).
- Flutterwave: flutterwave.com/us/careers ("headquarters in San Francisco, and Nigeria" and 12 office cities);
  TechCabal 16 Feb 2022 (Series D "valuing the company at over $3 billion"); Wikipedia for founders and 2016.
  Employees null (Wikipedia gives only "350+", undated). Lagos is co-HQ in the firm's wording; HQ set to San Francisco.

- Proofpoint: proofpoint.com/us/company/about ("Eric Hahn, former CTO of Netscape, founded the company in 2002. It has
  since grown to more than 5,000 team members"; "acquired by Thoma Bravo ... in a transaction that valued Proofpoint at
  $12.3 billion" in 2021; "headquartered in Sunnyvale"); proofpoint.com/us/contact for the office addresses. Employees
  stored as 5000 from "more than 5,000" (a floor; a human may prefer null). The firm labels its Waltham office
  "Massachusetts - Boston" and its Neuilly-sur-Seine office "France - Paris"; I used Waltham (Census street match) and
  Paris (city pin, Neuilly address kept). 15 of its ~30 listed offices kept (US, Canada, Cordoba, Cork EMEA HQ, UK,
  Paris, Munich, Tel Aviv, Hyderabad, Sydney). Qualifies under criterion 2 (2021 take-private valuation).

- Pin check (after the coordinator's heads-up on `known_pins.tsv` being keyed by city + country only): every office
  pinned from a known_pins row was compared with the office's state/province. All US, Canadian and Australian rows
  match (Herndon VA, Hoboken NJ, San Francisco/San Diego/Los Angeles CA, Pittsburgh PA, Mississauga/Ottawa/Toronto ON,
  Montreal QC, Sydney NSW), so no rows needed fixing. Other US offices are Census street matches.

## Blocked / dead ends
- opentext.com: HTTP 444 on every page (no workaround tried). papayaglobal.com: 403. nocamels.com: robots gave no
  answer. bizjournals.com and theguardian.com: robots deny. investors.amdocs.com: 403. mcafee.com: 403.
- Valuation sources for OutSystems ($9.5bn, 2021) are only TechCrunch/Reuters in Wikipedia (both barred).

## Not reached (for the next round)
- Tech, likely qualifying: UKG (needs headcount), Kaspi.kz (needs a 2025-26 market-cap source), Freshworks (check
  market cap/headcount; Wikipedia revenue $838.8m 2025), PayFit, Sorare (Wikipedia valuation refs are Forbes only),
  ManoMano, Retool, Webflow, Chainguard, Island, Cockroach Labs, Patreon, StockX, Seismic, Illumio, JumpCloud,
  ActiveCampaign, Paxos, MoonPay, ConsenSys, OpenSea, Alchemy, Harness, Automattic, McAfee, Medallia,
  Anaplan (anaplan.com/about: "2,000+ expert team members"; needs a source for the 2022 Thoma Bravo valuation), SolarWinds, Smartsheet, Talkdesk, Klook, Talabat, Adevinta, GoStudent, Hotmart, Nuvemshop/TiendaNube,
  Picnic, TeamSystem, Tongcheng Travel, ClickHouse, Topicus, Wellhub, SonarSource, Avalara, Ellucian, Drata,
  Fireblocks, Collibra, Axonius, Ankorstore, Raisin, Age of Learning.
- All ai (about 170), aero (about 90) and quantum (about 50) rows other than the known/partial matches.

## Wrap-up
Stopped at 10:59 UTC on the coordinator's wrap-up call (usage cap). The "Not reached (for the next round)" list above is the remaining work; Talkdesk was started (no en Wikipedia page, about-us 404) and logged in rejected.tsv as unsettled.
