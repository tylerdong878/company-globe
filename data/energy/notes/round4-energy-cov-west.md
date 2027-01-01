# energy_cov_west, wave 70

Worked 15:16 to about 16:05 UTC on 2027-01-01. All fetches through tools/t.py. No web search used.

## Method and sources
- Market cap bar (USD 5bn at some date in 2025/2026): companiesmarketcap.com year-end tables for each firm's own page; its category and country pages were used to find candidates.
- Headcount bar: exact dated figures from the firm's own annual or sustainability report (page noted below). FTE, rounded and "more than" figures are not written as employees.
- Funding bar: the firm's own announcement or about page.
- HQ: own page or report calling it headquarters or head office, otherwise the firm's own ISSUED GLEIF record.
- Pins: US Census geocoder for streets, postcodes.io for UK postcodes, otherwise city centres from known_pins.tsv or English Wikipedia (precision "city"). Offices only.

## Market cap used (USD bn, end-2025 / end-2026)
AES 10.01/10.73; TXNM 6.41/6.53; National Fuel Gas 7.33/6.75; ONE Gas 4.65/5.38; CNX 5.28/4.99; SM Energy 2.12/7.02; PBF 3.02/7.39; Noble 4.48/6.68; ARC 10.84/13.49; Whitecap 10.34/13.69; Neste 17.08/18.04; Tupras 8.31/12.88; Technip Energies 6.68/6.68; PrairieSky 4.63/5.65; Sunoco 9.97/12.61; Solaris 3.20/7.09; Motor Oil 4.00/5.96; Ithaca 3.58/5.15; Origin 13.10/13.99; APA Group 8.24/9.49; A2A 8.43/7.35; Edison 13.24/8.52; Romgaz 8.91/16.16; Acea 5.48/4.67; New Jersey Resources 4.63/5.29.
BKW about 7.0, DCC about 7.0, Tamarack Valley about 6.1: value on the list page on the day; their year-end rows were not read one by one.
ONE Gas, SM, PBF, Noble, PrairieSky, Solaris, Motor Oil, Ithaca and NJR pass on the end-2026 value only. CNX and Acea pass on the end-2025 value only.

## Headcount used
Vattenfall 20,869 (AR 2025); Statkraft 6,513 (AR 2025 p131); EDF 197,363 (2025 key figures); Hydro-Quebec 23,915 (31 Dec 2025, 21,146 permanent + 2,769 temporary, AR p68); BC Hydro 7,521 (active, 31 Mar 2026); Alliander 8,884 (own staff, AR 2025 p297; 10,837 with agency); Enexis 6,602 (AR 2025 p167); MVV 6,666 (30 Sep 2026); Amprion 3,400 (31 Dec 2025, looks rounded); Aggreko 8,323 (2025 sustainability report p52); Plenitude 2,890 (end-2025, AR p177); SBM Offshore 6,851 (AR 2025); Vallourec 12,269 (31 Dec 2025, URD p109); Viridien 3,136 (URD 2025); Helmerich & Payne 15,700 (FY2025 sustainability report, looks rounded); Stedin 6,188 (end-2025, p192); ESB 9,968 (2025 average, AR p29); Cadent 5,923 (average, year to 31 Mar 2026, p140); Axpo 8,119 (30 Sep 2026, sustainability report p50); Topsoe 2,883 (2025 headcount table, AR p91; the 12-month average is 2,885).

## Funding used
TerraPower USD 650m June 2025 plus USD 830m in 2022; Proxima Fusion EUR 411m at EUR 2.4bn valuation, July 2026; Aalo "USD 300M+" venture capital on its company page (no dated round read; the firm is young, so its rounds fall after 2023); Sunfire EUR 500m in 2024, which includes an EIB loan. See also the last section for late additions.

## Borderline calls
- AES (pending take-private) and TXNM (pending Blackstone purchase) are still listed, so kept.
- Edison is majority EDF, Plenitude is majority Eni; both kept as separate brands with a parent.
- National Fuel Gas and Solaris filed as oil_gas; Solaris's power rental side is growing.
- Vallourec (steel tubes), Aggreko (power rental), DCC Energy (distribution), BKW (half services) and Topsoe (catalysts) are scope calls that went in.
- MVV, SBM, Vallourec, Viridien and H&P pass on staff, not market cap.
- A2A: HQ is the registered office in Brescia; Milan is the management office.
- Aalo: its HQ building also holds manufacturing, so it is pinned at city level with no street. SHINE's HQ is a 105-acre campus with an isotope plant, so it was held rather than pinned.
- SBM Offshore: Marly (CH) and Georgetown (GY) offices dropped for want of a pin.
- Proxima Fusion's Oxford and Zurich sites are offices and labs at Culham and the Paul Scherrer Institute; pinned at city level.

## Refusals
See refused_hosts.txt. newcleo.com and ignitisgrupe.lt were near-empty replies; socar.az was a block page; vopak.com was 429; the rest were 403.

## Not reached
- No offices for firms already held (no review.jsonl).
- Headcounts for ENMAX, EPCOR, Toronto Hydro, Snowy Hydro, Ausgrid, Western Power, Energie AG, Helen, Hafslund, Urenco (AR 2025 downloaded, staff table not found).
- EnerSys (5.65bn at end-2025, HQ 2366 Bernville Road, Reading PA on its own page): scope question, industrial batteries.
- Funding totals for Marvel Fusion, Koloma, Zenobe, Rondo, Mainspring, Type One, Antora, LanzaJet, Radiant, Valar, General Matter, Eavor, Invenergy, Pattern, Arevon, Intersect, Holtec, European Energy, Zelestra.
