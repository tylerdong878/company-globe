# aero_cov, wave 12: notes

Stopped early on the coordinator's wrap-up order (about 11:25 UTC). `raw.jsonl` has 6 new records
(Irving Shipbuilding, Stellant Systems, SRC Inc., Insitu, Meteksan Savunma, Precision Castparts Corp.), each with one HQ office at city precision. `rejected.tsv` has 25 rows.
No web searches were used. All fetching went through `tools/t.py` on 2026-12-17.

## Sources and reliability
- **SIPRI Top 100 2025** (sipri.org/databases/armsindustry, xlsx SIPRI-Top-100-2002-2025.xlsx, robots allowed): every
  2025 entry is already held or already in rejected_before.tsv (Amentum, Booz Allen, CACI, SAIC, V2X, Serco,
  Bechtel, Parsons, Amphenol, Eaton, TTM, Keysight, Parker-Hannifin, Honeywell, NCSIST; United Shipbuilding is
  Russian). No new firms there. Parsed TSV kept at work/sipri2025.tsv.
- **en Wikipedia category pages** (Defence companies of 19 countries, Private spaceflight companies, Satellite
  operators): ~600 unheld names, mostly defunct or units; list in work/catnames.tsv. Infoboxes for 30 candidates
  in work/wiki_info.jsonl.
- **Firm sites:** Irving Shipbuilding ("team of more than 2,400 shipbuilders", shipsforcanada.ca home page) and
  Stellant Systems ("approximately 1,100 employees", "5 domestic manufacturing facilities", established 2021, about-us
  page) are self-stated, good. Others rest on en Wikipedia infoboxes: SRC ("More than 1,100", undated), Insitu
  ("~1,000 (2022)", parent Archer Aviation 2026-present), IMBEL (1,912, 2022), Meteksan Savunma (450, undated).
- **Coordinates:** no new geocoding. City-centre coordinates were reused from existing city-precision offices in the
  repo's data files (which came from en Wikipedia city pages in earlier rounds). Street addresses for Irving
  (3099 Barrington Street, Halifax, from en Wikipedia) and Stellant (3100 Lomita Blvd, Torrance) are kept in
  `address`; NRCan and the US Census geocoder could pin them next round.

## Borderline calls for a human
- **Precision Castparts Corp.:** Berkshire Hathaway subsidiary, industry "Aerospace and defense" (en Wikipedia).
  Its only headcount is 30,100 (March 2015), too old to show, so `employees` is null; the dated figure meets criterion 2.
- **SRC Inc.:** an independent not-for-profit R&D company, not a state institute; category defense_prime.
- **Insitu:** now owned by Archer Aviation (per en Wikipedia infobox); kept as a distinct brand.
- **IMBEL:** website on imbel.gov.br; likely state-owned but no source read states the owner, so no state_owned tag.
- **Meteksan Savunma:** tag naval reflects its underwater acoustic systems; category defense_prime by size/age.
- **Antonov, Azercosmos, Sedef, NIOA:** see rejected.tsv.

## Not reached (next round)
- Records skipped for lack of repo city coordinates: IMBEL (Piquete).
- German Naval Yards Kiel (germannaval.com /company/profile/ and /facilities/facts/ likely state headcount),
  Companhia Brasileira de Cartuchos (cbc.com.br/sobre-nos), STV Group careers page, SRC locations page
  (srcinc.com/about/locations), Stellant facilities page (/facilities/), Insitu offices, PCC operating sites.
- Other unheld names worth a look: Escadrone, Farsight Vision, General Chereshnya, Practika, Roboneers, Zbroyar,
  Ukrainian Armor (Ukraine drones/arms; wartime pin policy), XMobots, SIATT, Condor (Brazil), Teldat, Hertz Systems
  (Poland), Katmerciler, Anadolu Shipyard, Kale Group (Turkey), Instalaza, Santa Barbara Sistemas (GD unit),
  Atmos Space Cargo, Dark, ElevationSpace, Equatorial Space Systems, Origin Space, Lingkong Tianxing, Radian
  Aerospace, Sirius Space Services, World View, UP Aerospace, HyPrSpace, NordSpace, Privateer Space,
  Walchandnagar Industries, Samtel Avionics, BrahMos Aerospace (Indo-Russian JV; policy call), Defense News Top 100
  (not opened), GCAT seeds (not opened).
