# Aero wave 9, careers counts (2026-12-15)

Background processes (launched once each, stopped only by PID): `tools/r9a.py counts` PID 2540, `tools/r9a.py nocareers` PID 2548.
`tools/r9a.py` wraps wave 7's `r9.py` + round 5's `run.py` (copied from `prior-tools/`, unchanged) and adds this task's site bans
(Northrop, Rocket Lab, Isar, Hexcel, Helsing) and round 7's dead ends (Workable 429, CSOD) to its skip list.
Both readers ran over every row of `targets.tsv` (counts pass: 182 of 183 `no count` rows; nocareers pass: all 99 `no line` rows). PID 2548
finished by itself; PID 2540 was stopped by PID at 07:18 UTC with one row left (ShinMaywa Aircraft Division). `work/` keeps compact
results only (`res_counts.jsonl`, `res_nocareers.jsonl`, `extra.jsonl`); no pages were saved. Hand reads: `tools/extra9.py`; outputs are
built by `tools/assemble9.py` (hand decisions are in its `ACC` / `HAND_REJ` / `URL_ONLY` tables).

## Outputs

- `careers.jsonl`: 14 lines, `checked: "2026-12-15"`.
  - 4 with an open-role count: QinetiQ 194 (its SuccessFactors career site careers.qinetiq.com, linked from its careers page; no city
    facet), Terra Drone 29 (HERP board `terradrone`, linked from its recruit page), Crane Aerospace & Electronics 135 (parent Crane
    Company's Workday site `cranecompany/Careers`, linked from craneae.com/careers, filtered by its organisation facet "Aerospace &
    Electronics"; 13 intern postings; new line), Volatus Aerospace 10 (BambooHR `volatus`, linked from its careers page; new line).
  - 10 new lines with a careers link but no count (homepage careers link loaded, HTTP 200, no job board found): Israel Shipyards,
    Merlin Labs, Barnes Aerospace, DCX Systems, Albany Engineered Composites, Satlantis, NanoAvionics, Spacebel, KT SAT, Héroux-Devtek
    (KT SAT and Héroux-Devtek via path /careers).
  - Existing lines repeat all their fields; round-9 evidence is appended to `evidence`.
- `review.jsonl`: 2 records, 3 `add_offices` (city pins from English Wikipedia, `precision: city`); `python ../check.py review.jsonl aero`: 0 issues.
  - MBDA: Bacoli (Workday Primary Location "Fusaro", 78 postings) and Madrid (3 postings, company facet Spain).
  - Volatus Aerospace: Edmonton (5 postings).
- `rejected.tsv`: 272 rows, every row checked and left out (or added without a count), with the reason.

## Sources and how reliable

- Workday via `t.workday` (MBDA, Crane): reliable; facets give per-site counts. MBDA site names: `MBDA-Italy` is linked from MBDA's
  homepage; `MBDA-UK` was found by trying site names on the same `mbda` tenant (200, 219 postings); `MBDA-France` answered 403.
- SuccessFactors (jobs2web) search page (QinetiQ), HERP, BambooHR: read by the wave-7 reader (`r9.py`), counts as their pages give them.

## For a human

- **MBDA count kept null** (round 5 left it null because only Italy's board is linked): Italy 313 + UK 219 = 532 read 2026-12-15, but
  France (403) and Germany are missing. Merge 532 only if a partial count is acceptable (round 7 accepted Rolls-Royce's partial site).
- **Partial boards left out** (single country or division, would understate the firm): Embraer (embraer.breezy.hr, US only, 51), HII
  (jobs.hii-tsd.com, Mission Technologies only, 633), KNDS (kndsuk.teamtailor.com, UK only, 14), Chemring (Paylocity, one NJ unit, 32).
- **Wrong-entity boards left out:** MHI Aircraft, Defense & Space (mhicareers.com is MHI's Americas board, 356), John Cockerill Defense
  (group board, 186), Astrobotic (parent Voyager Technologies' Greenhouse board, 194), Liebherr-Aerospace (group board).
- MBDA "Henlow" postings (RAF Henlow) were dropped and never pinned. "Pomigliano" (2 postings, 1+1 across two location ids) not pinned.
- Volatus "Hampshire" (3) is a county label, not pinned.
- Terra Drone's existing `students_url` is a blog article; the HERP new-grad/intern group (in its evidence) would be a better link.

## Blocked or not read

- robots.txt disallows us on: lockheedmartin.eightfold.ai (Lockheed Martin), api.smartrecruiters.com (Senior plc), careers-viasat.icims.com
  (Viasat), recruiting.ultipro.com / .ca (MDA Space, AM General, Globalstar, Williams International), career2/career5.successfactors.eu
  classic boards (Pilatus, Terma, SABCA, ITP Aero), csg.jobs.cz (CSG).
- SuccessFactors jobs2web sites that render jobs by script (no count in HTML): ST Engineering, ITP Aero, FN Herstal, Bombardier.
- Not attempted: Taleo (Textron), BrassRing (General Atomics), CSOD (Nammo, Ducommun, Figeac, Quickstep: round 7's attempt was refused).
- 69 of the 99 `no line` firms had no careers link the reader could find on the homepage (many are JS sites or block us: BAE Systems,
  Safran, Melrose, Aselsan, Bharat Electronics, HAL ...); 8 have no website in our data.
- Most `unknown`-ATS careers pages (General Dynamics, Rheinmetall, Fincantieri, Naval Group, Dassault, MTU, Kongsberg, Elbit,
  Turkish Aerospace, Teledyne ...) still show no job board in their HTML or same-host scripts.
