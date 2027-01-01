# NOTES: bio_cov_private6, wave 59 (stopped on the coordinator's wrap-up call, about 15:24 UTC)

## Output
- raw.jsonl: 2 records (Orifarm, Laboratorios Normon). `python ../check_raw_bio.py raw.jsonl`: 0 issues.
- rejected.tsv: 30 candidates (plus the header line).
- No web searches used. No background processes started. No raw pages saved (work_hc.txt / work_pg.txt hold short extracts only).

## Sources and reliability
- Orifarm: ESG Report 2025 PDF on its own site (orifarm.com/media/et4lwkla/orifarm-esg-report-2025.pdf): "Orifarm at a
  glance: 2,300 employees, 16 sales markets, 5 production and packaging sites"; the report says headcount is measured at
  year-end; "founded in 1994 by Hans and Birgitte Bøgh-Sørensen"; "our Odense headquarters". News page boilerplate:
  "Headquartered in Odense, Denmark, and family-owned". Offices from the contact page; Hobro from the ESG report's list of
  production/repackaging locations; Warsaw office opened 2025 (ESG report). Harleysville geocoded by the US Census
  geocoder (street-and-number match); the rest are city pins (known_pins.tsv or English Wikipedia). Łyszkowice (Polish
  manufacturing site, Orifarm Manufacturing Poland) left out: its Wikipedia page carries no coordinates.
  Hostivice (Orifarm Supply s.r.o.) left out as a possible warehouse.
- Laboratorios Normon: normon.com history page: "2023 Sumamos talento, alcanzando los 3.000 profesionales" (dated
  milestone) and "Normon en cifras: 3.000 Trabajadores"; "Normon se fundó en 1937"; FAQ: "La sede y principales
  instalaciones ... están ubicadas en Tres Cantos, Madrid". HQ Ronda de Valdecarrizo 6 geocoded by CartoCiudad
  (portal 6 match); Normon II (Avenida de los Artesanos 28) got a city pin (CartoCiudad returned portal 18, not 28).

## Borderline calls (for a human)
- Orifarm: its largest segment (Pharma Trade) is parallel import ("Europe's largest parallel importer"), alongside
  niche generics, prescription and OTC medicines and five production/packaging sites. I took it as generics_specialty;
  drop it if parallel import counts as wholesale.
- Normon: 3,000 is a round milestone figure dated 2023 on the history timeline, not an annual-report figure.
- Mitsubishi Tanabe Pharma (now Tanabe Pharma, Bain-owned since 2025) is not held and would likely qualify, but
  mt-pharma.co.jp answered 403, so I did not contact tanabe-pharma.com. A human may decide whether other sources suffice.
- Qilu (36,000+), União Química (8,500+), Schwabe (4,000+) and Bionorica (2,300+) state only undated floors.

## Blocked this wave (domains refused or robots-denied)
- 403: cinfa.com, silanes.com.mx, mt-pharma.co.jp. Bot check: unilab.com.ph. 202: aristopharma.co.in.
- Robots deny: tortugasbio.com, senosiain.com, gador.com.ar, larenon.com.

## Not reached
- FinSMEs leads: Axonis (axonistx.com redirects to axonis.us), Epana, Ritzey, Caldera, Ambrosia; ARTBIO's news.
- Private pharma: JGL (financial-report PDFs), Medice (medice-health-family.com), USV (no headcount on homepage or
  contact), Cristália, Dexa Medica (dexagroup.com counter is script-filled), Maruho, Bial, Aflofarm, Pharmacosmos,
  Bionorica and Schwabe annual-result releases (possible dated headcounts), União Química IR financial statements,
  Biocodex, Norgine, Ethypharm.
