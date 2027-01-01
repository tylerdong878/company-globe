# aero_cov4, wave 14: notes

Stopped at about 10:35 UTC, before the 10:46 deadline. `raw.jsonl` has 4 new records (Pipistrel, Griffon Aerospace,
Mahindra Aerospace, Carpenter Technology), each with only the HQ office. `rejected.tsv` has 15 rows. I used no web searches. All fetching went
through `tools/t.py` on 2026-12-18. `check_raw_aero.py` reports 0 issues.

## Sources and how reliable they were
- **Defense News Top 100, 2026** (people.defensenews.com/top-100/, robots allowed, one page holds the whole table):
  this was the best source. Parsed text is in work/dn.txt. I checked all 100 names against every known_*.tsv and rejected_before.tsv. Every name is
  held or was rejected before, except Peraton, ManTech, MITRE, M1 Support Services (all rejected as services firms or an FFRDC) and
  Carpenter Technology (#76, NEW), which now has a record. The Aerospace Corporation (#89) was rejected in r1, and I rejected it again.
- **en Wikipedia infoboxes**:
  - Pipistrel: 250 staff (June 2020), owner Textron Aviation.
  - Griffon Aerospace: 121 staff (2022) and its address, 106 Commerce Circle, Madison AL.
  - Mahindra Aerospace: a division of Mahindra Group, founded 2003.
  - Carpenter Technology: NYSE CRS, founded 1889 by James Henry Carpenter, HQ Philadelphia.
  - Mecar: renamed KNDS Belgium in 2015.
  - About 10:30 UTC Wikipedia began returning 429. I backed off and did not retry it in a loop.
- **Firm sites:** smart-shooter.com, teldat.com.pl, vmz.bg and stm.com.tr were readable but state no headcount.
  magnix.aero and vulcanair.com returned 403. extraaircraft.com and condornaolethal.com.br gave no robots.txt answer, so I stayed away. I bypassed none of these.
- **Coordinates:** Griffon is geocoded by the US Census geocoder (street and number matched, precision "address").
  Ajdovščina, Mumbai and Madison come from their en Wikipedia city pages. Philadelphia (39.9528, -75.1636) was reused from
  existing city-precision offices in the repo's data files, because Wikipedia was rate-limited.

## Borderline calls for a human
- **Pipistrel:** a Textron subsidiary, kept as a distinct brand. Its headcount of 250 dates from June 2020, so I left `employees` null. The dated figure still meets criterion 2.
  The infobox names Ivo Boscarol only as chairman, so I listed no founders.
- **Mahindra Aerospace:** included under criterion 4 (an aerospace unit of a conglomerate). The infobox lists Anand Mahindra as founder, but the founders rule
  gives divisions none, so `founders` is empty. The infobox puts the HQ in Mumbai, and I copied that.
- **Carpenter Technology:** Wikipedia gives its industry as "Metal" (specialty alloys). It is in only because it ranks on the Defense
  News Top 100 (criterion 1), and its category is propulsion_systems (materials sold to aerospace). Its 4,600 staff (June 2020) is too old to show.
- **Griffon Aerospace:** category aircraft (UAS and target drones, composite structures). It was founded in 1995, so it is not defense_tech.
- **Peraton / ManTech:** I rejected them as IT and services contractors, the same call as SAIC, CACI and Booz Allen in earlier rounds.

## Not reached
- VMZ Sopot (state-owned Bulgarian munitions maker; HQ bul. "Ivan Vazov" No 1, Sopot per vmz.bg/en/contacts; Sopot city
  centre 42.65, 24.75). It needs a headcount from en or bg Wikipedia, which was rate-limited.
- STM (Turkey; established 1991 per stm.com.tr). It needs a headcount.
- Dedrone: dedrone.com redirects its contact page to axon.com (403). It was acquired by Axon. Funding news is needed.
- Condor (robots gave no answer), Kale Aero, magniX funding, Vulcanair, Extra Aircraft (75 staff, undated).
- I did not reach the space and defense-tech rounds of USD 50m+ since 2024.
