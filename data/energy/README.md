# Energy and climate dataset

**269 companies · 887 offices · 409 cities · 74 countries** (6 research rounds, 2027-01-01)

Oil, gas and integrated energy, utilities and power, renewables developers and manufacturers, nuclear and fusion,
grid, storage and electrification, and climate tech and carbon. `SCHEMA.md` has the inclusion rule. In short, a
company must be in one of six categories (`oil_gas`, `utility_power`, `renewables`, `nuclear_fusion`, `grid_storage`,
`climate_tech`) and be notable, meaning any of these:
- listed, with a market capitalisation of $5bn or more at some date in 2025 or 2026
- 2,000+ staff, as a dated figure (how unlisted state-owned companies such as State Grid qualify)
- private, and valued at $1bn or more since 2021, or with $300m or more raised in total and a round since 2023

A firm already in another dataset stays there: energy trading firms are in the quant dataset, EV battery makers,
charging networks and Tesla (with Tesla Energy) in the automotive one, BWX Technologies, Rolls-Royce and other
aerospace and defense groups in the aerospace one (Rolls-Royce SMR may have its own record here), Kraken
Technologies in the tech one, engineering consultancies in the consulting one and Brookfield Asset Management in the
finance one. Commodity traders, coal and metal miners, chemicals and industrial-gas makers are out.

Offices and R&D centres only: refineries, power plants, nuclear sites, pipelines, substations, dams, LNG terminals,
offshore platforms, fields, factories and charging or petrol stations are never mapped.

The app would leave this dataset out (no entry in the dataset switcher, no group in "All companies") if
`energy_count.json` said it had no firms; `python scripts/merge_firms.py --vertical energy` keeps that file up to date.

## Round 1 (2027-01-01, wave 67)

Three agents. 48 oil and gas firms (Shell, Petrobras, Equinor, Eni, ConocoPhillips, Occidental, SLB, Enbridge, Kinder Morgan, Cheniere, Valero, Woodside, Repsol and others), 54 utilities and power producers (NextEra, Duke, Southern, Constellation, Enel, Engie, RWE, SSE, Centrica, Terna, Tenaga Nasional, NTPC and others) and 29 renewables, grid, nuclear and climate firms (Vestas, Nordex, First Solar, Trina, Sungrow, Schneider Electric, ABB, GE Vernova, Prysmian, Cameco, Kazatomprom, Helion, Redwood Materials and others). Siemens Energy now appears as Omterra: siemens-energy.com redirects to omterra.com, which says Siemens Energy and Siemens Gamesa are now Omterra. Most records have the HQ office only, and headcounts are mostly empty because the firms' pages gave only floors or rounded figures. Many majors refused us or bar us (ExxonMobil, Chevron, BP, TotalEnergies, Saudi Aramco, Sinopec, Iberdrola, National Grid, E.ON, TEPCO, Ørsted, Westinghouse, Commonwealth Fusion Systems and others), so they are not in. Held: CNOOC, TechnipFMC, Tenaris and Brookfield Renewable (HQ only from a legal-seat address), Eversource, DTE, WEC and FirstEnergy (GLEIF addresses don't match their head offices), and state-owned firms without a dated headcount (EDF, Vattenfall, Statkraft, State Grid).

## Round 2 (2027-01-01, wave 68)

Two agents. 15 more firms: Bharat Petroleum, ONGC, Inpex, ENEOS, Idemitsu Kosan, SK Innovation, PTTEP, Kyushu Electric, PGE, ACWA Power, JSW Energy, Axia Energia (formerly Eletrobras), CEMIG, Adani Total Gas and LS Electric. 35 offices from the firms' own contact pages: OMV +15, Equinor +15 (offices and its Porsgrunn research centre; no plants, terminals or supply bases), Enbridge +3, Eni +1 and ConocoPhillips +1. Enbridge's Superior, WI office sits at its pipeline terminal and was left out. Held: CG Power (its motors segment may be larger), Halliburton, Baker Hughes, nVent and Western Midstream (no HQ source), EDP and Mingyang (no notability source). NOV refused us.

## Round 3 (2027-01-01, wave 69)

Two agents. 61 more firms: 15 unlisted utilities and grid operators that publish a dated staff figure (EDF, JERA, Vattenfall, Hydro-Québec, Orano, Urenco, EWE, ESB, Alliander, Amprion, Statnett and others), 37 listed firms (Reliance Industries, WEC, DTE, AES, EDP, Neste, A2A, LONGi, TechnipFMC, Technip Energies, Tüpraş, Origin Energy and others) and nine private ones (Octopus Energy, TerraPower, Climeworks, Base Power, Stegra, Zenobē, Proxima Fusion, Aalo Atomics and Intersect, a Google unit since 2026). 219 offices for 39 firms we held, from their own pages: Legrand +25, RWE, SSE, Sungrow and Vestas +15 each, Nordex +13, Enel +10. Held: Antora Energy (only a headline gives its round), Valar Atomics, Radiant, EnerVenue, Sunfire, Statkraft, Axpo, Baker Hughes and nVent. Thirty-three sites refused us, among them PTT, Halliburton, Tenaris, X-energy, Canadian Solar, General Fusion and ADNOC. Left for a person: Oil India (Noida or New Delhi), Centrica (Windsor or Reading) and NTPC Green Energy (New Delhi or Greater Noida).

## Round 4 (2027-01-01, wave 70)

Three agents, plus one shared with auto, finance and medtech that looked for offices. 52 more firms, 29 of them utilities and 16 in oil and gas: CFE, Sonatrach, Petronas, KazMunayGas, Eskom, Provincial Electricity Authority, MVM, TAURON, Vallourec, Chugoku Electric Power, Helmerich & Payne, Stadtwerke München, HEP, RTE and others. 32 offices for seven firms we held: Alliander +10, Vattenfall +8, BKW +6. Held: Sunfire and Energie AG Oberösterreich (no size figure that meets the rule). Dropped because its site refused us: PetroChina.

## Round 5 (2027-01-01, wave 72)

One agent. 10 more firms, all with a dated headcount: Energie AG Oberösterreich, Energie Steiermark, Salzburg AG, enercity, Eneco, Netze BW, swb, ENTEGA, TEAG and Andel. 172 offices for 28 firms we held, among them Statkraft, Urenco, Petronas, EDP, ČEZ, APA, Repsol and six Japanese utilities. Two wrong pins fixed (Vestas in Portland, Oregon and Nebraska Public Power District). Left for a person: Gaon Cable's head office (Anyang or Gunpo) and NTPC Green Energy's (Greater Noida or New Delhi).

## Round 6 (2027-01-01, wave 73)

One agent, no new firms: careers links and missing facts. 217 firms now have a careers link taken from their own homepage, and 38 an open-role count (a job board's, or the total the firm's own results page prints). Products, founders, founding years or headcounts for 103 firms.
