# finance_cov_more (wave 66): notes

Output: `raw.jsonl` (15 records; `python ../check_raw_finance.py raw.jsonl` gives 0 errors and 4 flags, explained
below), `rejected.tsv` (14 lines). Scripts are in `scripts/`. They were copied from wv63 finance_cov_pc's crawl, build
and gleif scripts, with paths pointed at this folder (grep shows no other wave's folder). Every request went through
`tools/t.py`. The crawl text extracts (`dl/txt`, `dl/crawl.jsonl`) were deleted after use.

## Records written
Investcorp, Hayfin Capital Management, ESR Group, IFM Investors (private capital); Vontobel, Azimut Holding,
St. James's Place, Rathbones, PGIM, Principal Asset Management, Generali Investments, Union Bancaire Privée,
Lord Abbett, Baillie Gifford, Aviva Investors (asset managers).

## Sources and how reliable they were
- Firms' own pages (contact, offices, history, about, results releases): good. They are the source for every AUM
  figure, office list and founding year.
- GLEIF (api.gleif.org), active records, HQ address field: used as the HQ source where no page says "headquarters":
  Investcorp Holdings B.S.C. (c) (Manama), ESR Group Limited (Two Exchange Square, Hong Kong), Hayfin Capital
  Management LLP (65 Davies Street), IFM Investors Pty Ltd (50 Lonsdale Street, Melbourne), Azimut Holding S.p.A.
  (Via Cusani 4, Milan, which its own site also gives as company information), St. James's Place plc (Cirencester),
  Rathbones Group Plc (30 Gresham Street), PGIM, Inc. (28 Liberty Street, New York), Principal Global Investors, LLC
  (711 High Street, Des Moines), Generali Investments Holding S.p.A. (Via Machiavelli 4, Trieste), Baillie Gifford & Co
  (3 Haymarket Square, Edinburgh), Aviva Investors Global Services Limited (80 Fenchurch Street). Vontobel (the
  "Headquartered in Zurich" page plus GLEIF), UBP ("UBP SA - Headquarters", Rue du Rhône 96-98) and Lord Abbett
  ("Jersey City Headquarters") state their HQ on their own pages.
- companiesmarketcap.com financial-services ranking, pages 4 and 5, read 1 Jan 2027 03:15 UTC (31 Dec 2026 US
  time), is the bar-1 source for St. James's Place (USD 6.81bn), Vontobel (5.66bn) and Azimut (5.37bn).
- ECB euro reference rates (eurofxref-hist.zip) for the currency conversions: 30 Sep 2026 USD 1.1355, CHF 0.9478,
  GBP 0.85463; 30 Jun 2026 USD 1.1394; 30 Sep 2025 USD 1.1741, GBP 0.8734.
- Geocoders: US Census, postcodes.io (UK postcodes, as the earlier build script did), geo.admin.ch, IGN
  Géoplateforme. Other offices use city centres from ../known_pins.tsv.

## Borderline calls for a human
- PGIM: the HQ is New York (28 Liberty Street) only because that is PGIM, Inc.'s active GLEIF HQ address. No PGIM page
  I read names an HQ, and its locations page is a script app (no office list). Please check this against Newark
  before merging.
- UBP: CHF 193.5bn is "client assets" in its H1 2026 release. Its home page labels the same figure "Assets under
  management", so I used it as AUM (USD 239.8bn as UBP converts it). Lombard Odier's client-asset figure was not
  treated this way in wave 63 because no page called it AUM.
- Rathbones: the figure is GBP 121.1bn of "funds under management and administration" (FUMA). Baillie Gifford's is
  USD 252bn "managed and advised". Lord Abbett's USD 258bn "total firm and capability AUM" includes some drawn and
  target leverage (its footnote says so). Each note keeps the firm's wording.
- IFM Investors: founded is left null. The heritage page gives 1990 as the origin and says IFM Investors was formed
  in 2004.
- ESR Group: funding_note is null. It is taken to be unlisted (privatised in 2025), but no page I read states that.
  Its offices beyond HQ are not listed (the site says 13 countries).
- St. James's Place: offices are only the HQ and London. Its locations page lists regional offices that allocate
  wealth managers to clients. They may count as adviser storefronts, so I left them out.
- Hayfin: the Stockholm office (c/o TMF Sweden, a corporate-services address) was left out.
- Checker flags: the Doha (Qatar Financial Centre), two Dubai (DIFC) offices and Lord Abbett's Singapore office (Ocean
  Financial Centre) are flagged as "branch or storefront" because "Financial Centre" is in the building names. All of
  them are offices listed on the firms' own contact pages, so I kept them.
- Categories: IFM, ESR, Investcorp and Hayfin are private_capital. Vontobel, UBP, Azimut, SJP and Rathbones are
  asset_manager (wealth and private banking), as the schema does with Julius Baer and Pictet.
- Parents: PGIM is under Prudential Financial, Principal AM under Principal Financial Group, Generali Investments under
  Generali and Aviva Investors under Aviva. All four parents are insurers, so none of them is in the dataset.

## Refused or blocked
- robots.txt denies us: www.aegonam.com (Aegon AM). It is also ROBOTS_DENY on one pgim.com path and lgt.com
  "!logout" (neither was needed).
- www.union-investment.com served a 45-character page (script shell or near-empty). I treated it as a refusal and
  added union-investment.com to refused_hosts.txt by hand.
- HTTP 403 (t.py added the domains to refused_hosts.txt): mackenzieinvestments.com, manulifeim.com, swisslife-am.com.
- No other refusals.

## Web searches used: 0 of 3

## Not reached
- Royal London AM: rlam.com pages give no AUM and no HQ.
- Janus Henderson (no HQ source), Columbia Threadneedle (HQ unclear), M&G (insurer scope) and Lombard Odier (no
  AUM): all held, see rejected.tsv.
- CVC, Vista, Silver Lake, Golub, PAG, Pemberton: still held from wave 63 and not re-checked (no new HQ source route).
- Federated Hermes, Insight Investment, E Fund, Mirae Asset Global Investments, Edward Jones, Farallon, Canyon, the
  Chinese brokers above USD 5bn (Huatai, Guotai Haitong, GF, CSC, China Galaxy and the rest), Royal London AM, Quilter,
  Legal & General's asset-management arm, Manulife Investment Management, Mackenzie and Sumitomo Mitsui Trust AM
  (smtam.jp served a 951-character home page). Daiwa AM and Asset Management One's Japanese pages gave no figures in
  the crawl.
- Offices beyond the HQ for ESR, Azimut, PGIM, Baillie Gifford and Aviva Investors. Exact dated headcounts for every
  firm: the pages give floors only ("2200+", "1,000+", "1,100+").
