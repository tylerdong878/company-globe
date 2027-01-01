# wave 60 bio_careers_h: notes

Ran 2026-12-31 from about 17:02 UTC. Every request went through `tools/t.py` (get, post_json), via copies of wave 58's
probe.py in `scripts/` (tools path points at this folder; grep shows no other wave's folder). No web searches, no
sub-agents, no package installs.

## New firms from waves 58-59 (done first)
- Euroapi 47 (Workday, linked from its careers page), Orifarm 36 (SuccessFactors career site linked from its careers
  page), Laboratorios Normon 29 (SuccessFactors site linked from the homepage; two standing pools left out).
- Maze 6, BillionToOne 76, Immunome 8: their own sites refused us in waves 55/57 (403, 403, 202), so they were not
  contacted. Greenhouse boards were found by slug guess and used under the 90% rule (every posting names the firm).
  careers_url is the board URL (not loaded, careers_status null).
- Link-only lines: Grand Pharmaceutical (its job site job.grandpharma.cn gave no robots answer), Sansure (zhiye app),
  Biotest (list loads by script).
- Rejected: PharmaBlock (no careers link, /careers 404), Chemexpress (homepage no answer).
- Older no-line firms reached: Dian Diagnostics and LSI Medience (wave 58 not-reached pages read; link-only lines).

## Outputs (wrap-up called at about 17:12 UTC)
- `careers.jsonl`: 11 lines, all for firms that had no line. 6 have counts: Euroapi 47, Orifarm 36, Laboratorios Normon 29,
  BillionToOne 76, Immunome 8, Maze 6. 5 have links only: Grand Pharmaceutical, Sansure, Biotest, Dian Diagnostics, LSI Medience.
- `review.jsonl`: 1 record. It adds Orifarm offices in Leverkusen and Søborg (city pins from known_pins.tsv).
  `python ../check.py review.jsonl bio`: 0 issues.
- `rejected.tsv`: 262 targets with a reason.

## Method
- `scripts/probe.py` (copy of wave 58's) ran on the 8 reachable new firms (`in1.jsonl`) and on all 124 no-count targets
  (`in4.jsonl`, log `probe4.log`). The only boards it counted were partial (Zoetis 155 US-only, QuidelOrtho 18
  US-only, Legend 93 US-only), empty (Exact Sciences 0, Merz feed 0) or already known as partial, so no-count lines
  stay as they are.
- `scripts/hand1.py` paged Euroapi's Workday board and guessed boards for Maze, BillionToOne and Immunome.
  `scripts/hand2.py` read the SuccessFactors result pages (Orifarm, Normon) and the other pages. `scripts/emit.py` writes lines.
- `scripts/find.py` (wider careers-link patterns, then usual paths) started on 33 older no-line firms and was stopped
  at wrap-up after 18 firms. `find.jsonl` has its partial output. I did not review it or write lines from it.

## For a human to check
- **BillionToOne**: Greenhouse `billiontoone` and Ashby `billiontoone` both list 76 postings. I used Greenhouse. Check
  which board is current. Most non-Menlo Park/Union City postings are single field roles and are left out of jobs_by_city.
- **Maze, BillionToOne, Immunome**: careers_url is the Greenhouse board URL, because their own sites refused us. It was not
  loaded (careers_status null).
- **Normon**: 28 postings say "Madrid, MADRID, ES, 28760". Postcode 28760 is Tres Cantos, our HQ city. I kept the
  board's label "Madrid" in jobs_by_city.
- **Orifarm offices**: Leverkusen has 9 postings, mostly office roles, so it looks solid. Søborg has 2 (office support,
  Head of Consumer Healthcare Denmark), which is a weaker case. Łyszkowice, PL has 2 QC roles and is probably a plant.
  I did not add it because known_pins.tsv has no pin for it. The board does not say whether roles are on-site.
- **Euroapi**: 21 of 47 postings say "Posted 30+ Days Ago". Workday does not give an exact age. All board cities are
  already our offices.

## Refusals and bars
- tplapp.com (Torrent's resume form) answered 403, and onecareer.jp (linked from CMIC) gave a bot-check 405. t.py marked both refused.
- job.grandpharma.cn gave no robots.txt answer, so it was not contacted. www.chemexpress.com.cn gave no answer.

## Not reached
- The other 15 of the 33 older no-line firms in `in8.jsonl` (the finder was stopped). Also Jubilant's SuccessFactors
  search page, Biotest's script-loaded list, and the Workday/Phenom APIs behind Sandoz, Astellas and Guardant.
