# wave 56, bio_offices_e: notes

Every request went through tools/t.py. No web searches. Scripts in scripts/ (disc.py, pg.py, geo.py copied from wv55 bio_offices_d and repointed to this folder; grep shows no other wave folder).

Stopped past the deadline: the system clock jumped from about 23:25 to 01:30 UTC during a background geocoder call, so I wrapped up at once.

## Written (review.jsonl: 4 records, 23 offices; `python ../check.py review.jsonl bio`: 0 issues)
- DiaSorin (15): own "Diasorin worldwide" page; card classes in the HTML separate production facilities, branches and distributors (the visible "PRODUCTION" label is on every card, distributors included, so it was ignored). 7 plants (Cypress, Stillwater, Dartford, Austin, Madison, Northbrook, Toronto) and 8 own branches. 5 US Census street matches, Dartford by postcodes.io, the rest city pins.
- Jubilant Pharmova (6): Annual Report 2025-26 on its own site (Spokane, Montreal/Kirkland, Roorkee, Nanjangud, Greater Noida, Saint-Julien-en-Genevois); addresses from its contact page.
- Laurus Labs (1): Bengaluru (Laurus Bio LB-1/LB-2) from its Integrated Annual Report 2025-26.
- Zymeworks (1): New York office from its contact page (Census match).

## For a human to check
- Zymeworks New York (110 Greene St, Suite 300): not checked for being a serviced/flex office.
- DiaSorin Toronto (439 University Ave) is listed as a production facility of Luminex Molecular Diagnostics but sits in an office tower; Mississauga, Antony, Mexico City, Tokyo branch addresses are office suites.
- Jubilant: Bengaluru drug discovery centre left out (report says AAALAC-accredited vivarium; in vivo/toxicology work). Jubilant's contact/addresses page is old (pre-demerger Jubilant Life Sciences plants such as Gajraula, Bharuch, Samlaya, Nira, Ambernath now belong to Jubilant Ingrevia): only its addresses for sites the 2025-26 report names were used. Kirkland is pinned as Kirkland, Quebec (report says "Montreal").
- Laurus: Units 8 and 10 are in Rambilli mandal, Anakapalli district (not pinned; Visakhapatnam already held).
- Mirum: affiliate addresses (Rome, Paris, Basel, Amsterdam Kingsfordweg 151) held as possible serviced offices.

## Blocked / not reached
- zhifeishengwu.com robots-denied. PharmaMar and thea.com gave redirect loops. Genmab, Granules, Avantor (vwr.com) script-rendered.
- Not reached: Eurofins, Fosun Pharma, Ipca, STADA (annual report), Granules, H.U. Group, RemeGen, Genmab, Hypera plants, Tecnoquímicas, Samsung Bioepis, Egis, Square, and all barred-site firms (rejected.tsv).
- Wikipedia: 5 page requests at 3 s spacing, no 429s.

Raw downloads (dl/pages, dl/pages2, dl/pdf) deleted after parsing; dl/disc.jsonl, dl/boards.jsonl, dl/geo.jsonl and robots files kept.
