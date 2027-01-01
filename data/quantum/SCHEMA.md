# Quantum technology dataset: schema

Companies that build quantum computers, quantum software, quantum sensors and networks, or the specialised hardware
quantum machines are built with, and that hire engineers. The record format follows the semiconductor and AI
datasets' (`SCHEMA_ai.md`).

## Inclusion criteria

| `category` | What it covers |
|---|---|
| `superconducting` | Quantum computers built on superconducting qubits (IBM Quantum, Google Quantum AI, Rigetti, IQM, Alice & Bob, D-Wave, AWS's Center for Quantum Computing). |
| `atoms_ions` | Trapped-ion and neutral-atom quantum computers (IonQ, Quantinuum, QuEra, Pasqal, Atom Computing, Infleqtion's computing line, Oxford Ionics if still distinct). |
| `photonic_spin` | Photonic, silicon-spin, topological and other modalities (PsiQuantum, Xanadu, Quandela, Quantum Motion, Diraq, Silicon Quantum Computing, Microsoft's Azure Quantum hardware unit). |
| `software` | Quantum software, algorithms, error correction and cloud access (Classiq, Q-CTRL, Riverlane, Phasecraft, Algorithmiq, SandboxAQ, Strangeworks). |
| `sensing_networking` | Quantum sensors, clocks and navigation, quantum communication, QKD and networking (ID Quantique, Qunnect, Aliro, SandboxAQ's AQNav only if a unit, Q-CTRL's sensing only if a unit). |
| `enabling_tech` | Cryogenics, control electronics, lasers and components made for quantum machines (Bluefors, Oxford Instruments NanoScience, Quantum Machines, Qblox, Zurich Instruments, Maybell). |

A firm with several lines takes its largest (Infleqtion: `atoms_ions` if computing is its largest line, else
`sensing_networking`; record the call in NOTES.md).

**It must also be notable.** Include an active firm that meets at least one of these:
1. It is listed on a stock exchange with quantum technology as its main business.
2. It has 50 or more employees, as stated by the firm, a company register, its YC profile or a dated source.
3. Solid news reports it raised at least USD 50m in total, with at least one round since 2023, or at least USD 20m
   in a single round since 2024.
4. It is a distinct, named quantum unit of a larger company (IBM Quantum, Google Quantum AI, AWS Center for Quantum
   Computing, Microsoft Azure Quantum, Intel's quantum group if named, Fujitsu's or Toshiba's quantum units).

**Exclude:** university labs, national labs and government programmes (state-owned companies are in), consultancies,
investment funds, firms with no product or customer yet unless they meet criterion 3, and Russian and Belarusian
companies. Include only **currently active** firms; list an acquired firm under its acquirer unless it still operates
as a distinct brand (check IonQ's acquisitions: Oxford Ionics, ID Quantique, Lightsynq, Capella, Qubitekk).

**Other datasets:** a quantum company may also be in the AI, semiconductor or aerospace datasets (`known_*.tsv`).
List it here too, as a full record under the same name.

## Line format

As `SCHEMA_ai.md`'s (the keys `name, aliases, native_name, website, category, tags, founded, hq_city, hq_country,
description, parent, funding_usd_bn, funding_note, employees, founders, products, notable_models, offices, sources,
confidence`), with:
- `products`: up to five current flagship systems or products by the firm's own names (Heron, Willow, Forte, Helios,
  Aquila). `notable_models` stays `[]`.
- `funding_usd_bn` / `funding_note`: total equity raised for private firms, from a source that states a total;
  listed firms keep it null with the listing in `funding_note`.
- `offices`: HQ plus labs, fabs and offices the firm lists publicly (big firms and units: at most 15 besides the HQ; 25 at 10,000+ employees, 50 at 50,000+, 100 at 150,000+).
- `tags`, for example: `superconducting`, `trapped_ion`, `neutral_atom`, `photonic`, `spin_qubits`, `topological`,
  `annealing`, `error_correction`, `cloud_access`, `qkd`, `quantum_networking`, `quantum_sensing`, `clocks`,
  `navigation`, `cryogenics`, `control_electronics`, `lasers`, `post_quantum_crypto`, `public`, `division`.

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
