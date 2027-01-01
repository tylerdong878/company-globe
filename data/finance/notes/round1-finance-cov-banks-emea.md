# finance_cov_banks_emea (wave 63): notes

## Output
- `raw.jsonl`: 61 universal/commercial banks headquartered in Europe, the Middle East and Africa (checker: 0 issues).
- `rejected.tsv`: 24 candidates checked and left out or held (reasons per line).
- Scripts in `scripts/` (crawl.py, pass2.py, gleif*.py, build.py + batch1-7.py). Raw crawl extracts in `dl/crawl/` were deleted after use.

## Sources and how reliable they were
- **Notability (bar 1):** every record's market cap comes from companiesmarketcap.com, fetched 2026-12-31: the banks list
  (`/banks/largest-banks-by-market-cap/`, pages 1-3; the page number is in each record's sources) or, for KBC, DNB and
  National Bank of Greece, the Belgium/Norway/Greece country lists. All are above USD 5bn on that date (smallest: Yapı Kredi 5.64bn).
- **HQ:** the bank's own contact/locations/about page where it answered (HSBC, Standard Chartered, NatWest, Deutsche Bank,
  Santander, BBVA, ING, Intesa, Nordea, Danske, Swedbank, Handelsbanken, KBC, FAB, Nedbank, NBK, DIB, RBI). Otherwise the
  GLEIF register's `headquartersAddress` (ISSUED records only; record URL in sources). Those records are `medium` confidence.
- **Founded / founders:** English Wikipedia infoboxes. Where the infobox year is a predecessor's (Standard Chartered 1853,
  BNP Paribas 1848, Nordea 1820, DNB 1822, FirstRand 1838, OTP 1839) or the group came from a later merger (SNB, SEB, Erste,
  RBI), founded is left null. Founders only where the infobox names a person (HSBC: Thomas Sutherland; İşbank: Atatürk).
- **Employees:** only Santander has a dated figure (186,151, "Data as of September 2026", key facts page). Other banks' pages
  give undated, rounded or floor figures (HSBC "about 211,000", ING "more than 60,000", Handelsbanken "more than 12,000",
  Société Générale 110,000, Crédit Agricole 160,000, RBI "around 42.000", BPER "~23,000", Banco BPM 19,000 "today",
  CaixaBank 47,747, Deutsche Bank key-figures 89,879): all left null per the undated-figure rule.
- **Coordinates:** postcodes.io (HSBC, Barclays, NatWest, Standard Chartered London, Deutsche Bank London), IGN Géoplateforme
  (BNP Paribas, Société Générale, Crédit Agricole: housenumber matches), geo.admin.ch (UBS). Everything else is a city pin from
  `../known_pins.tsv` or the city's English Wikipedia page (Boadilla del Monte, Sundbyberg, Modena, Sabadell, Silkeborg,
  Santander). The US Census geocoder matched "1 Columbus Ave" for Deutsche Bank's 1 Columbus Circle, so that office is a
  city pin.

## Refusals and blocks (this wave)
- 403: group.bnpparibas, ubs.com, unicreditgroup.eu, qnb.com, emiratesnbd.com, adcb.com, aib.ie, rabobank.com, eurobank.gr,
  attijariwafabank.com. Bot check: cibeg.com. Near-empty reply: alrajhibank.com.sa (after its first crawl pass).
- No robots.txt answer (stayed away): alahli.com (SNB), grupbancsabadell.com, sab.com, riyadbank.com.
- robots.txt denies us: leumi.co.il (Bank Leumi left out).
- commerzbank.com redirected to a customer login page (no content used).

## Borderline calls for a human
- Banks whose own site refused us or gave no robots answer are written from GLEIF + Wikipedia + companiesmarketcap only:
  UBS, BNP Paribas, UniCredit, QNB, AIB, SNB, Saudi Awwal Bank, Riyad Bank, Banco Sabadell (all `medium`). Drop them if a
  refused or unreachable own site should exclude a firm (the Pharma Mar precedent concerned a firm with no stated HQ).
- GLEIF HQ taken from a branch record of the bank (the branch's legal address abroad, its headquartersAddress at the parent's
  head office): BNP Paribas (16 bd des Italiens, Qatar-branch record), Société Générale (29 bd Haussmann, Monaco-branch record),
  Bankinter (Paseo de la Castellana 29, Portugal-branch record), Akbank (Sabancı Center, Malta-branch record), Mizrahi Tefahot
  (Lod, London-branch record; `low`).
- Barclays: HQ is the GLEIF headquartersAddress and the registered office on home.barclays (1 Churchill Place); no page
  calls it "headquarters". Lloyds: GLEIF HQ is 33 Old Broad Street, London (legal seat The Mound, Edinburgh); own site gave
  no content. SEB: own page gives only "Registered office: Stockholm" and GLEIF a Stockholm postal address (city pin).
- Intesa Sanpaolo: its contacts page calls Turin (Piazza San Carlo 156) the "Head Office" and Milan the secondary registered
  office; HQ set to Turin, Milan added as an office.
- Santander: HQ set to Boadilla del Monte (its footer's "Corporate Headquarters"), legal seat Santander added as an office
  (the history page calls the Hernán Cortés building a regional head office).
- Capitec: HQ from the GLEIF record of Capitec Bank Limited (the operating bank), not the listed holding company.
- Komerční banka: written with parent Société Générale (separately listed, recruits under its own brand).
- Offices: Intesa's foreign branches and BBVA's foreign corporate offices are wholesale/CIB offices from their own network
  and contact pages, not retail branches. HSBC's extra cities come from building captions on its at-a-glance page.
- Category: UBS (largest segment wealth management) kept as universal_bank because the schema names it as an example.
- Mediobanca left for the IB / asset-management agents.

## Not reached
- Emirates NBD, Abu Dhabi Commercial Bank, Abu Dhabi Islamic Bank, Eurobank, Piraeus, Alpha Bank, Israel Discount Bank,
  Garanti BBVA, CIB Egypt, Attijariwafa, Al Rajhi (all need an HQ source; most refused us).
- Boubyan Bank (needs its website confirmed), Bank of Ireland Group (needs an HQ statement), CaixaBank (Valencia vs Barcelona).
- Unlisted groups needing a dated 10,000+ headcount: Groupe BPCE, Crédit Mutuel, Rabobank, DZ Bank, LBBW, Nationwide,
  La Banque Postale. Absa (needs a dated market cap). Investec, Masraf Al Rayan, RAKBANK, Commercial Bank of Dubai,
  First International Bank of Israel, Halkbank and VakıfBank (Turkish state banks), listed subsidiaries (Santander Bank
  Polska, ING Bank Śląski, Erste Bank Polska, QNB Finansbank).
- Office lists are thin for most banks (HQ only for 53 of 61); regional hubs and technology centres (Barclays, HSBC, Lloyds,
  NatWest India/Poland, Santander, ING, Nordea) still need their own pages.
