# Quantum coverage, wave 49 (quantum_cov10): notes

Started about 11:00 UTC. Fetches go through scripts/rf.py (copied from wave 46: manual redirects, each hop checked against the barred list, refused.json and robots.txt via tools/t.py). refused.json seeded from wave 46.

## Records
- qtlabs (Quantum Technology Laboratories GmbH, Vienna): written. Notability: qtlabs.at/company (read 2026-12-26) says "Our multidisciplinary team of over 50 highly trained professionals"; the home page says "growing team of 50+". That meets the 50-employee bar as a firm statement, but the figure is a floor, so employees stays null (borderline for a human: the bar is met only through a floor figure). Founded 2017 (home page). Address Clemens-Holzmeister-Straße 6/6, 1100 Vienna (contact page); city-centre pin from known_pins.tsv because Austria has no geocoder on our list. The site calls Rupert Ursin and Thomas Scheidl CEOs and mentions "qtlabs founders" without naming them, so founders is empty. Products are the product-line names in the site menu.
- qtlabs, other points: its legal notice gives Quantum Technology Laboratories GmbH, FN 466640 k (Handelsgericht Wien). The careers board linked from the site (qtlabs-quantumtechnologies.career.softgarden.de) is headed "Quantum Technologies Group GmbH", but its text says "We are Quantum Technology Laboratories qtlabs". No source says how the two entities relate, so parent is null (for a human). The board mentions only the Vienna (Wienerberg / MyHive) office. category is sensing_networking because QKD systems are its whole product line.

## Method and sources
- Screen: scripts/scr.py, a lowercase substring match against ../known_*.tsv and every prior-rejected file, run on about 300 names: the wave-46 "Not reached" list, my own list of quantum firms by country and type, and the member lists below. Nearly all were already held or already rejected.
- Member lists read (scripts/members.py pulls names and outbound links, then screens them): quantumconsortium.org/members (QED-C; robots OK) and euroquic.org/members-list (QuIC; robots OK). Most members are universities, national labs, agencies, corporates, consultancies or investors. The small quantum product firms among them are in rejected.tsv. quantumdelta.nl gave no robots.txt answer, so I stayed away. The Quantum Delta NL list is still unread.
- scripts/probe.py (home-page probe with figure snippets) and scripts/deep.py (home page plus up to 4 about/news/team/contact links) run every fetch through rf.py. Extracts are in extracts/ (probe.txt, deep.txt, members.txt). No raw pages were kept.
- Web searches: 2 (the cap), both limited to thequantuminsider.com and trade sites. (1) 2026 Series A/B quantum rounds: every firm returned is already held (Oratomic, Universal Quantum, Quobly, QuamCore, QBoson, QuantWare, QphoX, NVision, Qolab), apart from Quanscient (EUR 10m, already rejected). (2) quantum sensing/networking rounds of $25-40m: nothing new over the bar (Quantized Technologies $5.5m, Arq $1.4m, CavilinQ $8.8m, Mesa and memQ already rejected). I used no facts from search snippets.
- Reliability: firms' own pages only. Every notability call rests on what the firm's site states.

## Refusals met (refused.json; none retried)
- HTTP 403: ligentec.com. HTTP 202: kntnano.com (Kelvin Nanotechnology), anametric.com. Bot check: qdti.com (on /careers, after /team had loaded normally; treated as a refusal under the "when unsure" rule).
- robots.txt disallows us: quantumnumbers.com, veriqloud.com, toffoli.ai.
- robots.txt answered 5xx: quspectra.com (522). No robots answer: quantumdelta.nl, cryoconcept.com, nqcg.com, oxfordhighq.com, bostonquantumphononics.com, and the guessed domains atomquantumlabs.com, atomquantum.com, arcticinstruments.com, arctic-instruments.com, glcrystaltech.com.
- Near-empty HTML (added to refused.json): delftnetworks.com (229 chars), nowquantum.co (55), swissquantumtech.com (0).
- advr-inc.com redirected to a host on the barred list. rf.py stopped before following it.

## Same-name traps
- qmware.com is QMWARE, a LIMS vendor, not the quantum-cloud firm QMware.
- highqtech.com is High Q Technology LLC, an engineering-services firm.
- wainvam-e.com now serves a gambling spam page, not the French diamond-sensing firm.

## For a human
- qtlabs meets the 50-employee bar only through the firm's own floor figure ("over 50", "50+"). Employees stays null. Drop the record if floors should not count towards notability either. Also: how qtlabs relates to "Quantum Technologies Group GmbH".
- QuantumGate (Abu Dhabi PQC, "part of ATRC", spun out of TII): state-backed with national deployments, but no headcount or funding is stated. Rejected.
- QTI (Florence QKD): Telsy (TIM Group) is "one of the QTI shareholders". If a source shows TIM control, QTI could qualify as a named quantum unit under criterion 4. Rejected for now.
- GenMat claims "$50M raised to date" on its own site, but no news source and no round since 2023. It is also a materials-science firm. Rejected.
- Nvidia's Accelerated Quantum Research Center (NVAQC) sits in rejected_before as "borderline unit not checked". I did not re-check it, per the TASK rule. A human could decide whether criterion 4 should take it.

## Not reached
- Quantum Delta NL ecosystem list (no robots answer). UK NQCC/NQTP lists. University spin-out pages. National lists in Asia (Japan Q-STAR, Korea).
- UKQuantum members with no site found (carried over from wave 46): MachQ, Quantangle, Spooqy, QED Technology, QGS, QFX.
- Screened as new but never fetched (small or out of scope from their descriptions; no source read, so not in rejected.tsv): Menten AI, Interlune (lunar helium-3), Frequency Electronics (timing products, not mainly quantum), Good Chemistry (acquired by SandboxAQ, per my memory, unchecked). Late in the run Patero, QuStream, Quantum Knight, QANplatform, Xiphera, Ligentec (403), nextnano, QSENSATO, Quantum Mads and Beyond Semiconductor were probed and rejected.

## Outcome
- raw.jsonl: 1 record (qtlabs). check_raw.py: 0 issues.
- rejected.tsv: 70 rows plus the header line.
- No review.jsonl (no corrections to held firms). Per the TASK, the Infleqtion and Rydberg records are unchanged.
- Finished about 11:21 UTC, before the 11:55 deadline. I started no background processes.
