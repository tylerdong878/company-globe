# Medical devices and healthtech dataset

**33 companies · 194 offices · 139 cities · 30 countries** (2 research rounds, 2027-01-01)

Large diversified device makers, cardio, surgical and orthopaedic devices and surgical robots, imaging and diagnostic
equipment, digital health and health IT, consumables and hospital supplies, and wearables, diabetes and neurotech.
`SCHEMA.md` has the inclusion rule. In short, a company must be in one of six categories (`device_major`,
`cardio_surgical`, `diagnostics_imaging`, `digital_health`, `hospital_supplies`, `wearables_neuro`) and be notable,
meaning any of these:
- listed, with a market capitalisation of $5bn or more at some date in 2025 or 2026
- 2,000+ staff, as a dated figure
- private, and valued at $1bn or more since 2021, or with $300m or more raised in total and a round since 2023

A firm already in another dataset stays there: in-vitro diagnostics, lab instruments and life-science tools are in
the biotech and pharma dataset (Roche, Johnson & Johnson and their device units, Danaher, Thermo Fisher, Sysmex),
Epic, Veeva, Doximity, Doctolib and consumer wearables such as Oura and Garmin in the tech one, and AI-native health
companies such as Lunit, Aidoc and Abridge in the AI one. Hospitals and care providers, insurers, pharmacies and
distributors are out.

Hospitals, clinics, dialysis centres and other places where patients are seen, animal-research and clinical-trial
sites, and sites that make or store radioactive sources are never mapped.

The app would leave this dataset out (no entry in the dataset switcher, no group in "All companies") if
`medtech_count.json` said it had no firms; `python scripts/merge_firms.py --vertical medtech` keeps that file up to
date.

## Round 1 (2027-01-01, wave 67)

Two agents. Boston Scientific, Stryker, Abbott, GE HealthCare, Edwards Lifesciences, Zimmer Biomet, Smith & Nephew, Align, Globus Medical, Penumbra, CooperCompanies, Glaukos, Bausch + Lomb, Merit Medical, Asahi Intecc, Teleflex, Coloplast, Haemonetics, Getinge, Olympus, Solventum, ResMed, Dexcom, Insulet, Sonova, Demant, Cochlear, iRhythm, Convatec, Fresenius Medical Care (HQ only; no dialysis centres) and Nipro. Medtronic, BD, Intuitive Surgical, Dentsply Sirona, Terumo, Straumann, Drägerwerk, Masimo, Paul Hartmann and Fisher & Paykel Healthcare refused us, and Baxter bars us in robots.txt. Held: Siemens Healthineers, Philips, Mindray, Alcon and Steris (no page calls an address the headquarters), B. Braun (robots.txt bars its about pages), Hologic (probably biotech: diagnostics) and WS Audiology (no notability figure).

## Round 2 (2027-01-01, wave 68)

Two agents. Nihon Kohden and United Imaging Healthcare, plus offices from the firms' own pages: Zimmer Biomet +15, Abbott +14, Smith & Nephew +10, Getinge +6 (US plants) and Insulet +1 (Johor Bahru). Held: Topcon (its surveying segment may be larger than eye care), Canon Medical Systems (no bar of its own), Karl Storz (undated headcount), Ottobock (segment) and Mölnlycke. Medline refused us, APT Medical bars us in robots.txt and MicroPort's robots.txt didn't answer.
