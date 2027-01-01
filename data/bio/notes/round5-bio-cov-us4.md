# bio_cov_us4, wave 57 (continuation of wv56/bio_cov_us3: listed US and Canadian biotech and pharma)

## Log (appended as I go)
- Started 05:36 UTC. Read BRIEF, SCHEMA_bio, TASK, prior notes (wave 56 "Not reached" list is the plan).
- structuretx.com (ir.structuretx.com) and syndax.com (ir.syndax.com) both answered HTTP 403 on the first request:
  t.py marked both domains refused; nothing more sent to them.
- Boards / careers pages read 2026-12-30 (all through tools/t.py):
  - NeoGenomics: its Jobvite careers site (jobs.jobvite.com/neogenomics, linked from neogenomics.com per wave 56)
    states HQ Fort Myers plus "locations in Aliso Viejo, Carlsbad, San Diego, and Fresno, California; Atlanta, Georgia;
    Tampa, Florida; Houston, Texas; Nashville, Tennessee; Phoenix, Arizona; Chicago, Illinois; ... Cambridge, UK".
    Seven new city pins written to review.jsonl.
  - UroGen: www.urogen.com/who-we-are/work-with-us lists "Research & development: Ra'anana, Israel": city pin added.
  - ANI: jobs.anipharmaceuticals.com (own domain) runs an Oracle Candidate Experience board (host
    iboijb.fa.ocs.oraclecloud.com, site CX_5001; read through its public requisition JSON): "ANI Verona WI" 5
    postings, so Verona added as a city pin. Middleton Lab 1 posting: not enough.
  - Xenon: the Ashby postings resolve the question: "based out of Boston, MA, USA in our Needham office". Boston is the
    held Needham office; nothing added.
  - BioCryst Workday (biocryst.wd501): Boston Office 4 (held), Tokyo 1 + Japan remote: nothing new.
  - Novavax Workday (novavax.wd1, linked from /people-culture): 4 postings, all Uppsala (held).
  - Janux Lever (januxrx, linked from /job-openings/): 6, all San Diego (held).
  - Agios Taleo (linked from agios.com): only Cambridge MA and remote locations.
  - Monte Rosa: careers page says "Two base camps: Basel and Boston" (both held); its iCIMS board is robots-denied.
  - Zymeworks links ats.rippling.com (barred); Precigen links workforcenow.adp.com (adp.com barred); Lantheus and
    BioCryst's second board are on recruiting.ultipro.com (barred): not read.
  - Vir (/careers/jobs/ loads a Lever feed through its own script; slug not found), Arcus (Jobvite iframe, company
    code not in the HTML; guessed slugs invalid), Intellia, Nuvation, Aurinia, Sionna: no readable board.
- Structure Therapeutics written (raw.jsonl). Bar: companiesmarketcap weekly points USD 6.38bn 2026-01-24 (6.26bn
  01-17, 6.25bn 01-31); 1.38bn on 2026-12-30. HQ: The Pharma Letter's company profile
  (thepharmaletter.com/ones-to-watch/structure-therapeutics; page JSON dates 2023-10-09 published, 2026-08-10
  modified): "headquartered in South San Francisco, California, United States", "founded in 2016 (originally as
  ShouTi)", Nasdaq ticker GPCR, "founded by structural biology researchers, including CEO Raymond Stevens" (implies
  more founders than named, so founders left empty). City pin only (no address from an allowed source). Found with
  1 web search (results were stock-data profiles; I used only the Pharma Letter page, read through t.py).
  Human check: the HQ rests on a trade-press profile plus companiesmarketcap's "based in South San Francisco".
- Syndax Pharmaceuticals written (raw.jsonl). Bar: weekly USD 2.22bn 2026-04-04 (2.16bn 04-11, 2.14bn 03-21 and
  04-18, 2.09bn 07-11, 2.07bn 03-14); 0.70bn on 2026-12-30. HQ: GLEIF LEI 529900OF94TRHKZVBS87 headquartersAddress
  "Building D, Floor 3, 35 Gatehouse Drive, Waltham, MA 02451" (legal address is a CSC registered-agent address, not
  used). The LEI is LAPSED (last update 2021-07-19), so city precision only. Human check: companiesmarketcap's blurb
  says "based in New York City"; I followed the register. Products: Revuforj (Wikipedia "Revumenib": trade name
  Revuforj, citing Syndax's 15 Nov 2024 approval press release) and Niktimvo (Wikipedia "Axatilimab": trade name
  Niktimvo; companiesmarketcap: "With Incyte it also sells Niktimvo"). Founded year not found on an allowed page.
  Exchange (Nasdaq) from companiesmarketcap's "reported by Nasdaq" market cap and ticker SNDX.
- Re-checked prior "site refused" passers against the TASK's new allowance (facts from Wikipedia, an exchange or a
  dated report when the firm's own site refused us):
  - Nektar Therapeutics written: Wikipedia infobox/lead (founded 1990, HQ San Francisco, Nasdaq NKTR); bar: weekly
    USD 3.04bn 2026-04-25 (re-read 2026-12-30). Infobox headcount 137 (2024) not used (cited source not opened);
    products left empty (Exubera withdrawn, Movantik sold by others). City pin.
  - Geron written: Wikipedia "Geron Corporation" (founded 1990, HQ Foster City, Nasdaq GERN); Rytelo from Wikipedia
    "Imetelstat" (trade name Rytelo; cites "Geron Announces FDA Approval of Rytelo", 7 June 2024). Bar: weekly USD
    2.16bn 2025-01-04 (re-read). Infobox headcount 82 is undated: not used. City pin.
  - Olema, Nurix, Maze, Alamar: no English Wikipedia page (404); Immunome's Wikipedia title is the biology concept.
    Still not written (rejected.tsv).
- Supernus written (new US firm on the ranking, missed earlier because companiesmarketcap's row named "Supernus"
  links to the slug "indivior"). companiesmarketcap.com/indivior/marketcap/ now reads "Supernus, Inc., formerly
  Indivior Pharmaceuticals, is an American drug company based in Rockville, Maryland", USD 7.04bn on 2026-12-30 (weekly
  7.06bn 2026-12-26). English Wikipedia "Indivior" infobox: "Supernus, Inc.", Nasdaq SUPN, HQ Rockville, "In November
  2026, Indivior Pharmaceuticals and Supernus Pharmaceuticals merged to form a combined entity named Supernus, Inc."
  supernus.com (allowed) footer and /contact-us: "Supernus Pharmaceuticals, Inc. 9715 Key West Avenue Rockville, MD
  20850" (Census geocoder street match 39.103781, -77.205478). Products from supernus.com/commercial-products (Qelbree,
  Gocovri, Apokyn, Oxtellar XR among nine) plus Sublocade (Wikipedia infobox, Indivior's product). indivior.com
  answered 403 (now refused): Indivior's own sites (Richmond VA, UK) not added. Human checks: founded left null
  (Wikipedia gives "1994 (Indivior); 2005 (Supernus)"); whether the record should be named "Supernus" or "Supernus,
  Inc."; Indivior was listed in an earlier rejected_before row as "appears absorbed/US-based; not checked further".
- ORIC (peak 1.54bn), ProKidney (1.88bn), Opus Genetics (0.58bn), Aclaris (0.94bn): below the bar on chart data.
- companiesmarketcap healthcare ranking (/healthcare/largest-healthcare-companies-by-market-cap/, pages 1-2, read
  2026-12-30): its 54 US/Canadian rows at USD 1.4bn+ not held are insurers, hospitals, wholesalers, care providers,
  medtech, digital health and services (UnitedHealth, McKesson, HCA, Cencora, Solventum, Haemonetics, Sotera Health,
  Hims & Hers, ...): all out of scope; the closest calls are in rejected.tsv.
- Kailera and Kardigan: kailera.com is on the wave 57 never-contact list, kardigan.bio refused us earlier, and
  neither has an English Wikipedia page (404): no founders or founding years found.
- Background run scripts/low.py (PID 12927 at launch): biotech ranking pages 7+ and pharma pages 6+ (below USD 0.10bn
  today), US/Canadian names not seen anywhere, then each name's chart data.
- Capricor Therapeutics written (found by the low-cap chart run): weekly USD 2.04bn 2026-04-25, two weekly points at
  or above 2bn in 2025-26 (narrow pass: a human may confirm). capricor.com/contact: "Corporate & Research
  Headquarters 10865 Road to the Cure, Suite 150, San Diego, CA 92121" (also in the site's JSON-LD with "NASDAQ:
  CAPR"); FAQ: "Capricor, Inc., a wholly-owned subsidiary of Capricor Therapeutics, was founded in 2005"; /about:
  lead candidate deramiocel "in late-stage clinical development" (no marketed product). The Census geocoder did not
  match "Road to the Cure" (current and Census2020 benchmarks), so a San Diego city pin with the street address kept.
- Low-cap run finished (scripts/low.py exited on its own): biotech ranking pages 7-9 and pharma pages 6-8 (page 10 /
  page 9 are 404, so the lists are fully walked), 464 rows; US/Canadian names not held, written or rejected before
  were checked on chart data (unique names in work/cmc_low.tsv). Only Capricor passed; Upstream Bio (1.68bn) and
  EyePoint (1.51bn) came closest. All others are in rejected.tsv with their peaks.
- Gap found in the earlier rejected_before files: several listed US firms were rejected as "other slice" by one
  round-1 agent and never written by the slice they were sent to (Adaptive Biotechnologies was even sent back and
  forth between bio_us_mid and bio_tools_dx). They are not in any known_*.tsv. The TASK says to skip non-market-cap
  rows of rejected_before, so I did NOT put them in raw.jsonl; I wrote the three that check out to a separate file,
  `raw_other_slice.jsonl` (checker: 0 issues), for a human to merge or drop:
  - Adaptive Biotechnologies (weekly USD 5.26bn 2026-12-19): contact page lists Seattle HQ and CLIA lab (1165
    Eastlake Ave E), Bothell "Manufacturing & QC, Equipment Engineering, and Warehouse" (19910 N Creek Pkwy) and South
    San Francisco "Cellular Immunology, Laboratory (R&D)" (1140 Veterans Blvd); /who-we-are/: "founded in 2009",
    "Harlan brought in his brother, Chad Robins ... Together, they founded Adaptive". All three Census street matches.
  - Zenas BioPharma (weekly USD 2.28bn 2025-12-27, ten weeks at 2bn+): contact page "Corporate Headquarters 852
    Winter Street Suite 250 Waltham"; who-we-are page: "Lonnie Moulder is our Founder". Founded year not found.
  - Alumis (weekly USD 3.70bn 2026-02-28): own-site footer "Alumis Inc. 280 East Grand Avenue South San Francisco CA
    94080"; companiesmarketcap blurb gives the clinical-stage TYK2 programme.
  - Arcellx: robots.txt denies us (left out). Nuvalent: acquired by GSK (completed 15 July 2026, per nuvalent.com).
    Soleno: "a Neurocrine Biosciences company" (soleno.life). All three in rejected.tsv.
- BillionToOne (weekly USD 6.38bn 2026-08-01): own pages name accredited labs in Union City and Menlo Park but no
  HQ; no GLEIF record. Not written (rejected.tsv). Dyne (4.90bn): dyne-tx.com never-contact, no Wikipedia page.
  Scribe 0.64bn, Seaport 1.33bn, Korsana (ex-Cyclerion) 0.02bn: below the bar. CRISPR Therapeutics: companiesmarketcap
  says based in Zug, so not this slice.
- Capricor human check: GLEIF LEI 5493002ZI5PDLXV4DX14 (ISSUED, updated 2026-11-18) gives HQ "8840 Wilshire
  Boulevard, 2nd Floor, Beverly Hills"; Capricor's own contact page calls San Diego its "Corporate & Research
  Headquarters". I followed the firm's own page.
- Syndax HQ CORRECTED to New York (city pin), replacing the Waltham line written at 05:45: Syndax's own Greenhouse
  board (boards-api.greenhouse.io/v1/boards/syndaxpharmaceuticals; every posting's URL is
  syndax.com/join-us/careers/?gh_jid=..., and 11 of 11 postings name Syndax), read 2026-12-30: "While our corporate
  headquarters are located in New York City" and "Syndax's corporate office is in New York, NY" (9 of 11 postings in
  New York, NY). The GLEIF Waltham address is from a record lapsed since 2020 (last update 2021), so not used. No
  street address on an allowed page.
- Board probe for the new firms (Greenhouse/Lever/Ashby slugs): Adaptive's Greenhouse board (adaptivebiotechnologies)
  shows only Seattle on-site postings (7) plus remote; nothing for Structure, Nektar, Geron, Supernus, Capricor,
  Zenas or Alumis.
- Systematic cross-check beyond the category rankings: companiesmarketcap's category tags are incomplete (several US
  biotechs never appear in the biotech, pharma or healthcare lists), so I walked the USA country ranking
  (/usa/largest-companies-in-the-usa-by-market-cap/, pages 1-18, to USD 1.2bn) and the Canada ranking (pages 1-3), read
  2026-12-30, kept names with drug/biotech words that are not held, written or rejected anywhere, and checked them:
  - Palvella Therapeutics written: weekly USD 2.67bn 2026-12-19 (21 weekly points at 2bn+), 2.37bn today; own contact
    page "Corporate Headquarters 100 Matsonford Rd, Building 1, Suite 101 Radnor, PA 19087" (Census match). QTORIN is
    a platform name, not a product. Founded year not on its pages.
  - Prestige Consumer Healthcare written (consumer health, in scope per SCHEMA's generics_specialty examples Haleon and
    Kenvue): weekly USD 4.41bn 2025-03-08, 2.25bn today. HQ Tarrytown and founded 1996 from English Wikipedia's
    infobox (NYSE PBH); brands from companiesmarketcap's blurb ("Clear Eyes, Dramamine, Monistat and Summer's Eve").
    prestigebrands.com/contact-us (read before the domain refused us) gives "Prestige Consumer Healthcare Inc. Attn:
    Consumer Affairs 4615 Murray Place Lynchburg, VA 24502": added as a Lynchburg office (Census match). Human check:
    that is a consumer-affairs mailing address on the firm's page; drop it if a mailing address is not enough.
    ir.prestigebrands.com answered 403 at 06:09, so prestigebrands.com is now in refused_hosts.txt. Wikipedia's 535
    staff (2022) cites an annual report (10-K): not used.
  - Ligand (royalty model, as Royalty Pharma was ruled out) and Pulse Biosciences (medtech) rejected; the other hits
    (Ecolab, Zimmer Biomet, SAIC, AtriCure, PROCEPT, Beta Bionics, ...) are plainly out of scope.
- Foreign-domiciled rows (scripts/foreign.py, PID 20171, finished on its own): 32 unseen ranking rows with a non-US
  country column (Ireland, Switzerland, UK, Netherlands, Israel, Singapore, Cayman, Jersey, ...) were read on their
  /marketcap/ pages for the "based in" blurb. None is US/Canada-based except possibly Wave Life Sciences (no blurb
  place; peak USD 3.30bn 2025-12-27), whose site robots.txt denies us: rejected. Leads for the world slice (not mine,
  not written, not in rejected.tsv): NewAmsterdam Pharma (Naarden, peak 4.68bn 2025-11-29), MoonLake
  Immunotherapeutics (Zug, 3.94bn 2025-09-27), Genus (Basingstoke, animal genetics, 2.88bn 2026-01-31), Cosmo
  Pharmaceuticals (Dublin, 2.61bn 2026-02-21), GH Research (Dublin, 2.08bn 2026-08-08); BB Biotech and HBM Healthcare
  are investment companies; Novocure is medtech.

## Summary of outputs
- review.jsonl: 4 lines (NeoGenomics +7 city pins, UroGen +Ra'anana, ANI +Verona, Kailera founded 2024); `python
  ../check.py review.jsonl bio`: 0 issues.
- raw.jsonl: 10 records (Structure Therapeutics, Syndax Pharmaceuticals, Supernus, Nektar Therapeutics, Geron, Capricor
  Therapeutics, Palvella Therapeutics, Prestige Consumer Healthcare, Olema Oncology, Nurix Therapeutics); `python ../check_raw_bio.py raw.jsonl`: 0 issues.
- raw_other_slice.jsonl: 5 records held apart for a human (Adaptive Biotechnologies, Zenas BioPharma, Alumis, Dyne
  Therapeutics, Ionis Pharmaceuticals): they
  come from rejected_before rows marked "other slice" that no slice ever wrote; checker 0 issues.
- rejected.tsv: every candidate checked and left out, with reasons.

## Human checks
- Syndax: HQ New York from its own Greenhouse postings (GLEIF's lapsed record says Waltham).
- Structure Therapeutics: HQ from a trade-press profile (The Pharma Letter) plus companiesmarketcap; its own site and
  IR site refuse us.
- Capricor: own site says San Diego "Corporate & Research Headquarters"; its current GLEIF record says Beverly Hills.
  Narrow bar pass (2.04bn).
- Supernus: name ("Supernus" vs "Supernus, Inc."), founded year left null, Indivior's old sites not added.
- Prestige: the Lynchburg office is a consumer-affairs mailing address on its contact page.
- Nektar and Geron: written from Wikipedia because their own sites refuse us (TASK allows this); Ligand and Neogen are
  scope calls left out.
- Whether to merge raw_other_slice.jsonl (TASK said to skip non-market-cap rejected_before rows).

## Not reached
- Offices for Lantheus (UKG board barred), Zymeworks (Rippling barred), Precigen (ADP barred), Monte Rosa (iCIMS
  robots-denied), Vir and Arcus (boards load by script; slug or code not found), Intellia, Nuvation, Aurinia, GeneDx,
  Sionna (no readable board). Xenon is settled (Boston = the held Needham office).
- Kailera founders: none named in any allowed source (founded year added from The Pharma Letter). Kardigan: see log.
- Maze, Alamar, Immunome, BillionToOne: pass the bar but no allowed HQ source (Olema, Nurix, Dyne found late: see below).
- CRISPR Therapeutics (Zug per companiesmarketcap) left to a human/world slice.

## Process
- All requests through tools/t.py. Background runs: scripts/low.py (PID 12927) and scripts/foreign.py (PID 20171),
  each launched once and finished on its own. 2 web searches used (Structure HQ; Kailera founding). New refusals this run (t.py recorded
  them in refused_hosts.txt): structuretx.com, syndax.com, indivior.com, prestigebrands.com, biopharmadive.com (all HTTP 403 on first or
  IR request). Scripts in scripts/ name only this folder. Raw downloads: only t.py's robots cache in dl/, deleted at
  the end.

## Late additions (06:13-06:15 UTC)
- Vir: its /careers/jobs/ page renders the Lever postings server-side: all on-site postings are San Francisco (held).
  Arcus: its own feed (arcusbio.com/wp-content/themes/arcus-theme/jobvite.php) lists 12 postings, all Hayward (held).
  Aurinia links auriniacareers.ttcportals.com (ttcportals.com is barred): not read. Nothing added for any of them.
- Kailera: The Pharma Letter profile (modified 2026-11-17): "Kailera was founded in October 2024" and "headquartered
  in Waltham": review line sets founded 2024. No founders named (one web search used to find the page; biopharmadive
  answered 403 and is now refused).
- Kardigan: The Pharma Letter profile (2026-11-24) says it was "founded by the MyoKardia team", names co-founders Tassos
  Gianakakos and Jay Edelberg and "academic co-founders Leslie Leinwand and Beth McNally". A "team" implies more
  founders than named, so no founders written. Human check: the same page says "Kardigan is headquartered in
  Princeton, New Jersey, with an additional site in South San Francisco", while our record has HQ South San
  Francisco; not changed (trade press only; kardigan.bio refuses us).
- The Pharma Letter "ones to watch" profiles (dated trade-press pages, the source type used for Structure) unlocked
  three refused-site passers, read 2026-12-30:
  - Olema Oncology written (raw.jsonl): profile (2026-08-16/18): "headquartered at 512 2nd Street in San Francisco,
    California, with additional operations in Cambridge, Massachusetts", "founded in 2006 by Peter Kushner", Nasdaq
    OLMA, legal name Olema Pharmaceuticals, Inc. Bar: weekly USD 2.65bn 2025-12-13 (re-read today). Census match for
    the SF address; Cambridge a city pin.
  - Nurix Therapeutics written (raw.jsonl): profile (modified 2026-12-11): "headquartered in Brisbane, California";
    "founded in 2009 by Michael Rapé and John Kuriyan ... and Art Weiss"; Nasdaq NRIX. Bar: weekly USD 2.93bn
    2026-10-31 (wave 55's chart read; not re-read). City pin.
  - Dyne Therapeutics (profile modified 2026-07-29: "headquartered in Waltham, Massachusetts", NASDAQ DYN; bar 4.90bn
    2026-08-08 re-read today) went to raw_other_slice.jsonl, because its earlier rejection sits in a rejected_before
    file for a non-market-cap reason. No founders or founded year stated.
  - Maze and Immunome profiles carry no HQ text; Alamar and BillionToOne have no profile (301): still rejected.
  - Human check: these HQs rest on trade-press profiles only (own sites refuse us).
- Ionis Pharmaceuticals (raw_other_slice.jsonl; its rejected_before row was "own site refused us"): The Pharma Letter
  profile (modified 2026-12-14): "Ionis is headquartered in Carlsbad, California, and sells Tryngolza, Dawnzera and
  Zanvastro itself in the USA"; English Wikipedia infobox: founded 1989, founder Stanley T. Crooke, Nasdaq IONS.
  Market cap USD 4.47bn on the 2026-12-29 ranking (bar passed on current value). Wikipedia's 1,069 staff (2024) not used
  (cited source not opened). City pin.
- Liquidia (weekly USD 8.02bn 2026-08-08, "based in Morrisville, North Carolina" per companiesmarketcap): liquidia.com
  refused us, no Pharma Letter profile (301), no English Wikipedia page: not written. Xeris: no companiesmarketcap page
  under the slug tried; not reached.
