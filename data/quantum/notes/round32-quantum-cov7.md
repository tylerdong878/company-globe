# Quantum coverage, wave 40 (quantum_cov7): notes

Started 07:56 UTC; stopped about 08:05 UTC on the coordinator's wrap-up call (deadline 08:30). All fetches went through
tools/t.py (robots-checked) behind scripts/rf.py, which keeps a per-host refusal memory in refused.json and checks it
before every request (also skips the BRIEF's barred hosts). Scripts in scripts/: scr.py (name screen against known and
rejected lists), rf.py, txt.py, g.py (regex extract), bulk.py (home + about page figure grep). No raw pages kept; dl/ holds
only robots files; extracts/screen.txt holds short extracts. Web searches: 2 of 2 (Arclight Quantum funding; CAS Quantum
Network site and headcount).

## Screening
About 140 names screened against ../known_*.tsv and every prior-rejected file. Almost all of the "third brainstormed list"
(CryptoNext, Quantropi, Crypto4A, SBQuantum, FieldLine, Atomionics, S-Fifteen, Planckian, LuxQuanta, QuintessenceLabs,
M Squared, QuSecure, Terra Quantum, Huayi, Zhongke Kuyuan, Qike/QUDOOR, Intel, Tencent Quantum Lab and others) were
already rejected in earlier waves, so not re-checked.

## Checked this wave (all rejected; reasons in rejected.tsv)
- Menlo Systems: metrology/photonics firm with quantum as one line; headcount only a floor ("more than 200").
- Norma (Seoul): investments listed without amounts (KRW 100bn valuation); no headcount.
- Arclight Quantum (弧光量子): "over 100 million yuan" round (2026-09) is a floor of about US$14M, below the bar.
- CAS Quantum Network (国科量子): firm site www.qtict.com never answered (status 0 twice); shuidi.cn gives founding date
  and registered capital only.
- Zhejiang Quantum Technologies (QTEC): qtec.cn robots.txt gave no answer (status 0); stayed away.
- Fermioniq, QLM Technology: no qualifying figure on their own sites. OTI Lumionics: materials firm, not mainly quantum.

## Refusals met
- covesion.com: HTTP 403 (recorded in refused.json; not retried).
- qtec.cn: robots.txt no answer (status 0); no request sent to pages.
- www.qtict.com: robots.txt 404 (no rules), but the pages gave no answer twice; stopped.

## Source reliability
- Firms' own sites: good where reachable. Web-search summaries (Arclight, CAS Quantum Network) used only to find leads
  and to cite floors; the shuidi "75 insured staff" figure was not on the page we read, so not used.

## For a human
- CAS Quantum Network may pass the 50-employee bar if its annual-report social-insurance count (75 per a web-search
  summary of shuidi.cn) can be read on the official enterprise credit system; we could not confirm it.

## Not reached
- Bulk screen stopped by the wrap-up call before: Mbryonics, Micro Photon Devices, Low Noise Factory, Wave Photonics.
- Never checked: QuantaMap, Delta g, Duality Quantum Photonics, Qubic Technologies, QuEL (rejected earlier), Crystal
  Quantum Computing, Arctic Instruments, High Precision Devices (reportedly FormFactor-owned), Kothar Computing, Ki3
  Photonics, QEYnet, SiLQ Connect, Red Blue Quantum, softwareQ, Kelvin Quantum, LuxQuantum, QPerfect, QCentroid, Qoro
  Quantum, Quartiq, Rotonium, ATOMQL, Aqora, MolKet, Global Data Quantum, Mag4Health, QuantumBasel, Element Six,
  Keysight's quantum unit (Quantum Engineering Solutions; named-unit question for a human), Infleqtion UK.

## Outcome
- raw.jsonl: 0 records (check_raw: {'records': 0}, 0 issues). No candidate met the notability bar.
- rejected.tsv: 9 rows plus the header line.
