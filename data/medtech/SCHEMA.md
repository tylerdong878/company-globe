# Medical devices and healthtech dataset: schema

Companies that make medical devices, equipment and supplies, and the digital-health companies that deliver care or
run health software: large diversified device makers, cardio, surgical and orthopaedic devices, imaging and
diagnostic equipment, digital health and health IT, consumables and hospital supplies, and wearables, diabetes and
neurotech. A firm already in another dataset stays there (`known_*.tsv`): in-vitro diagnostics, lab instruments and
life-science tools are in the biotech and pharma dataset (Roche with Roche Diagnostics, Johnson & Johnson with J&J
MedTech, Danaher, Thermo Fisher, Sysmex), health software such as Epic, Veeva and Doximity in the tech one, and
AI-native health companies such as Lunit, Aidoc and Abridge in the AI one. The record format follows the AI dataset's
(`SCHEMA_ai.md`).

## Inclusion criteria

| `category` | What it covers |
|---|---|
| `device_major` | Large diversified device makers: USD 5bn or more in yearly revenue across three or more distinct device businesses (Medtronic, Abbott, Stryker, Boston Scientific, Siemens Healthineers, Philips, GE HealthCare, BD). Abbott is in as one record: Medical Devices is its largest segment and it has no separately branded device company. |
| `cardio_surgical` | Cardiovascular, surgical, orthopaedic, spine, ophthalmic and dental devices, and surgical robots (Intuitive, Edwards Lifesciences, Zimmer Biomet, Smith & Nephew, Globus Medical, Alcon, Carl Zeiss Meditec, Straumann, Align Technology, CMR Surgical, MicroPort). |
| `diagnostics_imaging` | Medical imaging, radiotherapy, ultrasound and patient-monitoring equipment not already in the biotech and pharma dataset (Canon Medical Systems, Fujifilm Healthcare, United Imaging Healthcare, Elekta, Accuray, Hologic if imaging is its largest segment, Nihon Kohden, Butterfly Network, Esaote). In-vitro diagnostics, lab analysers and tests, sequencing and lab-testing services are in the biotech and pharma dataset (`tools_dx`), even before it holds them. |
| `digital_health` | Virtual care, telehealth, digital therapeutics, and health IT and software not already in the tech or AI dataset (Teladoc, Hinge Health, Omada Health, Hims & Hers, Ping An Good Doctor, Zocdoc, Kry, Waystar). |
| `hospital_supplies` | Consumables and hospital supplies and equipment: dialysis, infusion, catheters, syringes, wound and ostomy care, gloves, endoscopes, beds and sterilisation (Fresenius Medical Care, Baxter, Terumo, Olympus, B. Braun, Coloplast, ConvaTec, Teleflex, Getinge, Medline, Hartalega). |
| `wearables_neuro` | Diabetes devices, sleep and respiratory devices, hearing aids and implants, heart monitors, neurostimulation and brain-computer interfaces (Dexcom, Insulet, Tandem Diabetes Care, ResMed, Sonova, Demant, Cochlear, Masimo, iRhythm, Neuralink, Synchron, Precision Neuroscience). |

A firm with several lines takes its largest by revenue, from its latest annual report's segment table (Fresenius
Medical Care: `hospital_supplies`; Olympus: `hospital_supplies`, as endoscopes are its largest line). Record
borderline calls in NOTES.md.

**It must also be notable.** Include an active firm that meets at least one of these:
1. It is listed on a stock exchange with a market capitalisation of USD 5bn or more at some date in 2025 or 2026,
   from a source that states it (the exchange, the firm's investor pages, an annual report, a dated news report,
   companiesmarketcap.com).
2. It has 2,000 or more employees, as a dated figure stated by the firm, its annual report or a company register.
   Floors ("2,000+", "over 5,000") and undated "about N" lines do not count.
3. It is private and was valued at USD 1bn or more at a funding round or share sale since 2021, or raised USD 300m or
   more in total with at least one round since 2023, from solid news or the firm's own announcement that states the
   figure (how most neurotech, surgical-robot and digital-health start-ups qualify).

**Exclude:**
- A firm already in `known_quant.tsv`, `known_ai.tsv`, `known_aero.tsv`, `known_semi.tsv`, `known_quantum.tsv`,
  `known_tech.tsv`, `known_bio.tsv`, `known_finance.tsv`, `known_consulting.tsv`, `known_auto.tsv` or
  `known_energy.tsv` stays there:
  - pharma groups with device or diagnostics arms, and life-science tools and diagnostics companies, in
    `known_bio.tsv` (Roche, Johnson & Johnson, Danaher, Thermo Fisher Scientific, Agilent, Sysmex, Shimadzu,
    QuidelOrtho, Illumina, Exact Sciences, GRAIL, Guardant Health, Natera, bioMerieux, DiaSorin, Bio-Rad, IDEXX, JEOL,
    Labcorp, Eurofins): their device units (J&J MedTech, Roche Diagnostics, Danaher's Beckman Coulter, Leica and
    Cepheid) stay inside them;
  - health software, telehealth platforms and consumer wearables in `known_tech.tsv` (Epic Systems, Veeva Systems,
    Doximity, Doctolib, Innovaccer, PointClickCare, Pro Medicus, M3, JD Health, Alibaba Health, Oura, Garmin, Apple,
    Samsung Electronics; Oracle Health stays inside Oracle);
  - AI-native health companies in `known_ai.tsv` (Lunit, Aidoc, Qure.ai, Abridge, Hippocratic AI, OpenEvidence, and
    ForSight Robotics and Vitestro, robots built on AI). A company whose product is AI (an AI image reader, an AI
    scribe) belongs to the AI dataset even when `known_ai.tsv` does not list it yet: note it in NOTES.md instead;
  - imaging sensors and medical chips in `known_semi.tsv` (Hamamatsu Photonics, Teledyne DALSA), and defense groups
    with health units in `known_aero.tsv` (Teledyne Technologies, Leidos).
- Hospitals, clinics, care-home and dialysis-clinic operators whose largest line is care rather than products (a
  device maker that also runs clinics, such as Fresenius Medical Care, is in), health insurers, pharmacies, and drug
  and device distributors whose largest line is distribution (McKesson, Cencora, Cardinal Health, Owens & Minor).
- Consumer eyewear makers and retailers (EssilorLuxottica), fitness-tracker and smartwatch makers whose product is
  not a medical device, veterinary-only device makers, and contract manufacturers of devices for others: note
  candidates in NOTES.md.
- Firms with no cleared or approved product, or no customer yet, unless they meet bar 3.
- Russian, Belarusian and Iranian companies, any firm on a US (OFAC), UK or EU sanctions list, and firms that are
  defunct or were absorbed into another company.

**One record per company,** under its best-known name, with the group name in `aliases` (Medtronic: aliases
`Medtronic plc`). A subsidiary gets its own record, with `parent` set, only if it recruits under its own brand from
its own headquarters (Varian under Siemens Healthineers, Canon Medical Systems under Canon, Fujifilm Healthcare under
Fujifilm); a business segment without its own headquarters stays inside its group. An acquired firm that no longer
operates as its own brand is left out.

## Sensitive sites (binding)

- Never pin hospitals, clinics, dialysis centres, care homes, surgery centres, pharmacies, patient-service or
  sample-collection centres, sleep labs, hearing-aid shops or any other place where patients are seen or treated,
  even when the firm runs it.
- Never pin animal-research sites, clinical-trial sites, sites that make or store radioactive sources or isotopes
  (radiotherapy sources, cobalt-60 and medical-isotope production), or sterilisation plants.
- Never pin warehouses and distribution centres, a person's home or a registered-agent address.

## Line format

As `SCHEMA_ai.md`'s (the keys `name, aliases, native_name, website, category, tags, founded, hq_city, hq_country,
description, parent, funding_usd_bn, funding_note, employees, founders, products, notable_models, offices, sources,
confidence`), with:
- `description`: one or two plain sentences on what the firm makes or runs and for whom, at most 300 characters, no
  promotional wording, no medical claims.
- `products`: up to five current flagship devices, systems or services by the firm's own names (da Vinci 5, MiniMed
  780G, Dexcom G7, AirSense 11, Omnipod 5). Pipeline devices not yet cleared or approved, discontinued models and trim
  levels are not products; `[]` when there are none. `notable_models` stays `[]`.
- `funding_usd_bn` / `funding_note`: total equity raised for private firms, from a source that states a total; the
  latest valuation, with its month, goes in `funding_note` ("Valued at $9bn in June 2025"). Listed firms keep
  `funding_usd_bn` null and put the listing in `funding_note` ("Listed on New York Stock Exchange (MDT)"); a division
  leaves both null and sets `parent`.
- `employees`: the latest headcount a dated source states (annual report, the firm's site, a register), never a
  range, a floor ("over 1,000") or a job-posting count.
- `offices`: HQ plus the firm's regional headquarters, R&D and innovation centres, training centres for clinicians and
  its largest device plants, as its own pages list them: up to 15, or 25 for firms with 10,000 or more employees, 50 with 50,000 or more and 100 with 150,000 or more. R&D sites before plants. See the sensitive sites above.
- `tags`, for example: `cardiovascular`, `structural_heart`, `electrophysiology`, `surgical_robotics`,
  `orthopaedics`, `spine`, `ophthalmology`, `dental`, `imaging`, `mri`, `ct`, `ultrasound`, `radiotherapy`,
  `patient_monitoring`, `telehealth`, `virtual_care`, `digital_therapeutics`, `health_it`, `revenue_cycle`,
  `dialysis`, `infusion`, `wound_care`, `endoscopy`, `diabetes`, `cgm`, `insulin_pump`, `sleep_apnea`,
  `respiratory`, `hearing`, `neurostimulation`, `bci`, `wearables`, `public`, `state_owned`, `division`.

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
