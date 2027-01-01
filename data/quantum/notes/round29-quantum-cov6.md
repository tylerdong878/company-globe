# Quantum coverage, wave 37 (quantum_cov6): notes

Started 12:03 UTC; stopped about 12:14 UTC on the coordinator's wrap-up call (deadline was 14:05). All fetches went through
tools/t.py (robots-checked). Scripts in scripts/: pg.py (page link/name lister with known+rejected screen), scr.py (name
screen), txt.py, sm.py (sitemaps), f.py (keyword extractor), tqi.py + filt.py (TQI WordPress REST titles). No raw pages kept;
extracts/ holds name lists and TQI titles only. Web searches: 2 of 3 (Jiuzhang Quantum round; Guoyao Quantum).

## Member lists (my slice)
- Quantum Delta NL (quantumdelta.nl): robots.txt gave no answer (status 0), so stayed away.
- Q-NEXT (q-next.org): HTTP 403 Cloudflare "Just a moment" page; a refusal, not retried.
- NQCC (nqcc.ac.uk, allowed): testbed providers (Aegiq, ORCA, Oxford Ionics, Quantum Motion, QuEra, Rigetti, Infleqtion) are
  all held, rejected or listed under an acquirer. Sponsors/partners and Industry Network pages list only government bodies.
- NQTP (uknqt.ukri.org, allowed): the ProQure article (2026-12-07) does not name the 11 awardees; it names supply-chain firms
  (Sivers Photonics, Kelvin Nanotech, Filtronic, IQE), whose main business is not quantum.
- QED-C (quantumconsortium.org): no static member list; its sitemap has no member post type (only 3 event sponsors).
- Extra lists read: QuIC members list (euroquic.org/members-list/, 262 names, 97 already known/rejected), Quantum Industry
  Canada home page members (about 106 names), Q-STAR /member (names are images; nothing extracted). Quantum Computing
  Report's players list has moved into the GQI portal (login), not used. m.huxiu.com answered status 0 (stayed away).
- A further TQI REST pass (IPO, goes public, SPAC, stock exchange, Series A, employees, headcount, unicorn, valuation;
  2024-01 to 2026-12, 1,091 titles in extracts/tqi_new.jsonl) found no unheld firm with a qualifying figure.

## Jiuzhang Quantum
Jiuzhang (Jinan) Quantum Technology Co., Ltd. (jiuzhangqt.com, Jinan high-tech zone, founded Nov 2022). Its A+ and A++
rounds (2025) have undisclosed amounts; no headcount on its site. Still fails the bar (re-check row in rejected.tsv).

## For a human
- TQI title 2026-10-21: "Plurilock Sets Vote on Quantum eMotion Acquisition". Quantum eMotion is held; its record may need
  a parent/acquisition update once the deal closes.
- Guoyao Quantum: a 100 million yuan round (2026-10) is below the bar, and Qichacha shows a similarly named entity as
  deregistered; identity not settled.

## Not reached
- Screened as new (not in known or rejected) but not checked: Fermioniq, QuantaMap, Delta g, QLM Technology, Wave
  Photonics, Duality Quantum Photonics, Covesion, Crystal Quantum Computing, Arctic Instruments, High Precision Devices,
  Simulaids, OTI Lumionics, Qubic Technologies, Kothar Computing, Ki3 Photonics, QEYnet, SiLQ Connect, Red Blue Quantum,
  softwareQ, Menlo Systems, Micro Photon Devices, Mbryonics, Kelvin Quantum, LuxQuantum, QPerfect, QCentroid, Qoro Quantum,
  Quartiq, Rotonium, ATOMQL, Aqora, MolKet, Global Data Quantum, QuEL (Japan), Norma (Korea), CAS Quantum Network
  (Guoke Quantum, state-owned QKD operator), QTEC (Jiuzhou Quantum), Thales/Airbus/Eviden/Keysight quantum units. Most are
  small; CAS Quantum Network and QTEC are the likeliest to have a stated headcount.
- A third brainstormed list (CryptoNext, Quantropi, Crypto4A, SBQuantum, FieldLine, Mag4Health, Atomionics, S-Fifteen,
  QuantumBasel, Planckian, LuxQuanta and others) was not screened.

## Outcome
- raw.jsonl: 0 records (no candidate met the notability bar).
- rejected.tsv: 4 rows plus the header line.
