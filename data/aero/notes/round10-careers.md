# Aero wave 10, careers counts, second pass (2026-12-16)

No web searches. Every request went through `tools/t.py` (robots.txt checked first per host, 1.1 s per host). No background
processes. Scripts: `tools/p10.py` (careers-page probe: job-board hosts and job links), `p11.py`/`p12.py`/`p13.py`/`p14.py`
(second-level reads), `asm10.py` (writes outputs). `work/` keeps compact extracts only (`p1/p2/p12/p13/p14.jsonl`,
`hii_cs.jsonl`/`hii_mt.jsonl` = posting id, title, location). No pages saved.

## Outputs

- `careers.jsonl`: 4 lines (existing lines, all fields repeated, wave-10 evidence appended), `checked: "2026-12-16"`.
  - HII 992 = careers.huntingtoningalls.com 350 (Ingalls, Newport News Shipbuilding, HII Corporate; SuccessFactors jobs2web) +
    jobs.hii-tsd.com 642 (Mission Technologies). Both are linked from hii.com/careers ("Search Jobs" per division), so together
    they cover all three HII divisions (round 9 had left the count null because only the Mission Technologies board was known).
    jobs_early 18 (intern/student titles; SkillBridge military-transition internships and apprenticeships excluded).
  - Dassault Aviation 115 (Talentsoft list page "115 offres", linked from its careers page); jobs_early 28 (contract facet "Stage").
  - MTU Aero Engines 372 (its own "Online job market" page lists every posting; 380 items, 372 distinct ids after merging
    language copies); jobs_early 167 (target group "students"; school-leaver "pupil" apprenticeships excluded).
  - Kongsberg Gruppen 67 (distinct vacancy pages listed on kongsberg.com/careers/vacancies/, no paging seen). Lower confidence.
- `review.jsonl`: 4 records, 18 `add_offices`, city-centre pins from English Wikipedia (`precision: city`); check.py: 0 issues.
  - HII (jobs.hii-tsd.com postings): Virginia Beach 46, Columbia MD 35, Pocasset MA 31, Chesapeake 26, Fairfax 22, Syracuse 21, San Diego 15.
  - MTU (job market data-location): Fort Worth 27, Nova Pazova 17, Rocky Hill CT 2, Canning Vale 2.
  - Dassault Aviation (Talentsoft location facet): Argonay 11, Seclin 7, Martignas-sur-Jalle 3.
  - Embraer (embraer.breezy.hr, US board linked from its careers page): Macon 8, Nashville 8, Mesa 3, Dallas 2.
- `rejected.tsv`: 22 firms checked and left without a count, with reasons.

## For a human

- HII: not pinned on purpose: Goose Creek SC (72 Newport News postings; likely the naval nuclear training site at Joint Base
  Charleston), Fort Meade, Wright-Patterson AFB, Nellis AFB, Ramstein (bases; also dropped from jobs_by_city), Norfolk 13 and
  Annapolis Junction 10 (may be customer/base sites), San Antonio 17 (may be at JBSA). Goose Creek stays in jobs_by_city as a city label.
- MTU: Jasionka 19 not pinned (next to our Rzeszów site); Hannover postings = our Langenhagen site. Dassault: Istres (6) is the
  flight-test site, dropped from jobs_by_city and not pinned; Saint-Cloud (36) is the HQ we list as "Paris" (no change made).
- Embraer: Fort Worth 4 not pinned (unclear whether a base-side site). Embraer count stays null: Brazil's board (embraer.izirh.io)
  is a script app.
- Kongsberg 67 is a page list; if Kongsberg has other boards the figure understates it.
- The HII jobs_by_city sums both boards; Fairfax/Pocasset differ slightly from the review counts because label variants merge.

## Blocked or not read

- Script-rendered boards with no count in HTML: ST Engineering and ITP Aero (jobs2web React widget), Rheinmetall and Exail (Nuxt),
  Baykar, Turkish Aerospace, Embraer Brazil (izirh), Elbit. Lumesse TalentLink (Rheinmetall, Fincantieri) not read.
- Not retried (prior dead ends): Lockheed Eightfold, RTX Phenom, iCIMS/ADP/Cornerstone/Taleo/BrassRing boards, UltiPro, SmartRecruiters API.
- Not reached: most targets below the top ~70 rows.
