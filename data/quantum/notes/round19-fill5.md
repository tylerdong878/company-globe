# Quantum fill, wave 25 (quantum_fill5): notes

Started 03:07 UTC, deadline 03:23 UTC. 0 web searches, about 12 tool calls. Every fetch went through tools/t.py (robots-checked).
Scripts in scripts/ (c2.py and c4.py crawl firm sites, c3.py JSON-LD plus en Wikipedia, c5.py Wikipedia infoboxes at 3.3 s spacing, c6.py retries).
Page texts in dl/txt/ (text only, no raw HTML); logs in dl/c*_log.txt. No background processes. No Wikipedia 429s.

## Results
- review.jsonl: 2 records (checker clean). Founded: Qolab 2022 (qolab.ai/about timeline), Quobly 2022 (fr.wikipedia infobox, created 25 Nov 2022).
- rejected.tsv: 28 lines, one per gap checked and not filled.

## Sources and reliability
- Firm sites (2026-12-20): reliable where they name something, but most about pages list executives without calling them founders, and few product pages name products.
- Blocked or empty: quantum-machines.co (HTTP 403), alice-bob.com and quantummotion.tech (HTTP 202, empty body, bot challenge), planqc.eu (robots.txt disallows), ciqtek.com (robots.txt no answer, so stayed away), quantum-info.com (no response).
- Wikipedia: en pages for Arqit, Arqit_Quantum, Quantum_Computing_Inc., Quantum_Computing_Inc, Archer_Materials, Quantum_eMotion, Quantum_Machines, Qblox, Quandela are 404; zh 国仪量子 and 图灵量子 are 404. en /wiki/SandboxAQ served a page about Jack Hidary's career (no founders row).

## Borderline calls for a human
- QuantumCTek founders: zh.wikipedia 国盾量子 lead says it was jointly initiated ('共同发起') by USTC enterprises and Pan Jianwei and others. It is a listed company now controlled by China Telecom Quantum Group, so it is an acquired firm rather than a division; check.py flags founders on any firm with a parent, so I left it out. If allowed: founders ["Pan Jianwei", "and others"].
- Quobly headcount: fr.wikipedia infobox says 'Effectif 100 (juin 2026)'; we hold 140. Not changed (ours may come from a later source); a human may want to check.
- Quantinuum headcount: en.wikipedia infobox says 450 employees, undated; we hold 640. Not changed.
- PsiQuantum: en.wikipedia infobox '500+ (Worldwide, as of 2026)'; a floor, not a headcount, so not used.
- Sygaldry founders: sygaldry.com JSON-LD names Chad Rigetti, Idalia Friedson and Michael Keiser as founders (we already hold founders; worth comparing).
- Monarch Quantum: the only named product line is 'Quantum Light Engines' (TM); the task asks for 2 or more, so not written.
- 1QBit: en.wikipedia infobox products '1Qloud; QEMIST; xrAI' (we already hold products); founders not named (Fursman and Downs appear only as key people).

## Not reached
- Founders: Quantinuum (merger entity), BTQ, Arqit, Archer, Quantum eMotion, Quantum Computing Inc., CIQTEK, TuringQ, Maybell, SandboxAQ, Oratomic, planqc, Quandela: firm pages checked, none name founders.
- Products: Diraq, Quantum Brilliance (technology page names 'Quantum System in Package (QSiP)', a technology, not a product), PsiQuantum, Photonic, Phasecraft, Alice & Bob, Quantum Machines, Nord Quantique, eleQtron, Quantum Motion, QuamCore, ZuriQ.
- Headcounts from Companies House (Universal Quantum, Quantum Motion, Arqit, Phasecraft): not started.
- Creotech Quantum, Quantum X Labs, Taiyi Quantum, Bosch Quantum Sensing, EPB Quantum, Fujitsu, AWS, Cisco, Project Eleven: not started.
