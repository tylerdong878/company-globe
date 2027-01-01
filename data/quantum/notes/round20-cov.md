# Quantum coverage, wave 26 (quantum_cov2): notes

Started 03:19 UTC, deadline 03:30 UTC. All fetches through tools/t.py (robots-checked). Scripts s1-s3.py, w1.py here.

## Results
- raw.jsonl: 1 record (SuperQ Quantum Computing). Checker: 0 issues.
- rejected.tsv: header only (every candidate checked was already held or rejected before).

## SuperQ Quantum Computing (reopened lead from wave 25)
- HQ found on the exchange listing: thecse.com/listings/superq-quantum-computing-inc (read 2026-12-20) gives
  "340 Midpark Way SE, #300, Calgary, Alberta T2X 1P1", symbol QBTQ, listing date October 24, 2022, and a description
  of its hybrid quantum optimisation platform "Super" (criterion 1: listed, quantum software is its main business).
- superq.co (Wix) home page says only "Headquartered in Canada"; product names (Super, Super OS, Super Nova, Super PQC,
  ChatQLM) from its home-page text. No founding year, founders, headcount on the pages read; left null/empty.
- Coordinates: NRCan geolocation, street-and-number match (INTERPOLATED_POSITION) for 340 Midpark Way SE, Calgary.
- Category `software` (the CSE text describes a software platform over third-party annealers and gate-based machines).
- For a human: the Calgary address is the exchange's contact address; the firm's own site names no city. The team page
  mentions leads for India and Germany and the home page mentions "Super Hubs" in the US, Middle East and Asia, but no
  office cities, so only the HQ is pinned. Confidence set to medium.

## Korean / Japanese / Chinese leads
- Checked against known_quantum.tsv and rejected_before: SDT Inc., Norma, EYL, Blueqat, QunaSys, Jij, Fixstars
  Amplify, Qasky, Zhongke Kuyuan, Zhongke Qingneng, NEC (quantum), Toshiba, Fujitsu, Origin Quantum, QuantumCTek,
  SpinQ, Bose Quantum, TuringQ, CIQTEK, QBoson: all held or rejected before, not re-checked.
- Web searches: 1 of 4 used ("thequantuminsider.com China quantum investment 2026 ..."). Read TQI's 2026-04-06 China
  investment article (Tables 2 and 3): SpinQ, QBoson, Origin Quantum, TuringQ, QuantumCTek, CIQTEK are held; YOFC
  quantum unit, Zhongke Qingneng, Zhongke Kuyuan, Huayi Quantum, Guoguang Quantum, Qingxing were rejected before. No
  new name there. YOFC quantum unit is still unnamed in that article (estimated $146M Series A, TQI platform data only).
- Other listed names checked against the lists: KQC Quantum, Quantum eMotion, BTQ, Arqit, Quantum X Labs, 01 Quantum,
  Qrypt, QuSecure: held or rejected before.

## Not reached / leads
- Scope Technologies (CSE: SCPE, Vancouver; quantum-safe encryption "QSE" plus AI products): its CSE listing URL guess
  (thecse.com/listings/scope-technologies-corp) returned 404; not checked further. Needs a call on whether quantum
  security is its main business (criterion 1).
- Korean (KOSDAQ) and Japanese (TSE) listed quantum pure plays: none found beyond held/rejected names; no exchange
  sweep was done.
- attocube remains a pending human call (see wave-25 notes); not revisited.
