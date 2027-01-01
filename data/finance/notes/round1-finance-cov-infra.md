# finance_cov_infra, wave 63: exchanges, clearing, market data, index and ratings

## Output
- raw.jsonl: 13 records, all category market_infra: Deutsche Börse, B3, Hong Kong Exchanges and Clearing, LSEG, Tradeweb,
  Japan Exchange Group, Cboe Global Markets, TMX Group, MarketAxess, SIX Group, Intercontinental Exchange, Moody's, Euronext.
- rejected.tsv: 26 candidates (refusals, barred hosts, no bar, out of slice).
- Checker: `python ../check_raw_finance.py raw.jsonl` gives 1 flag: SIX Group "no bar shown" (see borderline calls).

## Sources and how reliable they were
- The firms' own contact, locations, offices, history and investor pages (fetched through tools/t.py): good. They are the
  source for every HQ, office and founding year.
- companiesmarketcap.com "largest financial service companies" list, pages 1-4, as served on 2026-12-31: the market
  cap used for bar 1 (ICE 100.3bn, LSEG 66.8, Deutsche Börse 61.3, HKEX 58.1, Cboe 40.1, Tradeweb 26.8, Euronext 19.1,
  JPX 14.1, B3 13.4, TMX 12.3, MarketAxess 5.88; Moody's 81.6). Parsed rows are in dl/cmc_rows.tsv.
- Euronext 2024 Universal Registration Document (euronext.com/en/media/13324/download), section 7.6.1: "Euronext's
  headquarters are located in Amsterdam ... Beursplein 5, and in Paris ... La Défense, 14 Place des Reflets". Euronext
  investor toolbox (euronext.com/en/media/16580/download, figures at 30 Sep 2026) for office cities.
- Moody's 2019 SASB index on moodys.com: "Moody's headquarters is located at 7 World Trade Center". The 2026 IR contact
  page gives the same address. Offices from moodys.com/web/en/us/help-support/offices.html (affiliates such as ICRA,
  KIS and CCXI were left out).
- ICE offices page (ice.com/about/offices) lists Atlanta and New York (NYSE) under "Headquarters". The IR executive page
  says "co-headquartered in Atlanta and New York".
- Geocoding: US Census geocoder (street and number matched) and postcodes.io (UK postcodes). Every other pin is a city
  centre from ../known_pins.tsv.
- Web searches: 4 used (ICE HQ, Moody's HQ, Euronext HQ, DTCC). They only located pages, which I then fetched; no
  search-snippet fact went into a record.

## Refused or blocked (domains now in refused_hosts.txt)
- HTTP 403: cmegroup.com, spglobal.com, nseindia.com, sgx.com (investorrelations.sgx.com), msci.com (ir.msci.com),
  mcxindia.com, factset.com (investor.factset.com), nasdaq.com (ir.nasdaq.com), lme.com, saudiexchange.sa,
  tadawulgroup.sa. HTTP 401: asx.com.au.
- robots.txt denies us: euroclear.com, crisil.com. www.nasdaq.com gave no robots answer.
- Barred by list: bseindia.com, krx.co.kr, morningstar.com, Bloomberg.

## Borderline calls for a human
- SIX Group: unlisted. Its annual-reporting page gives 4,177 employees (FTE) for 2025. Under the wave 59 decision a dated
  FTE of 2,000+ meets the staff bar, but an FTE is not a headcount, so employees is null and the checker flags it.
- Tradeweb: LSEG holds a majority stake, but no page I read says so. parent is left null; a human may set "LSEG".
- ICE: co-headquartered. I used Atlanta as the HQ (listed first; also the corporate secretary's address) and New York
  (11 Wall Street) as an office. I kept the Atlanta pin at city precision because Census matched "5660 Northside Dr NW",
  not "New Northside Drive".
- Euronext: the URD names two headquarters. I used Amsterdam (also the registered office), with Paris (La Défense) as an
  office pinned to the Paris city centre as the URD words it.
- Moody's: the HQ wording comes from a 2019 moodys.com document. The 2026 IR page confirms the address.
- JPX: founded 2013, as its profile states ("Founding: January 1, 2013"). Employees 1,252 is the group-company total
  at 31 Mar 2026.
- Founded is left null for firms formed by merger (B3, HKEX, SIX, Deutsche Börse, Euronext) and where no page I read
  states it (LSEG, Cboe, TMX, Moody's, Tradeweb; Tradeweb's history page shows a bare "1996" with no wording).
- Headcount floors were not used: Deutsche Börse "more than 17,000", LSEG "more than 26,000", Tradeweb "over 1,500",
  MarketAxess "800+", Fitch "over 5,000".
- Deutsche Börse offices: 15 chosen from the 38-city "most important locations by number of employees" page. With no
  exact headcount the record keeps the 15-office cap.
- Moody's Frankfurt is a business-club (serviced) address, so it gets a city pin only.
- Computershare (share registry and corporate trust, USD 19.3bn) is held for a scope decision. Equifax, TransUnion and
  Experian (credit bureaus) are left out as not securities ratings or market data.
- Products are brand names that appear on the firm's pages. Deutsche Börse's Xetra is not listed because the pages I
  read don't name it.

## Not reached
- Refused, so no record: CME Group, S&P Global, Nasdaq, MSCI, FactSet, SGX, ASX, NSE India, MCX, Euroclear, CRISIL,
  Saudi Tadawul Group, LME. Barred: Morningstar, Korea Exchange, BSE, Bloomberg.
- DTCC: no dated exact headcount found, and its 2023 notice gives a "principal place of business" (Jersey City), not
  a headquarters. Fitch Ratings: floor headcount only.
- Enrichment not done: exact headcounts for most firms (only floors found); office lists beyond the HQ for LSEG
  (lseg.com/en/locations is a JS search app), B3, Cboe, SIX and JPX's global offices; street pins in Canada, Japan,
  Switzerland and Hong Kong (the NRCan, GSI, geo.admin and ALS endpoints are not in t.py, and I did not guess API URLs).
- Possible further candidates, not checked: Wind Information (China market data), ISS STOXX (Deutsche Börse
  subsidiary, own brand), the Shanghai and Shenzhen stock exchanges (unlisted, need a dated headcount), SWIFT (scope:
  payments messaging), Hithink RoyalFlush (probably tech).
