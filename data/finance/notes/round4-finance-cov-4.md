# finance_cov_4 (wave 69): notes

Output: `review.jsonl` (20 firms we hold, 210 offices, 2 coordinate fixes; `check.py` 0 issues), `raw.jsonl` (27 new firms,
108 offices: 27 HQs and 81 others; `check_raw_finance.py` 0 issues), `rejected.tsv` (74 lines). 3 of 3 web searches used
(two for Federated Hermes' AUM, one for Dodge & Cox's fact sheet).

## Sources
- Offices: each firm's own office or contact page (URL in every record). City pins: `../known_pins.tsv`, plus Wikipedia
  coordinates for Beirut, Khobar, Oakbrook Terrace, Heerlen, Hartford and Springfield (MA). US street pins: Census geocoder.
- HQ of the new firms: own page for Federated Hermes, Victory Capital, Dodge & Cox, Amova, Bosera, Barings (a photo caption names the
  Charlotte headquarters office; GLEIF agrees) and Bank of Ireland (Group Head Office). For the rest an ISSUED GLEIF record of
  the firm itself, hence `confidence: medium`.
- Market caps: companiesmarketcap.com lists (31 Dec 2026 close), taken from the extracts saved in waves 66 and 67.
- AUM in EUR, CAD and JPY: ECB reference rates of the figure's date.
- GLEIF searches by legal name in the native language (`filter[entity.legalName]`) found ISSUED records that earlier rounds
  missed: the Chinese brokers, Bank of Shanghai, Bank of Changsha, Amova, Asset Management One.

## Borderline calls
- American Express and Synchrony: card lenders, written as `universal_bank` (Capital One is the precedent). AmEx's own network
  makes it partly a payments firm; move it to the tech dataset if you prefer.
- CITIC Securities: GLEIF gives Beijing as the headquarters and Shenzhen as the legal seat; Wikipedia says Shenzhen. Written as
  Beijing, with Shenzhen as an office. Melbourne left out (no address, cap).
- Lloyds: GLEIF gives 33 Old Broad Street; Wikipedia's photo is of 25 Gresham Street. Same city pin either way.
- SEB: GLEIF gives only "Stockholm"; the street comes from Wikipedia.
- Bank of Ireland: its page says Baggot Plaza is the Group Head Office; GLEIF gives 2 College Green. Its UK and Europe country
  pages look stale (they list a unit sold long ago), so only the US offices were added.
- Barclays: 15 offices besides HQ (cap); Amsterdam, Luxembourg, Lisbon, Stockholm, Beijing, Taipei, Calgary, Tel Aviv, Doha,
  Istanbul and Johannesburg are on its pages but left out.
- Barings: 15 besides HQ (cap); about 15 more cities are on its page. AUM is a rounded figure.
- Victory Capital: the figure is "total client assets" (USD 354.1bn), which may include advisory-only assets.
- Fiera Capital: CAD 151.4bn is USD 106.7bn, just above the bar. The figure is preliminary.
- APG: AUM is stated as "over EUR 590bn" at end June 2025. HQ is the group company's GLEIF address in Heerlen; asset management
  is run from Amsterdam.
- Bosera: AUM is two years old (31 December 2024), the latest on its page; its Beijing and Shanghai branches were left out.
- Conning: HQ from GLEIF; AUM is "over USD 190bn" and includes affiliates. Generali Investments owns it.
- Amova: Osaka and Fukuoka left out (called branches); partner firms and AHAM (Malaysia) left out. Frankfurt is a Spaces site
  (city pin only).
- `set_coords` in review.jsonl: Russell Investments (Seattle) and PJT Partners (New York) only.

## For a human to check
- ESR: its page calls Singapore (5 Temasek Boulevard) its Corporate Office; we hold Hong Kong as HQ.
- SIX: its own page gives the headquarters as Pfingstweidstrasse 110, 8005 Zurich; ours says Hardturmstrasse 201.
- General Catalyst: London is now 42 Berners Street (coworking); our address is old.
- HKEX calls Exchange Square its registered office. NatWest's Poland unit closed on 31 Mar 2026 (not added).
- LSEG: Colombo is on its page but was skipped (no pin for Sri Lanka).

## Refusals this round (see refused_hosts.txt)
rbc.com, transunion.com, dfm.ae, pggm.nl, tcw.com, gtcr.com, australiansuper.com, alpha.gr, lasalle.com, santander.cl,
globalxetfs.com. robots.txt denied or gave no answer: Banorte, SinoPac, PNC, KeyBank, BMV, China Merchants Bank, China Merchants
Securities, SPDB, ADX, FirstRand's presence page, Coller Capital, Saudi National Bank, Samsung Asset Management, Deka's PDFs,
data-api.ecb.europa.eu.

## Office pages with no usable list (no offices added)
ICBC, Bank of America, HDFC, ICICI, ING, DNB, Commerzbank, Cboe, Aberdeen, Aviva Investors, Franklin Templeton, DWS, Azimut, SBI,
Standard Bank, UOB, Bradesco, BOCHK, Bank of Communications, Mega, B3, Swedbank, Westpac, Candriam, Elliott. SEB lists countries
only. Veritas and Leonard Green have one office each.

## Not reached
- Virtus (needs a dated AUM; HQ is settled), Asset Management One (same), DekaBank and Zürcher Kantonalbank (dated headcount),
  Edward Jones (dated headcount), Guggenheim (HQ statement; its contact page lists 12 offices).
- Eurizon, Payden & Rygel, Perpetual, Kennedy Lewis, Brown Advisory: home page only.
- China AMC, Harvest, SBI Funds, CI Financial and China Southern only need a dated AUM. Glenmede and the smaller UK wealth
  managers were not tried.
- Offices for the HQ-only Chinese, Indian and Brazilian banks and brokers added this round, and for AmEx, Synchrony, Lloyds
  and SEB. Dated headcounts for most new records.
