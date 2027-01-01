# NOTES: bio_cov_private3, wave 56

## Output
- raw.jsonl: 2 records (Delpharm, Fareva). `python ../check_raw_bio.py raw.jsonl` gives 0 issues.
- rejected.tsv: 6 candidates (plus the header line).
- No web searches used. I ran past the deadline: the clock jumped from about 23:22 to 01:30 UTC between two calls, so I
  stopped at once.

## Sources and reliability
- Delpharm: delpharm.com key-figures page gives "6500 Headcount", turnover of EUR 1bn and 100% management ownership. The
  figure has no date on the page (fetched 2026-12-29), so it is used as current. HQ "Delpharm - DELRIV, Port de Boulogne,
  Face 9 quai du 4 Septembre, 92100 Boulogne-Billancourt" is in the site footer. IGN Geoplateforme gave a housenumber match
  (score 0.745), so the HQ has precision "address". Sites come from its own pages: 17 European plants plus the Leiden
  development centre, and Montreal and Boucherville in Canada. The 15-office cap applies (under 10,000 staff), so I listed
  HQ, Leiden and 13 plants. Left out: Gaillard (no Wikipedia coordinates), Huningue, L'Aigle, Orléans and Saint-Rémy-sur-Avre
  (cap). Founded year and founders are not stated on its own pages (history says only that it began by buying Delmas's
  Tours plant), so both are empty.
- Fareva: fareva.com homepage key figures: "13 000 employees", 42 sites, EUR 2.1bn turnover (undated, fetched 2026-12-29).
  HQ: the legal notice says FAREVA SA has its registered office at 28 place de la Gare, L-1616 Luxembourg. City pin.
  The history page says Bernard Fraisse founded the business in 1981 (as RCI, then FCA, renamed Fareva in 2005).
  Offices: the "Fareva in the world" page lists sites by name only. I pinned only sites whose names give a town: Amboise and
  Pau (pharma, France), Unterach (pharma, Austria), Villa Rica (pharma; the page cites Colombian INVIMA certificates, so
  Villa Rica, Cauca), Itupeva and Louveira (Brazil), Morton Grove (US) and San José Iturbide (Mexico). Fareva Richmond and
  Fareva Mirabel have ambiguous town names and were left out. The Russian site (Interfill Russie) is out by rule.
  Coordinates for every town come from English Wikipedia.

## Borderline calls (for a human)
- Fareva makes cosmetics, make-up and household products as well as medicines and APIs. Its own pages do not say which
  line is largest by revenue. TASK named it as a lead, so I wrote it as cdmo_cro. Drop it if cosmetics turn out to be its
  largest line.
- Both headcounts are undated figures from the firms' own key-figure pages, the same way wave 55 used Zambon's figure.

## Blocked this wave
- aavantgarde.com: HTTP 403 (refused, in refused_hosts.txt). Robots gave no answer: bluejaytx.com, wuxixdc.com.
- fogpharma.com redirects to parabilismed.com (never-contact): not followed.
- companiesmarketcap.com: my guessed slugs (anthem-biosciences, vazyme-biotech, kingmed-diagnostics, dian-diagnostics,
  adicon-holdings, wuxi-xdc) all gave 404. The real slugs are needed.

## Not reached
- Tune Therapeutics (tunetx.com), Noema Pharma (noemapharma.com), GRIN Therapeutics (grintherapeutics.com) and eGenesis
  (egenesisbio.com; HQ city only, since it breeds gene-edited pigs). Their sites answer, but their news pages showed no
  stated total, and their individual releases were not read.
- Anthem Biosciences (anthembio.com answers; listed on the NSE, so it needs the chart-data market-cap bar), KingMed
  Diagnostics (kingmed.com.cn redirects to m.kingmed.com.cn, not followed), Vazyme, Dian Diagnostics and Adicon (listed;
  the market-cap check needs companiesmarketcap slugs).
- FinSMEs REST sweep and the private pharma groups list (Mundipharma and the rest were done in wave 55).
