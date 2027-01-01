# Energy and climate dataset: schema

Companies that produce, move and sell energy, and those that build the equipment and technology for it: oil, gas and
integrated energy, utilities and power, renewables developers and manufacturers, nuclear and fusion, grid, storage and
electrification, and climate tech and carbon. A firm already in another dataset stays there (`known_*.tsv`): energy
trading firms are in the quant dataset, EV battery makers and Tesla (with Tesla Energy) in the automotive one,
nuclear-navy and defense suppliers such as BWX Technologies in the aerospace and defense one, engineering
consultancies such as Worley and AECOM in the consulting one, and Brookfield Asset Management in the finance one. The
record format follows the AI dataset's (`SCHEMA_ai.md`).

## Inclusion criteria

| `category` | What it covers |
|---|---|
| `oil_gas` | Oil and gas producers, integrated majors, national oil companies, refiners, midstream and pipeline companies, and oilfield services, drilling and offshore contractors (ExxonMobil, Shell, Saudi Aramco, TotalEnergies, BP, Chevron, Petrobras, Equinor, ConocoPhillips, PetroChina, Sinopec, CNOOC, ADNOC, Eni, Reliance Industries if its oil-to-chemicals segment is its largest, Marathon Petroleum, Enbridge, Kinder Morgan, SLB, Halliburton, Baker Hughes, TechnipFMC). |
| `utility_power` | Electricity and gas utilities, independent power producers, and grid and transmission operators (NextEra Energy, Enel, Iberdrola, Duke Energy, Southern Company, EDF, Engie, E.ON, RWE, National Grid, Tokyo Electric Power, KEPCO, NTPC, Octopus Energy). A state-owned utility that is not listed (State Grid, China Southern Power Grid) is in only with a dated staff figure (bar 2). |
| `renewables` | Renewable-energy developers and operators, and makers of solar, wind, hydro, geothermal and bioenergy equipment (Vestas, Orsted, Siemens Gamesa, First Solar, LONGi, JinkoSolar, Trina Solar, Enphase, Sungrow, Goldwind, Nordex, Brookfield Renewable, Adani Green, Fervo Energy). |
| `nuclear_fusion` | Reactor vendors, small modular reactor and advanced-reactor developers, nuclear fuel, enrichment and uranium companies, and fusion developers (Cameco, Westinghouse, NuScale, Oklo, X-energy, Kairos Power, TerraPower, Rolls-Royce SMR, Framatome, Orano, Urenco, Kazatomprom, Commonwealth Fusion Systems, Helion, TAE Technologies, Tokamak Energy). |
| `grid_storage` | Power and grid equipment, electrification and energy management, and battery-storage systems: turbines, transformers, switchgear, HVDC, cables, inverters for the grid and storage integrators (Schneider Electric, Hitachi Energy, Siemens Energy, GE Vernova, ABB, Eaton, Prysmian, Nexans, Fluence). Tesla Energy stays inside Tesla, in the automotive dataset. |
| `climate_tech` | Newer climate technologies that are not yet a utility-scale business: carbon removal and capture, green hydrogen and electrolysers, long-duration storage chemistries, battery recycling, clean steel, cement and fuels, and carbon accounting software (Climeworks, Form Energy, Redwood Materials, Electric Hydrogen, Plug Power, Nel, ITM Power, Sunfire, Stegra, Boston Metal, Sublime Systems, LanzaTech, Watershed). |

A firm with several lines takes its largest by revenue, from its latest annual report's segment table (GE Vernova and
Siemens Energy: `grid_storage`, as their largest segments are power equipment; Orsted: `renewables`). Record
borderline calls in NOTES.md.

**It must also be notable.** Include an active firm that meets at least one of these:
1. It is listed on a stock exchange with a market capitalisation of USD 5bn or more at some date in 2025 or 2026,
   from a source that states it (the exchange, the firm's investor pages, an annual report, a dated news report,
   companiesmarketcap.com).
2. It has 2,000 or more employees, as a dated figure stated by the firm, its annual report or a company register.
   Floors ("2,000+", "over 5,000") and undated "about N" lines do not count. This is how unlisted state-owned
   companies (State Grid, Pemex, QatarEnergy) qualify.
3. It is private and was valued at USD 1bn or more at a funding round or share sale since 2021, or raised USD 300m or
   more in total with at least one round since 2023, from solid news or the firm's own announcement that states the
   figure (how most fusion, advanced-reactor and climate-tech start-ups qualify).

**Exclude:**
- A firm already in `known_quant.tsv`, `known_ai.tsv`, `known_aero.tsv`, `known_semi.tsv`, `known_quantum.tsv`,
  `known_tech.tsv`, `known_bio.tsv`, `known_finance.tsv`, `known_consulting.tsv`, `known_auto.tsv` or
  `known_medtech.tsv` stays there:
  - energy and power trading firms in `known_quant.tsv` (BD Energy, MFT Energy, Northpool, InCommodities, Danske
    Commodities);
  - EV battery makers, charging networks and Tesla in `known_auto.tsv` (CATL, Samsung SDI), and any battery maker,
    charging firm or automaker the automotive schema names (LG Energy Solution, BYD, Panasonic Energy, ChargePoint,
    Ionity) even before it is merged there: their storage lines stay inside them. Redwood Materials is the one
    exception: it is in this dataset (`climate_tech`), not the automotive one;
  - defense and nuclear-navy suppliers and aerospace groups in `known_aero.tsv` (BWX Technologies, Curtiss-Wright,
    Babcock International, Rolls-Royce, GE Aerospace, Zeno Power, HD Hyundai Heavy Industries); a unit of one may get
    its own record here with `parent` set, under the unit rule below (Rolls-Royce SMR, parent Rolls-Royce);
  - power-semiconductor makers in `known_semi.tsv` (Infineon, Wolfspeed) and solar-wafer or polysilicon makers the
    semiconductor dataset already holds;
  - AI-native energy companies and AI data-centre builders in `known_ai.tsv` (Crusoe, Cognite), energy software and
    fintech in `known_tech.tsv` (Kraken Technologies stays in tech; Octopus Energy itself is in here), engineering
    consultancies in `known_consulting.tsv` (AECOM, and Worley, Wood, Jacobs and WSP, which the consulting schema
    names), and Brookfield Asset Management and other infrastructure investors in `known_finance.tsv`.
- Commodity trading houses (Vitol, Trafigura, Glencore, Gunvor, Mercuria), coal and metal miners (uranium companies
  are in, as `nuclear_fusion`), chemicals makers (BASF, Dow, SABIC) and industrial-gas makers (Linde, Air Liquide):
  note candidates in NOTES.md.
- Petrol-station and fuel-card retailers whose largest line is retail, water-only utilities, energy brokers and
  comparison sites, and construction and EPC contractors whose largest revenue is building rather than energy
  (Bechtel, Fluor, Vinci); oil and gas contractors such as Saipem and McDermott are in, as `oil_gas`.
- Firms with no product, plant or customer yet, unless they meet bar 3.
- Russian, Belarusian and Iranian companies (Gazprom, Rosneft, Lukoil, Rosatom, NIOC), any firm on a US (OFAC), UK or
  EU sanctions list, and firms that are defunct or were absorbed into another company.

**One record per company,** under its best-known name, with the group name in `aliases` (Shell: aliases `Shell plc`,
`Royal Dutch Shell`). A subsidiary gets its own record, with `parent` set, only if it recruits under its own brand
from its own headquarters (Siemens Gamesa under Siemens Energy, Hitachi Energy under Hitachi, Framatome under
EDF); a business segment without its own headquarters stays inside
its group. A joint venture gets a record, with its larger owner as `parent`, only if it recruits under its own name.
An acquired firm that no longer operates as its own brand is left out.

## Sensitive sites (binding)

Offices and R&D centres only. Never pin:
- refineries, petrochemical plants, power plants of any kind (gas, coal, nuclear, hydro, solar farms, wind farms,
  geothermal and battery-storage sites), dams, substations, converter stations and grid control centres;
- nuclear sites of any kind: reactors, fuel-fabrication, enrichment and reprocessing plants, waste stores, uranium
  mines and mills, and fusion test machines;
- pipelines, compressor and pumping stations, gas storage, LNG terminals, import and export terminals, tank farms,
  oil and gas fields, well sites, offshore platforms, FPSOs and supply bases;
- factories and plants, including solar-module, wind-blade, electrolyser and battery plants, and carbon-capture or
  direct-air-capture plants; hydrogen production sites;
- petrol stations, charging stations, a person's home or a registered-agent address.

An office inside one of these sites (a refinery's admin building, a plant's visitor centre) is not pinned either.
When a firm's headquarters is at such a site, pin its city centre (`"precision": "city"`, `address` null) and say so
in NOTES.md.

## Line format

As `SCHEMA_ai.md`'s (the keys `name, aliases, native_name, website, category, tags, founded, hq_city, hq_country,
description, parent, funding_usd_bn, funding_note, employees, founders, products, notable_models, offices, sources,
confidence`), with:
- `description`: one or two plain sentences on what the firm produces, sells or builds and for whom, at most 300
  characters, no promotional wording.
- `products`: up to five current flagship products, brands or services by the firm's own names (Haliade-X, BWRX-300,
  Tiger Neo, IQ8). Projects, fields, plants and reactors are not products; `[]` when there
  are none. `notable_models` stays `[]`.
- `funding_usd_bn` / `funding_note`: total equity raised for private firms, from a source that states a total; the
  latest valuation, with its month, goes in `funding_note` ("Valued at $5.4bn in August 2025"). Listed firms keep
  `funding_usd_bn` null and put the listing in `funding_note` ("Listed on New York Stock Exchange (XOM)"); a state-owned
  firm that is not listed says so ("State-owned, not listed"); a division leaves both null and sets `parent`.
- `employees`: the latest headcount a dated source states (annual report, the firm's site, a register), never a
  range, a floor ("over 1,000") or a job-posting count.
- `offices`: HQ plus the firm's regional headquarters, country head offices, trading and engineering offices and R&D
  and technology centres, as its own pages list them: up to 15, or 25 for firms with 10,000 or more employees, 50 with 50,000 or more and 100 with 150,000 or more. Never a plant, field or other site in the list above.
- `tags`, for example: `upstream`, `downstream`, `refining`, `midstream`, `lng`, `oilfield_services`, `offshore`,
  `national_oil_company`, `electricity`, `gas_utility`, `transmission`, `retail_energy`, `solar`, `wind`,
  `offshore_wind`, `hydro`, `geothermal`, `bioenergy`, `inverters`, `smr`, `advanced_reactor`, `fusion`, `uranium`,
  `nuclear_fuel`, `turbines`, `transformers`, `hvdc`, `cables`, `switchgear`, `electrification`, `energy_storage`,
  `long_duration_storage`, `hydrogen`, `electrolysers`, `carbon_removal`, `carbon_capture`, `direct_air_capture`,
  `battery_recycling`, `green_steel`, `sustainable_fuels`, `carbon_accounting`, `public`, `state_owned`, `division`.

## Several sites in one city; office caps

An office may carry an optional `"site"`: a short neighbourhood, campus or building name such as `"Kendall Square"`
or `"Building 92"` (not the city's name; at most 60 characters). Offices are one per city, except that a firm may keep
two or more offices in one city when every one of them has a different `site` and a street-level pin
(`"precision": "address"`, the building's coordinates) more than about 150 m from the others. Anything else in one
city (no label, a city-centre pin, pins closer than 150 m) collapses into one office. In a new firm's record, list
each site as its own office. To add a second site in a city a firm already has, use one review record: a
`set_coords` entry that gives the existing office its `site`, street `address`, `lat`, `lng` and
`"precision": "address"`, and the new office in `add_offices` with its own `site` and street pin. A `set_coords`
entry with a `site` targets that site (or labels the city's unlabelled office); without one it targets the city's
first office. `remove_offices` still drops every office in the city. Offices besides the HQ are capped by employees:
15; 25 at 10,000 or more; 50 at 50,000 or more; 100 at 150,000 or more (staging trims extra adds and the checkers
flag them).
