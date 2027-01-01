# wv67 energy_cov_power: notes (energy round 1, utilities and power)

## Sources and reliability
- HQ addresses: GLEIF LEI records (api.gleif.org, every one used is registration ISSUED and entity ACTIVE, and is the
  listed parent's own LEI), plus the firm's own about/contact pages where they name the HQ city (Duke, Southern,
  Constellation, Entergy, Edison International, TNB). Reliable.
- Market caps (bar 1): companiesmarketcap.com /<slug>/marketcap/ yearly tables (end-2025 and 2026 values, all far above
  USD 5bn). Values read on 2026-12-31: NEE 167.46B (2025), DUK 91.12B, SO 95.98B, CEG 112.60B, ETR 41.46B, AEP 61.91B,
  EXC 43.99B, VST 54.77B, D 50.55B, XEL 44.02B, PCG 34.66B, ED 35.84B, EIX 22.90B, Enel 103.81B, Engie 63.45B,
  RWE 38.98B, SSE 34.90B, Centrica 10.30B, Fortis 26.21B, TNB 22.31B, Tata Power 13.50B, Naturgy 28.70B, Terna 21.24B,
  Snam 22.16B.
- Geocoding: US Census geocoder (street-and-number matches) for US HQs; Atlanta (Southern), Baltimore (Constellation)
  and Columbus (AEP) did not match, so city pins from known_pins.tsv with the street address kept. UK HQs (SSE, Centrica)
  from postcodes.io postcode centroids (PH1 3AQ, SL4 5GD). All other non-US HQs are city pins from known_pins.tsv.
- Headcounts: only Edison International has a dated exact figure on its own page (Workforce (2024) 14,013 employees,
  edison.com/about-us). Left null: Entergy ("approximately 12,000"), Exelon ("more than 20,000"), NextEra ("more than
  17,000"), RWE ("around 20,000"), Engie ("more than 90,000"), TNB ("more than 33,500") -- floors/approximations.
- Listing exchanges in funding_note: from the ticker on companiesmarketcap and the firm's own pages (Duke: NYSE: DUK;
  TNB: Bursa Malaysia).

## Borderline calls
- Snam: gas transmission/storage operator. Put in utility_power (grid and transmission operators) rather than oil_gas
  midstream; a human may prefer oil_gas.
- Centrica: utility_power (British Gas supply is its main line); products ["British Gas"].
- Entergy's "nuclear fleet headquarters" in Jackson, Mississippi (entergy.com/about) was NOT pinned: an office, but
  nuclear-related, so left out to be safe.
- Edison International's 14,013 workforce figure is on the holding company's page (likely mostly SCE staff).
- TNB founded 1949: its page says it was "set up as the Central Electricity Board in 1949".
- Offices: every record is HQ only (time), except NiSource (its page names "a significant corporate presence in
  Columbus, Ohio": city pin) and Fortis (seven subsidiary head offices from fortisinc.com/contact-us: ITC Holdings Novi,
  UNS Energy Tucson, Central Hudson Poughkeepsie, FortisOntario Fort Erie, FortisBC Surrey, FortisAlberta Calgary,
  Caribbean Utilities George Town; Newfoundland Power shares St. John's with the HQ, Maritime Electric (Charlottetown)
  was left out for want of a city pin, Wataynikaneyap Power left out as a First Nations partnership). No plants,
  nuclear sites or other energy sites pinned.
- Endesa: parent set to Enel (majority owner), own listing and own HQ in Madrid.
- ATCO: written as ATCO with Canadian Utilities as an alias (Canadian Utilities is ATCO's largest business and
  recruits under the ATCO brand). ATCO's cap was USD 4.65bn at end-2025 and 6.53bn in 2026 (the 2026 value meets bar 1).
- EnBW: 31,078 employees from its own page, footnoted "Source: EnBW Annual Report 2025"; founded 1997 (merger of
  Badenwerk and EVS, per its history page). funding_note left null: listing status not read from a source.
- NTPC: state-controlled but listed (cap USD 34.98bn end-2025); tagged state_owned and public.
- TAQA: utility_power (transmission/distribution and generation), though it also has oil and gas assets.
- Descriptions for firms whose own pages did not load a text summary (AEP, Vistra, Dominion, Xcel, PG&E, Con Edison,
  the second-tier US utilities, the European and Asian utilities) are short and generic; confidence set to medium.

## Refused / barred (this run)
- HTTP 403: iberdrola.com, nationalgrid.com, eon.com, tepco.co.jp, clpgroup.com, agl.com.au, kepco.co.jp, powergrid.in.
- robots.txt: sempra.com denies the about and contact paths; no robots answer from home.kepco.co.kr, fortum.com,
  cypc.com.cn (stay away).

## More refusals (later batches)
- HTTP 403: alliantenergy.com, eliagroup.eu, uniper.energy, adanipower.com, osakagas.co.jp, torrentpower.com,
  sembcorp.com, equatorialenergia.com.br, swgasholdings.com. Bot-check pages: nrg.com, ppcgroup.com (HTTP 500 block page).
- robots.txt denies: pplweb.com (/who-we-are/), oge.com, gruppohera.it, cr-power.com.

## Counts
- raw.jsonl: 54 records (all utility_power), 62 offices; checker: 0 issues.

## Not reached (leads for the next round)
- Need a market-cap source (companiesmarketcap slug not found): EDP (GLEIF HQ Lisbon, 529900CLC3WDMGI9VH80), Kyushu
  Electric (GLEIF HQ Fukuoka, 549300BYNZPLKQVQH430), PGE Polska Grupa Energetyczna (GLEIF HQ Warsaw, 259400MP9VXR0E69MJ89),
  EVN (GLEIF HQ Maria Enzersdorf, 529900P4JZBFEVNEAE60), Axia Energia / ex-Eletrobras (GLEIF HQ Rio de Janeiro,
  254900I8KYDELP4B4Z08), Meralco, Gulf Development, Power Grid alternatives (NHPC).
- Need an HQ source: Saudi Electricity (cap USD 15.77bn end-2025), ACWA Power (cap 37.97bn), JSW Energy (cap 9.32bn),
  Mercury NZ and CPFL (GLEIF records LAPSED), Huaneng Power International and CGN Power (GLEIF LAPSED).
- Need a dated exact headcount (state-owned, unlisted): EDF (197,363 on edf.fr, footnote date not read), Vattenfall,
  Statkraft, Hydro-Québec (GLEIF HQ Montreal, 6THEVG93PYJH84S4D167), JERA, State Grid, China Southern Power Grid.
- HQ held as unclear: Eversource, DTE Energy, WEC Energy Group, FirstEnergy (see rejected.tsv); AES (take-private).
- AltaGas (cap USD 9.59bn, GLEIF HQ Calgary 2549008X5V70MOS4HM10): left for the oil_gas agent or a human, as its
  midstream segment may be larger than its utilities.
- Offices beyond the HQ for the big US and European utilities (no locations pages read): NextEra, Duke, Southern,
  Constellation, Exelon's six utilities, Enel, Engie, RWE, EnBW.
- Octopus Energy (private; needs a solid valuation source), Orsted and other renewables (other agent's slice).
