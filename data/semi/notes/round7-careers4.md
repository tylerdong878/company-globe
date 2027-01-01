# Semi careers, wave 11 (semi_careers4), 2026-12-17 UTC

Started 00:35 UTC with a 01:00 deadline, so this round is short. No web searches. Every request went through `tools/t.py`
(robots.txt checked first, Crawl-delay, 1.1 s per host). Scripts: `tools/wd.py`, `wd2.py` (Workday tenant guesses),
`scan9.py` (wave 10's scan4 resumed on the 84 non-CJK `no count` pages it had not reached; writes `work/scan4.jsonl`,
PID in `work/pid_scan9.txt`), `x1-x3.py` (board reads), `build.py`.

## Counts found (careers.jsonl, `checked: "2026-12-17"`, each line repeats the firm's existing fields)

- **Arbe Robotics 7**: Comeet plugin embedded on arberobotics.com/career (uid C6.001); public positions feed
  www.comeet.co/careers-api/2.0/company/C6.001/positions; all 7 name 'Arbe', all Tel Aviv-Yafo (3 on-site, 4 hybrid).
- **Micro-Mechanics 5**: Manatal page micro-mechanics.careers-page.com (the firm's homepage 'Career' link), '5 Open
  Positions'; Singapore 2, Suzhou 1, Calamba 1, Taichung 1. No early roles.
- **Elmos Semiconductor 11** (6 early): softgarden boards linked from elmos.com/karriere.html; the JSON-LD job feed
  ('Job offers feed of Elmos Semiconductor SE') lists 11 postings, 3 Ausbildung + 3 dual-study places. Cities not read.
  Borderline: the count is the JSON-LD ItemList length; if the board paginates, it could be more.

## review.jsonl

Empty (check.py: 0 issues). Arbe's and Micro-Mechanics' 2+ cities are their HQ cities; Elmos cities not read.

## Workday tenant guesses (US, European, Japanese firms)

Probed about 40 tenant/site guesses; only **Micron** answered with postings. Most guesses gave 422 (wrong site name,
as round 5 found); Cirrus 429 twice, Synaptics 401, TEL 429 then 422; Qualcomm wd12/External answers 200 with 0 postings.
Firms already counted (ADI, Marvell, onsemi, KLA, etc.) were skipped.

## Borderline call for a human: Micron Technology

micron.wd1.myworkdayjobs.com/External (public cxs endpoint, robots allows) reports **3,069 postings** (the
workerSubType facet sums to the same 3,069; timeType sums to 2,769), **225 early** (Intern - Regular 223, Intern - Trainee 2).
Locations facet (site labels): Boise 619, 'Fab 10N/X' (Singapore) 428, Taichung 419, 'Fab 10A' (Singapore) 294,
Hyderabad 218, 'MSB' 186, Penang 138, San Jose 116, Hiroshima 108, Taoyuan 108, Richardson 98, Sanand 96.
4 of 4 posting details read name Micron entities (e.g. 'Micron SemiAsiaOP Pte Ltd', 'Micron Idaho Semiconductor
Manufacturing (Triton) LLC'). **Not written** because the firm's own careers search (careers.micron.com) is closed to us
by robots.txt and the brief says such firms stay out; a human should decide whether the Workday host counts separately.
Read 2026-12-17 00:37 UTC.

## Not reached

- Workday 429s may mean Workday throttles many tenant probes from one IP; a later round could retry Cirrus Logic.
- Japanese firms' Workday tenants were not guessed beyond TEL and Kioxia (their Japanese careers pages are inline lists).

## Added after the scan resumed

- **proteanTecs 19**: Comeet feed D5.00E called from proteantecs.com/careers; all 19 name 'proteanTecs'. Tel Aviv 7,
  Santa Clara 4, Haifa 3, Bengaluru 2 (all hybrid), 2 remote, 1 with no city. Every city is already in our offices.
- **Wiliot 16** (Comeet F6.003, embedded on wiliot.com/careers, all name 'Wiliot'), **Retym 31** (Comeet C6.003 on
  retym.com/careers-2, all name 'Retym', 2 graduate roles), **EnCharge AI 23** (Greenhouse `enchargeai36`, embedded on
  enchargeai.com/careers; only Bangalore 4 is a single-city label, so jobs_by_city has just Bengaluru).
- Scan of the remaining 84 pages finished (scan9 exited on its own, 'DONE'). Its other hits: Elmos, Micro-Mechanics,
  Arbe, proteanTecs (all counted above), Credo (no board link), Beneq (Teamtailor widget only, rejected).

## More borderline calls for a human

- **Wiliot New York (2) and Plano (2)** on-site postings were not added as offices: they are 'Forward Deployed Engineer'
  and 'Installation & QC Manager' roles, likely at customer sites (as wave 10 treated Nova's field roles).
  City centres if wanted: New York City 40.7128, -74.0061; Plano, Texas 33.05028, -96.69889 (English Wikipedia).
- **Retym Ramat Gan** (2 on-site, 10 hybrid) not added: we already list Tel Aviv for Retym, and the Ramat Gan postings may
  be the same office (Ramat Gan borders Tel Aviv). A human should decide whether to rename or add.
- **EnCharge AI:** most postings are country or remote labels; 'Headquarters' 1 unnamed.
