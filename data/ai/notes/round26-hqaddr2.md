# hqaddr_ai2, wave 23 (started 11:45 UTC, deadline 11:55)

Started late (11:45 UTC), so this round only reused wave 22's crawl (`prior-data/crawl.jsonl`) for the non-US
targets and fetched about 15 extra legal/company pages. Scripts: `scripts/w23*.py` (robots-aware `tools/t.py`).

## Sources and geocoders
- Firm pages: addresses copied from wave 22's crawl extracts (JSON-LD PostalAddress, legal, privacy, contact pages).
- postcodes.io (Causaly WC1X 0BJ, full-postcode centroid), IGN Géoplateforme (LightOn score 0.97; Gradium 151B
  Rue Saint-Honoré, score 0.73 but number and street match), geo.admin.ch (ANYbotics, address origin).
- DK, LT, SG, CN addresses kept at city precision (no approved geocoder): Corti, Neurotechnology, Acrab, Pudu
  Robotics, Noetix Robotics, EngineAI.

## A human should check
- LightOn: the legal notice lists two Paris addresses (75 rue Richelieu 75002, next to the SIREN, and 8 rue de la
  Ville l'Évêque 75008). I used 75 rue Richelieu as the company's own address; check that the other is not the HQ.
- ANYbotics: the footer address came from a URL that answered 404 (site template); the homepage then answered 403,
  so I stopped fetching the site. Confirm Hagenholzstrasse 83a is the HQ.
- Gradium: address from the privacy page (data controller address); confirm it is the office.
- Neurotechnology: labelled "Mailing Address" on the contact page; city precision only.

## HQ city differs on the firm's own page (not moved)
Wordsmith (London address, our HQ Edinburgh), Gleamer (Saint-Mandé vs Paris), Toloka (Schiphol vs Amsterdam),
QCraft (Beijing vs Hong Kong), Starship Technologies (San Francisco US entity vs Tallinn), ForSight Robotics
(Caesarea vs Yokneam Illit), Recursive Superintelligence (San Francisco vs London).

## Blocked / dropped
- rinna.co.jp and telexistence.com: robots.txt gave no answer: stayed away.
- Mail drops and agent addresses: Viktor (PMB Wilmington), Rylo (PMB New York), Mindee (CS/Cedex), Olix (St Albans
  registered office), Ineffable Intelligence (Altrincham registered office), Runware (accountant, wave 22).

## Not reached
- About 230 targets with no street address in the crawl extracts (JS-rendered sites; Chinese, Korean, Israeli and
  Japanese firms need pages read by hand), including Google DeepMind, AMI Labs, LawZero, EdgeCortix, Waabi, Veeda
  AI, Mecka AI, Agon, Recraft, D-Robotics, ServiceNow AI Research, Sanctuary AI, Bioptimus, SolveAI, Kyutai,
  SkillCorner, Taalas, plus Volta Infrastructure and White Circle (no site). The guessed legal URLs for Kyutai,
  Bioptimus, SkillCorner, AMI Labs, EdgeCortix and Waabi answered 404.
- Pudu Robotics, Noetix and EngineAI addresses would need a CN geocoder (none approved): city precision only.
- EdgeCortix (contact, legal, privacy, about pages) and D-Robotics (home, privacy, about) refetched at 11:48 UTC: no street address in the served HTML (JS-rendered).
