# Wave 9, quantum_careers2: careers counts and HQ-only offices for quantum targets (2026-12-15)

Web searches: 0. Every request went through `tools/t.py` (robots.txt for ClaudeBot, anthropic-ai, Claude-Web and `*`,
1.1 s per host). Scripts: `tools/s1.py` (homepage + up to 4 contact/careers/about pages for 26 firms, compact extracts in
`work/pages.jsonl`), `s2`-`s16` (single-purpose probes). Only compact extracts are kept in `work/`.

## Outputs

- `careers.jsonl`: 7 lines (`checked` 2026-12-15; existing fields repeated from `careers_current.jsonl`).
  - Counts: NVision 24 (Personio `nvision-quantum-technologies`, linked from nvision-quantum.com; 22 Ulm, 1 Remote EU,
    1 USA East Coast; 1 Werkstudent = early; one posting is a talent-pool application), Phasecraft 10 (Workable widget
    API for account 581911, name "Phasecraft"; London 5, Bristol 5, Washington 5), Qedma 5 (Comeet API with the uid 7A.006
    and public token in the careers page's plugin config; Tel Aviv-Yafo 4, 1 remote Japan), Quantum Design Oxford 9 (own
    open-positions page; email applications; the apprenticeship is not early under round 6's rule), BTQ 3 (own careers page
    'Open Roles' table, each role in New York and Portland), ID Quantique 0 (job-boards.eu.greenhouse.io/idquantique says
    "There are no current openings").
  - Link only: Diraq (HiBob board `diraq-2022`, linked 'Current positions' from diraq.com/contact).
- `review.jsonl`: 6 records, `python ../check.py review.jsonl quantum` = 0 issues.
  - BTQ Technologies + Strasbourg (23 rue du Loess; IGN Géoplateforme housenumber match, address precision).
  - ID Quantique + Boston, Vienna, Singapore, Seongnam (contact page "Sales and support offices"; city pins).
  - Toshiba Quantum Technology + Houston (US Census street match), Singapore, Kawasaki (contact page "Offices").
  - QuantumCTek + Shanghai, Jinan (2+ postings each in its recruiting notice; city pins).
  - NVision website -> https://www.nvision-quantum.com; EPB Quantum website -> https://quantum.epb.com (old domains redirect).
- `rejected.tsv`: 23 lines.

## Sources and reliability

- Firms' own pages (BTQ, IDQ, Toshiba, QD Oxford, Qedma, Phasecraft, NVision): high. Board APIs (Workable widget, Comeet,
  Personio HTML): high, read 2026-12-15.
- Pins: France IGN and US Census geocoders (street-and-number matches); other pins reuse city pins already in our data.

## Borderline calls for a human

- Toshiba Quantum Technology's regional "Offices" are Toshiba group companies (Toshiba International Corp in Houston,
  Toshiba Asia Pacific in Singapore, Toshiba Digital Solutions in Kawasaki) that handle the QKD business; drop them if
  only the Cambridge division should be pinned. Its HQ street address (406 Cambridge Science Park, Milton Road, Cambridge
  CB4 0WW) is on the same page; our HQ row has no address.
- ID Quantique's four offices are "sales and support offices" with no street addresses.
- QuantumCTek's notice is undated (URL first archived 2020-08-04, content changed since); offices added, count left null.
- Phasecraft: 5 on-site Washington DC postings, but we hold Arlington, VA (same metro), so no office added.
- BTQ's by_city counts each role once per listed city (3 roles x New York and Portland).
- NVision's 24 includes one talent-pool application.

## Blocked or not reached

- Xanadu: HiBob `/api/job-ad` answered 401; no count. Diraq likewise HiBob (link only).
- CIQTEK: www.ciqtek.com robots.txt gave no answer (stay away). boards-api.eu.greenhouse.io: no robots answer (stay away);
  boards.eu.greenhouse.io embed path is disallowed; the job-boards.eu host was used for IDQ.
- Origin Quantum (script-rendered list), TuringQ (no list), SpinQ/Bose Quantum (not retried): no counts.
- Not retried (prior dead ends or robots precedent): PsiQuantum, Project Eleven, planqc, Google Quantum AI, Microsoft
  Azure Quantum, Fujitsu, Quantum Machines (403), Quantum Motion (202 again).
- No careers link on own pages: Aqarios, Algorithmiq, ZuriQ, EPB Quantum (quantum.epb.com), Archer (page lists no roles).
- No website in our data: Creotech Quantum, Quantum X Labs, Taiyi Quantum, Bosch Quantum Sensing, China Telecom Quantum Group.
- HQ-only firms whose pages name no other site: kiutra, C12 (second office also in Paris), Delft Circuits, Nord Quantique,
  Oratomic, Qilimanjaro, QuamCore, Quantum Art, QuantWare, Silicon Quantum Computing, Xanadu, ZuriQ, Algorithmiq, Aqarios.
