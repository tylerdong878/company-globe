# Quantum careers, wave 19 (quantum_careers): notes

Started 07:48 UTC. The deadline was moved from 08:14 to 08:00 and then to 07:57 UTC, so this was a short run. 0 web searches. Every fetch went through tools/t.py, which checks robots.txt.
wave 17's j1.py was not in prior-tools, so I wrote scripts/j2.py instead. It guesses slugs from the firm's name and website domain and tries them on Greenhouse (board meta + jobs), Lever and Ashby, one thread per job-board host, with a 200 s cap. Raw results are in probe.json.
Skipped: units of large companies (IBM, Google, Microsoft, AWS, Cisco, Fujitsu, Toshiba, Bosch, China Telecom, EPB) and firms whose sites bar us (PsiQuantum, planqc, Project Eleven).
I only probed the boards. I did not scan homepages, so no record shows that a board is linked from the firm's site. A board counts as the firm's only when the Greenhouse board name, or the text of the first Lever or Ashby postings, names the firm (the `match` field in probe.json). careers_url is left null because no careers page was loaded.

## Not reached
- Founders for BTQ, CIQTEK, TuringQ, Quantum Brilliance and 1QBit were not fetched, so review.jsonl has no records.
- Homepage scan for board links, and Workable, Personio, Recruitee and Teamtailor boards (common at European quantum firms).
- Offices from job-board cities (2+ on-site postings) were not written as review records.

## Results
- careers.jsonl: 16 firms (IonQ 122 postings, Atom Computing 52, Alice & Bob 38, Maybell 32, QuantWare 30, Riverlane 30, Q-CTRL 27, SandboxAQ 26, QuantumDiamonds 22, Sygaldry 19, Oratomic 18, Equal1 13, PQShield 5, QphoX 3, C12 2, ID Quantique 0).
- rejected.tsv: 16 lines. Most are same-name boards: the shared `quantum` Ashby board, `sparrow`, `iqm` and `horizon` on Lever, Greenhouse `silicon` (Roivant), `archer` (a vet clinic) and Ashby `multiverse` (London postings, probably the edtech firm).
- review.jsonl: none. The checker was not run because there is no review file.

## Borderline calls for a human
- C12 matched only "C12" in its Lever posting text (slug c12qe, 2 Paris roles). It is probably the firm's board.
- ID Quantique: the Greenhouse board names the firm but has 0 postings.
- jobs_by_city copies the boards' location strings: SandboxAQ gives countries, PQShield free text ("Oxford preferred"), QuantumDiamonds "Munich HQ".
- IQM's Lever board `iqm` (6 NYC roles) did not name IQM in its first postings, so it was left out. It may be a different IQM.
