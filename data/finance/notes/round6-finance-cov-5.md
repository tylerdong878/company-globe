# Finance coverage, round 5 (wave 72)

## Result
- `raw.jsonl`: 15 new firms. Clarion Partners, Changjiang Securities, IG Group, MEAG, Hartford Funds, Achmea Investment Management, MN, TP ICAP, Kennedy Wilson, Harvest Partners, L Catterton, ODDO BHF, Cetera Financial Group, Industrial Securities, Soochow Securities.
- `review.jsonl`: offices for 15 firms we hold, and exact headcounts for Deutsche Bank and HSBC.

## Sources
- Firms' own pages for offices, HQ and AUM. Best for offices: country.db.com country sites, mizuhogroup.com regional pages, bk.mufg.jp Global Network, hsbc.com contact page (Offices tab), anz.com Institutional contact page, sebgroup.com country pages, smbcgroup.com Americas and EMEA pages.
- api.gleif.org for ISSUED headquarters addresses. companiesmarketcap.com for the market cap bar. ECB reference rates for conversions. Wikipedia for founding years and website links only.
- Headcounts: Deutsche Bank 95,980 at 31 Dec 2025 (Annual Report 2025, headcount table; its 89,879 figure is full-time equivalents). HSBC 211,479 at 31 Dec 2025 is our sum of the 103,086 males and 108,393 females the annual report states; the report gives no single total.

## Borderline, for a human
- Cetera: its page says "principal office" (San Diego), not headquarters; GLEIF still shows El Segundo. AUM USD 294bn is at 31 Dec 2025 and USD 260bn of it is labelled RIA assets, which may follow the regulatory definition. Category asset_manager, though Osaic and LPL are investment_bank.
- TP ICAP: HQ page says "UK and EMEA Headquarters"; the group is registered in St Helier. Market cap is under USD 5bn; it passes on 5,444 staff at 31 Dec 2025.
- Hartford Funds: HQ comes from the management company's GLEIF record.
- MN: EUR 154bn invested against EUR 165bn "advised and managed".
- L Catterton: about USD 40bn in its 2025 Year in Review, with no explicit as-of date.
- Harvest Partners: AUM is a floor, over USD 20bn.
- MEAG New York and Hong Kong, Clarion Lisbon and Dublin: city pins, no street address on the page.
- IG Group: filed as investment_bank although it is an online broker. ODDO BHF: filed as asset_manager. Kennedy Wilson: no funding_note because its ownership was not confirmed.
- Retail Chinese brokers Industrial Securities and Soochow: HQ from GLEIF, matching the address on their own sites.

## Left out because of the 15-office cap
MUFG, SMFG, ANZ, SEB, TPG, Vontobel, Cerberus and BGO list more offices than the cap allows; each review reason names most of them. A dated exact headcount would lift the cap for MUFG, SMFG, ANZ and SEB (SEB says about 18,600, SMFG over 130,000).
Deutsche Bank: no address read for Warsaw, Mumbai, Jakarta, Bangkok, Colombo, Budapest, Milan, Paris, São Paulo. Mizuho: Iselin and Kaohsiung dropped for the cap. HSBC Colombo: no city pin in known_pins.tsv. Moscow and Tehran offices of MUFG, Mizuho and SMFG never added.

## Held
See `rejected.tsv`. Closest to passing: PGIM (HQ conflict), Castlelake (USD 43bn undated), Connor, Clark & Lunn (CAD 231bn undated), QuadReal (98.5bn undated), Heitman (HQ), Capital Securities Beijing (no sourced website), Grupo Aval (HQ), NOBA (HQ), J. Safra Sarasin, Agribank and Banco de la Nación Argentina (no dated headcount).

## Refused this round
permatabank.com, kiwoom.com, insigniafinancial.com.au (403); bankbsi.co.id, sc.com (bot check). All in `refused_hosts.txt`.

## Not reached
- Chinese fund managers (Taikang, Tianhong, CCB Principal, ICBC Credit Suisse, China Merchants Fund, Yinhua, Penghua), Hengfeng Bank, Beijing and Shanghai Rural Commercial Banks.
- Lloyds, Erste, DWS, UOB, Huatai, CSC, Galaxy, Guotai Haitong: home pages are script-only. Nordea's office map needs cookies. CBRE IM, Azimut and IFM office maps are script-only.
- SMBC offices in Asia; AmEx, Synchrony, Danske, Société Générale office lists.
- Web searches used: 3 of 3.
