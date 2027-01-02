# Company Globe

A map of company offices on a 3D globe that zooms down to street level. It covers about 6,950 companies and 30,950
offices in fifteen datasets, from quant firms and AI labs to banks, chipmakers, retailers and airlines. Alongside
the map are a filterable list of every company (with a shortlist that doubles as an application tracker), a stats view,
side-by-side comparison and an evidence-based tier list of firms as employers.

```
cd web
npm install
npm run dev        # http://localhost:5173
```

Company logos aren't in this repo. The app shows a placeholder for each until you download them with
`python scripts/fetch_logos.py --vertical <name>`, which respects each site's robots.txt.

## Verticals

| Vertical | Data | Status |
|---|---|---|
| Quant firms | `data/` (`quant_firms.json`) | 1,314 firms and 2,663 offices, 21 research rounds, with a tier list, careers data and founders |
| AI companies | `data/ai/` (`ai_firms.json`) | 935 companies and 2,894 offices after 60 rounds, with careers, student-recruiting data, founders and products: frontier labs, model builders, AI-native apps, AI infrastructure, AI chips, embodied AI. See `data/ai/README.md`. |
| Aerospace, space and defense | `data/aero/` (`aero_firms.json`) | 593 companies and 2,498 offices after 62 rounds, with careers data: launch, satellites and spacecraft, aircraft and eVTOL, defense primes, defense tech, engines and systems. See `data/aero/README.md`. |
| Semiconductors | `data/semi/` (`semi_firms.json`) | 770 companies and 3,197 offices after 57 rounds, with careers data: chip designers, chip makers and memory, foundries and packaging, equipment, EDA and IP, wafers and materials. See `data/semi/README.md`. |
| Quantum technology | `data/quantum/` (`quantum_firms.json`) | 96 companies and 269 offices after 27 rounds, with careers data: superconducting, trapped-ion and neutral-atom, and photonic and spin quantum computers, quantum software, sensing and networking, cryogenics and control hardware. See `data/quantum/README.md`. |
| Tech and software | `data/tech/` (`tech_firms.json`) | 534 companies and 4,434 offices after 59 rounds, with careers data: big tech and hardware, business software, consumer internet and games, fintech, cloud and developer tools, cybersecurity. See `data/tech/README.md`. |
| Biotech and pharma | `data/bio/` (`bio_firms.json`) | 460 companies and 2,606 offices after 12 rounds, with careers data: big pharma, biotechs, generics and specialty pharma, CDMOs and CROs, life-science tools and diagnostics, techbio. See `data/bio/README.md`. |
| Banks and finance | `data/finance/` (`finance_firms.json`) | 361 companies and 2,620 offices after 8 rounds, with careers links: investment banks, universal banks, asset managers, private equity and credit, discretionary hedge funds, exchanges and market infrastructure. See `data/finance/README.md`. |
| Consulting and professional services | `data/consulting/` (`consulting_firms.json`) | 51 companies and 941 offices after 7 rounds, with careers links: Strategy consultancies, the Big Four and audit networks, IT services, economic and litigation consultancies, engineering and design consultancies, HR and actuarial consultancies. See `data/consulting/SCHEMA.md`. |
| Automotive and mobility | `data/auto/` (`auto_firms.json`) | 139 companies and 899 offices after 7 rounds, with careers links: Automakers, EV makers, suppliers, batteries and charging, trucks and off-highway machinery, autonomy and mobility. See `data/auto/SCHEMA.md`. |
| Energy and climate | `data/energy/` (`energy_firms.json`) | 269 companies and 887 offices after 6 rounds, with careers links: oil, gas and integrated energy, utilities and power, renewables, nuclear and fusion, grid, storage and electrification, climate tech and carbon. Offices and R&D centres only. See `data/energy/SCHEMA.md`. |
| Medical devices and healthtech | `data/medtech/` (`medtech_firms.json`) | 79 companies and 606 offices after 6 rounds, with careers links: large device makers, cardio, surgical and orthopaedic devices, imaging and diagnostic equipment, digital health and health IT, consumables and hospital supplies, wearables, diabetes and neurotech. See `data/medtech/SCHEMA.md`. |
| Consumer goods and retail | `data/consumer/` (`consumer_firms.json`) | 418 companies and 1,722 offices after 4 rounds, with careers links: food, drink and tobacco, household and personal care, apparel, footwear and luxury, retailers and supermarkets, restaurants and hotels, travel, leisure, toys and home goods. Offices, design studios and R&D centres only. See `data/consumer/SCHEMA.md`. |
| Industrials, materials and logistics | `data/industrial/` (`industrial_firms.json`) | 827 companies and 4,434 offices after 4 rounds, with careers links: machinery and automation, chemicals and materials, metals and mining, construction and building products, logistics, airlines and shipping, conglomerates and electrical groups. See `data/industrial/SCHEMA.md`. |
| Telecom, media and entertainment | `data/media/` (`media_firms.json`) | 190 companies and 582 offices after 1 round: telecom operators, towers and fibre, broadcasters and studios, publishers and information, advertising and market research, music, live events and sports. Offices and studios only. See `data/media/SCHEMA.md`. |

The app opens on all fifteen together, and the dataset picker narrows it to any combination. `?vertical=<name>` opens one
dataset alone, as does the switcher beside the brand. The scripts take `--vertical <name>` too. The names are `quant`,
`ai`, `aero`, `semi`, `quantum`, `tech`, `bio`, `finance`, `consulting`, `auto`, `energy`, `medtech`,
`consumer`, `industrial` and `media`.
All verticals share
the pipeline (`scripts/verticals.py`) and the app (`web/src/vertical.ts`).

## What's here

| Path | What it is |
|---|---|
| `web/` | The app: Vite, React and MapLibre. See `web/README.md`. |
| `data/quant_firms.json` | The dataset the app loads: one record per firm with every office, sources and confidence. |
| `data/` | Research inputs, hand corrections and the pipeline's outputs. See `data/README.md` and `data/SCHEMA.md`. |
| `data/tiers/` | Public tier lists, rankings, pay and size data behind the tier list. See `data/tiers/README.md`. |
| `scripts/` | The pipeline: merge and dedup, coordinate and address checks, logo fetching, the tier-list build. |

## Rebuilding the data

```
python scripts/merge_firms.py --report   # data/raw + data/review + data/overrides.json -> data/quant_firms.json
python scripts/check_coords.py           # offices far from their city centre
python scripts/build_tiers.py            # data/tiers/* -> data/tiers.json (needs numpy)
python scripts/build_careers.py          # data/careers/* -> data/careers.json
python scripts/fetch_logos.py            # firm icons -> web/public/logos/
```

The AI vertical uses the same scripts with `--vertical ai`: `merge_firms.py --vertical ai` builds
`data/ai/ai_firms.json`, and `fetch_logos.py --vertical ai` fills `web/public/logos-ai/`.

## The tier list

The tier list doesn't invent opinions. It pools 71 scored public sources (142 collected; the rest are kept as reference or shown as facts):
- career-site and community tier lists
- employer surveys
- posted graduate pay
- campus placement offers in India, graduate-employer rankings in Australia
- for China, industry size rankings

Each source is turned into "firm X above firm Y" comparisons, weighted by recency and trustworthiness. A Bradley-Terry
model then turns the comparisons into one score per firm, and the tiers are the natural breaks in those scores.
Refits on resampled sources show how stable each placement is.

Every placement links back to its sources. The tier list reflects reputation among candidates; it is not a judgement
of any firm.

## Data notes

- Office locations come from firm websites, regulator registers and filings, and are geocoded with OpenStreetMap
  (Photon) and the US Census geocoder.
- Map tiles come from OpenFreeMap; data is © OpenStreetMap contributors.
- AUM figures vary in basis. SEC regulatory AUM is gross, and China's AMAC figures are band floors. Every figure
  says which it is.
