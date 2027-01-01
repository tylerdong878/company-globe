# Industrials, materials and logistics dataset: schema

Companies that make the machines, materials and buildings other businesses run on, and those that move goods and people:
machinery and automation, chemicals and materials, metals and mining, construction and building products, logistics,
airlines and shipping, and diversified and electrical groups. A firm already in another dataset stays there
(`known_*.tsv`): power and grid equipment makers are in the energy dataset (ABB, Schneider Electric, Hubbell), trucks and
off-highway machinery in the automotive one (Komatsu, Deere, Volvo Group), chip materials in the semiconductor one
(Shin-Etsu Chemical, Resonac, Entegris), aircraft and defense makers in the aerospace one, and engineering consultancies
in the consulting one (Jacobs, AECOM). Consumer brands and retailers belong to the consumer dataset. The record format
follows the AI dataset's (`SCHEMA_ai.md`).

## Inclusion criteria

| `category` | What it covers |
|---|---|
| `machinery_automation` | Industrial machinery, factory automation and components: robots, motion, pumps, compressors, bearings, valves, machine tools, welding, packaging and food machines, forklifts, cranes, rail vehicles, measurement and electronic components for industry (Fanuc, Yaskawa, Keyence, SMC, Rockwell Automation, Emerson, Atlas Copco, Parker-Hannifin, Illinois Tool Works, Ingersoll Rand, SKF, GEA, Kion, Konecranes, Alstom, Wabtec). |
| `chemicals_materials` | Chemicals, industrial gases, coatings, adhesives, flavours and ingredients, crop chemicals and fertilisers, plastics, glass, fibres, packaging, paper and wood products, and battery materials (BASF, Dow, SABIC, LyondellBasell, Linde, Air Liquide, DuPont, Evonik, Sherwin-Williams, Ecolab, Givaudan, Corteva, Nutrien, Toray, Amcor, Ball, Smurfit Westrock, UPM, Umicore). |
| `metals_mining` | Miners of metals, coal, lithium, potash and other minerals, and steel, aluminium, copper and specialty-metal makers (BHP, Rio Tinto, Vale, Glencore, Anglo American, Freeport-McMoRan, Newmont, Zijin Mining, Coal India, ArcelorMittal, Nippon Steel, POSCO, Nucor, Tata Steel, Alcoa, Norsk Hydro). Uranium companies are in the energy dataset. |
| `construction_building` | Construction and engineering contractors, and building products: cement, aggregates, insulation, glazing, roofing, plumbing, lifts, heating, cooling and building controls (Vinci, ACS, Bechtel, Fluor, Kiewit, Skanska, Larsen & Toubro, CSCEC, Holcim, CRH, Saint-Gobain, Kingspan, Sika, Otis, Kone, Schindler, Daikin, Carrier, Trane Technologies, Johnson Controls). |
| `logistics_transport` | Parcel and post, freight forwarding, contract logistics, trucking, railways, airlines, container and bulk shipping, ports and airport operators, and distributors of industrial goods (DHL Group, UPS, FedEx, DSV, Kuehne+Nagel, SF Holding, Union Pacific, Deutsche Bahn, Delta Air Lines, Lufthansa, Emirates, Singapore Airlines, Maersk, MSC, Hapag-Lloyd, DP World, Ryder, W.W. Grainger). |
| `conglomerate` | Groups with three or more unrelated industrial or business lines, none of them more than half of revenue, and broad electrical and industrial groups (Siemens, Hitachi, Honeywell, 3M, Mitsubishi Electric, Toshiba, Mitsubishi Corporation, Mitsui & Co., Itochu, Tata Sons, Jardine Matheson, CK Hutchison, Doosan, Koc Holding). |

A firm with several lines takes its largest by revenue, from its latest annual report's segment table, and that segment
also decides whether it belongs here at all; `conglomerate` is only for groups where no line passes half of revenue.
Glencore is in as `metals_mining`, by its own mines, although its trading revenue is larger. Record borderline calls in
NOTES.md.

**It must also be notable.** Include an active firm that meets at least one of these:
1. It is listed on a stock exchange with a market capitalisation of USD 5bn or more at some date in 2025 or 2026,
   from a source that states it (the exchange, the firm's investor pages, an annual report, a dated news report,
   companiesmarketcap.com).
2. It has 2,000 or more employees, as a dated exact figure stated by the firm, its annual report or a company register.
   Floors ("2,000+", "over 5,000") and undated "about N" lines do not count. This is how
   unlisted state-owned companies (Deutsche Bahn, CSCEC's parent) qualify.
3. It is private and was valued at USD 1bn or more at a funding round or share sale since 2021, or raised USD 300m or
   more in total with at least one round since 2023, from solid news or the firm's own announcement that states the
   figure; or it is private, family-owned, a cooperative or state-owned and states revenue of USD 1bn or more for its
   latest fiscal year, with the year (how Bechtel, Koch, MSC or an unlisted railway qualifies). Put that revenue in
   `funding_note`.

**The headquarters needs a source:** the firm's own page (contact, about, legal notice, annual report) that calls the
address or city its headquarters, head office or principal office, or an ISSUED GLEIF record's headquarters address. A
legal seat or registered office alone does not count. Without one, hold the firm in NOTES.md.

**Exclude:**
- A firm already in `known_quant.tsv`, `known_ai.tsv`, `known_aero.tsv`, `known_semi.tsv`, `known_quantum.tsv`,
  `known_tech.tsv`, `known_bio.tsv`, `known_finance.tsv`, `known_consulting.tsv`, `known_auto.tsv`, `known_energy.tsv`,
  `known_medtech.tsv` or `known_consumer.tsv` stays there:
  - `known_energy.tsv`: power, grid and electrification equipment (ABB, Schneider Electric, Legrand, Hubbell, Omterra,
    GE Vernova, Hitachi Energy, Eaton, nVent, Prysmian, LS Electric), even before it is held there; oil, gas and oilfield
    contractors (SLB, Saipem, McDermott); uranium; refiners with a chemicals arm (SK Innovation, Reliance Industries);
    and climate start-ups in steel, cement and battery recycling (Stegra, Boston Metal, Sublime Systems, Redwood
    Materials). Chemicals, industrial gases, and coal and metal miners are in here;
  - `known_auto.tsv`: trucks, buses and self-propelled construction, mining and farm machinery (Volvo Group, Komatsu,
    Deere, CNH, Kubota; Sany, XCMG, Zoomlion, AGCO and Epiroc even before they are held there), car parts and tyres
    (Bosch, Sumitomo Rubber), and EV battery makers. Caterpillar is here (`machinery_automation`) only if its power and
    energy segment has the largest sales to outside customers; otherwise it is automotive. Sandvik follows the same
    test on its mining segment. Forklift, lift, crane and rail-vehicle makers, lithium producers and cathode, anode and
    electrolyte makers (Umicore, EcoPro BM) are in here;
  - `known_semi.tsv`: chemicals and materials makers held there (Shin-Etsu Chemical, Resonac, Sumitomo Bakelite, JSR,
    Entegris, SK Specialty), chip equipment (Hitachi High-Tech, Canon Anelva), and any firm whose largest line is chip
    materials, wafers or chip-making machines;
  - `known_aero.tsv`: aircraft, engine, space and defense makers, and naval shipbuilders (Textron, Rheinmetall, Hanwha
    Aerospace, HD Hyundai Heavy Industries, Curtiss-Wright, Moog, Woodward, Hyundai Rotem). Units held there (Honeywell
    Aerospace, Parker Aerospace, Mitsubishi Heavy Industries' defense business, Kawasaki's aerospace company) stay as
    they are; the parent may have its own record here if its largest segment is industrial. Airlines, air cargo and
    airport operators are in here;
  - `known_consulting.tsv`: engineering, design and project-management firms paid mainly in fees (Jacobs, AECOM, WSP,
    Arcadis, Worley). A contractor whose largest revenue is building is in here. ITOCHU Techno-Solutions and other IT
    services arms stay there;
  - `known_tech.tsv`: electronics manufacturers and devices (Foxconn, Flex, Jabil, Zebra Technologies),
    industrial software (Hexagon, Trimble, Roper; Siemens' software stays inside Siemens), Amazon's and JD.com's
    logistics arms, and delivery and ride-hailing apps. A freight forwarder that runs on its own software (Flexport) is
    in here unless the tech dataset holds it;
  - `known_ai.tsv`: AI-native robot makers, humanoids, autonomous-vehicle and warehouse-robot developers built on AI,
    and delivery drones (Zipline). A maker of conventional robots or warehouse automation is in here;
  - `known_bio.tsv`: drug makers with chemicals or crop-science arms (Bayer, Merck KGaA), contract drug makers (Lonza,
    Siegfried) and lab instruments (Mettler Toledo, Danaher). Crop-chemical and seed companies are in here;
  - `known_medtech.tsv`: medical units and makers of medical supplies (Siemens Healthineers, Solventum, GE HealthCare);
  - `known_quantum.tsv`: quantum units of industrial groups (Toshiba Quantum Technology, Bosch Quantum Sensing);
  - `known_finance.tsv` and `known_quant.tsv`: investment companies, private-equity owners, infrastructure funds,
    aircraft lessors, and metals and commodity trading funds;
  - `known_consumer.tsv`: packaged goods, household appliances, furniture, apparel, shops (home-improvement chains
    included), hotels, cruise lines and tour operators. If neither dataset holds a firm yet, its largest segment
    decides: sold to businesses, here; sold to households, there.
- Commodity trading houses without large industrial assets of their own (Vitol, Trafigura, Gunvor, Mercuria), and farm
  commodity processors (Cargill, ADM: consumer dataset).
- Groups whose largest segment is insurance or finance (Berkshire Hathaway), property developers, warehouse landlords
  (Prologis) and property trusts, waste, water and environmental services (WM, Veolia), testing and certification firms
  (SGS, Bureau Veritas), staffing and security-guard firms, and cleaning services: note candidates in NOTES.md.
- City transit authorities, port and airport authorities that are government departments, and postal ministries; a
  state-owned company with its own accounts is in if it meets a bar.
- Explosives makers and defense manufacturers whose largest line is military.
- Firms with no product, plant or customer yet, unless they meet bar 3.
- Russian, Belarusian and Iranian companies (Nornickel, Severstal, Rusal, Aeroflot,
  Belaruskali, Mahan Air), any firm on a US (OFAC), UK or EU sanctions list, and
  firms that are defunct or were absorbed into another company.

**One record per company,** under its best-known name, with the group name in `aliases` (Maersk: aliases `A.P. Moller
- Maersk`). A subsidiary or brand gets its own record, with `parent` set, only if it recruits under its own brand from
its own headquarters (KUKA under Midea, Swiss under Lufthansa, Turner Construction under ACS); a business segment or
product line without its own headquarters stays inside its group. A joint venture gets a record, with its larger owner
as `parent`, only if it recruits under its own name. An acquired firm that no longer operates as its own brand is left
out.

## Sensitive sites (binding)

Pin headquarters, regional and country head offices, other offices, R&D and technology centres, and ordinary factories
(machines, components, building products, packaging). Never pin:
- mines, quarries, pits, processing plants at a mine, tailings dams and waste dumps, smelters, metal refineries,
  blast furnaces and integrated steelworks, and cement kilns;
- explosives, detonator, propellant and ammunition plants and magazines;
- hazardous chemical plants: petrochemical, chlorine, ammonia, fertiliser, pesticide, industrial-gas, solvent, battery-
  chemical and other plants that hold large amounts of toxic, flammable or explosive material. If a page does not say
  what a chemicals site makes, leave it out: for a `chemicals_materials` firm that makes chemicals or gases, offices and
  R&D centres only;
- ports, container and bulk terminals, airports, hangars and air-cargo centres, rail yards, stations and workshops,
  truck, bus and parcel depots, sorting hubs, warehouses and distribution centres, pipelines and tank farms, and
  railway or air traffic control centres;
- construction sites, project sites and worker camps, dams, tunnels and bridges;
- a person's home or a registered-agent address.

**A firm with a defence line** (any military product or naval, munitions or nuclear-weapons work, however small a share,
in it or a unit of it) gets the tag `defence_line` and offices only: no factories, test sites or shipyards, and no R&D
centre that works on defence.

An office inside one of these sites (a mine's admin block, a port's terminal building) is not pinned either. When a
firm's headquarters is at such a site, as many airlines' are, pin its city centre (`"precision": "city"`, `address`
null) and say so in NOTES.md. A headquarters building with its own street address near an airport or port is fine.

## Line format

As `SCHEMA_ai.md`'s (the keys `name, aliases, native_name, website, category, tags, founded, hq_city, hq_country,
description, parent, funding_usd_bn, funding_note, employees, founders, products, notable_models, offices, sources,
confidence`), with:
- `description`: one or two plain sentences on what the firm makes, mines, builds or moves and for whom, at most 300
  characters, no promotional wording.
- `products`: up to five current flagship products, systems or services by the firm's own names (CRX robots, Gen2
  lift, Sikaflex). Mines, projects, routes, ships and plants are not products; `[]` when there are none.
  `notable_models` stays `[]`.
- `funding_usd_bn` / `funding_note`: total equity raised for private firms, from a source that states a total; the
  latest valuation, with its month, goes in `funding_note` ("Valued at $2.5bn in June 2025"). A private firm in by
  revenue says so ("Private; revenue of $22bn in fiscal 2025"). Listed firms keep `funding_usd_bn` null and put the
  listing in `funding_note` ("Listed on Nasdaq Stockholm (ATCO A)"); a division leaves both null and sets `parent`.
- `employees`: the latest headcount a dated source states (annual report, the firm's site, a register), never a
  range, a floor ("over 1,000") or a job-posting count.
- `offices`: HQ plus the firm's regional and country head offices, other offices, R&D and technology centres, and then
  its largest ordinary factories, as its own pages list them: up to 15, or 25 for firms with 10,000 or more employees,
  50 with 50,000 or more and 100 with 150,000 or more. Offices and R&D before factories. Never one of the sites above,
  and offices only for a firm with a defence line.
- `tags`, for example: `robots`, `factory_automation`, `motion`, `pumps`, `compressors`, `bearings`, `machine_tools`,
  `welding`, `sensors`, `forklifts`, `cranes`, `rail_vehicles`, `warehouse_automation`, `packaging_machinery`,
  `chemicals`, `industrial_gases`, `coatings`, `adhesives`, `flavours_fragrances`, `crop_chemicals`, `fertilisers`,
  `plastics`, `glass`, `fibres`, `packaging`, `paper`, `battery_materials`, `iron_ore`, `copper`, `gold`, `lithium`,
  `coal`, `steel`, `aluminium`, `contractor`, `epc`, `cement`, `aggregates`, `insulation`, `lifts`, `hvac`,
  `building_controls`, `parcel`, `post`, `freight_forwarding`, `contract_logistics`, `trucking`, `railway`, `airline`,
  `air_cargo`, `container_shipping`, `bulk_shipping`, `port_operator`, `airport_operator`, `industrial_distribution`,
  `trading_company`, `electrical`, `defence_line`, `family_owned`, `public`, `state_owned`, `division`.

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
