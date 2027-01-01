# Quantum technology, Europe / Israel / rest of world: research notes (wave 7)

## Sources and reliability

- **Firms' own sites** (about, contact, careers, imprint and legal pages; crawled with `tools/t.py`, robots obeyed):
  the main source for HQ and office addresses, founders, founding years and stated headcounts. Reliable for addresses;
  headcounts are marketing figures ("300+ people", "50+ employees") and were recorded as the stated lower bound.
- **The Quantum Insider** (WordPress REST search, robots allows; Crawl-delay 10 s, honoured): funding totals,
  acquisitions and some headcounts. Good for press-release figures; its search is loose, so most queries returned
  unrelated posts.
- **Wikipedia**: the "List of companies involved in quantum computing, communication or sensing" (candidate list) and
  infoboxes for Alice & Bob, OQC, Phasecraft, Bluefors, Zurich Instruments, ID Quantique, Multiverse Computing,
  ORCA Computing, Toptica, Exail. Most European quantum start-ups have no English article.
- **Geocoding**: France IGN Géoplateforme (house-number matches only), postcodes.io (UK postcode centroids),
  geo.admin.ch (Switzerland), US Census geocoder. Everything else is a city-centre pin from the city's English
  Wikipedia page, with the street address kept in `address`.
- **SiliconANGLE's REST search returned 403** to us throughout this run, so it gave nothing.

## Blocked or unreachable

- Bot challenge (HTTP 202) on: alice-bob.com, quantummotion.tech, parityqc.com, orangeqs.com, quside.com, luxquanta.com.
- HTTP 403: quantum-machines.co.
- robots.txt disallows us: planqc.eu, qant.com, semiqon.com (redirect target); quantagonia.com redirects to strangeworks.com (also disallowed).
- robots.txt unanswered (stayed away): welinq.com, aquarktechnologies.com.
- quantum-source.com is an unrelated music site; Quantum Source's real domain was not found.

## Borderline calls for a human

- **Funding in euros**: totals stated only in EUR (Quandela €200m+, Delft Circuits €15m, Algorithmiq €36m,
  eleQtron's €57m Series A) keep `funding_usd_bn` null with the EUR figure in `funding_note`; no conversion.
- **Algorithmiq**: included on its €18m round (2026), which is about $20m; total €36m. Now headquartered in Milan.
- **Qubit Pharmaceuticals**: drug-discovery company built on quantum-physics simulation and quantum computing
  methods (60+ staff). Included as `software`, confidence medium; drop it if drug discovery should rule it out.
- **Multiverse Computing** is also in the AI dataset (`ai_infra`); here it is `software`. Its AI model compression
  line may now be the larger one.
- **Oxford Instruments NanoScience** was bought by Quantum Design International in 2026; its site now redirects to
  qd-oxford.com. Recorded as "Quantum Design Oxford" with the old name as an alias and Quantum Design International
  as parent.
- **ID Quantique** is majority-owned by IonQ but still trades under its own brand and site, so it has its own record
  (parent IonQ). **Oxford Ionics** was rejected: IonQ completed the acquisition in September 2025 and the US agent
  should carry its Oxford site under IonQ.
- **Toptica Photonics** rejected: a laser maker for many markets; nothing shows quantum is its largest line.
- **planqc**: The Quantum Insider calls it "Munich-based"; its lab is believed to be in Garching, which no source
  we read confirmed, so the HQ pin is Munich (city).
- **Riverlane** opened a US headquarters in Maryland's Discovery District (2026-09); pinned at College Park (city).
- **Pasqal** founders: only Alain Aspect is named as a co-founder on its site, so the list ends with "and others".
- **Listings found late**: IQM is listed on Nasdaq Helsinki (IQMX; first share offering 2026-12-08, The Quantum
  Insider) and Pasqal on Nasdaq (PSQL, as Pasqal Holding SA; The Quantum Insider, 2026-11-30). Both keep
  `funding_usd_bn` null with the listing in `funding_note`. IQM's careers page still says "$600M funded".
- **Quantum Motion**: site behind a bot challenge; HQ recorded as London (city) without a fetched source
  confirming the city, so confidence is low. Funding and co-founders come from The Quantum Insider.
- **Classiq** total: The Quantum Insider gave $173m (May 2025); Classiq's own site and Technion UK (January 2026)
  say more than $200m, which is what we recorded.
- **Quantum Machines**: quantum-machines.co returns 403 and timesofisrael.com 403; the $280m total comes from
  Tech Startups (2025-02-26). A web-search summary mentioned about 400 staff, but no page we could read said so,
  so `employees` is null.
- **Qilimanjaro Quantum Tech** is filed as `superconducting` (it builds analog and digital superconducting systems).
- **Likely notable but rejected for lack of a readable source**: Equal1, Alpine Quantum Technologies, ORCA Computing,
  Terra Quantum, Kipu Quantum, Orange Quantum Systems, ParityQC, Sparrow Quantum. A human with other sources could
  add them.
- **Headcounts given as "N+"** on firms' sites (IQM 300+, Pasqal 300+, Bluefors 700+, ID Quantique 130+, Delft
  Circuits 50+, C12 50+, kiutra 50+, Qubit Pharmaceuticals 60+, Riverlane "over 180", Quobly "more than 140",
  planqc "more than 130") are recorded as N.

## Not reached

- Only 33 records, short of the 40 target: the budget went on sites that block bots and on The Quantum Insider's
  10-second crawl delay.
- Outside Europe and Israel no firm met the bar in the sources read (Turkey's Qubitrium was the only other candidate).
- Toshiba's Cambridge (UK) quantum unit, Quantinuum's UK sites and IBM's European quantum sites belong to the
  Asia and US agents' parent records.

## Process notes

- Web searches used: 2 (Quantum Machines; Israeli Series A rounds). SiliconANGLE's REST API returned 403;
  datacenterdynamics.com disallows us in robots.txt.
- Two background Python jobs (site text pass, news searches) both exited on their own; nothing was killed.
- Parsed page texts in `dl/text/` were deleted after use; `dl/sites.jsonl`, `dl/news*.jsonl`, `dl/cities.json` and
  `dl/links.json` are compact extracts. Records are generated by `work/build.py` from `work/recs_*.py`.
