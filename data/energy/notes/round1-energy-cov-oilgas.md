# wv67 energy_cov_oilgas: NOTES

## Method and sources
- Probe script (scripts/probe.py, probe2.py) read each lead's own homepage through tools/t.py (robots + refusal check),
  GLEIF's lei-records API filtered by exact legal name (ISSUED records only; HQ address), companiesmarketcap.com
  per-firm `/marketcap/` pages (end-of-year table: end-2025 and end-2026 values), and the English Wikipedia infobox
  (founding year only).
- HQ source: an ISSUED GLEIF headquarters address (TASK allows it), or the firm's own homepage where it states its HQ
  (Valero: "Valero Headquarters 1 Valero Way San Antonio"; Cenovus: "headquartered in Calgary").
- Pins: US street addresses through the US Census geocoder (street-and-number matches only); all others city centres
  from ../known_pins.tsv with the street address kept in `address`.
- Market caps (companiesmarketcap end-2025 / end-2026): Shell $207.43B/$274.64B, Petrobras $74.43B/$105.55B, Equinor
  $57.74B/$91.03B, Eni $56.06B/$74.30B, ConocoPhillips $114.32B/$161.08B, Occidental $39.26B/$52.53B, EOG
  $56.51B/$76.59B, CNRL $68.35B/$93.81B, Enbridge $103.75B/$109.96B, SLB $56.45B/$69.41B, Kinder Morgan
  $60.49B/$75.87B, Williams $72.68B/$93.52B, TC Energy $58.21B/$71.77B, Energy Transfer $55.79B/$67.61B, Cheniere
  $41.60B/$64.24B, Valero $50.94B/$101.93B, Woodside $30.14B/$40.96B, OMV $18.09B/$24.30B, Cenovus $31.52B/$48.45B,
  Galp $12.43B/$14.68B. All far above the USD 5bn bar.
- Employees left null everywhere: Wikipedia infobox headcounts were not opened at their cited source (wave 56 rule),
  and no dated figure was read on an own page in the time.
- Founders left [] everywhere: the infobox parse showed only first lines (e.g. Energy Transfer, Kinder Morgan have
  co-founders), so no complete list was copied.

## Borderline calls
- ConocoPhillips and SLB: `founded` null (ConocoPhillips formed by the 2002 merger, like ATI's wave 60 call; SLB's
  Wikipedia title "SLB (company)" answered 404 and no other founding source was read).
- Occidental: GLEIF gives "5 Greenway Plaza, Suite 110"; the Census matched "5 E GREENWAY PLZ, HOUSTON, TX, 77046"
  (same number and plaza; pinned at address precision). Cheniere: Census matched "845 TEXAS ST" for "845 Texas
  Avenue" (street type differs), so Cheniere got a Houston city pin. Williams: "One Williams Center" had no Census
  match: Tulsa city pin.
- Canadian Natural Resources: GLEIF HQ is 400 4 Ave SW, Calgary, while Wikipedia gives Bankers Hall East; GLEIF used
  (city pin either way).
- Petrobras: GLEIF's HQ address line is only "CENTRO" (district), Rio de Janeiro 20231-030: city pin.
- Shell: GLEIF HQ "Shell Centre", London SE1 7NA: London city pin (no street-and-number geocode).
- Cheniere's listing written as NYSE (LNG); companiesmarketcap gives only the ticker.

## Refusals (this run)
- HTTP 403: chevron.com, totalenergies.com, exxonmobil.com, suncor.com, marathonpetroleum.com, bp.com, imperialoil.ca
  (all in refused_hosts.txt). robots.txt deny: www.aramco.com, www.sinopec.com.

## Later batches (probe3.py, probe4.py, write2-4.py)
- HQ from the firm's own page: Repsol (contact page "Corporate headquarters - Repsol Campus, C/ Mendez Álvaro 44"),
  Santos (contact page "Registered and Head Office ... 60 Flinders Street Adelaide"), Aker BP (contact page "Head office
  Fornebu"; GLEIF Oksenøyveien 10, Lysaker), Pembina, Tourmaline, Keyera (contact pages "Head office"), Devon (homepage
  "Corporate Headquarters Three Memorial City Plaza 840 Gessner"), HF Sinclair (contact page "Corporate ... 2323 Victory
  Ave."), DT Midstream (homepage "Main Office Locations: Headquarters 500 Woodward Ave, Detroit" plus Canonsburg, Houston,
  Tulsa), Phillips 66 (corporate-locations page: Houston Headquarters; Bartlesville Business Operations and Innovation
  Center and Research Center; corporate offices in Singapore, Calgary, London), Saipem (offices-contacts page "SAIPEM
  S.P.A. (HEAD OFFICE) Via Luigi Russolo 5, Milano"; 15 executive offices from the same page, yards, bases and plants
  left out: Nantong, Qingdao, Karimun, Guyana facility, Schiedam base, Port Harcourt base, Saint-Félicien plant).
- HQ from ISSUED GLEIF records only: Ecopetrol, YPF, ONEOK, Vår Energi, MOL, EQT, APA, Ovintiv, Permian Resources,
  Plains All American, GAIL, Venture Global, Antero, Oil India, South Bow, Petronet LNG.
- Expand Energy: own contact page lists "Houston Corporate Office Address 10000 Energy Drive Spring, TX" and an
  Oklahoma City corporate office; GLEIF HQ is the Spring address, so hq_city is Spring.
- Market caps (companiesmarketcap end-2025 / end-2026): Repsol $20.62B/$31.17B, Santos $13.29B/$20.32B, Ecopetrol
  $20.78B/$25.45B, YPF $15.28B/$14.85B, Devon $22.64B/$49.68B, ONEOK $45.87B/$59.82B, Aker BP $16.14B/$19.77B,
  Pembina $22.04B/$30.55B, Tourmaline $17.22B/$16.95B, Expand $26.07B/$19.89B, Vår Energi $7.87B/$12.16B, MOL
  $7.05B/$11.20B, Phillips 66 $51.62B/$98.61B, EQT $33.65B/$30.49B, APA $8.65B/$14.07B, Ovintiv $9.61B/$15.62B, Permian
  Resources $10.24B/$17.35B, Plains $12.45B/$17.43B, HF Sinclair $8.58B/$14.93B, GAIL $12.51B/$12.77B, Venture Global
  $17.01B/$29.10B, DT Midstream $12.24B/$13.03B, Keyera $7.36B/$11.62B, Saipem $5.59B/$11.17B, Antero $10.52B/$10.51B,
  Oil India $7.69B/$7.28B, South Bow $5.90B/$7.61B, Petronet LNG $4.70B/$5.48B (qualifies on the end-2026 value only).
- Founded left null where the infobox year belongs to a predecessor or merger (Phillips 66 "1927 brand & original
  company", HF Sinclair, MOL "1957 National Oil and Gas Trust", Ecopetrol's infobox "1921" looked wrong) or no page was
  read (Permian Resources, GAIL, Venture Global, DT Midstream, South Bow).
- Pins: APA's Census match came back with ZIP 77043 (GLEIF 77042), so APA got a Houston city pin; Devon's Census match was
  "840 GESSNER DR" for "Gessner Road" (city pin). Venture Global matched "1001 19TH ST N, ARLINGTON, VA 22209" (address
  pin). Bartlesville, Sandnes and Canonsburg city centres from their English Wikipedia pages.
- Saipem: its merger with Subsea7 was announced for 2026; its own site still presents Saipem S.p.A. with the Milan head
  office, so the record is under Saipem. A human may want to check whether the combined company now trades as Saipem7.
- Ecopetrol, YPF, Petrobras, Equinor, Oil India and GAIL are listed and state-controlled (tag state_owned kept with the
  listing in funding_note).

## Refusals (later batches)
- HTTP 403: targaresources.com, diamondbackenergy.com, weatherford.com, mplx.com, subsea7.com. Block page: iocl.com.
  robots deny: www.hindustanpetroleum.com. No answer: www.orlen.pl.

## Not reached (leads for the next round)
- Own-site HQ not found in time: Halliburton (GLEIF HQ is a PO box; homepage "40K+ employees" is a floor), Baker Hughes
  (no parent GLEIF match), PetroChina (GLEIF LAPSED; own site answers, contact page had no HQ line), Western Midstream
  (no GLEIF; NYSE: WES), ADNOC Gas ($73.98B end-2025; no HQ page read), ADNOC Drilling (no market-cap page found),
  Inpex, ENEOS, Idemitsu, SK Innovation, Cosmo Energy (GLEIF exact-name filter found nothing; try their Japanese/Korean
  legal names), PTTEP and PTT (homepages answered only redirects), PRIO, Vista Energy, Chord Energy, NOV, Bharat
  Petroleum (homepage answered only redirects; GLEIF HQ Bharat Bhawan, Mumbai; $17.67B end-2025), ONGC (GLEIF HQ New
  Delhi and own "Registered Office" line found, but no market-cap page: companiesmarketcap /ongc/ is 404).
- Held: TechnipFMC (GLEIF HQ is Newcastle upon Tyne legal domicile; operational HQ not confirmed), Tenaris (GLEIF HQ is a
  Luxembourg address; compare the Fareva call), CNOOC (see rejected.tsv), Reliance Industries (segment table not read).
- State-owned, need a dated staff figure: ADNOC, QatarEnergy, Pemex, Petronas. Not tried.
- Offices beyond the HQ were added only for Phillips 66, DT Midstream, Expand Energy and Saipem; the other 44 records are
  HQ-only and need their own locations pages (Equinor, Eni, Petrobras, SLB, Shell, Repsol and ConocoPhillips first).
- Employees are null in every record (no dated figure read on an own page); a later pass should read annual reports.
