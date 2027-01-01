# finance_cov_banks2 (wave 66): notes

## Output
- `raw.jsonl`: 22 new universal/commercial banks (checker `../check_raw_finance.py`: 0 issues).
- `review.jsonl`: 1 review record (Société Générale: 11 offices added from its own locations page). `../check.py`
  does not know the finance vertical (it falls back to the quant firm list and reports UNKNOWN NAME), so I ran a copy,
  `scripts/check_fin.py`, whose only change points "finance" at `data/finance/finance_firms.json`: 0 issues.
- `rejected.tsv`: 41 candidates left out or held, with reasons.

## Sources and how reliable they were
- **Notability (bar 1) for every record:** companiesmarketcap.com's "largest banks by market cap" list, pages 1-3
  (page URL in each record's sources), read 2026-12-31 22:12 US Eastern (2027-01-01 03:12 UTC), so the figures are
  the 2026-12-31 close. All records are above USD 5bn (smallest: HDBank 5.20bn).
- **HQ:** own page where one states it: China CITIC Bank (homepage footer "总行地址" 10 Guanghua Road, Beijing) and
  Union Bank of India (profile page: "registered and corporate headquarters ... Nariman Point area of Mumbai") and
  Bank of Chengdu (homepage footer "总行地址" 16 Xiyu Street, Qingyang District, Chengdu; no founded year: Wikipedia title 404).
  Everything else rests on an ACTIVE/ISSUED GLEIF record's headquartersAddress (record URL in sources), so those are
  `confidence: medium`. Every firm's own homepage was fetched first and answered (no refusal) before a record was written.
- **Founded / founders / listing:** English Wikipedia infoboxes (3.2 s apart, no 429s). Gunma Bank and HDBank pages
  returned 404 under the titles tried: founded left null.
- **Employees:** null everywhere. Union Bank of India's profile gives "73,900+ employees" (floor: not used).
- **Coordinates:** street pins from the US Census geocoder (Old National, 1 Main St Evansville; SocGen 245 Park Ave),
  geo.admin.ch (LUKB Pilatusstrasse 12; BCV Place Saint-François 14), Hong Kong ALS (BOCHK Bank of China Tower,
  1 Garden Road; SocGen Three Pacific Place) and Japan GSI (Gunma Bank 元総社町194; SocGen Marunouchi 1-1-1, block-level
  match). Everything else is a city pin from `../known_pins.tsv` or the city's Wikipedia page (Rishon LeZion,
  Ras Al Khaimah), with the street address kept in `address`. postcodes.io gave no robots answer this wave (London is a
  city pin).

## Borderline calls for a human
- **GLEIF-only HQs** (medium): BOC Hong Kong, ADIB (PO-box record, street only), Boubyan, Israel Discount, Commercial
  Bank of Dubai (PO box only: address null), LUKB, Garanti BBVA, Old National, Mizrahi-Tefahot, BCV, Credem, RAKBANK,
  Gunma, HDBank, Bank Muscat, Millennium bcp, IDFC FIRST, Oberbank (its impressum page has a "Head Office:" label;
  the address itself came from GLEIF), Bank Millennium.
- **China CITIC Bank:** its main GLEIF record is LAPSED; HQ comes from its own homepage footer; the London-branch GLEIF
  record (ACTIVE) gives the same head-office address. Parent set to CITIC Limited (Wikipedia infobox).
- **Garanti BBVA:** HQ from the GLEIF record of its Malta branch (headquartersAddress = Istanbul head office). Parent
  left null because no page I read states BBVA's ownership; a human may set parent BBVA. Bank Millennium (Poland)
  likewise left without parent (Millennium bcp owns it by common knowledge, not by a page read).
- **Israel Discount Bank:** GLEIF HQ is 1 Discount Street, Rishon LeZion; Wikipedia still says Discount Bank Tower,
  Tel Aviv. Rishon LeZion used.
- **Mizrahi-Tefahot:** GLEIF HQ Lod (13 Aba Hillel Silver); Wikipedia says Ramat Gan. Lod used.
- **Old National:** GLEIF HQ Evansville; Wikipedia lists Chicago and Evansville as headquarters, so Chicago was added
  as an office.
- **Millennium bcp:** GLEIF and Wikipedia both give Porto (Praça D. João I 28); its operations centre at Taguspark
  (Oeiras) was not added (no page read).
- **BOC Hong Kong:** record is the listed holding (BOC Hong Kong (Holdings), HKEX 2388) with Bank of China (Hong Kong)
  as alias; parent Bank of China (66.06% per Wikipedia). Founded left null (1964 legal entity vs 2001 current name).
- **Union Bank of India:** founders given as the profile page names him ("Seth Sitaram Poddar", inception credited to
  his leadership).
- **Société Générale review:** offices are its CIB branches and two Global Solution Centres from its own locations
  page; Ayvens, leasing, insurance and retail-subsidiary entries were skipped.
- **First National of Nebraska:** OTC-quoted only (USD 5.24bn): held (bar 1 says "listed on a stock exchange").
- **KakaoBank:** scope call (internet bank in the Kakao group; Kakao is in known_tech).

## Refusals and blocks (this wave)
- HTTP 403: alphaholdings.gr, halykbank.kz, glacierbancorp.com, bancatransilvania.ro, unicajabanco.com, 82bank.co.jp,
  rlb.dk (Ringkjøbing Landbobank), bankofindia.bank.in, au.bank.in.
- Radware bot-check page (t.py did not flag it; added to refused_hosts.txt by hand): federal.bank.in (Federal Bank).
- robots.txt denies us: qdccb.com (Bank of Qingdao).
- No robots.txt answer (stayed away): scsb.com.tw, indusind.com, yes.bank.in, bankofmaharashtra.bank.in,
  api.postcodes.io.
- piraeusholdings.gr gave no reply within the crawl window.
- t.py now treats `bank.in` as a second-level domain, so one Indian bank's refusal no longer blocks the others.

## Not reached
- Barclays, Lloyds, SEB: re-checked; home.barclays gives only a registered office, Lloyds' who-we-are page no HQ, SEB's
  about page 404. Still held.
- Bank of Baroda, Indian Bank, IDBI Bank, Indian Overseas Bank, Punjab National Bank, RBL Bank (HQ statements).
- Banco do Brasil, Banorte, Davivienda, Grupo Aval, Banco General, Valley National, Prosperity, Comerica (check the
  Fifth Third acquisition first), Central Bancompany.
- SinoPac, Bank of Shanghai, Chang Hwa, Bank of Suzhou, Bank of Changsha,
  Vietcombank, VietinBank, Techcombank, Sumitomo Mitsui Trust (no market-cap source yet), Kyoto FG, Iyogin.
- BAWAG, Masraf Al Rayan, Banca Mediolanum and Banca Generali (scope: bank vs wealth manager), Halkbank.
- Office hubs for the other HQ-only banks (Wells Fargo, U.S. Bancorp, Truist, BofA, SMFG, SBI, HDFC, ING, Erste):
  their pages read this round gave no hub list (BofA's "local presence" page lists retail markets only).
- Dated headcounts for every new record.
