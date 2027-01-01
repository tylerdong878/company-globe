# Wave 8, quantum_careers: careers links and open-role counts for the 75 quantum targets (2026-12-14)

Web searches: 0. Every request went through `tools/t.py` (robots.txt for ClaudeBot, anthropic-ai, Claude-Web and `*` first,
1.1 s per host) via round 9's `run.py`/`r9.py` (copied to `tools/`). Pages were parsed in memory; `work/` keeps compact
extracts only (`res_crawl.jsonl`, `res_guess.jsonl`, `res_extra.jsonl`, `scan.jsonl`, `hand.json`, `offices_spec.json`, `geo.json`).

## Outputs

- `careers.jsonl`: 64 lines in the `ai_careers_format.jsonl` shape (`match` = our exact name, `checked` 2026-12-14).
  60 have a careers URL; 52 have an open-role count (1,485 postings, 98 early-career by round 6's title rule or Workable
  titles). Two counts are 0 (ID Quantique's linked Greenhouse board; Qubit Pharmaceuticals' Teamtailor board says "No open
  positions right now").
  - By source: Greenhouse 7, Lever 7 (Quantinuum on Lever EU), Workable 6, Teamtailor 5, Ashby 4, Recruitee 3, Personio 2,
    Rippling, JazzHR, Comeet, Pinpoint (Photonic, on careers.photonic.com) 1 each; 11 are unique job links on the firm's own
    careers page (QCI's AlphaStaff links, Quantum Art, Nord Quantique, QuamCore, Delft Circuits, Qilimanjaro, Quantum
    Brilliance's HiBob links, QpiAI, 1QBit, Qolab, Toshiba); 3 are parent searches (below).
- `review.jsonl`: 13 update records adding 22 city-precision offices from boards (2+ on-site or non-remote postings in a city
  we lack). `python ../check.py review.jsonl quantum`: 0 issues. Pins reuse a city pin already in our data (the reason names
  the firm whose pin it is) or the city's English Wikipedia page (Aubervilliers, Boca Raton, Coquitlam).
- `rejected.tsv`: firms left without a line, counts left out, and office candidates not added.
- Tools: `tools/qc.py` (crawl driver over r9.run_row), `qguess.py` (round 9 guess.py for quantum), `scan.py`, `extra.py`,
  `qassemble.py`, `offices.py` (now reads every `data/*/*_offices.csv` for pins).

## Units of big companies

- IBM Quantum: 93 = IBM careers search API (`www-api.ibm.com/search/api/v2`, appId careers) for "quantum", the same search
  ibm.com/quantum's Careers link opens. 43 early (many 2027 quantum internships). Albany results are DRAM roles.
- AWS Center for Quantum Computing: 60 = amazon.jobs `search.json?base_query=quantum`. careers_url is the AWS teams page the
  Braket page links to (now redirects to atoz.amazon).
- Cisco Quantum Labs: 10 = careers.cisco.com Phenom search for "quantum" (www.cisco.com answered 403). Includes Acacia laser roles.
- Toshiba Quantum Technology: careers.toshiba.eu renders its list by script, so the count (1) is the roles listed on the
  unit's own careers page, not a parent search. A human may prefer null.
- No line: Google Quantum AI (Google's job search is on www.google.com, barred), Microsoft Azure Quantum (both Microsoft job
  APIs are disallowed by robots.txt; quantum.microsoft.com has no careers link), Fujitsu (global.fujitsu answered 429).

## Borderline calls for a human

- Slug guesses kept (not linked from a page we could read): Alice & Bob (Lever `alice-bob`, 97% of postings name it; homepage
  answered 202 so careers_url is null), Qblox (Recruitee `qblox`, company_name "Qblox"), Universal Quantum (Workable
  `universalquantum`, account name "Universal Quantum"), Quantum Motion (Personio `quantummotion`: London roles incl. a PhD
  programme; Personio shows no company name, so this is the weakest), Silicon Quantum Computing (Greenhouse `sqc`, all postings
  name it; its own page lists the same 12 roles), Maybell (Greenhouse `maybellquantum`, named in its careers page script).
- PQShield: Greenhouse `pqshield` kept because all 5 gh_jid ids on pqshield.com/careers match it; one is a speculative
  application. by_city left null (free-text labels).
- Robots precedent (rounds 6-9): PsiQuantum (Greenhouse `psiquantum`, 103 postings) and Project Eleven (Ashby, 3) were found but
  left out because the firms' own robots.txt bars ClaudeBot; planqc likewise. Add them if that precedent is dropped.
- Monarch Quantum's Workable board has 70 postings, 69 in San Diego (large for its size, but that is what the board lists).
- QuantumCTek's careers link is a recruiting announcement page (announcement/591.html) linked as 招贤纳士 from its homepage.
- Teamtailor counts for IQM (30) and Multiverse (13) come from the crawl's Teamtailor counter; Pasqal (30) and Bluefors (25)
  are unique `/jobs/<id>` links over all list pages. Own-page counts have no city split.
- Offices added from boards, not checked against the firms' location pages: IonQ Gothenburg/Seoul/San Francisco, QuEra
  Tsukuba/Zurich/Albuquerque, Quantinuum Malta NY/Salt Lake City/Singapore, OQC Barcelona/New York, Universal Quantum
  Singapore/Tokyo, Sygaldry San Francisco/Copenhagen, Infleqtion Harwell, D-Wave Boca Raton, Alice & Bob Aubervilliers, Arqit
  Belfast, Atom Computing Toronto, Photonic Coquitlam, IBM Quantum Yorktown Heights (34 quantum-titled postings).

## Blocked or not reached

- Chinese boards: CIQTEK and SpinQ (zhiye, script-rendered), Origin Quantum and TuringQ (own pages), Bose Quantum (Moka): links
  only, no counts. China Telecom Quantum Group has no website.
- HiBob (Xanadu), Comeet (Qedma; page loaded, data did not parse), Phasecraft (Workable embed id 581911; the `phasecraft`
  account has 0 jobs): links only.
- No careers link found: Diraq, Algorithmiq, Quantum Machines (homepage 403), Quantum Motion (202) and Qblox/Universal Quantum
  (their counts come from guesses).
