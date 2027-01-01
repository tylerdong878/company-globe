# Quantum updates, wave 51 (quantum_upd1): notes

Started 12:18 UTC. Every fetch went through tools/t.py (it checks barred_hosts.txt, reads robots.txt per RFC 9309 and does not follow redirects). I followed redirects by hand only when they stayed on the same site. My batch scripts (scripts/urls.py, scripts/offs.py, scripts/links.py) keep a per-domain refusal memory. Web searches used: 0.

## Outcome
- review.jsonl: 2 records. check.py: 0 issues.
  - Sparrow Quantum: adds a Copenhagen office (Sparrow Lab, Niels Bohr Bygningen, Jagtvej 128, 2200 Copenhagen N). It is listed under "Visit us" on sparrowquantum.com/contact, next to the HQ & Main Lab in Frederiksberg. Coordinates are Copenhagen city centre from known_pins.tsv, precision "city" (Denmark has no allowed street geocoder).
  - IQM Quantum Computers: corrects funding_note. IQM's 8 December 2026 release says it "completed its dual listing on the Nasdaq Global Select Market in the U.S. and on Nasdaq Helsinki in July" 2026, and that it raised EUR 82.5m in its first share offering on Nasdaq Helsinki. The old note named only Helsinki. The listing belongs in funding_note (the brief's rule for listed firms), so I left the description alone.
- raw.jsonl and rejected.tsv: none (this is an update task with no new firms).

## TASK events
- IBM's completed acquisition of HRL Laboratories: no record. We don't hold HRL Laboratories in any known_*.tsv, so there is no parent to set.
- IQM's Nasdaq Helsinki listing: confirmed on iqm.tech (see above). Its Edinburgh R&D hub is only planned ("intends to establish a new R&D hub in Edinburgh in 2027", release of 15 Dec 2026), so I added no office. IQM's contact page lists seven entities and offices (Espoo HQ, Munich, Paris, Singapore, Riverdale MD, Warsaw, Madrid), the same as our record.
- Quantum Machines' Budapest R&D hub: not verified. www.quantum-machines.co answered HTTP 403 (a 73-character body). My first quick script had no refusal memory, so it sent three requests (/contact-us/, /about-us/, /careers/), all 403, before I noticed. After that the domain was in every script's refusal list and got nothing more. No office written. It should go on the never-contact list.
- Pending deals, so no change: Intel-Classiq, D-Wave-Davidson, Plurilock-Quantum eMotion, Terra Quantum's SPAC and EigenQ's SPAC. I did not contact D-Wave (barred) or the others.

## Offices for firms we hold with only their HQ (own pages read 2026-12-27)
No other site in a second city was found for: Xanadu (about, careers, /packaging/ and /inception/: the packaging facility is "at Xanadu's Toronto headquarters", and Inception is "a 158,000-square-foot Toronto site", both in the HQ city), Qedma (101 Rokach Blvd, Tel Aviv), Algorithmiq (its HQ is Via della Chiusa 15, Milano, matching our record), C12 (a fab and a second office, both in Paris), Nord Quantique (Sherbrooke), Silicon Quantum Computing (careers: "Our home Sydney, Australia"), Qilimanjaro (Barcelona), QphoX (Delft), kiutra (Munich), Delft Circuits (Schieweg 15A, Delft), QuantumDiamonds (Munich HQ; EAG San Jose and iST Hsinchu are customer labs, not offices), SuperQ (says "Super Hubs in key regions" but names no cities on the pages read), ZuriQ, Oratomic, QuamCore (Herzliya), NVision (Ulm), qtlabs (Vienna), EPB Quantum (10 W M.L.K. Blvd, Chattanooga), Google Quantum AI (no locations on its home page; /careers is a 404) and Aqarios (contact page shows no address).
- Quantum Source: known_quantum.tsv holds no website for it, so my script passed an empty URL and fetched nothing (t.py returned ROBOTS_DENY for the empty host). Nothing was contacted.
- Not tried, because they are barred or refused: Quantum Motion, Quantum Art, Project Eleven, TuringQ, Fujitsu, AWS (Amazon) and Quantum Machines. Not tried because we hold no website for them: Creotech Quantum, MatriQ, Quantum X Labs, Taiyi Quantum, Bosch Quantum Sensing and China Telecom Quantum Group. Cisco Quantum Labs (cisco.com) was not reached.

## For a human
- Xanadu: our record has employees 350. Xanadu's about page gives "350+ People", a floor. If that page is the source, the rule says employees should be null.
- IQM: our record has employees 300. IQM's releases now say it "employs more than 450 people", a floor, so I did not change the field. The 300 may be stale.
- NVision: our HQ address is only "89081 Ulm, Germany". Its contact page gives "Wolfgang-Paul-Straße 2, Ulm, Germany". I didn't write this, because it refines an existing office rather than adding one.
- Xanadu's job board is xanadu.careers.hibob.com (linked from xanadu.ai/careers). It is JavaScript-rendered, so I didn't read it.

## Last batch (12:25 UTC)
- Google Quantum AI: quantumai.google/lab calls its Santa Barbara facility its headquarters and research lab, which is consistent with our Goleta HQ pin. No other site is named.
- ZuriQ /contact/ and Oratomic (home page; /contact is a 404) give no address. QuamCore /contact is a 404.
- Quantum Design Oxford: its home page loaded, then /contact answered HTTP 403. I treated qd-oxford.com as refusing and sent it nothing more.

## Refusals met (none retried)
- HTTP 403: www.quantum-machines.co (three requests sent before my refusal memory was in place; see above) and www.qd-oxford.com (/contact). Both belong on the never-contact list.

## Not reached
- Quantum Machines' Budapest hub (its own site refuses us; I used no third-party source in its place). Xanadu's HiBob board. Cisco Quantum Labs. Offices for firms that hold two or more offices (outside this TASK's HQ-only scope).
- Working files: scripts/ (fetch scripts) and extracts/offs.txt (text extracts only; no raw HTML was kept). No background processes were started.
- Finished 12:26 UTC.
