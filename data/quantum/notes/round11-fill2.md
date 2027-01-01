# Quantum fill, wave 17 (quantum_fill2): notes

Stopped at the coordinator's new 05:31 UTC deadline. 0 web searches. Every fetch went through tools/t.py (robots-checked). Scripts in scripts/ (f1-f5, w1; j1 board probe written but never run). No background processes.

## Results
- review.jsonl: 7 records (checker: 0 issues). 4 products and 4 founders fills.
  - Products: Pasqal (Orion Gamma, Vela, Centaurus; hardware page), Quobly (Alloy Pioneer, Alloy Scale, Alloy Forge; products page), QuantumDiamonds (QDm.1 only), Qubit Pharmaceuticals (Atlas only).
  - Founders: Sygaldry (Chad Rigetti, Idalia Friedson, Michael Keiser; JSON-LD on sygaldry.com), Qubit Pharmaceuticals (5 names from "Meet our founders"), Photonic Inc. (Stephanie Simmons, Michael Thewalt; about-us), Nord Quantique (Julien Camirand Lemyre, Philippe St-Jean; /people).
- rejected.tsv: 6 lines (gaps left unfilled and why).

## Sources and reliability
- Firm sites, fetched 2026-12-19: reliable for founders and product names. Wikipedia: Quantinuum, 1QBit, Rigetti, Alice & Bob had infoboxes; nothing new usable (founders already held or no people named; headcounts uncited/old).
- Companies House: OQC (10803852) group accounts PDF gave no text (image-only or damaged); the raw PDF was deleted.

## Borderline calls for a human
- Qubit Pharmaceuticals founder "J.-P. Piquemal" copied as the page gives it (likely Jean-Philip Piquemal). Its founders are academics who "head quantum labs"; the page calls all five founders.
- QuantumDiamonds and Qubit Pharmaceuticals get only one product each (only one named on the page).
- Quobly "Alloy Forge" is listed under developer resources (GitHub/PyPI), so it is software, not a machine.
- Nord Quantique: our website nordquantique.ca redirects to www.nordquantique.com; consider updating.
- Photonic says "more than 200 experts" (we hold 190; not exact, so not changed).

## Not reached
- Job-board probe (scripts/j1.py, 50 slugs on Greenhouse/Lever/Ashby) was not run.
- Founders still missing: BTQ (site says only "a group of cryptography experts"), Archer, QCi, CIQTEK, TuringQ, Quantum Brilliance (page names a "CTO and Co-founder" without a name), Maybell, QuamCore, Monarch, Oratomic, 1QBit (Wikipedia names key people, not founders).
- Products still missing: Diraq, Classiq, Phasecraft, eleQtron, Quantum Art, Monarch ("Quantum Light Engines" only), Qilimanjaro ("SpeQtrum Cloud" only), Nord Quantique, QuamCore, ZuriQ, Oratomic.
