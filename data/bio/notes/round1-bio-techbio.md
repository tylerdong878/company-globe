# bio_techbio, wave 53 (round 1 of the biotech and pharma dataset)

Every request went through tools/t.py's get() (scripts/f.py is a thin wrapper that saves text extracts; scripts/wiki.py
spaces Wikipedia requests 3.3 s apart). Two web searches used, of four allowed. The extracts in dl/pages were deleted
after parsing.

## Output
- raw.jsonl: 4 records (AbCellera, Relay Therapeutics, Arsenal Biosciences, Cellarity). check_raw_bio.py: 0 issues.
- rejected.tsv: 42 lines (28 in the AI dataset, the rest below the bar, refused, out of scope or another slice).

## Sources and how reliable they were
- Firms' own sites (abcellera.com, relaytx.com, arsenalbio.com, cellarity.com): HQ, offices, founders, funding. Good.
- companiesmarketcap.com: current and year-end market caps (AbCellera USD 3.60bn, Relay USD 5.59bn on 2026-12-28).
  It gives year-end values only, so a firm that crossed USD 2bn for part of a year can't be seen there.
  stockanalysis.com's market-cap page also gives only year-end values.
- en.wikipedia.org/wiki/AbCellera: founded 2012 and the six founders. Its 596-employee figure cites a 10-K (SEC only),
  so employees stay null. AbCellera's own "600+ team members" is a floor, so it also stays null.
- US Census geocoder: street matches for Relay (60 Hampshire St, Cambridge) and Cellarity (101 South St, Somerville).
  NRCan geocoder: street match for AbCellera's Montreal site (7236 Rue Waverly). 150 W 4th Ave Vancouver got no number
  match and 810 Evans Ave returned HTTP 500, so both Vancouver sites keep the city pin.

## Blocked or refused
- eikontx.com: investors.eikontx.com answered 403, so the whole domain is refused (homepage, about and contact pages
  were read before that).
- Soley Therapeutics: www.soleytherapeutics.com answered HTTP 202 (a refusal), and soleytx.com was a near-empty page.
  No record written. A $200m Series C (January 2026) was seen only in search results.

## Borderline calls for a human
- Category: all four records are `techbio`. Relay (clinical-stage oncology, USD 5.59bn) and Arsenal (clinical-stage
  cell therapy) could be `biotech`. Relay is also a US-listed USD 2-10bn biotech, so bio_us_mid may have written it
  too. Dedupe on merge.
- Arsenal Biosciences: its contact page gives only "2108 N St., #18538, Sacramento". That is a mailbox suite, so it is
  not pinned. The HQ (South San Francisco, city pin) comes from the boilerplate in its 2026-08-31 press release.
  Notability rests on its own release of a USD 325m Series C (2024-09). No total is stated, so funding_usd_bn is null.
  It also announced a strategic shift to in vivo CAR T (2026-08-31); it is still active.
- Cellarity: founders are the four people under its About page's "Founders" tab. Avak Kahvejian is styled "Founding CEO"
  there, not co-founder. Total USD 274m comes from its own Series C release (2022-10-04). The About page names John
  Leaman as "President & CFO Cellarity, SCD, Inc.", a possible restructuring not checked further.
- insitro: rejected. Its own Series C release (USD 400m, 2021-03) states no total or valuation, and the USD ~2.4-2.6bn
  valuations seen are third-party estimates (Forge, StockAnalysis). A human may know of a solid news report.
- Schrödinger (a schema example): market cap USD 1.80bn on 2026-12-28, 1.34bn at end-2025 and 1.44bn at end-2024. No
  source seen states USD 2bn or more in 2025-26, so it was rejected. It may have crossed USD 2bn intraday.
- Colossal Biosciences: treated as out of scope (de-extinction and conservation genetics, not medicines). It also owns
  ViaGen (animal cloning), whose sites must never be pinned if it is ever added.
- Industrial and agricultural synthetic biology (Novonesis, Cathay Biotech, Solugen, Pivot Bio) is treated as outside
  this medicines dataset. None were fetched.
- Eikon Therapeutics is now listed (EIKN, USD 0.30bn), so the private-funding test doesn't apply. Rejected.

## Not reached
- Possible techbio firms that other slices may hold, not checked: Mirador Therapeutics, Treeline Biosciences,
  ElevateBio, Cellares, Tessera Therapeutics, Mammoth Biosciences, Septerna, Maze Therapeutics, PeptiDream (Japan
  slice), Evotec and Enamine (CRO slice), Certara (biosimulation software, probably out), Adimab, bit.bio,
  BenevolentAI, Atomwise, EvolutionaryScale.
- Arsenal's founding year, Relay's founding year and employee counts for all four (no non-SEC dated figure found).
