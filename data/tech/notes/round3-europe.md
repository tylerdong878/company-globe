# Tech coverage, Europe / Israel / Middle East / Africa / Latin America (wave 9)

Checked 2026-12-15, 07:11-07:35 UTC. Scripts in `scripts/` (w1-w4 fetchers, `build.py` writes `raw.jsonl`); caches in `dl/`.
Output: 26 records in `raw.jsonl` (checker: 0 issues), 38 lines in `rejected.tsv`.

## Sources and reliability

- **en.wikipedia.org infoboxes** (founded, founders, HQ, dated employee figures, listing): main source for every record.
  Many first requests got HTTP 429; a slower retry (2.5 s spacing, one 8 s back-off) recovered most. Employee years
  as the infobox states them: Hexagon 2025, Evolution 2023, Flutter 2024, Experian 2026, Sage 2025, Embracer 2026,
  Playtech 2025, Entain 2025, Edenred February 2022, HelloFresh 2025, Flink 2021, Zilch 2024, AVEVA 2022,
  CompuGroup Medical 2023, DATEV 2025, Comarch 2026, Veepee 2023, Coolblue 2022.
- **Wikipedia "List of unicorn startup companies"** (2026-12-15): valuation and month for Blockchain.com ($5.2bn, March
  2021), Zepz ($5bn, August 2021), Odoo ($2.63bn, July 2021), Zilch ($2bn, November 2021), plus the rejected firms'
  figures. Flix ($3bn, June 2021), Flink ($2.1bn, end-2021), Cegid (EUR 5.5bn, 2021 KKR stake) and Software AG (EUR
  2.4bn Silver Lake deal, 2023) come from sentences on their own Wikipedia pages.
- **companiesmarketcap.com** year-end history pages (2026-12-15) for the $10bn test: Hexagon $31.96bn (end-2025),
  Evolution $13.50bn (end-2025), Flutter $38.65bn (end-2025), Experian $41.73bn (end-2025), Elm Company $15.77bn
  (end-2025) and $24.22bn (end-2024). Its country ranking pages parsed only partly (row markup), so slugs for
  Talabat, Sage and Embracer were not found; Sage, Embracer, Playtech, Entain, Edenred and HelloFresh qualify on
  headcount instead.
- **odoo.com/contactus** (firm's own page): Odoo's office list with street addresses (used for its 15 offices).
- Blocked or unusable: sorare.com pages render no text; es.wikipedia infobox (Clip) not parsed by the script.

## Borderline calls for a human

- **Gambling firms** (Evolution AB, Flutter Entertainment, Playtech, Entain) are filed as `consumer_internet` with tag
  `gambling`; DraftKings was earlier rejected only on market cap, so gambling was treated as in scope. Evolution and
  Playtech are B2B game suppliers; Entain's 30,000 staff include retail betting shops. Drop them if gambling is out.
- **Flutter Entertainment:** Wikipedia gives Dublin (registered) and New York City (operational); HQ set to Dublin,
  New York added as an office. The US agents may also want it.
- **Experian** filed as `fintech` (credit data and decisioning, like FICO); it could be seen as business services.
- **Elm Company** (Riyadh) qualifies on market cap but may count as IT services; its 2,500 employees figure is undated,
  so `employees` is null.
- **Odoo HQ** is inferred: the contact page lists the Belgian sites first and Grand-Rosiere (Chaussee de Namur 40,
  municipality of Ramillies) as its R&D farm; no page read says "headquarters". Wikipedia also cites a later $5.26bn
  valuation from secondary sales (date not captured), so the note uses the July 2021 figure.
- **Comarch** qualifies only on "5000 (2026)" / "approximately 5,000"; **Veepee** on "5.000 (2023)".
- **Software AG:** Wikipedia gives 2,000 FTE (2022), which looks low; left null. It qualifies on the 2023 Silver Lake
  takeover value. **Cegid:** "5,000+ (2026)" is a floor, so `employees` is null.
- **Acronis** (Schaffhausen) qualifies on "a valuation of over $2.5 billion" after a 2021 round led by CVC (Wikipedia, month not
  given); its founder Serg Bell is listed as "(Primary)", so other founders may exist; employees "1800+" left null. Swiss-registered,
  not treated as a Russian company.
- **Coolblue** (6,114 employees, 2022) is an online retailer that also runs physical stores; filed as `consumer_internet`.
- **AVEVA** is a Schneider Electric subsidiary recruiting under its own brand from Cambridge (`parent` set).
- **Zepz:** HQ, founders and founding year are WorldRemit's (Zepz is WorldRemit's renamed parent).
- **Flink:** 12,000 employees (2021) include riders.
- Products are only those named in the sources read; most records leave `products` empty.
- All offices use city-centre coordinates from each city's English Wikipedia page (`precision: "city"`); Odoo's office
  street addresses are kept in `address`.

## Not reached

Office lists for all big firms except Odoo and Flutter (HQ-only records); Talabat's market cap; HQ cities for Sorare,
ManoMano, PayFit, Bitso, Clip, OPay, Nord Security and Aiven (the firms' own legal pages would settle them);
Tabby and Pennylane valuation announcements; Ocado headcount; Adevinta, Access Group, Zucchetti, TeamSystem, Coolblue,
Picnic, Lendable and Latin American unicorns without en Wikipedia pages (Nuvemshop, Hotmart, CloudWalk, Unico).
