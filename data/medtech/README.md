# Medical devices and healthtech dataset

**79 companies · 606 offices · 379 cities · 55 countries** (6 research rounds, 2027-01-01)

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

## Round 3 (2027-01-01, wave 69)

Two agents. 22 more firms: Siemens Healthineers, Philips, Carl Zeiss Meditec, Elekta, Steris, GN Store Nord, WS Audiology, Ambu, Arjo, Medacta, CMR Surgical, Meril Life Sciences, Mani, Nakanishi, Menicon, JMS, Paramount Bed, Fukuda Denshi, Waystar, Hinge Health, Sectra and Science Corporation. 57 offices for firms we held: Sonova +15, Edwards +14, Merit Medical and Teleflex +7 each, Coloplast +5. Some Teleflex sites may leave with the business sales due to close in 2026. Held: Mindray (diagnostics may be its largest line), Cook Medical, Mölnlycke, Permobil, Alcon, Arthrex, Biotronik and Shandong Weigao. Solventum's report gives Eagan, MN as its head office; we still show Maplewood.

## Round 4 (2027-01-01, wave 70)

One agent, plus a shared offices agent. 15 more firms, eleven of them Chinese: Intco Medical, Bluesail Medical, Yuwell, Allmed Medical, Double Medical, Haier Biomedical, Well Lead Medical, Eyebright Medical, Sanxin Medical, iRay and Xiangyu Medical, then Ottobock, Embla Medical and IBA. 66 offices for ten firms we held: Medacta and Meril +13 each, Steris +9, Menicon +8.

## Round 5 (2027-01-01, wave 72)

One agent. 9 more firms: Mölnlycke, Cegedim, Lohmann & Rauscher, GVS, Weigao Blood Purification, B-Soft, Lyra Health, Thyme Care and Transcarent. 132 offices for 20 firms we held: Nipro +24, Elekta, MiniMed and Nakanishi +13 each, Philips +11. GE HealthCare's site refused us, so its new offices were dropped. Mindray's largest line is in-vitro diagnostics, which puts it in the biotech dataset.

## Round 6 (2027-01-01, wave 73)

One agent shared with consulting, no new firms: careers links and missing facts. 66 firms now have a careers link taken from their own homepage, and 11 an open-role count (a job board's, or the total the firm's own results page prints). Products, founders or founding years for 57 firms.
