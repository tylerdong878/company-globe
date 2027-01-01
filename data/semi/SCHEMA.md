# Semiconductor dataset: schema

Companies that design, make, package or test chips, or supply the equipment, software, IP and materials chips are
made with, and that hire engineers. The record format follows the aerospace and AI datasets' (`data/ai/SCHEMA.md`).

## Inclusion criteria

| `category` | What it covers |
|---|---|
| `fabless` | Chip designers without their own fabs: GPUs, CPUs, AI accelerators, mobile and networking chips, analog and RF designers (Nvidia, AMD, Qualcomm, Broadcom, MediaTek, Marvell, Cerebras, Groq, Tenstorrent, SiFive's chips if it sells them). |
| `idm` | Integrated device makers and memory makers that design and fabricate their own chips (Intel, Samsung's semiconductor business, SK hynix, Micron, Texas Instruments, Analog Devices, Infineon, STMicroelectronics, NXP, Renesas, Kioxia, Wolfspeed). |
| `foundry_osat` | Foundries that make others' chips, and outsourced assembly, packaging and test (TSMC, GlobalFoundries, UMC, SMIC, Tower, Hua Hong, ASE, Amkor, JCET). |
| `equipment` | Wafer-fab, lithography, deposition, etch, inspection, metrology and test equipment (ASML, Applied Materials, Lam Research, KLA, Tokyo Electron, Advantest, ASM International, Naura). |
| `eda_ip` | Chip-design software (EDA) and licensable chip IP (Synopsys, Cadence, Siemens EDA, Arm, Imagination, SiFive, Alphawave, CEVA). |
| `materials` | Wafers, chemicals, gases, photomasks, photoresists and substrates (Shin-Etsu, SUMCO, Siltronic, GlobalWafers, Entegris, JSR, Ibiden, Photronics, Soitec). |

A firm with several lines of business takes the category of its largest one (Samsung's chip business: `idm`; Intel:
`idm`, with Intel Foundry part of it).

**It must also be notable.** Include an active firm that meets at least one of these:
1. It is on a published top-25 semiconductor ranking by revenue (Wikipedia's "Semiconductor industry" tables,
   Gartner, Omdia, TrendForce, VLSI Research for equipment), or it is listed on a stock exchange with semiconductors,
   chip equipment, EDA or chip materials as its main business.
2. It has 50 or more employees, as stated by the firm, a company register, its YC profile or a dated source.
3. Solid news reports it raised at least USD 50m in total, with at least one round since 2023.
4. It is a distinct, named semiconductor unit of a company outside semiconductors (Amazon's Annapurna Labs, Sony
   Semiconductor Solutions, Tata Electronics' semiconductor business, Bosch's chip fabs if run as a named unit).

**Exclude:**
- distributors (Arrow, Avnet, WPG), contract electronics makers (Foxconn, Jabil), PCB makers, display-panel makers,
  solar-cell and LED-lighting makers, and consultancies
- government labs, universities and state research institutes (imec, CEA-Leti, ITRI); state-owned companies are in
- firms with no product or customer yet, unless they meet criterion 3
- Russian and Belarusian companies (not covered for now)

Include only **currently active** firms. List an acquired firm under its acquirer, unless it still operates as a
distinct brand. Big groups are listed whole, except for criterion 4's units.

**Other datasets:** many AI chip firms are already in the AI dataset (`known_ai.tsv`, category `ai_hardware`:
Nvidia, Cerebras, Groq, Tenstorrent and others), and a few defense electronics firms are in the aerospace one. List
them here too, as full records; the app merges the copies in its combined view.

## Line format

```json
{
  "name": "ASML",
  "aliases": ["ASML Holding"],
  "native_name": null,
  "website": "https://www.asml.com",
  "category": "equipment",
  "tags": ["lithography", "euv", "public"],
  "founded": 1984,
  "hq_city": "Veldhoven",
  "hq_country": "Netherlands",
  "description": "One or two sentences on what the firm makes.",
  "parent": null,
  "funding_usd_bn": null,
  "funding_note": "Listed on Euronext Amsterdam and Nasdaq (ASML).",
  "employees": null,
  "founders": [],
  "products": ["TWINSCAN EXE", "TWINSCAN NXE"],
  "notable_models": [],
  "offices": [
    {
      "city": "Veldhoven", "region": "North Brabant", "country": "Netherlands", "country_code": "NL",
      "address": null, "lat": 51.4183, "lng": 5.4028,
      "precision": "city", "is_hq": true
    }
  ],
  "sources": ["https://www.asml.com/en/company/about-asml"],
  "confidence": "high"
}
```

This shows the shape only. The values aren't checked facts; every real record must come from its own sources.

### Field rules

As in `data/ai/SCHEMA.md`, except:

- `products`: up to five current flagship product lines, by the firm's own names (Blackwell, Snapdragon, EPYC,
  TWINSCAN NXE, HBM3E, Virtuoso). `notable_models` stays `[]`.
- `funding_usd_bn` / `funding_note`: total equity raised for private firms, copied from a source that states a
  total. Listed firms keep `funding_usd_bn` null and put the listing in `funding_note` ("Listed on Nasdaq (NVDA).").
- `employees`: a stated figure with its date (annual report, the firm's site, a register, a dated article). Never a
  range or a job count.
- `offices`: the HQ plus the design centres, R&D sites, fabs, packaging and test plants and offices the firm itself
  lists publicly. **Big firms:** at most the 15 largest or best-known sites (25 at 10,000+ employees, 50 at 50,000+, 100 at 150,000+) from the firm's own locations page or
  Wikipedia's "List of semiconductor fabrication plants". Pin fabs at their city.
- `founders`: the people who founded the firm, as the firm or a sourced reference names them; divisions get none.
  End with "and others" only when the source calls someone a co-founder without naming everyone.
- `native_name` for Chinese, Japanese, Korean and Taiwanese firms that use one.
- `tags`: lowercase snake_case, for example:
  - chips: `gpu`, `cpu`, `ai_accelerator`, `mobile_soc`, `networking`, `fpga`, `analog`, `mixed_signal`, `power`,
    `rf`, `sensors`, `image_sensors`, `microcontrollers`, `automotive`, `memory_dram`, `memory_nand`, `hbm`, `sic`,
    `gan`, `photonics`, `risc_v`, `chiplets`, `quantum`
  - making them: `leading_edge`, `mature_node`, `advanced_packaging`, `lithography`, `euv`, `deposition`, `etch`,
    `metrology`, `inspection`, `test`, `wafers`, `chemicals`, `gases`, `photomasks`, `substrates`, `eda`, `ip`
  - organisation: `public`, `state_owned`, `division`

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
