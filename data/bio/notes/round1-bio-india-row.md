# bio_india_row, wave 53 (round 1 of the biotech and pharma dataset)

## Output
- raw.jsonl: 18 records (checker `../check_raw_bio.py`: 0 issues). All `generics_specialty`.
  India: Lupin, Torrent Pharmaceuticals, Glenmark Pharmaceuticals, Biocon, Aurobindo Pharma, Zydus Lifesciences,
  Mankind Pharma, Ipca Laboratories, Laurus Labs, Ajanta Pharma, Intas Pharmaceuticals, Wockhardt.
  Rest: Aspen Pharmacare (South Africa), Bausch Health (Canada), Apotex (Canada), Hypera Pharma (Brazil),
  Square Pharmaceuticals (Bangladesh), Jamjoom Pharma (Saudi Arabia).
- rejected.tsv: 18 candidates (robots bars, refusals, other slices, notability).

## Sources and reliability
- Firms' own sites (locations, manufacturing, contact pages): good for Lupin, Torrent, Glenmark, Mankind, Ajanta,
  Bausch Health, Wockhardt; thin (JS pages or no city names) for Aurobindo, Ipca, Intas, Zydus, Laurus, Hypera, Apotex,
  so those records are HQ-only or nearly so.
- companiesmarketcap.com: market caps as of December 2026 (Lupin 10.32bn, Aurobindo 11.88bn, Zydus 13.87bn,
  Torrent 21.07bn, Mankind 12.17bn, Laurus 16.41bn, Glenmark 9.87bn on the pharma ranking, Biocon 7.53bn,
  Ipca 4.92bn, Aspen 4.50bn, Bausch Health 3.22bn). These carry notability for the listed firms.
- Wikipedia infoboxes: founded, founders, HQ city for most firms; notability by headcount for firms without a
  market-cap source: Ajanta 9,628 (March 2025), Intas 25,000+ (2026), Square 7,390 (2016-17), Wockhardt 3,000 (2023),
  Apotex ~8,000 (2023), Hypera 7,515 (Dec 2019). The cited references behind these were not opened, so `employees`
  stays null everywhere (firm-stated figures were floors: Biocon 16,500+, Aspen 9,300+, Zydus 30,000+ group).
- Coordinates: city centres from ../known_pins.tsv or the city's English Wikipedia page; all precision "city", with
  the street address (where the firm gives one) in `address`. No geocoder used.

## Borderline calls for a human
- Biocon: put in generics_specialty (biosimilars are its largest line) rather than biotech. Biocon Biologics kept
  as an alias, not a separate record; Syngene (Biocon's CRDMO) left to bio_cdmo_cro.
- Laurus Labs: generics_specialty (APIs and generic formulations), though it also runs a CDMO arm. Its
  Visakhapatnam site comes from a Wikipedia image caption plus the Visakhapatnam phone code on its own site:
  low confidence.
- Aspen: `founded` 1850 follows Wikipedia (heritage of predecessor Lennon Ltd; the site says "170-year heritage");
  the listed group dates from 1997. HQ given as Durban (own site: Douglas Saunders Drive, La Lucia Ridge, Umhlanga).
  Its Oss (Netherlands) site was dropped for lack of a pin.
- Mankind Pharma: `founded` 1995 from its own site's JSON-LD; Wikipedia says 1991.
- Torrent: Indrad plant pinned at Mehsana (district town) and Bileshwarpura at Kalol, with the village in `address`.
- Glenmark: Taloja R&D centre pinned at Navi Mumbai; the New York office is Ichnos Glenmark Innovation (IGI).
- Bausch Health: tagged generics_specialty; Bausch + Lomb (eye health, largely medtech) stays inside it as a
  controlled unit. Solta Medical offices (aesthetic devices) on the locations page were left out.
- Square Pharmaceuticals and Wockhardt rest on Wikipedia headcounts (older or uncited figures): low confidence.
- Apotex is now listed (own press release, Dec 2026: "Apotex Health Corp. (TSX: APTX)"); no market-cap source found.
- Intas: "Accord Healthcare" (its overseas subsidiaries' brand) was not used as an alias, so it can get its own record.

- Jamjoom Pharma: notability rests on stockanalysis.com (S&P Global data), which gives a market cap of SAR 9.96bn
  at 31 Dec 2025 (about USD 2.66bn at the 3.75 peg; SAR 8.00bn on 28 Dec 2026, about USD 2.13bn). Not one of the
  named market-cap sources, and the USD figure is converted: low confidence. Found with 1 of the 4 allowed web
  searches. Its Qassim office (no city given) and Egypt facility were left out.

## Blocked or refused (wave 53)
- robots.txt bars: alkemlabs.com, eurofarma.com.br, jbpharma.com, alembicpharmaceuticals.com, heteroworld.com,
  abdiibrahim.com.tr, glandpharma.com.
- HTTP 403 (now in refused_hosts.txt): emcure.com, ache.com.br, marketscreener.com.
- natcopharma.co.in returned a page with almost no text (JS); not marked refused by t.py.

## Not reached / leads
- Serum Institute of India and Bharat Biotech: sites readable (HQ Pune, 212/2 Hadapsar; Bharat Biotech corporate
  office Myscape Weave, Hyderabad, plants Genome Valley and Pune), but no stated headcount, valuation or market cap
  was found, so notability is unproven. Biological E. (Wikipedia 2,500, undated; site is JS-only) likewise.
- Kalbe Farma (Indonesia; HQ Jl. Let. Jend Suprapto Kav 4, Jakarta; Wikipedia 16,235 staff in 2021): not written
  because its largest segment may be distribution (wholesale is excluded); needs a segment check.
- Gland Pharma (USD 5.89bn, companiesmarketcap): robots bar; also borderline generics vs CDMO.
- Natco: see rejected.tsv; a 2025-dated market cap of USD 2bn+ from another source would qualify it.
- Not attempted: Beximco (JS site), Eris Lifesciences (JS site), Concord Biotech, MSN Labs, Cadila Pharmaceuticals,
  Micro Labs, Macleods, Incepta, Tecnoquímicas, Laboratorios Bagó, Genomma Lab, Julphar, Tabuk Pharmaceuticals,
  and Singapore and Mexico firms (none found above the bar).
- Products are empty for every record (no marketed-brand lists were read in the time).
