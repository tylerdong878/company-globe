# wv72 industrial_offices_west

Offices and R&D centres for European and American industrial firms we held with at most two offices.
Method: homepage, sitemap and location or contact pages of about 187 target firms (every European and American firm except about 30, mostly airlines, railways, airports and miners), all through tools/t.py get(). Redirects were followed by hand, one hop at a time, back through get(). One request at a time per domain. Addresses were checked word by word against the saved pages before the downloads were deleted; the differences left are spelling, transliteration or standard postcodes. Ann Arbor lost a ZIP code the page did not give.
Pins: ../known_pins.tsv, then the city's English Wikipedia page; US Census matches for US streets where the number matched, otherwise the city pin.
Web searches used: 0. All pages read 1 January 2027.

## Judgement calls
- Cities inferred from the street or district: Wacker Korea and Valmet Bundang to Seongnam, Hochtief Glattbrugg to Opfikon, Eastman and GEODIS style suburb addresses kept on the metro city (Castle Hill and Parramatta to Sydney, Soborg and Kastrup to Copenhagen, Bedfordview to Johannesburg, West Perth to Perth).
- Valmet: city pins without addresses; the page labels them sales office or R&D centre.
- Balchem: city names only. Oslo and Grimbergen are on both its regional office list and its plant list.
- Balfour Beatty US: the page names its building teams by city only, so city pins without addresses. Fort Worth, Jacksonville, Charleston, Savannah, Riverside, Ventura and Los Angeles not added.
- Albemarle Taipei is given as a communication address; the plant is elsewhere.
- Brenntag: only sites its finder labels Headquarters (national or regional). Reading PA may share a distribution site.
- Umicore Hanau is an industrial-park address labelled office, R&D and sales. Wacker Allentown and Shanghai are labelled technical centre or administration.
- IDEX Suzhou and Vinhedo are regional offices that may sit with factories.
- Givaudan, Novonesis, Heraeus, GEODIS: untyped address lists, so only office-type addresses (floor, suite, tower, office park) or described offices were taken. Novonesis Durham is labelled RTP office; Davis is an address only, with no description, so it is the weakest of these.
- Smurfit Westrock: head offices, experience centres and sales offices. Richmond VA removed because the page says it makes displays there.
- Metso: only sites its pages type as office, without production, service or distribution.
- Schindler: only companies carrying the Schindler name on a list that is mostly distributors.
- Kone: branch offices with suite addresses only; others may be service depots.
- Freudenberg Mexico City is a business unit office; the rest are regional corporate centres.
- Simpson Kaohsiung is a sourcing office. Tutor Perini offices belong to its units.
- Timken Chinese and Rational Shanghai and Tokyo addresses were translated from the page's own Chinese or Japanese text; so were Honeywell Tokyo and Seoul.

## Left out on purpose
- Coworking or serviced: DuPont Nagoya, Umicore Mumbai, Mondi Stockholm and Prague, JBT Marel Birmingham.
- R&D centres beside plants: Arkema Pierre-Benite, Serquigny, Genay. Croda Campinas.
- All offices in Russia and Belarus. Agents, distributors, c/o and registered-office addresses. Apartment addresses (Mondi Sofia, Madrid, one in Bucharest; Heraeus Bucharest and Lodz, which look like flats).
- KSB: country pages mostly give plants, service shops or partners.
- No pin from the allowed sources: JBT Marel Gardabaer. Ambiguous Portland OR for Skanska and Balfour Beatty.
- Over the 15 cap with no dated headcount on record: Skanska Orlando, Phoenix, Charlotte, Cincinnati, Rockville, Irving, San Antonio, Durham, Conshohocken.

## Refused or denied
- refused_hosts.txt: spie.com (near-empty), kghm.com (403), ies-corporate.com (403), imcdgroup.com (added by hand: 14 country pages came back with only a title; requests stopped there).
- robots.txt denied: Kuehne+Nagel location search pages, Jungheinrich location finder queries, Interpump global presence page.

## Opened but no usable office list
Siemens, BASF, Emerson, ITW, Atlas Copco, SKF, Sandvik, Alfa Laval, Andritz (list loads by script), Assa Abloy, Otis, Carrier, Holcim, Heidelberg Materials, Sika, Hilti, Vinci, PPG, Sherwin-Williams, Covestro, Yara, Anglo American, Glencore, Vale, Kuehne+Nagel, DSV, Maersk, IMCD, Rexel, FedEx, Grainger, Deutsche Bahn, Thyssenkrupp, Aptar, GEA, Outokumpu, Georg Fischer, Rotork, Sulzer, Xylem.

## Not reached
Aena, CSX, Union Pacific, Norfolk Southern, FedEx Freight, Southwest, easyJet, IAG, Heathrow, Getlink, Ferrovie dello Stato, OBB, Vienna Airport, Zurich Airport, Old Dominion, Trex, U-Haul, International Seaways, MP Materials, and the miners Alamos, Aura, Capstone, DPM, Equinox, First Majestic, IAMGOLD, Ivanhoe, Lundin Gold, Penoles. SFS Group and Konecranes lists were read but mix offices with plants and workshops.

## Result
47 firms, 493 offices. `python ../check.py review.jsonl industrial`: 0 issues. 94 street pins, the rest city pins. Raw downloads deleted.
