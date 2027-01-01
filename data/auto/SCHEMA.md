# Automotive and mobility dataset: schema

Companies that make vehicles and the parts, batteries and software they run on, and the firms that move people in
them: automakers, EV and new-energy makers, parts and systems suppliers, batteries and charging, trucks and
off-highway machinery, and autonomy and mobility. A firm already in another dataset stays there (`known_*.tsv`):
self-driving developers such as Waymo, Aurora, Pony.ai and WeRide are in the AI dataset, Mobileye and the automotive
chip makers in the semiconductor one, military-vehicle makers in the aerospace and defense one, and Uber, DiDi and
Grab in the tech one. The record format follows the AI dataset's (`SCHEMA_ai.md`).

## Inclusion criteria

| `category` | What it covers |
|---|---|
| `automaker` | Car, light-truck and motorcycle makers and their group brands (Toyota, Volkswagen, Stellantis, General Motors, Ford, Hyundai, Kia, Honda, Nissan, BMW, Mercedes-Benz, Renault, Geely, SAIC Motor, Tata Motors, Maruti Suzuki, Harley-Davidson, Bajaj Auto). Tesla and BYD, now volume makers, count here. |
| `ev_maker` | Makers whose whole range is electric or plug-in (battery-electric, plug-in and range-extender hybrids, fuel-cell), cars and two-wheelers alike (Rivian, Lucid, NIO, XPeng, Li Auto, Polestar, Zeekr, Leapmotor, VinFast, Seres, Ola Electric, Ather Energy, Yadea). |
| `supplier` | Parts and systems suppliers: powertrain, chassis, electronics, interiors, seating, lighting, thermal systems and tyres (Bosch, Denso, ZF, Continental, Magna, Aptiv, Valeo, Forvia, Lear, BorgWarner, Schaeffler, Hyundai Mobis, Aisin, Michelin, Bridgestone). Bosch is in because Mobility is its largest segment. |
| `battery` | Batteries and charging: EV and storage battery cells and packs, solid-state developers, battery recycling, and EV charging hardware and networks (CATL, LG Energy Solution, Panasonic Energy, Samsung SDI, SK On, Gotion, EVE Energy, QuantumScape, ChargePoint, Ionity). Redwood Materials is in the energy dataset, and stationary-storage integrators such as Fluence are in it too. |
| `truck_offhighway` | Trucks, buses and off-highway machinery: truck and bus makers, and construction, mining and farm machinery makers (Daimler Truck, Volvo Group, PACCAR, Traton, Iveco, Isuzu, Sinotruk, Komatsu, Deere, CNH, Kubota). Caterpillar is in only if a machinery segment (Construction Industries or Resource Industries), not Energy & Transportation, has the largest sales to outside customers in its latest annual report. |
| `autonomy_mobility` | Autonomy and mobility not already in another dataset: driver-assistance and self-driving software, lidar and radar makers, robotaxi operators, car rental and car sharing, and micromobility (Hesai, RoboSense, Luminar, Ouster, Innoviz, Hertz, Avis Budget, Enterprise Mobility, Sixt, Lime). Mobileye, Aurora, Pony.ai and WeRide stay in their datasets. |

A firm with several lines takes its largest by revenue, from its latest annual report's segment table. Record
borderline calls in NOTES.md.

**It must also be notable.** Include an active firm that meets at least one of these:
1. It is listed on a stock exchange with a market capitalisation of USD 5bn or more at some date in 2025 or 2026,
   from a source that states it (the exchange, the firm's investor pages, an annual report, a dated news report,
   companiesmarketcap.com).
2. It has 2,000 or more employees, as a dated figure stated by the firm, its annual report or a company register.
   Floors ("2,000+", "over 5,000") and undated "about N" lines do not count.
3. It is private and was valued at USD 1bn or more at a funding round or share sale since 2021, or raised USD 300m or
   more in total with at least one round since 2023, from solid news or the firm's own announcement that states the
   figure (how most EV, battery and autonomy start-ups qualify).

**Exclude:**
- A firm already in `known_ai.tsv`, `known_semi.tsv`, `known_aero.tsv`, `known_tech.tsv`, `known_quantum.tsv`,
  `known_bio.tsv`, `known_finance.tsv` or `known_quant.tsv` stays there:
  - self-driving and robotaxi developers in `known_ai.tsv` (Waymo, Aurora, Pony.ai, WeRide, Momenta, Zoox, Wayve,
    Nuro, Motional, Kodiak, Gatik, Einride, Applied Intuition, Toyota Research Institute, Hyundai's 42dot);
  - automotive chip makers in `known_semi.tsv` (Mobileye, Horizon Robotics, Black Sesame, Infineon, NXP, Renesas,
    onsemi, Bosch Semiconductors, MIRISE Technologies); Bosch itself is in this dataset, its chip unit there;
  - military-vehicle makers and defense groups in `known_aero.tsv` (General Dynamics, Rheinmetall, KNDS, Oshkosh
    Defense, AM General, Hyundai Rotem, Patria, Renk), and eVTOL and aircraft makers (Joby, Archer, Honda Aircraft);
  - ride-hailing, delivery and car-marketplace apps and the tech groups that build cars (Uber, DiDi, Grab, Bolt,
    Kakao Mobility, Kavak, Xiaomi, Huawei, Baidu): their car units stay inside the tech parent.
- Ride-hailing and mobility apps belong to the tech dataset even when they are not yet in `known_tech.tsv` (Lyft):
  note them in NOTES.md instead.
- Car dealers and used-car retailers (AutoNation, Lithia, CarMax, Carvana), parts retailers (AutoZone, O'Reilly),
  captive finance arms (they stay inside the maker), auto lenders and leasing companies, and insurers.
- Rail, ship and aircraft makers, lithium and other miners, and battery-material makers whose largest line is
  cathode, anode or electrolyte materials (note candidates such as Umicore and EcoPro BM in NOTES.md).
- Coach-builders, kit-car and tuning shops, and firms with no vehicle, product or customer yet, unless they meet
  bar 3.
- Russian, Belarusian and Iranian companies, any firm on a US (OFAC), UK or EU sanctions list, and firms that are
  defunct or were absorbed into another company.

**One record per company,** under its best-known name, with the group name in `aliases` (Volkswagen: aliases
`Volkswagen Group`, `Volkswagen AG`). A subsidiary or brand gets its own record, with `parent` set, only if it
recruits under its own brand from its own headquarters (Porsche and Audi under Volkswagen, Zeekr under Geely, Kia
under Hyundai Motor Group); a model line or a sub-brand without its own headquarters stays inside its maker. A joint
venture gets a record, with its larger owner as `parent`, only if it recruits under its own name. An acquired firm
that no longer operates as its own brand is left out.

## Sensitive sites (binding)

- Never pin test tracks, proving grounds, winter-test and hot-weather test centres or crash-test facilities, even
  when the firm names them in public.
- Makers of military vehicles (any firm in this dataset with a military-vehicle line, such as Oshkosh, GM Defense or
  Mahindra Defence, and any unit of one) get offices only: headquarters and office buildings, never plants, depots or
  test sites.
- Never pin dealerships, showrooms, service centres, individual charging or battery-swap stations, vehicle depots or
  car-rental branches, a person's home, or a registered-agent address.

## Line format

As `SCHEMA_ai.md`'s (the keys `name, aliases, native_name, website, category, tags, founded, hq_city, hq_country,
description, parent, funding_usd_bn, funding_note, employees, founders, products, notable_models, offices, sources,
confidence`), with:
- `description`: one or two plain sentences on what the firm makes or runs and for whom, at most 300 characters, no
  promotional wording.
- `products`: up to five current flagship vehicles, parts, batteries or services by the firm's own names (Corolla,
  RAV4, Model Y, Qilin, ProPILOT). Concept cars, discontinued models and trim levels are not products; `[]` when
  there are none. `notable_models` stays `[]`.
- `funding_usd_bn` / `funding_note`: total equity raised for private firms, from a source that states a total; the
  latest valuation, with its month, goes in `funding_note` ("Valued at $6bn in June 2025"). Listed firms keep
  `funding_usd_bn` null and put the listing in `funding_note` ("Listed on Tokyo Stock Exchange (7203)"); a division
  leaves both null and sets `parent`.
- `employees`: the latest headcount a dated source states (annual report, the firm's site, a register), never a
  range, a floor ("over 1,000") or a job-posting count.
- `offices`: HQ plus the firm's regional headquarters, R&D and engineering centres, design studios and its largest
  vehicle, parts or battery plants, as its own pages list them: up to 15, or 25 for firms with 10,000 or more employees, 50 with 50,000 or more and 100 with 150,000 or more. Engineering and R&D sites before plants. See the sensitive sites above.
- `tags`, for example: `passenger_cars`, `suvs`, `pickups`, `luxury`, `motorcycles`, `two_wheelers`, `trucks`,
  `buses`, `construction`, `mining`, `agriculture`, `bev`, `phev`, `erev`, `fuel_cell`, `powertrain`, `chassis`,
  `electronics`, `interiors`, `seating`, `lighting`, `thermal`, `tyres`, `software_defined_vehicle`, `adas`, `lidar`,
  `radar`, `autonomous_driving`, `robotaxi`, `lfp`, `nmc`, `solid_state`, `sodium_ion`, `battery_recycling`,
  `energy_storage`, `charging`, `battery_swap`, `car_rental`, `car_sharing`, `micromobility`, `military_vehicles`,
  `public`, `state_owned`, `division`.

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
