# Quantum coverage, wave 45 (quantum_cov8): notes

Started about 09:00 UTC; stopped about 09:15 UTC on the coordinator's wrap-up call (deadline 09:40). Every fetch went
through tools/t.py's robots check behind scripts/rf.py, which follows redirects by hand (each hop is checked against the
barred list, the refusal memory in refused.json and that host's robots.txt) and blocks a whole domain after its first
403/429/430, any 202, no answer or bot-check page. Scripts: scripts/scr.py (name screen against ../known_*.tsv and every
prior-rejected file), rf.py, bulk.py (home plus about/contact pages, figure grep), g.py (regex snippets), members.py
(member-list screen; stopped by the wrap-up after two pages). No raw pages kept; extracts/ holds only short
extracts. Web searches: 1 of 2 (December 2026 quantum rounds).

## Outcome
- raw.jsonl: 0 records. None of the 29 names in this slice met the notability bar.
- rejected.tsv: 29 rows plus the header line.

## Checked this wave (all rejected; reasons in rejected.tsv)
- The wave-40 bulk-screen leftovers: Mbryonics, Micro Photon Devices, Low Noise Factory (robots denies us), Wave Photonics.
- The never-checked names: QuantaMap (EUR 1.4M), Delta g (GBP 4.6M seed), Duality Quantum Photonics, Crystal Quantum
  Computing, Kothar Computing, Ki3 Photonics, QEYnet, SiLQ Connect, softwareQ, Kelvin Quantum (empty 202), QPerfect
  (BTQ Technologies subsidiary since July 2026; BTQ is held), QCentroid, Qoro Quantum (empty 202 on qoroquantum.net),
  Quartiq, Rotonium, ATOMQL, Aqora, MolKet, Global Data Quantum, Mag4Health, QuantumBasel (an innovation hub), qutools,
  QZabre.
- Keysight's quantum unit and Element Six: rejected.tsv only, as named units of larger firms (question for a human).
- The web search listed December 2026 rounds for ORCA Computing (GBP 32M Series B), Nord Quantique, Quobly, QphoX,
  QuamCore and planqc. All six are already in known_quantum.tsv, so nothing was written. Before I saw ORCA in the known
  list, I read its own pages (orcacomputing.com news release 2026-12-17: GBP 32M Series B, total funding GBP 56.3M; the
  about page names its London HQ and Austin office). A review agent could use these to update ORCA's record.

## Refusals met (all recorded in refused.json; none retried)
- kelvinquantum.com: HTTP 202 with an empty body.
- qoroquantum.de redirects to qoroquantum.net, which answered HTTP 202 with an empty body.
- lownoisefactory.com: robots.txt disallows us.
- No robots.txt answer (status 0, so we stayed away), probably because I guessed the domain wrong: deltag.co.uk (the
  real site is delta-g.co.uk, which was read), crystalquantumcomputing.com (the real site is crystalqc.io, which was read),
  arcticinstruments.com and .fi, kothar.com, redbluequantum.com, luxquantum.com and .eu, cryoconcept.com.
- quantumconsortium.org/members: the page loaded, but its member list is not in the HTML (no names to screen).

## Source reliability
- Firms' own sites: good where they were reachable. The one web-search summary was used only to find leads.

## For a human
- Mbryonics states '>100 employees' (mbryonics.com/our-company), but its business is space optical communications, with
  QKD as one application. It may suit the aerospace dataset instead.
- QPerfect is now part of BTQ Technologies. Its Strasbourg site (hosted at CESQ) could be added to BTQ's offices.
- ORCA Computing (held): new funding total of GBP 56.3M (orcacomputing.com, 2026-12-17) and an Austin office (about page).

## Not reached
- Sites not found (only guessed domains tried): Qubic Technologies (never fetched: the name is shared with an unrelated
  crypto project), Arctic Instruments, Red Blue Quantum, LuxQuantum, Cryoconcept.
- Member-list screens: quantumindustrycanada.ca/members/ returned 404; euroquic.org/members/ loaded but listed no member names
  in its HTML; UKQuantum was never fetched (the script was stopped by the wrap-up).
- New names from the screen, never checked: PicoQuant (probably not mainly quantum), High Precision Devices
  (FormFactor-owned: a named-unit question), Lake Shore Cryotronics, Infleqtion UK (probably listed under Infleqtion).
