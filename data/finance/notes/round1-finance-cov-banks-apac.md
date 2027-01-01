# finance_cov_banks_apac (wave 63): notes

Universal and commercial banks headquartered in Asia-Pacific. Output: `raw.jsonl` (checker: 0 issues),
`rejected.tsv`. All records are `universal_bank`; notability for every record is bar 1 (listed, market cap
USD 5bn+), read from companiesmarketcap.com's "largest banks by market cap" list pages on 2026-12-31
(page 1, `?page=2`, `?page=3`); that URL is in every record's `sources`.

## Sources and reliability

- **companiesmarketcap.com bank lists** (pages 1-4): reliable for listing and market cap at read date
  (2026-12-31). My regex parse of pages 2-4 may have missed some rows (Vietcombank, VietinBank, Techcombank,
  Sumitomo Mitsui Trust and Shinhan were not found).
- **Firms' own pages** for HQ where they answered: MUFG (company overview, 1-4-5 Marunouchi), SMFG (company
  overview, "Head Office"), Mizuho (head-office page: "corporate headquarters" + consolidated headcount 52,427 at
  31 Mar 2026), ICBC (IR contact address), ABC (contact address), SBI ("headquartered in Mumbai"), Axis
  ("Corporate Office"), Kotak (registered office), OCBC ("Headquartered in Singapore"), Westpac (registered office),
  PSBC (contact address), Yokohama FG (company summary 所在地), Mega FHC (site footer address).
- **GLEIF** (api.gleif.org, ACTIVE/ISSUED records only; its `headquartersAddress`) for HQ addresses where own pages
  were JavaScript-only or did not state one: CCB, BOC, CMB, BoCom, HDFC Bank, DBS, UOB, CBA, NAB, ANZ, BCA, KB,
  Ping An Bank, Bank of Ningbo, CTBC, Japan Post Bank, SPDB, Bank of Nanjing, China Minsheng, Bank of Hangzhou,
  Bank of Beijing, Hua Xia, China Zheshang, Shizuoka FG, Krungsri, TMBThanachart, Hong Leong Bank, RHB, BPI,
  VPBank, E.SUN. Records whose HQ rests on GLEIF alone are `confidence: medium`.
- **Wikipedia** /wiki/ infoboxes (50+38 pages, 3.2 s apart, no 429s): founded years, founders, native names and
  listings cross-check. Employee figures in infoboxes were NOT used (cited sources not opened), so `employees` is
  null everywhere except Mizuho.
- **Japan GSI** geocoder for Tokyo/Shizuoka HQ street addresses (block-level match, precision "address"). All other
  pins are city centres from `../known_pins.tsv` with the street address kept in `address`.

## Borderline calls for a human

- **HQ from GLEIF only, own site refused us:** China Construction Bank (ccb.com near-empty page) and National
  Australia Bank (nab.com.au 403). Written with `confidence: medium`; drop them if a refused own site should
  exclude a firm.
- **ICICI Bank:** GLEIF's HQ field gives the Vadodara registered office (ICICI Bank Tower, Old Padra Road); Wikipedia
  calls Mumbai (ICICI Bank Towers, BKC) the corporate office. I set HQ Mumbai, medium confidence.
- **Agricultural Bank of China:** HQ address is the bank's "Contact Us" address (not labelled HQ); its overview
  page refers to the "Head Office" without an address.
- **Westpac, Kotak:** HQ address is the stated registered office in the HQ city.
- **Yokohama Financial Group** (renamed from Concordia Financial Group; concordia-fg.jp redirects to
  yokohamafg.co.jp): its company summary gives the head-office location in Nihonbashi, Tokyo, though its main bank
  is in Yokohama. companiesmarketcap still lists it as "Concordia Financial Group" (7186.T).
- **Subsidiaries with own brand and listing:** Krungsri (parent set to MUFG), Ping An Bank (parent Ping An
  Insurance), Japan Post Bank (parent Japan Post Holdings).
- **CTBC, Mega, E.SUN** are Taiwanese financial holding companies whose largest subsidiary is a bank (taken as
  universal_bank); Fubon and Cathay (insurance-led) were rejected.
- **MUFG offices:** Singapore is MUFG Bank's stated "Headquarters for Asia"; Shanghai is MUFG Bank (China)'s head
  office; New York (1251 Avenue of the Americas) and London (Ropemaker Place) are wholesale branches listed on MUFG
  Bank's global-network pages, added as major hubs. Drop them if wholesale branches should not count.
- **Industrial Bank of Korea:** state-controlled SME lender (a "special bank" under Korean law) but listed and
  running a commercial/retail network; taken as a commercial bank, not a development bank. Its own corporate-data
  page (head office 79 Eulji-ro, founded 1961, 13,256 employees) is dated 30 Sep 2019; that headcount is the latest
  the page states.
- **Chiba Bank:** 4,428 employees is the bank's non-consolidated figure at 30 Sep 2026 (own company overview); no
  group figure was given.
- **Founded years** follow the firm's own page where it gives one (MUFG 2001, Mizuho 2003, SMFG 2002, ICBC 1984,
  BOC 1912, HDFC Bank 1994, ICICI Bank 1994), else Wikipedia's infobox (single-year rows only).

## Blocked / refused (this wave)

- Refused: nab.com.au (403), ccb.com (near-empty), bri.co.id (bot check), cimb.com, woorifg.com, resona-gr.co.jp,
  bangkokbank.com, kasikornbank.com, fukuoka-fg.com, bdo.com.ph, sbishinseibank.co.jp, firstholding.com.tw (403),
  krungthai.com, bni.co.id, hkbea.com (bot check), cib.com.cn (near-empty).
- No robots answer (stayed away): shinhangroup.com, maybank.com, pbebank.com, pnb.bank.in, bankmandiri.co.id,
  cqrcb.com, taishinholdings.com.tw, hnfhc.com.tw, tcfhc.com.tw, bidv.com.vn; jsbchina.cn and hanafn.com (522).
  cebbank.com's robots.txt denies us.
- **t.py side effect (needs a fix):** canarabank.bank.in answered 202, and t.py's `site()` treats `bank.in` as the
  registrable domain, so `refused_hosts.txt` now blocks every Indian bank on the `.bank.in` second-level domain
  (hdfc.bank.in, icici.bank.in, sbi.bank.in, axis.bank.in, kotak.bank.in, bankofbaroda.bank.in, ...). I did not edit
  the refusal file (auto mode blocked the correction). `bank.in` should be added to t.py's second-level list.
  HDFC/ICICI/SBI/Axis/Kotak pages had been read before the block.

## Not reached (leads)

- Indian banks clearing bar 1 (all on `.bank.in`, now blocked for this agent): Bank of Baroda (USD 16.0bn), Punjab
  National Bank (17.6bn), Union Bank of India (16.1bn), Canara Bank (11.7bn), Indian Bank (12.2bn), Federal Bank,
  IndusInd Bank, AU Small Finance Bank, IDBI Bank, Bank of India, IDFC FIRST Bank, Bank of Maharashtra, Yes Bank,
  RBL Bank, Indian Overseas Bank.
- Shinhan Financial Group, Hana Financial Group, Maybank, Public Bank (own sites gave no robots answer) - held.
- Sumitomo Mitsui Trust Group (HQ known from its own profile; needs a market-cap or headcount source), SinoPac
  (founded 9 May 2002 per its own page; HQ address not found), Bank of Shanghai, Bank of Chengdu, China CITIC Bank, BOC Hong Kong,
  Vietcombank, VietinBank, Techcombank, SCB X, Hang Seng Bank (delisted 2026), Kyoto FG, Hachijuni, Gunma,
  Iyogin, Chang Hwa Bank, Shanghai Commercial and Savings Bank, Bank of Suzhou, Bank of Changsha, Bank of Qingdao,
  HDBank, Halyk Bank (Kazakhstan: Asia-Pacific vs EMEA slice unclear).
- Offices beyond HQ for most records (regional hubs, technology centres): only MUFG, Mizuho, OCBC and ANZ have
  any. DBS, UOB, CBA and the Chinese banks' own sites are JavaScript-heavy.
- Employees: null except Mizuho, Chiba Bank and IBK (infobox figures not used without opening the cited report).
- Final counts: 47 records in raw.jsonl (58 offices), 54 rejections in rejected.tsv; checker 0 issues.
