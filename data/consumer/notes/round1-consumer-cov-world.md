# consumer_cov_world, wave 71 (Europe)

54 new firms, 125 offices (54 HQs, 71 others), all in Europe. The checker reports 0 issues.
No Asia-Pacific, African or Middle Eastern records were written before the region was narrowed. Türkiye's BİM is kept as European-list retail; drop it if consumer_cov_asia also has it.
Adidas was written before sporting goods moved to consumer_cov_hosp; check for a duplicate there.

## Sources
- HQ: the firm's own contact, company or annual-report page, or the firm's own ISSUED GLEIF record.
- Notability: companiesmarketcap.com yearly tables (end-2025, end-2026), or dated revenue or staff on the firm's own pages.
- Founding years and founders: English Wikipedia. They are the weakest facts here.
- Coordinates: postcodes.io (GB), data.geopf.fr (FR), geo.admin.ch (CH); everything else is a city pin from known_pins.tsv or the city's Wikipedia page.
- Web searches used: 3 (Mango, Rossmann and Deichmann revenue). The Mango and Rossmann figures, and Deichmann's 8.9bn, were then read on the firms' own pages.

## Borderline calls
- Staff figures that need care: H&M Group 130,000 and Rossmann 67,700 are round but dated and unhedged. Fielmann 23,807, Royal Unibrew 4,352 and Puig 11,553 are 2025 averages; Royal Unibrew's report does not say whether its figure is headcount or FTE. Jumbo 44,485 (end 2025) includes on-call and hired-in staff and excludes franchisees.
- Colruyt Group 31,266 (31 March 2026): the annual report's table has one headcount row and one FTE row, and PDF text extraction ran them together. I took the first, larger row as headcount. Check p. 33 by eye.
- Danone 88,670: the URD's text gives it as current, and its table lists 89,528 (2024) and 88,670 (2025).
- Arla Foods 23,502 is total headcount at the end of 2025; the report also uses 22,052 elsewhere. The HQ address is GLEIF's; the pin is Aarhus city, as no page for Viby J was found.
- Danish Crown: its 22,521 is an FTE figure, so `employees` is null. The bar is revenue.
- Deichmann: its press page says revenue of "rund 8,9 Milliarden Euro" for 2025. Search results described that as gross (about 7.6bn net); not checked.
- NorgesGruppen: 2025 revenue comes from the full-year column of its first-half 2026 report (the 2025 annual report PDF did not load).
- S Group: HQ is the GLEIF address of SOK, its central cooperative; revenue and staff are for the whole group, which also runs hotels and restaurants.
- L'Oréal: HQ is Clichy (its 2025 annual report says "Headquarters: 41, rue Martre"). GLEIF gives 14 rue Royale, Paris, the legal seat, so GLEIF is not cited.
- Hugo Boss: HQ is Holy-Allee 3 per its own contact page; GLEIF gives Dieselstraße 12. Listed country offices in smaller places (Cremorne, Concord, Macau, Tallinn, Athens, Riga, Coldrerio) are left out.
- Reckitt: HQ is Slough per GLEIF; Wikipedia says Stockley Park.
- JDE Peet's: parent Keurig Dr Pepper, no funding note.
- Mowi and SalMar: HQ only, no farms or plants.

## Held (no record)
- AB InBev: GLEIF gives Grand-Place 1, Brussels, the legal seat; no own page naming Leuven as HQ was found.
- Żabka: only the Luxembourg legal seat is sourced; it operates from Poznań.
- Schwarz Group: EUR 185.6bn in fiscal 2025, but Neckarsulm appears only in the site's legal notice.
- Lactalis: EUR 31.2bn in 2025, but its legal page gives only a registered seat in Laval and its GLEIF record is LAPSED.
- John Lewis Partnership: 63,800 Partners at year end 2025/26, but 1 Drummond Gate is given only as the registered office.
- Ermenegildo Zegna: 7,437 employees at the end of 2025, but its GLEIF address mixes Valdilana and Amsterdam.
- Auchan Retail: HQ sourced (200 rue de la Recherche, Villeneuve-d'Ascq) with country offices; no dated revenue found.
- Musgrave: EUR 5.5bn in 2025, GLEIF LAPSED, no head office named. Valora: CHF 2.9bn is "external sales", not revenue.
- ICA Gruppen: head office sourced (Kolonnvägen 20, Solna); only the last four months' 2025 sales were found.
- E.Leclerc, Adeo: undated staff figures. Adeo's GLEIF address is in Le Havre, and looks wrong for the group.
- Puma (about 20,000 staff), Dunelm (about 12,000), Glanbia, Fnac Darty: market cap under USD 5bn and no exact dated headcount.

## Refusals
See refused_hosts.txt. robots.txt bars us: Carlsberg, JD Sports. robots.txt did not answer: Swatch Group, Electrolux, Esselunga.

## Leads for consumer_cov_hosp (HQ seen, no record written)
Accor (Issy-les-Moulineaux), IHG (Windsor), Sodexo (Issy-les-Moulineaux), Whitbread (Houghton Regis), TUI (Hanover), Wetherspoon (Watford), De'Longhi (Treviso), BSH (Munich; EUR 15bn in 2025), Vorwerk (Wuppertal), Ingka Group (Leiden; EUR 41.4bn in fiscal 2026), JYSK (Brabrand; DKK 52.3bn in fiscal 2026), Decathlon (Villeneuve-d'Ascq; EUR 16.8bn in 2025). Not checked further: SEB, Dometic, Scandic, Elior, Trigano, AmRest, Maisons du Monde, Greggs.

## Not reached
- Revenue or staff still to find: Salling Group (the 2025 annual report PDF did not load), Bestseller, Reitan Retail (PDF did not load), Morrisons, Boots, Dr. Oetker, Action, Les Mousquetaires, Bel, B&M, WHSmith, Currys, Cranswick, Südzucker, Ceconomy, Savencia, Bonduelle, Ferragamo, OVS, Ebro, Migros Ticaret, Dole, Clas Ohlson, Hilton Food, Viscofan, CCC.
- Most firms have only an HQ pin. Regional and country offices for the big groups (L'Oréal, LVMH, Danone, Heineken, Diageo, Ahold Delhaize, Ferrero and others) need a second pass.
- 41 of 54 records have no staff figure.
