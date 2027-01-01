# Quantum fill, wave 18 (quantum_fill3): notes

Stopped early for the coordinator's 05:48 UTC deadline (it was moved from 05:52). I started at 05:40 UTC, so this was a short run. 0 web searches, about 8 tool calls. Every fetch went through tools/t.py, which checks robots.txt. My scripts are in scripts/ (g1-g5 for fetching, w1 for writing). No background processes are still running.

## Results
- review.jsonl: 1 record (checker: 0 issues). Classiq products: Qmod, Fault Tolerance Engine, Hardware Hub, all from the homepage.
- rejected.tsv: 11 lines, each a gap I checked and could not fill, with the reason.

## Sources
- Firm homepages and about pages, fetched 2026-12-19. They are reliable when they name something. Most named no founders or products.
- 404s: quamcore.com/about, quantumcomputinginc.com/about, monarchquantum.com/about.

## Borderline calls for a human
- Classiq: Qmod is named on the homepage as "our intuitive Qmod programming language". "Fault Tolerance Engine" and "Hardware Hub" come only from the "The Platform" menu, so they may be platform features rather than products.
- Phasecraft: the footer lists "Mondrian Optimization" and "Materials Discovery" under "/ Product". It is unclear whether these are products, so I left them out. A human could add "Mondrian Optimization".
- Maybell's about page says "We founded Maybell in 2021" but names nobody.

## Not reached
- Founders: BTQ, CIQTEK, TuringQ, Quantum Brilliance and 1QBit (not fetched this round; wave 17 found nothing on BTQ, Quantum Brilliance and 1QBit). Archer, Maybell, QuamCore, Oratomic, QCi and Monarch were checked and their pages name no founders.
- Products: Qilimanjaro, Nord Quantique, QuamCore and ZuriQ (not fetched), plus Monarch. Diraq, eleQtron, Quantum Art and Oratomic were checked and their pages name no products. I did not try their product or technology subpages.
- Job-board probe (prior-tools wave17 j1.py) is still not run.
