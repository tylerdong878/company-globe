# NOTES: bio_cov_world2, wave 55 (round 3 of the bio dataset)

## Output
- raw.jsonl: 15 records. `python ../check_raw_bio.py raw.jsonl` gives 0 issues.
  Biggest first: PharmaEssentia, ALK-Abelló, Regencell Bioscience, Caliway Biopharmaceuticals, uniQure, Perrigo,
  Neuland Laboratories, Haw Par, Bora Pharmaceuticals, Pharvaris, Granules India, Jubilant Pharmova, Compass Pathways,
  PolyPeptide Group, PharmaMar.
- rejected.tsv: 35 rows plus the header.
- Every web request went through tools/t.py (get, wiki). Scripts are in scripts/: rank.py (category rankings),
  rank_country.py (country rankings), cands.py / cands2.py (filters against ../known_*.tsv and rejected_before.tsv),
  cmcmax.py (chart peaks, copied from a wave 54 script and pointed at this folder), probe.py / show.py (page fetch and
  extracts), build.py, build2.py, build3.py (records). No prior-tools script was run as it was. A grep for wv54 in
  scripts/ finds nothing. Chart results are kept in cmc_extract.txt. No web searches were used (0 of 3).

## How the ranking walk went
- companiesmarketcap.com /biotech/largest-companies-by-market-cap/ pages 1-4 (400 rows, down to USD 0.6bn) and
  /pharmaceuticals/largest-pharmaceutical-companies-by-market-cap/ pages 1-3 (down to USD 1.05bn; almost all the same
  firms as the biotech list). The /biotech/largest-biotech-companies-by-market-cap/ path in TASK.md answers 404.
  The category pages have no country filter, only currency views (/eur/, /inr/ and so on: the same list).
- Also walked: /healthcare/largest-healthcare-companies-by-market-cap/ (2 pages), and the all-sector country pages
  (/<country>/largest-companies-in-<country>-by-market-cap/) for China, India, Japan, Korea, Hong Kong, Taiwan,
  Australia, Israel, Switzerland, Germany, France, Denmark, Sweden, Spain, Italy, Belgium, Brazil, Saudi Arabia,
  Indonesia, Mexico, Turkey, Poland, Hungary, Finland, Norway, Ireland, Singapore, Malaysia, Thailand, South Africa,
  New Zealand, Argentina, Greece. These lists are short for most countries (China's drops from USD 5bn to 0.4bn between
  pages 3 and 4), so they are not complete market lists. The UK, Netherlands, Austria, UAE, Egypt, Bangladesh, Portugal,
  Slovenia and Jordan country URLs answer 404.
- Non-US/Canada names at USD 1.3bn or more today were checked against every known_*.tsv (names and aliases) and
  rejected_before.tsv. Most were held or rejected already; the rest were checked against the weekly chart.

## Notability (companiesmarketcap.com chart data; m / 10,000 = USD bn; highest weekly point in 2025-2026)
PharmaEssentia 20.19 (2026-08-29); Regencell 22.64 (2026-01-10); Caliway 12.96 (2025-09-06); ALK-Abelló 9.28
(2026-06-13); NewAmsterdam 4.68 (2025-11-29, not written); uniQure 4.17 (2025-11-01); Perrigo 3.96 (2025-03-01);
Neuland 3.27 (2026-12-26); Haw Par 3.13 (2026-04-18); Bora 3.00 (2025-09-06); Pharvaris 2.67 (2026-09-12); Granules
2.58 (2026-12-19); Jubilant Pharmova 2.27 (2025-07-19); Compass Pathways 2.10 (2026-09-19); PolyPeptide 2.03
(2026-07-04); PharmaMar 2.03 (2026-05-09; its rejected_before row was a current-figure market-cap rejection, so a
chart recheck was allowed). The chart dates and values are also in cmc_extract.txt.

## Sources and reliability
- Firms' own sites (good): pharmaessentia.com contact-and-locations page (HQ and sites), alk.net footer (address),
  uniqure.com/contact, pharvaris.com/contact-us ("Corporate Headquarters" Zug), polypeptide.com/contacts ("Group Head
  Quarters" Baar) and its tender-offer news, bora-corp.com (founding, founder, milestones, address), neulandlabs.com/en
  (address), regencellbioscience.com (office address), caliwaybiopharma.com (address), jubilantpharmova.com ("Corporate
  Office" Noida), hawpar.com (corporate office, profile, healthcare page), compasspathways.com (JSON-LD).
- English Wikipedia infoboxes: uniQure (founded 1998, HQ Amsterdam), Perrigo (founded 1887, founders, Dublin legal HQ),
  Neuland (founded 1984, founder), Granules (founded 1984, founder, 6,166 employees March 2025), PharmaMar (founded
  1986, HQ address, founder, Yondelis), ALK-Abelló (founded 1923, founders, HQ, products, 2,900 employees 2023), Compass
  Pathways (founded 2016, founders, HQ London), Haw Par (founded 1969). City centres for Colmenar Viejo and Strasbourg
  from their English Wikipedia pages; every other centre from ../known_pins.tsv. All pins are city precision with the
  street address kept (no geocoder was used).

## Items for a human to check
- Perrigo: Wikipedia gives Dublin as the legal HQ and Grand Rapids, Michigan as the operational HQ. I wrote HQ Dublin
  (as the Jazz call in rejected_before) with Grand Rapids as an office. The US slice might also pick it up. Employees left
  null (Wikipedia's 8,379 cites a 10-K only).
- Regencell Bioscience: a Hong Kong developer of traditional Chinese medicine treatments for ADHD and autism with a very
  small staff; passes only on market cap (a 2025-26 spike from USD 0.06bn at end-2024 to USD 22.6bn). Confidence low;
  a human may judge TCM in or out of scope.
- PolyPeptide Group: parent set to Samsung Biologics. The firm's own news says Samsung Biologics, through Samsung Peptide
  AG, published the definitive end result of its tender offer on 5 November 2026 (after an interim result and an
  additional acceptance period, so the offer succeeded); the share it holds was not read. The funding_note says
  "majority acquired": a human may want the exact stake or a delisting date.
- Jubilant Pharmova: category generics_specialty with radiopharma, CDMO and generics tags. Its own site lists the
  segments (Radiopharma first) but no revenue split was read.
- Neuland and Bora: category cdmo_cro. Neuland sells generic APIs and custom manufacturing (Wikipedia: CDMO). Bora calls
  itself a CDMO but also sells products (Upsher-Smith since 2024); a human may prefer generics_specialty.
- Haw Par: category generics_specialty (consumer_health). Its operating business is Tiger Balm and Kwan Loong Oil; it
  also has leisure, property and investments (large dividend income). No segment split was read. Wikipedia names
  "Aw Cheng Chye and family member" as founders, so founders are left empty.
- Granules India: employees 6,166 (March 2025) is a dated Wikipedia infobox value. The ref shown near it is for revenue,
  so the headcount citation was not confirmed. granulesindia.com redirected in a loop (/public_html/public_html/), so the
  record rests on Wikipedia and companiesmarketcap.
- PharmaMar: own site answered 307 (not followed); record from Wikipedia. Employees null (600 from 2018 is too old).
- ALK-Abelló: HQ Hørsholm plus Madrid and Port Washington (New York), from Wikipedia's list of production facilities.
  Wikipedia also lists Vanduille and Varennes (France), Post Falls (Idaho), Luther (Iowa) and Oklahoma City. I left
  those out because I could not tell what kind of site each one is (allergen-source sites might involve animals or
  insects) or, for Varennes, which town is meant.
- Sites added from Wikipedia article text: Neuland's Unit I and R&D Centre at Bonthapally (city centre from the
  Bonthapally page; Pashamylaram and Gaddapotharam have no English page, so Units II and III are not pinned); Perrigo's
  Allegan campus ("still maintains offices and production"). Granules' Gagillapur plant was dropped: the English
  Wikipedia "Gagillapur" page's coordinates (18.23, 79.07) point to a different village, not the one near Hyderabad.
- uniQure: products left empty (Hemgenix is marketed by CSL). The Uxbridge serviced office was left out.
- PharmaEssentia: founders empty (its page says "founded in 2003 by a group of Taiwanese-American executives" without
  names). A Korea subsidiary exists but its city was not read.
- Leads skipped by rule: Huadong Medicine (USD 6.29bn) and China Resources Sanjiu (USD 6.80bn) are not in
  known_bio.tsv but their rejected_before rows are "other slice"; Snibe now has a companiesmarketcap page at USD 7.22bn
  (its old reject was "no market-cap page"). A human may want to lift these skips.
- Held as scope questions: Sonic Healthcare (USD 7.53bn) and Dr Lal PathLabs (USD 3.47bn), diagnostic-lab service chains.
  Labcorp is held as tools_dx, but the care-provider exclusion may cover them.

## Blocked / refused
- chemometec.com answered HTTP 202 (refusal, in refused_hosts.txt). ChemoMetec passes on chart data (USD 2.13bn,
  2025-11-15) but was not written.
- api.gleif.org gave no answer (status 0) for the Wantai query; not retried.
- No robots.txt bans found on the sites read.

## Not reached
- NewAmsterdam Pharma (USD 4.68bn peak): no page read names an HQ (Naarden B.V. is the EEA data controller; a US entity
  handles the rest). Its press-release datelines may settle it.
- Beijing Wantai Biological Pharmacy (USD 12.17bn peak): own English site gives founding (1991), parent (Yangshengtang
  Group) and products (Cecolin, Hecolin), but no HQ address. Its largest segment (diagnostics vs vaccines) also needs
  checking.
- Vimian Group (USD 2.52bn peak, 1,300 employees): HQ and segment split not on its pages.
- Office lists beyond HQ for Neuland (units at Bonthapally, Pashamylaram, Gaddapotharam not read), Granules, Jubilant
  Pharmova, Perrigo, ALK and PharmaMar; product brands for Perrigo, Neuland, Granules, Bora and Jubilant.
- Large China and India pharma not on companiesmarketcap's lists, and in neither known_bio.tsv nor rejected_before.tsv:
  Yunnan Baiyao, Pien Tze Huang, Livzon, Walvax and Cohance (the guessed companiesmarketcap slugs answered 404), and
  Tonghua Dongbao, Betta, Tasly, JB Chemicals and GSK Pharmaceuticals India (not tried).

## Files kept
- scripts/enrich.py added the Wikipedia-sourced sites after the build scripts ran.
- Extracts kept: cmc_extract.txt (chart peaks), rank_extract_categories.json and rank_extract_countries.json (parsed
  ranking rows: name, ticker, market cap, country, page). Raw page text in dl/pages was deleted. dl/robots stays for t.py.
