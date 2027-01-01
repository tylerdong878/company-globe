# Quantum coverage, wave 25 (quantum_cov): notes

Started 03:07 UTC, deadline 03:23 UTC (about 15 minutes). 4 of 4 allowed web searches used (all restricted to
thequantuminsider.com). Every page fetch went through tools/t.py (robots-checked). Scripts in scripts/ (a1-a4.py).
Page texts in dl/txt/ (text only). No background processes.

## Results
- raw.jsonl: 0 records. No new candidate that met the notability bar was found in the time.
- rejected.tsv: 10 lines (new candidates checked and left out).

## What was checked
- known_quantum.tsv (92 firms) and rejected_before.tsv (4,753 lines) cover the field very densely. About 120 candidate
  names I thought of (hardware, software, PQC, QKD, sensing, enabling tech, big-company units, listed firms) were
  already held or already rejected; I did not re-check those.
- TQI "Quantum Computing Companies in 2026 (86 Major Players)" (2026-12-15): every entry is held or already rejected,
  except KETS Quantum Security, which is rejected before as "KETS Quantum".
- TQI Quantum Funding Tracker (page updated 2026-12-18): latest ~25 rounds and the top-10 rounds of 2026. Every firm
  with a qualifying round is held or rejected before (Beacon Photonics, QIZ Security, Ayar Labs/Liquid Instruments
  covered earlier). New small names went to rejected.tsv.
- TQI searches for 2025-2026 Series A/B rounds of $20M+: all held (QuantWare, Qolab, NVision, ORCA, QphoX, QuamCore,
  Nord Quantique, Quobly, Maybell, Monarch Quantum, planqc, QBoson) or rejected before (QuTwo).

- TQI 'Publicly Traded Quantum Computing Companies for 2026' (2025-10-20): every listed pure play is held, rejected before
  or out of scope (SEALSQ is semiconductors; Zapata is defunct); Spectral Capital and Quantlase Lab added to rejected.tsv.
- 4 of 4 web searches used in the end (the last looked for Korean and Japanese rounds; all hits held or rejected before).

## Sources and reliability
- thequantuminsider.com article and tracker pages: readable, dated, good for round sizes.
- qo-jena.com, twinleaf.com, crypto4a.com, attocube.com: firm sites, reliable for what they state; none stated a
  headcount or funding figure except attocube (240 staff). crypto4a.com/about/ (trailing slash) returned 403; /about
  worked.

## Borderline calls for a human
- attocube systems (Haar, Germany; WITTENSTEIN group): 240 staff per attocube.com/en/company. It describes itself as
  "nanoscale applications" (precision motion, cryogenic microscopy, nanoscale analytics) serving research,
  semiconductor and quantum customers. Left out on the same reasoning earlier rounds used for Toptica and Swabian
  Instruments (quantum not shown as the main business). If the team wants quantum-heavy enabling-tech suppliers in
  the dataset, attocube, Toptica and Swabian should be decided together.
- Quantum Optics Jena: a real QKD hardware firm with named VC backers, but no figure for headcount or funding.

## Not reached / leads
- SuperQ Quantum Computing (CSE-listed, criterion 1) was rejected earlier only because no HQ city was found; a human
  could reopen it.
- YOFC quantum unit (rejected q3_cov; TQI estimated a $146M Series A in Feb 2026) may deserve a second look if a
  primary source names the unit.
- Korean and Japanese listed quantum firms (KOSDAQ/TSE) and Chinese firms from TQI's 2026 China investment article
  were not swept this round.
