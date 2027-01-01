# Quantum coverage, wave 9 (quantum_cov3): notes

## Process
- Background job f1.py (PID 3187): The Quantum Insider (TQI) WordPress REST posts by slug (robots allow; 10 s crawl delay honoured by t.py), 4 TQI searches, firm sites (seeqc.com, qnulabs.com, quantumdiamonds.de) and English Wikipedia city pages for pins.
- Discovery reused round 2's saved TQI title scan (r8/quantum_cov/dl/tqi_titles.jsonl, 2,043 titles): every funding headline with an amount was checked against known_*.tsv and rejected_before.tsv; nearly all qualifying names are already held or were rejected before.
- Second job f2.py (PID 4576): TQI posts (global landscape list updated 2026-12-15, SEEQC/Allegro SPAC post, Q-Factor raw HTML for links) and TQI searches for YOFC, Zhongke Qingneng and Peak Quantum. TechNode WordPress REST searched once (3 queries, nothing relevant). Both jobs exited on their own; no other processes started. No web searches used.
- Page-text extracts are kept in dl/*.jsonl (English press text only, no Chinese pages); they can be deleted.

## Results
- raw.jsonl: 3 records (check_raw: 0 issues): QuantumDiamonds, QNu Labs, SEEQC. rejected.tsv: 6 lines.
- Short of the 15+ aimed for: the leads named in TASK.md (TQI Germany, China and global lists, Korea, India, Japan) turned up almost no firm that is neither held nor already rejected.

## Sources and reliability
- TQI WordPress REST (robots allow; 10 s delay): reliable for press-release facts (rounds, founders, headcount quotes). Its list articles are thin: the Germany list's new names (Peak Quantum, QuantiCor Security, Avanetix) have no qualifying figures; the China "10+ companies" list adds nothing new; the global landscape list (25 entries, updated 2026-12-15) only has held or rejected firms.
- TQI China investment article tables are "Est." figures from TQI's paid Intelligence Platform; not used for records.
- Firm sites via t.py: seeqc.com (about, contact, careers: HQ Elmsford, offices London and Naples, founded 2019, co-founder John Levy), qnulabs.com (about-us: registered office Bengaluru, US registered office of enQase in Austin, founding team), quantumdiamonds.de (redirects to qd-st.com; imprint gives St.-Martin-Str. 76, Munich).
- Coordinates: SEEQC Elmsford and QNu Labs Austin from the US Census geocoder (exact street-and-number matches, precision address); all others are city centres from English Wikipedia (Munich, Bengaluru, London, Naples).

## Borderline calls for a human
- SEEQC category: `enabling_tech` (TQI 2026-01-16 describes it as developing "cryogenic, chip-based control and readout electronics for quantum processors"; its own site says it puts all core functions of a quantum computer on a chip). Could be `superconducting`. Its SPAC merger with Allegro Merger Corp. (announced 2026-01) was followed by an S-1 for a Nasdaq IPO (ticker SEQC, 2026-06-30); no TQI post reports the IPO pricing or trading, so it is treated as private and funding_usd_bn is null (no stated total). Qualifies on the $30M January 2025 round (criterion 3).
- QuantumDiamonds: qualifies on 70 employees (TQI 2026-07-09, criterion 2); the €91M round is €15M equity plus €76M non-dilutive Chips Act support, so funding_usd_bn is null. Taiwan "regional hub" (2026-03) has no city named, so it is not an office; Hsinchu and Sunnyvale are customer labs (iST, EAG), not offices. Website set to https://www.qd-st.com (quantumdiamonds.de redirects there). Name differs from round 1's rejected "Quantum Diamonds" (added as alias).
- QNu Labs: founders = the four people on its about page under "Founding Team" (Sunil Gupta and Srinivasa Rao Aluri are titled co-founders; Mark Mathias is Head of Production and Anil Prabhakar Technical Advisor). Trim to the two co-founders if "Founding Team" is not enough. funding_usd_bn 0.0394 from the stated total ₹375 crore (about $39.4M). The headline says $25M but the text says about $21M for the ₹200 crore round. Austin office is the registered office of enQase, which QNu lists as its US office. Founding year not found.
- Q-Factor re-checked: still no HQ city or website (release has no links), so rejected again.

## Not reached
- Japan, Korea and India: no new qualifiers (Korea list article covers only Axgate and ICTK, both rejected before).
- Did not check job boards for any of the three firms, or founding year for QNu Labs.
