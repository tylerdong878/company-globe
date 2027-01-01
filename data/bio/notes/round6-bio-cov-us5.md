# bio_cov_us5, wave 58 (continuation of wv57/bio_cov_us4: listed US and Canadian biotech and pharma)

## Log (appended as I go)
- Started 06:41 UTC. Read BRIEF, SCHEMA_bio, TASK, prior notes (wave 57 "Not reached" list is the plan).
- Background run scripts/usalow.py (PID 1662, launched once, finished on its own by 06:44): USA ranking pages 19-28
  (USD 1.0bn down to 0.15bn today) and Canada pages 4 (to 0.06bn), names with drug/biotech words not held, written,
  rejected or chart-checked before; each read on its /marketcap/ chart data (work/cmc_usalow.tsv). No passer: closest
  in scope Aktis Oncology (USD 1.76bn 2026-07-04), Bambusa Therapeutics (0.93bn), Cytek Biosciences (0.89bn),
  Standard BioTools (0.68bn). So the biotech, pharma, healthcare, USA and Canada rankings are now walked to ~0.15bn.
- Maze Therapeutics written: its own Greenhouse board (boards-api.greenhouse.io/v1/boards/mazetherapeutics; every
  posting URL is mazetx.com/careers/?gh_jid=..., 6 of 6 name Maze), read 2026-12-30: "onsite at our South San Francisco
  headquarters at least three days per week"; "About Maze Therapeutics: ... clinical-stage biopharmaceutical company
  harnessing human genetics to develop precision medicines for patients with kidney and metabolic diseases". Bar:
  companiesmarketcap weekly USD 2.42bn 2026-03-14 (13 weekly points at 2bn+; 1.76bn on 2026-12-30, "reported by
  Nasdaq", ticker MAZE). City pin (South San Francisco postings 4; no street address from an allowed page).
- BillionToOne written (tools_dx): its Greenhouse board (billiontoone; 75 of 75 postings name BillionToOne, so it
  passes the 90% rule for a refused site), read 2026-12-30, posting 4761334005 (updated 2026-12-07): "Headquartered in
  Menlo Park with facilities in Union City, CA, and a new lab opening in Austin, TX in 2027"; "publicly traded company
  on Nasdaq"; "scaled to over 700 employees" (a floor: employees null). Austin not added (not open yet). Union City
  is an on-site lab location (6 postings plus "onsite position (Union City or Menlo Park)"). Products from the same
  posting: UNITY Fetal Risk Screen, Unity Confirm, Northstar. Bar: weekly USD 6.38bn 2026-08-01 (61 points at 2bn+;
  4.36bn on 2026-12-30), ticker BLLN. City pins.
- Immunome written: HQ from Life Science Washington's news page (lifesciencewa.org, posted 2023-11-01, credited to the
  Puget Sound Business Journal): "Immunome has selected Bothell for its new headquarters. The company was previously
  headquartered outside Philadelphia ... will move to a space at ... 18912 North Creek Parkway". Current on-site work
  matches: its Greenhouse board (immunomeinc, board name "Immunome, Inc.", 9 of 9 postings name Immunome), read
  2026-12-30: Bothell 5 postings, the rest remote/field. Description from the board's intro (varegacestat "NDA has been
  accepted", IM-1021 ROR1 ADC, IM-1617, IM-3050 FAP radioligand): no marketed product, so products []. Bar: weekly
  USD 3.24bn 2026-08-22 (49 points at 2bn+; 1.63bn on 2026-12-30 "reported by Nasdaq"). City pin (the 2023 address was
  a planned move, so not pinned). Found with 1 web search. Human check: the HQ text is a business-journal item reposted
  by a trade association (bizjournals.com itself is on the never-contact list; I did not contact it).
- Liquidia written (confidence low): HQ from GLEIF LEI 549300O826O5VQJTG707 (Liquidia Technologies, Inc., the operating
  company) headquartersAddress "419 Davis Drive, Suite 10, Morrisville, NC 27560"; the LEI is LAPSED (last update
  2023-08-04), so city precision only; the legal address is a CSC registered-agent address (not used).
  companiesmarketcap (liquidia-technologies, read 2026-12-30): "Liquidia Corporation is an American biopharmaceutical
  company based in Morrisville, North Carolina. It is best known for Yutrepia ... It also promotes a generic
  treprostinil injection for Sandoz"; bar: weekly USD 8.02bn 2026-08-08 (69 points at 2bn+; 5.61bn today). Yutrepia
  also from English Wikipedia "Treprostinil" ("Treprostinil (Yutrepia), as inhalation powder, was approved ... in June
  2025", citing Liquidia's 23 May 2025 approval release). 1 web search used (results were stock-data profiles: not
  used; umbrex.com answered 403 and is now refused). Human check: the HQ rests on a lapsed register record plus
  companiesmarketcap; drop the record if that is not enough under the wave 57 HQ rule.
- Alamar Biosciences: still no page naming an HQ (see rejected.tsv). api.nasdaq.com robots.txt gave no answer: stay away.
- Told to wrap up at ~06:48 UTC.

## Summary of outputs
- raw.jsonl: 4 records (Maze Therapeutics, BillionToOne, Immunome, Liquidia); `python ../check_raw_bio.py raw.jsonl`: 0 issues.
- rejected.tsv: 6 rows (Alamar; Aktis, Bambusa, Cytek, Standard BioTools below the bar; OPKO not reached).
- No review.jsonl this run.

## Human checks
- Immunome: HQ Bothell from a 2023 Puget Sound Business Journal item reposted on lifesciencewa.org (plus 5 current
  Bothell postings on its own Greenhouse board).
- Liquidia: HQ Morrisville from a lapsed GLEIF record (2023) plus companiesmarketcap; confidence low.
- Maze: tags small_molecule and cardiometabolic are my classification (kidney and metabolic diseases); products none.
- BillionToOne: products UNITY Fetal Risk Screen, Unity Confirm, Northstar from its own Greenhouse posting.

## Not reached
- Alamar Biosciences HQ (no allowed source found). Kailera founders (kailera.com never-contact; no allowed source names
  them). Kardigan founders (see wave 57 notes: "founded by the MyoKardia team" implies more than the named people).
- Offices for Lantheus, Zymeworks, Precigen, Monte Rosa, Intellia, Nuvation, Aurinia, GeneDx, Sionna (wave 57 list).
- OPKO Health chart check. Founded years for Maze, BillionToOne, Immunome, Liquidia (no allowed page read states them).

## Process
- All requests through tools/t.py. One background run, scripts/usalow.py (PID 1662), launched once and finished on its
  own before 06:45. 2 web searches used (Liquidia HQ, Immunome HQ). New refusals recorded by t.py: umbrex.com (403).
  Scripts in scripts/ name only this folder. Raw downloads: only t.py's robots cache in dl/robots.
