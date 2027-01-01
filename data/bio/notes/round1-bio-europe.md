# bio_europe, wave 53 (round 1 of the biotech and pharma dataset)

Output: raw.jsonl (31 records, `python ../check_raw_bio.py raw.jsonl` -> 0 issues), rejected.tsv (31 lines + header).
All web requests went through tools/t.py get(). Scripts in scripts/ (wiki.py infobox extractor, site*.py page text
extractor, cmc*.py companiesmarketcap parsers, geo.py Wikipedia city coordinates, build.py record builder).

## Sources and reliability
- companiesmarketcap.com: pharma ranking pages 1-2 and per-firm /marketcap/ pages, all dated "As of December 2026".
  Used for the USD 2bn notability check (it lists Galderma, Sandoz, UCB, CSL, Teva, Genmab, BioNTech, Sobi, Orion,
  Ipsen, Lundbeck, Richter, ALK, Abivax, Rovi, Virbac, BioArctic, Telix in its pharma ranking; argenx 72.7bn,
  Haleon 41.2bn, Ascendis 17.2bn, Jazz 15.3bn, Recordati 11.7bn, Alkermes 11.2bn, Camurus 4.8bn, Hikma 4.6bn,
  Bavarian Nordic 2.8bn, Almirall 2.5bn, Zealand 2.2bn, Fagron 2.1bn from firm pages). Reliable, current.
- Krka: no companiesmarketcap page found; qualifies on headcount (13,261 at 31 March 2026, krka.biz identity card).
- Wikipedia infoboxes (en): founded, founders, HQ, tickers, employees. Employees used only when the infobox cites a
  dated non-SEC source: Galderma 6,500 (WWD, 22 Mar 2024), Sandoz 23,848 (2023 Integrated Annual Report), Genmab
  2,204 (2023 Annual Report), Ipsen 5,300 (FY2024 deck on ipsen.com), Krka 13,261 (as at 31 March 2026, krka.biz identity card page; replaces Wikipedia's 12,810 for 2024), Almirall 1,904
  (2023 results press release), Sobi ~1,900 (FY2025 report; "~" in source, human may prefer null).
- Firms' own sites: contact/location pages for offices (argenx, Ascendis, Sobi, Ipsen, Sandoz, UCB, Lundbeck, Camurus,
  Telix, Rovi, Abivax, Fagron, Alkermes, Jazz, Hikma, Galderma manufacturing page, Richter manufacturing page).
- Coordinates: all city precision, from ../known_pins.tsv or the city's English Wikipedia page (dl/geo.tsv). No
  geocoder was used; street addresses are kept in `address`.

## Blocked / refused (recorded in refused_hosts.txt)
- csl.com (HTTP 429), haleon.com (403), biontech.com (403), zealandpharma.com (403): records written from Wikipedia +
  companiesmarketcap with HQ only, confidence medium. A human may prefer to hold these four.
- grifols.com robots.txt bars us -> Grifols left out (rejected.tsv).
- almirall.com homepage answered 200 with ~212 characters (likely a JS redirect); not used; Almirall's record uses
  Wikipedia (HQ address, founder, products, employees).
- genmab.com, recordati.com /our-offices/, galderma.com /global-presence, tevapharm.com locations: office lists are
  rendered by JavaScript, so those records have HQ (and plants where text named them) only.

## Borderline calls for a human
- Jazz Pharmaceuticals and Alkermes: Dublin HQ but Nasdaq-listed. Written here (European HQ); bio_us_large may also
  write them -> dedupe at merge. CRISPR Therapeutics (Zug, Nasdaq) put in rejected as "other slice" -- please confirm
  someone covers it.
- argenx HQ: Wikipedia says "Breda, Ghent"; I used Ghent (Industriepark Zwijnaarde 7, the operating company's address
  on argenx.com/contact-us); the SE's Amsterdam address is listed as an office.
- Lundbeck HQ city given as Copenhagen (address Ottiliavej 9, 2500 Valby); Sobi HQ Stockholm (own contacts page).
- Rovi HQ: own contact page says "Sede Central" at Calle José Isbert 2, Pozuelo de Alarcón (Madrid), so hq_city is
  Pozuelo de Alarcón; its registered/postal address in Madrid is an office.
- Categories: biotech for argenx, Genmab, BioNTech, UCB, Ipsen, Lundbeck, Ascendis, Sobi, ALK, Camurus, Bavarian
  Nordic, Telix, Zealand, BioArctic, Abivax, CSL, Jazz, Alkermes; generics_specialty for Teva, Sandoz, Haleon
  (consumer health), Galderma (dermatology/aesthetics/consumer skincare), Hikma, Recordati, Orion, Richter, Krka,
  Almirall, Virbac (animal health), Rovi (specialty + CDMO), Fagron (compounding).
- Bavarian Nordic: HQ only on purpose (it makes smallpox/mpox vaccines for governments; I did not pin its plants).
- Teva, BioNTech, Haleon, CSL employees left null: infobox figures cite a 10-K (SEC), a Reuters article (barred) or an
  old annual report that does not match the stated year. UCB's 7,600 (2020) left null as stale and its own about page says only ">10K employees" (floor); Recordati says
  "over 4,700" (floor) -> null; Hikma's own page says "more than 9,400" (floor) -> null.
- Zealand Pharma: description and founders from the Wikipedia lead (re-read 19:41 UTC); the lead says it was founded
  in 1997 as Peptide Probe Technologies ApS while the infobox says 1998 -- I kept 1998 (infobox); a human may prefer 1997.
- Products only where a fetched page named marketed brands; Genmab's list keeps only Genmab-sold Epkinly and Tivdak.

## Not reached
- More offices for UCB, Teva, Genmab, Lundbeck, Orion, Krka, Recordati, CSL (JS-rendered or refused pages).
- Headcounts from annual reports (UCB IAR 2025 PDF is linked from ucb.com; Orion, Richter, Lundbeck reports).
- Candidates not checked: Clarity Pharmaceuticals (no cmc page), Genus, Sonic Healthcare (likely tools_dx/other),
  Vetoquinol, Basilea, Valneva, Pharming (all likely under USD 2bn).
- Krka funding_note says only "Listed (KRKG)": its homepage shows the KRKG quote, but no fetched page named the exchange (Ljubljana).
