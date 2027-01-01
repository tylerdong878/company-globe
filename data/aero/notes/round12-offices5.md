# Aero wave 12, aero_offices5: offices for aero firms held at their HQ only (2026-12-17)

Started 11:08 UTC; told to wrap up at about 11:17 (usage cap). No web searches, about 12 tool calls. Every request went
through `tools/t.py` (robots.txt first, 1.1 s per host). Scripts printed short text windows only; no page bodies were
saved. Two short background scan runs, each launched once and finished before its output was read; none left running.
Output: `review.jsonl` has 5 update records with 9 `add_offices`; `python ../check.py review.jsonl aero` reports 0 issues.
`rejected.tsv` has 21 rows.

## Added (review.jsonl)

| Firm | Offices | Source | Reliability |
|---|---|---|---|
| Aerospace Industrial Development Corporation | Shalu (Sha Lu Complex + TACC), Gangshan (Kang Shan Complex, aero engine factory) | aidc.com.tw Contact Us and Location pages (street addresses) | High |
| Bombardier | Saint-Laurent QC (Product Development Centre), Mississauga (Toronto Pearson, Global final assembly) | English Wikipedia, Bombardier Aviation "Current facilities" (cited items only) | Medium |
| Diehl Defence | Röthenbach an der Pegnitz, Nonnweiler (production plants) | German Wikipedia, Diehl Defence "Fertigung" | Medium (diehl.com bars us) |
| China State Shipbuilding Corporation | Dalian, Guangzhou (subsidiary shipyards) | English Wikipedia, CSSC lead section | Medium |
| ST Engineering | Dresden (Elbe Flugzeugwerke, JV subsidiary with Airbus) | English Wikipedia, ST Engineering + Elbe Flugzeugwerke | Medium |

All pins are city or district centres from English Wikipedia (`precision: "city"`), with the source's street address in
`address` where one was given.

## Decisions for a human

1. **Diehl Defence:** both added plants make ammunition (igniters, medium/large calibre, engineer and smoke munitions).
   They are company factories, not government sites, but wave 11 left Pindad's Turen ammunition plant out as possibly
   sensitive. Drop both if munitions plants should stay off the map. (German Wikipedia also gives 4,588 employees,
   "Stand: 2024", against our 5,406; not changed because this task is offices only.)
2. **CSSC:** Dalian Shipbuilding and Guangzhou's yards also build naval ships. Pins are city centres. Bohai Shipbuilding
   (Huludao, known for submarines) and Wuchang (Wuhan) were left out (they appear only in the navbox; Huludao is also sensitive).
3. **Bombardier:** Querétaro and Wichita are on Wikipedia's current-facilities list but marked "citation needed", so
   they were left out (the same rule wave 11 used). Saint-Laurent is a borough of Montreal; kept as a separate site because
   it is a distinct facility from the Dorval/Trudeau HQ.
4. **AIDC, Gangshan:** the Kang Shan Complex sits in Gangshan District, which also hosts an air force academy; the pin
   is the district centre, not the plant.
5. **ST Engineering:** the Herndon US HQ (2001) and ST Mobile Aerospace Engineering (Alabama) sentences read as history;
   not used, as in wave 9.

## Blocked

- robots.txt bars us: Triumph Group. No robots answer: investors.transdigm.com, emescribano.com.
- 403: transdigm.com, investors.intuitivemachines.com. 202 bot challenge: heico.com. 307 loop: gilat.com.
- No office text in HTML: Arianespace, CEA Technologies, Skyroot, AutoFlight, Volocopter, Firestorm (script shell), Red Cat.

## Not reached (wrap-up call)

- AVIC and CETC subsidiary lists on English Wikipedia (planned like CSSC: subsidiaries named in prose, city pins only).
- More of ST Engineering's Wikipedia (iDirect/Herndon, Newtec, Pensacola MRO).
- Arianespace's other pages (subsidiaries in Washington, Tokyo, Singapore are known but no source was read).
- Mitsubishi Electric Space Systems (company space page, Japanese Wikipedia).
- Parker Aerospace, Honda Aircraft, B-SAT, Chang Guang, Kraken Technology, Singularity.
- By rule or precedent (not tried): Ukrainian, Turkish, Israeli and Gulf defence groups, Munitions India, GIDS, ASMAR,
  Indumil, CASIC, Norinco, CSGC.

## Files

- `review.jsonl`, `rejected.tsv`, `NOTES.md`.
- `tools/`: `t.py` (unchanged); new `scan.py` (one thread per host; regex windows on text or raw HTML with `RAW:`;
  same-host candidate links), `boards.py` (Greenhouse/Lever/Ashby slug sweep), `sec.py` (Wikipedia section windows),
  `pins.py` (Wikipedia coordinates, cached in `work/wiki.json`).
- `work/`: `j*.json` (request lists), `o*.out` (short extracts), `rec1.py` (record builder).
