# bio_cov_us2, wave 55 (listed US and Canadian biotech and pharma not yet held)

## Output
- `raw.jsonl`: 24 records. `python ../check_raw_bio.py raw.jsonl` gives 0 issues.
  Lantheus, Xenon Pharmaceuticals, GeneDx, Biohaven, Arcus Biosciences, Nuvation Bio, Ocular Therapeutix, Precigen,
  Intellia Therapeutics, BioCryst Pharmaceuticals, NeoGenomics, Agios Pharmaceuticals, Rapport Therapeutics, Aurinia
  Pharmaceuticals, Tyra Biosciences, ANI Pharmaceuticals, Novavax, Vir Biotechnology, Zymeworks, UroGen Pharma,
  Mineralys Therapeutics, Harrow, Monte Rosa Therapeutics, Janux Therapeutics.
- `rejected.tsv`: 69 candidates checked and left out (medtech/pharmacy scope, never-contact sites, own sites that
  refused us today, below the bar on chart data, no stated HQ).

## Method
- Walked companiesmarketcap.com's category rankings page by page (robots.txt allows them):
  `/pharmaceuticals/largest-pharmaceutical-companies-by-market-cap/` pages 1-3 and `/biotech/largest-companies-by-market-cap/`
  pages 1-4 (the TASK's `/biotech/largest-biotech-companies-by-market-cap/` URL is a 404; the live biotech URL is listed
  on `/all-categories/`). Read 2026-12-29. Kept rows whose country column is USA or Canada with a current market cap of
  USD 1.0bn or more (below the TASK's 1.5bn guide), and matched them against every `../known_*.tsv` (names and aliases)
  and `rejected_before.tsv`. The currency views (/cad/ etc.) are the same lists in other currencies; there is no
  separate country view for these categories, so the country column was used.
- Notability: each candidate's `/marketcap/` page, the weekly points `{"d":epoch,"m":value}` in the page script (units of
  USD 100,000). Highest weekly market cap in 2025-2026 (cited in each record's sources as the /marketcap/ page):
  Lantheus 7.46bn (2025-05-03), Xenon 6.66bn (2026-07-11), Structure 6.38bn (2026-01-24, not written), GeneDx 4.83bn
  (2025-11-29), Biohaven 4.19bn (2025-02-15), Arcus 3.90bn (2026-06-27), Mineralys 3.41bn (2025-11-29), Nuvation 3.24bn
  (2025-12-20), Immunome 3.24bn (not written), Ocular 3.10bn (2025-12-13), Precigen 3.05bn (2026-10-03), Nurix 2.93bn
  (not written), Intellia 2.75bn (2025-10-25), BioCryst 2.66bn (2026-07-11), NeoGenomics 2.56bn (2026-09-19), Agios
  2.55bn (2025-11-15), Maze 2.42bn (not written), Alamar 2.43bn (not written), UroGen 2.36bn (2026-08-15), Rapport
  2.34bn (2026-08-29), Certara 2.29bn (rejected, scope), Aurinia 2.25bn (2026-09-19), Tyra 2.24bn (2026-04-25),
  Zymeworks 2.13bn (2026-11-07), ANI 2.12bn (2025-09-13), Novavax 2.10bn (2026-10-10), Vir 2.09bn (2026-11-07),
  AnaptysBio 2.02bn (not written), Harrow 2.007bn (2026-02-28).
  Narrow passes on single weekly points (a human may want to confirm): Harrow 2.007bn, AnaptysBio 2.018bn, Vir 2.09bn,
  Novavax 2.10bn, ANI 2.12bn, Zymeworks 2.13bn.

- Extended walk (after the main list): US/Canadian rows between USD 0.55bn and 1.0bn today were checked on the chart
  data too. Passers: Nektar 3.05bn (2026-04-25), Janux 3.16bn (2025-01-04, written), Olema 2.65bn (2025-12-13), Syndax
  2.22bn (2026-04-04), Geron 2.16bn (2025-01-04), Monte Rosa 2.08bn (2026-07-18, written; narrow pass). The other 24
  are in rejected.tsv as below the bar.
- Exchange names in funding_note (Nasdaq or NYSE) come from Wikipedia infoboxes where they exist; for the rest they
  are from general knowledge plus the ticker on companiesmarketcap, so a human may confirm them.

## Sources and reliability
- Firms' own contact, locations and about pages via tools/t.py: HQ and office addresses, founding years (Xenon 1996 on
  its about page, Agios 2008 on its history page, BioCryst 1986 on its home page, Nuvation 2018 and founder David Hung
  on its about page), products where the firm's pages name them (Neuraceq, LUPKYNIS, RaDaR, Jelmyto, Zusduri, IBTROZI on
  nuvationbio.com/our-medicine/, PYRUKYND and AQVESME on agios.com, Nuvaxovid on novavax.com's products page) and
  Purified Cortrophin Gel (ANI's about page links Cortrophin.com). Reliable.
- English Wikipedia infoboxes: founded (GeneDx 2000, Intellia 2014, Precigen 1998, Novavax 1987, NeoGenomics 2002,
  Rapport 2022, Zymeworks 2003, Harrow 2012), GeneDx founders (Sherri Bale, John Compton), BioCryst products (ORLADEYO,
  RAPIVAB), headcounts Novavax 952 (2025) and NeoGenomics 2,200 (2025). The citations behind those two headcounts were
  not opened (a quick parse failed); a human may confirm they are not SEC-only. Intellia's 598 (2023) was not used
  (old, and its footnote is the one used for the 2022 financials, probably the 10-K).
- US Census geocoder: street pins for all US addresses except 20358 Seneca Meadows Parkway (Germantown) and 1800 Owens
  Street (San Francisco), which did not match: city pins with the address kept. Non-US offices are city pins from
  ../known_pins.tsv (Burnaby, Edmonton, Vancouver, Bellevue, Cambridge UK, Shanghai, Beijing, Hangzhou, Saint-Laurent,
  Lund, Berlin, Basel, Fareham, Uppsala) and Bellinzona from its English Wikipedia page.

## Borderline calls for a human
- Lantheus: category biotech (radiopharmaceutical company whose main sales are diagnostic imaging agents); tools_dx is
  arguable. Only Neuraceq is listed as a product (the one brand its pages showed with a mark in my extract).
- Harrow: own site harrow.com answered 403 today, so the record rests on English Wikipedia (HQ Nashville, founded 2012,
  formerly Imprimis Pharmaceuticals) and companiesmarketcap only; HQ is a city pin without a street address. Category
  generics_specialty; its ImprimisRx business is ophthalmic compounding, so a human may judge pharmacy scope.
- Nuvation Bio: contact page lists New York (One Penn Plaza) first among its offices without the word headquarters;
  companiesmarketcap says it is based in New York City. China offices (Shanghai, Beijing, Hangzhou) are from the same
  page.
- Zymeworks: HQ Vancouver per English Wikipedia; its contact page lists Vancouver and Bellevue addresses (and 110 Greene
  St, Suite 300, without a city in my extract: not used).
- Biohaven: contact page lists a British Virgin Islands registered office (not an office) and Biohaven
  Pharmaceuticals, Inc., 215 Church Street, New Haven (used as HQ; companiesmarketcap also says New Haven). Its pages
  still show the Nurtec and Zavzpret marks, which were sold to Pfizer, so products are empty.
- Mineralys: its contact page lists "US Headquarters" in Radnor PA and a "Registered Office" at 501 Boylston St,
  Office 10B128, Boston (a suite-style registered address, not used). Its home page says a product "is now approved"
  without the brand in my extract, so products are empty.
- Ocular Therapeutix, Precigen and Mineralys appear to have marketed products, but my extracts did not show their
  brand names on an allowed page, so products are empty rather than unsourced.
- Tyra and Arcus: descriptions are short because their pages gave little text in my extracts.
- West Pharmaceutical Services (USD 26.5bn), Axogen (4.05bn) and Certara (2.29bn) were rejected as out of scope
  (injectable packaging and delivery components; nerve-repair surgical products; biosimulation software and
  consulting). A human may decide otherwise.

## Kailera and Kardigan (TASK follow-up; review lines are not possible here)
- Kailera Therapeutics: its about and leadership pages (www.kailera.com/about-us/, /leadership/, read 2026-12-29)
  state no founders and no founding year. Address on both pages: 180 Third Ave, 4th Floor, Waltham, MA 02451.
- Kardigan: www.kardigan.bio/about-us/ (read 2026-12-29) names Tassos Gianakakos as "Co-Founder & CEO" but names no
  other co-founder, so the founder list would be incomplete: none should be written. No founding year stated.

## Blocked / refused this wave (now in refused_hosts.txt)
- mazetx.com (403), immunome.com (202), harrow.com (403), alamarbio.com (202), nurixtx.com (403 on its second page),
  nektar.com (403), olema.com (403), geron.com (refused during the site crawl).
- Never-contact list hits, not contacted: tempus.com (Tempus AI), xerispharma.com, liquidia.com.

## Not reached / skipped
- Wrapped up early on the coordinator's instruction (usage limit). Syndax: no address in its HTML; not written.
- GLEIF (legalName and fulltext filters) returned no record for Structure, Immunome, Maze, Nurix or Alamar.
  companiesmarketcap's profile text names their HQ cities (South San Francisco, Bothell, South San Francisco,
  Brisbane CA, Fremont) but I did not write records on that alone.
- Structure Therapeutics (USD 6.38bn peak): structuretx.com has only home, publications and legal pages, no address;
  no English Wikipedia page. A source stating its HQ (South San Francisco per companiesmarketcap) is needed.
- AnaptysBio: anaptysbio.com now presents "Anaptys Royalty Co" (San Diego); not understood in time.
- Immunome, Maze, Nurix, Alamar: own sites refused us; Immunome's Wikipedia title is a gene-set article; the others
  have no English Wikipedia page I tried.
- US and Canadian firms below USD 0.55bn today were not checked against the chart data.
- More offices for Xenon, Intellia, Agios, Arcus and others (careers boards not read).
- Wikipedia titles that returned 404: Xenon Pharmaceuticals, Aurinia Pharmaceuticals, Biohaven, Nuvation Bio, Maze
  Therapeutics, ANI Pharmaceuticals, Tyra Biosciences, Nurix Therapeutics, AnaptysBio, UroGen Pharma, Structure
  Therapeutics, Ocular Therapeutix, Mineralys Therapeutics, Alamar Biosciences, Arcus Biosciences, Vir Biotechnology.

## Process
- Scripts in `scripts/` are my own copies; prior-tools scripts were adapted (paths point only at wv55\bio_cov_us2,
  checked with grep). Background processes: wiki fetch (PID 12307) and geocoder (PID 13951, and one short geocoder
  run); all finished on their own. No web searches used.
