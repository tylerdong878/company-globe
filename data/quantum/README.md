# Quantum technology dataset

**87 companies · 245 offices · 123 cities · 26 countries and territories** (5 research rounds, 2026-12-14 to 17)

Companies that build quantum computers, quantum software, quantum sensors and networks, or the cryogenics, control
electronics and components quantum machines are built with. `SCHEMA.md` has the inclusion rule. In short, a company
must be notable, meaning any of these:
- listed, with quantum technology as its main business
- 50+ staff
- $50m+ raised with a round since 2023, or $20m+ in a single round since 2024
- a named quantum unit of a larger company (IBM Quantum, Google Quantum AI, AWS Center for Quantum Computing)

University and national labs, government programmes, consultancies, investment funds and companies in Russia and
Belarus are left out.

| File | What it is |
|---|---|
| `quantum_firms.json` | Merged, deduplicated companies with all offices. The app loads it with `?vertical=quantum`. |
| `quantum_offices.csv` | One row per office. |
| `raw/*.jsonl` | Research records, one company per line, by region. |
| `rejected/*.tsv` | Candidates checked and left out, with the reason, so later rounds don't re-check them. |
| `notes/` | Each agent's research notes, with what was blocked and the calls left for a human. |

Rebuild: `python scripts/merge_firms.py --vertical quantum --report`, then
`python scripts/build_careers.py --vertical quantum` and `python scripts/fetch_logos.py --vertical quantum`.

## Coverage

| Category | Companies |
|---|---|
| `superconducting` | 18 |
| `photonic_spin` | 16 |
| `software` | 15 |
| `sensing_networking` | 14 |
| `atoms_ions` | 13 |
| `enabling_tech` | 10 |

HQ countries: US 23, UK 10, China 8, Germany 7, France 6, Israel 6, Canada 5, Australia 5, Netherlands 3,
Switzerland 3, others below 3.

Quality: 44 high / 36 medium / 6 low confidence. 14 records are units of larger companies or companies with a
controlling owner (`parent` set): IBM Quantum, Google Quantum AI, AWS Center for Quantum Computing, Microsoft Azure
Quantum, Cisco Quantum Labs, Fujitsu Research Quantum Laboratory, Toshiba Quantum Technology, ID Quantique (IonQ),
Zurich Instruments (Rohde & Schwarz), Quantum Design Oxford, QuantumCTek, China Telecom Quantum Group, Bosch Quantum
Sensing and EPB Quantum.

Fields: websites for 82 companies, headcount for 30, founding years for 61, founders for 51, products for 55. 18 are
listed. Offices: 47 at street level (20 of them HQs), through the US Census geocoder, NRCan and IGN Géoplateforme;
the rest are city centres from the city's English Wikipedia page. 35 companies hold only their HQ. Careers
(`careers.json`): 65 companies, 55 with an open-role count (1,516 postings).

**Firms in other datasets:** Multiverse Computing is in the AI dataset too. The app's combined view merges the two
copies into one entry that reads as a quantum company.

## Round 1 (2026-12-14)

Three regional agents (US and Canada; Europe, Israel and the rest; Asia-Pacific) wrote 75 records from the firms'
own sites and investor pages, Wikipedia, FinSMEs' REST excerpts and The Quantum Insider's REST search (its robots.txt
allows us; it asks for 10 seconds between requests).
- **US and Canada (26):** the units of IBM, Google, AWS, Microsoft and Cisco; the listed IonQ, Quantinuum (Nasdaq,
  June 2026), Rigetti, D-Wave, Infleqtion (NYSE, February 2026), Xanadu, Quantum Computing Inc. and BTQ; and
  PsiQuantum, QuEra, Atom Computing, Photonic, Nord Quantique, SandboxAQ, Maybell, Oratomic, Qolab, 1QBit and others.
- **Europe, Israel and the rest (33):** IQM (now listed on Nasdaq Helsinki), Pasqal (Nasdaq), Quandela, Alice & Bob,
  Oxford Quantum Circuits, Riverlane, Phasecraft, Classiq, Quantum Machines, Qedma, Bluefors, Zurich Instruments,
  ID Quantique, Multiverse Computing and others.
- **Asia-Pacific (16):** Origin Quantum, QuantumCTek, China Telecom Quantum Group, SpinQ, Bose Quantum, TuringQ,
  CIQTEK (STAR Market, August 2026), Q-CTRL, Diraq, Silicon Quantum Computing, Quantum Brilliance, Archer Materials,
  Horizon Quantum (Nasdaq), QpiAI, and Fujitsu's and Toshiba's quantum units.
- **Status changes found:** IonQ owns Oxford Ionics (September 2025), ID Quantique, Lightsynq, Qubitekk and Vector
  Atomic; D-Wave bought Quantum Circuits Inc. (January 2026); Quantum Design bought Oxford Instruments NanoScience
  (recorded as Quantum Design Oxford); Algorithmiq moved its HQ to Milan.
- **Headcount:** listed US firms' headcounts trace only to SEC filings, so they are left out. Private firms' "N+"
  figures from their own sites are recorded as N.
- **Rejected:** 179 candidates, most for lack of a source showing 50+ staff or enough funding.

## Round 2 (2026-12-15)

- **Careers** (`careers/careers.jsonl`, notes `notes/round2-careers.md`): 63 firms, 60 careers links and 50 open-role
  counts (1,465 postings, 98 early-career) from Greenhouse, Lever, Workable, Teamtailor, Ashby, Recruitee, Personio
  and the firms' own pages. Units of big companies count a "quantum" search on the parent's board (IBM Quantum 93,
  AWS 60, Cisco 10). Google Quantum AI (search on www.google.com, barred), Microsoft Azure Quantum (job APIs barred
  by robots.txt) and Fujitsu (429) have none. PsiQuantum, Project Eleven and planqc are left out: their own
  robots.txt bars ClaudeBot. Quantum Motion's guessed Personio board names no company and was dropped at merge. The
  boards add 22 offices (`review/q2-careers.jsonl`).
- **Profiles** (`review/q2-profiles.jsonl`, notes `notes/round2-profiles.md`): 39 records with 12 headcounts, 7
  founding years, founders for 9 firms, products for 18 and 18 offices. "N+" figures on firms' own pages are recorded
  as N (Xanadu 350, D-Wave 375, Quantinuum 640). Infleqtion's and Arqit's headcounts were dropped at merge: their
  only source is a Form 10-K or 20-F, even as served on their own investor sites (`rejected/q2_profiles.tsv`).
- **Coverage** (`raw/q2_cov.jsonl`, notes `notes/round2-coverage.md`): 8 new companies (NVision, Taiyi Quantum,
  ZuriQ, Creotech Quantum, Quantum X Labs, Aqarios, EPB Quantum, Bosch Quantum Sensing) and 64 rejections. QTREX
  (quantum only since 2026, still a medical-device business) and EigenQ (a note ahead of an unclosed SPAC merger) were
  dropped at merge. QuantumDiamonds, QNu Labs and SEEQC, rejected in round 1, now appear to meet the funding rule.

## Round 3 (2026-12-15)

- **Coverage** (`raw/q3_cov.jsonl`, notes `notes/round3-coverage.md`): QuantumDiamonds (Munich), QNu Labs (Bengaluru)
  and SEEQC, the three round 2 flagged as now meeting the funding rule.
- **Careers** (`careers/careers.jsonl`, notes `notes/round3-careers.md`): 7 lines, with counts for NVision 24,
  Phasecraft 10, Quantum Design Oxford 9, Qedma 5, BTQ 3 and ID Quantique 0, and Diraq's board link. Offices
  (`review/q3-careers.jsonl`): ID Quantique's Boston, Vienna, Singapore and Seongnam sales offices, BTQ's Strasbourg
  office and Toshiba Quantum Technology's Kawasaki site. Toshiba's Houston and Singapore entries are Toshiba sales
  offices, and QuantumCTek's two cities came from a 2020 recruiting notice, so both were dropped at merge
  (`rejected/q3_careers.tsv`).

## Round 4 (2026-12-16)

- **Coverage** (`raw/q4_cov.jsonl`, notes `notes/round4-coverage.md`): Equal1 (Dublin, silicon spin qubits; a $60M
  round in January 2026), with offices in Delft, Fremont, Sherbrooke and Timișoara. The other leads in the gaps list
  were checked again and still fall short (`rejected/q4_cov.tsv`); Atlantic Quantum joined Google Quantum AI in 2025.

## Round 5 (2026-12-17)

- **Street-level pins** (`review/q5-pins-*.jsonl`): 11 offices whose address we held, through official geocoders (US Census, Japan GSI, postcodes.io, NRCan, IGN, CartoCiudad, geo.admin.ch, ALS), each a street-and-number match within 30 km of the old pin.

## Gaps

- **Coverage:** Equal1, AQT, ORCA Computing, Terra Quantum and Kipu Quantum are likely notable but had no readable
  source. Quantum eMotion and SuperQ are listed but
  have no HQ city in any source. Zhongke Qingneng (cryogenics, USD 72m) and YOFC's quantum unit (USD 146m) need a
  proper name and HQ. Intel, Nvidia's quantum research centre, Montana Instruments, AOSense, evolutionQ, ISARA and
  Atlantic Quantum weren't reached.
- **Blocked:** bot challenges at Alice & Bob, Quantum Motion, ParityQC, Orange QS, Quside and LuxQuanta; robots.txt
  bans at PsiQuantum, Strangeworks, Project Eleven, planqc, Q.ANT and SemiQon; no robots.txt answer from Origin
  Quantum, Qunnect, Welinq and Aquark. SiliconANGLE's search API answered 403 throughout.
- **Figures:** headcount for 57 companies and funding totals for most private ones (their latest round is in
  `funding_note` where no source states a total). Euro totals are kept in euros in `funding_note`.
- **Careers:** 21 companies have no careers line; Google Quantum AI, Microsoft Azure Quantum and Fujitsu
  have no count (barred or refused).

## Open questions

- **HQ calls:** IBM Quantum is pinned at IBM's Armonk HQ (Yorktown Heights is the likely base, unsourced). D-Wave
  stays in Palo Alto (its site lists Boca Raton as "coming soon"). Atom Computing stays in Berkeley (FinSMEs says
  Boulder). Quantum Brilliance is in Sydney, its own site's address (The Quantum Insider says Canberra). Quantum
  Motion's London HQ has no source we could read.
- **Category calls:** Infleqtion is `atoms_ions` with no revenue split between computing and sensing; Sygaldry's
  category is a placeholder; Qubit Pharmaceuticals (drug discovery with quantum methods) is `software`.
- **Borderline inclusions:** Origin Quantum (its last confirmed round is from 2022), Algorithmiq (a EUR 18m round,
  right at the threshold), 1QBit (Wikipedia's 2019 figure of 100 staff) and Project Eleven (low confidence).
