# Biotech and pharma dataset: schema

Drug makers and the companies that discover, develop, make and test medicines: large pharma groups, biotechs,
generics and specialty pharma, contract research and manufacturing, life-science tools and diagnostics, and
platform ("techbio") drug-discovery companies. AI-native companies, chip companies, aerospace, quantum and tech
companies have their own datasets (`known_*.tsv`). The record format follows the AI dataset's (`SCHEMA_ai.md`).

## Inclusion criteria

| `category` | What it covers |
|---|---|
| `big_pharma` | The largest integrated drug makers with global sales forces (Pfizer, Roche, Novartis, Merck & Co., Johnson & Johnson, AstraZeneca, Sanofi, GSK, Novo Nordisk, Eli Lilly, AbbVie, Bristol Myers Squibb, Takeda, Bayer, Boehringer Ingelheim, Astellas, Daiichi Sankyo, Merck KGaA). |
| `biotech` | Companies developing or selling new medicines: biologics, small molecules, vaccines, cell and gene therapies, RNA medicines, commercial or clinical-stage (Amgen, Gilead, Vertex, Regeneron, Biogen, Moderna, BioNTech, argenx, Alnylam, BeiGene, CSL, Genmab). |
| `generics_specialty` | Generics, biosimilars, consumer health and specialty pharma (Teva, Viatris, Sandoz, Sun Pharma, Dr. Reddy's, Cipla, Hikma, Lupin, Celltrion, Haleon, Kenvue). |
| `cdmo_cro` | Contract development and manufacturing, and contract research (Lonza, Samsung Biologics, WuXi AppTec, WuXi Biologics, Catalent, IQVIA, ICON, Medpace, Charles River, Fortrea). |
| `tools_dx` | Life-science tools, lab instruments and consumables, sequencing, and diagnostics companies (Thermo Fisher Scientific, Danaher, Illumina, Agilent, Waters, Bio-Rad, Qiagen, Sartorius, 10x Genomics, Exact Sciences, Guardant Health). |
| `techbio` | Platform drug-discovery companies built on computation, automation, genomics or synthetic biology, whose main business is discovering drugs or engineering biology rather than selling software (Recursion, Insitro, Generate Biomedicines, Absci, Ginkgo Bioworks, Schrödinger). A firm already in `known_ai.tsv` stays in the AI dataset. |

A firm with several lines takes its largest by revenue (Johnson & Johnson after the Kenvue split: `big_pharma`;
Danaher: `tools_dx`). Record borderline calls in NOTES.md.

**It must also be notable.** Include an active firm that meets at least one of these:
1. It is listed on a stock exchange with a market capitalisation of USD 2bn or more at some date in 2025 or 2026,
   from a source that states it (the exchange, the firm's investor pages, an annual report, a dated news report,
   companiesmarketcap.com).
2. It is private and has raised USD 200m or more in total equity, with a round since 2022, or was valued at USD 1bn or
   more at a round since 2021, from the firm's own announcement or solid news that states the figure.
3. It has 2,000 or more employees, as stated by the firm, its annual report, a company register or a dated source.

**Exclude:**
- Medical-device and medtech makers (Medtronic, Boston Scientific, Stryker, Intuitive Surgical), hospitals and care
  providers, pharmacies and drug wholesalers (McKesson, Cencora), health insurers, digital-health apps and telehealth,
  cannabis companies, supplements, cosmetics and animal-feed makers. Abbott and Baxter are medtech by largest segment.
- AI-native companies in `known_ai.tsv` (Isomorphic Labs, Xaira, Insilico Medicine stay in AI).
- Russian and Belarusian companies, and firms that are defunct or were absorbed into another company.

**One record per company,** under its best-known name, with the group name in `aliases`. A subsidiary gets its own
record, with `parent` set, only if it recruits under its own brand from its own headquarters (Genentech under Roche,
Janssen is now J&J Innovative Medicine and stays inside J&J). An acquired firm that no longer operates as its own brand
is left out.

## Sensitive sites (binding)

- Never pin animal-research, animal-breeding or primate facilities (including CRO research-model sites); pin
  headquarters and offices only.
- Never pin high-containment (BSL-3 or BSL-4) laboratories or government biodefence sites.
- Makers or distributors of abortion medication get their headquarters city only, and only if their own site states it.

## Line format

As `SCHEMA_ai.md`'s (the keys `name, aliases, native_name, website, category, tags, founded, hq_city, hq_country,
description, parent, funding_usd_bn, funding_note, employees, founders, products, notable_models, offices, sources,
confidence`), with:
- `description`: one or two plain sentences on what the firm makes and for whom, at most 300 characters, no
  promotional wording.
- `products`: up to five current marketed products by brand name (Keytruda, Ozempic, NovaSeq). Pipeline candidates and
  code names are not products; a clinical-stage firm with nothing on the market keeps `[]`. `notable_models` stays `[]`.
- `funding_usd_bn` / `funding_note`: total equity raised for private firms, from a source that states a total; the
  latest valuation, with its month, goes in `funding_note`. Listed firms keep `funding_usd_bn` null and put the listing
  in `funding_note` ("Listed on Nasdaq (VRTX)").
- `employees`: the latest headcount a dated source states (annual report, the firm's site, a register), never a
  range, a floor ("over 1,000") or a job-posting count.
- `offices`: HQ plus the firm's main offices, R&D centres and manufacturing plants, as its own pages list them: up to 15, or 25 for firms with 10,000 or more employees, 50 with 50,000 or more and 100 with 150,000 or more. R&D sites and plants before sales offices; no
  warehouses, distribution centres or clinical-trial sites.
- `tags`, for example: `oncology`, `immunology`, `neuroscience`, `rare_disease`, `cardiometabolic`, `obesity`,
  `infectious_disease`, `vaccines`, `antibodies`, `adc`, `cell_therapy`, `gene_therapy`, `gene_editing`, `rna`,
  `radiopharma`, `small_molecule`, `biosimilars`, `generics`, `consumer_health`, `animal_health`, `cdmo`, `cro`,
  `sequencing`, `diagnostics`, `lab_instruments`, `bioprocessing`, `synthetic_biology`, `ai_drug_discovery`, `public`,
  `division`.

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
