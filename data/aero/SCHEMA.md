# Aerospace, space and defense dataset: schema

Companies that design, build, launch or operate flight hardware (launch vehicles, spacecraft and satellites,
aircraft and eVTOL, drones, engines and propulsion) or build defense systems, and that hire engineers. The record
format follows the AI dataset's (`data/ai/SCHEMA.md`), which follows the quant one (`data/SCHEMA.md`).

## Inclusion criteria

| `category` | What it covers |
|---|---|
| `launch` | Launch vehicles and launch services, including their rocket engines: SpaceX, Rocket Lab, Blue Origin, Firefly, Isar Aerospace, LandSpace. |
| `spacecraft` | Satellites, spacecraft and what flies on them: builders and operators of constellations, Earth observation, space stations, landers, in-space transport and servicing, ground segment (Planet, Astranis, Axiom Space, Varda, ICEYE, Astroscale). |
| `aircraft` | Aircraft makers: airliners and business jets, helicopters, eVTOL and air taxis, supersonic and hypersonic aircraft, civil drones (Boeing, Airbus, Embraer, Joby, Archer, Boom, Zipline). |
| `defense_prime` | Large, established defense contractors: Lockheed Martin, RTX, Northrop Grumman, General Dynamics, BAE Systems, Thales, Rheinmetall, Hanwha Aerospace. |
| `defense_tech` | Venture-backed defense hardware and software founded since about 2010: autonomy, drones and counter-drone systems, munitions, naval and ground robots, military software (Anduril, Shield AI, Saronic, Helsing, Epirus, Castelion). |
| `propulsion_systems` | Engines, propulsion, avionics, structures and aerospace manufacturing sold to others: GE Aerospace, Safran, Rolls-Royce, Pratt & Whitney, Ursa Major, Hadrian. |

A firm with several lines of business takes the category of its largest one (Rocket Lab: `launch`; Airbus:
`aircraft`; Lockheed Martin: `defense_prime`).

**It must also be notable.** Include an active firm that meets at least one of these:
1. It is on the latest SIPRI Top 100 arms-producing companies or Defense News Top 100, or it is listed on a stock
   exchange with aerospace or defense as its main business.
2. It has 50 or more employees, as stated by the firm, a company register, its YC profile or a dated source.
3. Solid news reports it raised at least USD 50m in total, with at least one round since 2023.
4. It is a distinct, named aerospace unit of a company outside aerospace (Amazon's Kuiper/Leo, Alphabet's Wing).

**Exclude:**
- airlines, airports, MRO-only shops, distributors, brokers and consultancies
- government agencies, militaries, national space agencies (NASA, ESA, CNES, JAXA, ISRO), universities and
  state research institutes (state-owned companies such as CASC, AVIC, COMAC and HAL are in)
- firms with no product, flight or public contract yet, unless they meet criterion 3
- Russian and Belarusian companies (not covered for now)

Include only **currently active** firms. List an acquired firm under its acquirer, unless it still operates as a
distinct brand. Big groups are listed whole (Airbus, not Airbus Defence and Space), except for criterion 4's units.

**Other datasets:** a firm may also be in the AI dataset (Anduril, Shield AI, Saronic, Zipline). List it here too;
the pipeline gives ids that would collide a suffix.

## Line format

```json
{
  "name": "Rocket Lab",
  "aliases": ["Rocket Lab USA"],
  "native_name": null,
  "website": "https://www.rocketlabusa.com",
  "category": "launch",
  "tags": ["small_launch", "reusable", "spacecraft_bus", "public"],
  "founded": 2006,
  "hq_city": "Long Beach",
  "hq_country": "United States",
  "description": "One or two sentences on what the firm builds.",
  "parent": null,
  "funding_usd_bn": null,
  "funding_note": "Listed on Nasdaq (RKLB).",
  "employees": null,
  "founders": ["Peter Beck"],
  "products": ["Electron", "Neutron", "Photon"],
  "notable_models": [],
  "offices": [
    {
      "city": "Long Beach", "region": "CA", "country": "United States", "country_code": "US",
      "address": null, "lat": 33.7701, "lng": -118.1937,
      "precision": "city", "is_hq": true
    }
  ],
  "sources": ["https://www.rocketlabusa.com/about/"],
  "confidence": "high"
}
```

This shows the shape only. The values aren't checked facts; every real record must come from its own sources.

### Field rules

As in `data/ai/SCHEMA.md`, except:

- `products`: up to five current flagship vehicles, spacecraft, aircraft, engines or systems, by the firm's own
  names (Falcon 9, Starlink, Electron, Black Hawk, F-35). `notable_models` stays `[]`.
- `funding_usd_bn` / `funding_note`: total equity raised for private firms, copied from a source that states a
  total. Listed firms keep `funding_usd_bn` null and put the listing in `funding_note` ("Listed on NYSE (LMT).").
- `offices`: the HQ plus the engineering, manufacturing, test and launch sites and offices the firm itself lists
  publicly. **Primes:** at most the 15 largest or best-known sites (25 at 10,000+ employees, 50 at 50,000+, 100 at 150,000+) from the firm's own locations page. **Never pin
  military bases, classified or other sensitive facilities**: only offices, campuses, factories and launch sites the
  firm names in public.
- `tags`: lowercase snake_case, for example:
  - space: `small_launch`, `heavy_lift`, `reusable`, `rocket_engines`, `earth_observation`, `communications`,
    `navigation`, `space_station`, `lunar`, `in_space_manufacturing`, `in_space_servicing`, `spacecraft_bus`,
    `ground_segment`, `space_situational_awareness`
  - air: `airliners`, `business_jets`, `helicopters`, `evtol`, `supersonic`, `hypersonics`, `drones`,
    `delivery_drones`, `engines`, `avionics`, `structures`, `manufacturing`
  - defense: `autonomy`, `counter_uas`, `munitions`, `missiles`, `naval`, `ground_vehicles`, `electronic_warfare`,
    `military_software`, `shipbuilding`
  - organisation: `public`, `state_owned`, `division`, `itar` (job postings require US-person status)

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
