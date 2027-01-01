# careers_aero10, wave 40 (2026-12-23)

Started 07:56 UTC. The coordinator told me to wrap up at about 08:04 (usage budget), well before the 08:30 deadline. Every fetch went
through work/f.py. It wraps tools/t.py, which obeys robots.txt, and adds a per-host refusal memory (work/refused.json) that is
checked before every request. No web searches, no sub-agents, no background processes. Raw downloads (dl/raw, work/g*.jsonl)
were deleted after parsing. Parsed rows are kept in work/mag_rows.json and work/idea_rows.json.

## Outcome
- careers.jsonl: 3 lines. Each repeats the firm's existing fields, and the old evidence follows " | earlier: ".
  - ideaForge: 54 roles. The Webbtree board (app.webbtree.com/company/ideaforge/jobs) is linked from ideaforgetech.com/career and
    rendered on the server. Its 19 team counts add up to 54, and I parsed 54 rows: Navi Mumbai 44, Bengaluru 8, Delhi 1,
    'North East' 1. jobs_early is 2 (HR interns).
  - Stoke Space: 77 roles. The /open-roles page loads them from the site's own /api/greenhouse endpoint, which reads Greenhouse
    board `stokespacetechnologies`: Kent 61, Cape Canaveral 9, Moses Lake 8. One posting lists all three sites and is counted
    in each. jobs_early is 4.
  - Magellan Aerospace: 116 roles = North America 84 (careers.magellan.aero, a SuccessFactors site, 5 pages read) + Europe 25
    (PCRecruiter, page 1 gives 24 rows and states a total of 25) + APAC 7 (PCRecruiter). jobs_by_city covers 17 cities.
    jobs_early is 3.
- review.jsonl: 1 record, Magellan Aerospace, adding 9 offices from postings: Llay 15, Corona NY 9, Glendale AZ 9,
  West Babylon NY 8, Marignane 5, Haley Station ON 5, Haverhill MA 5, Bohemia NY 5 and Middletown OH 5. They are city-centre pins
  from English Wikipedia city pages, except Marignane, which comes from known_pins.tsv. `check.py`: 0 issues.
- rejected.tsv: 3 rows (Tata Advanced Systems, Israel Shipyards, Cohort plc).

## Sources and reliability
- Webbtree (ideaForge): the team counts match the parsed rows (54/54). Reliable.
- Stoke's /api/greenhouse: this is Stoke's own endpoint, and each job's href points to job-boards.greenhouse.io/stokespacetechnologies.
  Reliable.
- Magellan, SuccessFactors: the site states 84 results, and I read 84 rows (82 distinct title-and-place pairs; repeated titles are
  kept). PCRecruiter Europe: page 2 is reached only through a script postback (goToPage), so one role's place was not read.

## Human checks
- Stoke Space: Moses Lake is its engine test site and Cape Canaveral is its launch site (LC-14). They appear in jobs_by_city but
  were not added as offices, following the test-site and launch-site rule.
- Magellan: I assumed the SuccessFactors postings are on-site, because no row says remote. Corona, NY is Corona, Queens (New York
  City). Haley Station is the Haley castings plant, which is not a munitions site. Magellan makes Black Brant rockets in Winnipeg,
  which is already in our data; none of the added cities is a rocket or test site as far as the postings show. One APAC row names
  only Karnataka. I wrote our dataset's name, Tumakuru, where the board says 'TUMKUR'.
- Magellan: ats_slug is the PCRecruiter uid stem ('magellanaerospacecorporation'). ats_name lists both systems.
- My bot-check regex flagged the en.wikipedia.org Llay page, a full HTTP 200 page with coordinates, as refused. This is the same
  false positive wave 39 noted. I narrowed the regex to short pages and challenge titles, cleared that one entry, and kept to
  3.2 s between Wikipedia requests. I made 8 Wikipedia requests in all and got no 429.

## Blocked or refused
- None this wave. No host answered with a 403, 429, 430, empty 202 or bot check. I contacted none of BRIEF.md's listed hosts.

## Not reached
- Cohort subsidiaries' own boards (Chess, EID, ELAC SONAR, EM Solutions, MASS, MCL, SEA): the URLs are known, from
  cohortplc.com/careers, but I did not fetch them.
- Israel Shipyards: the positions are on the Hebrew page https://www.israel-shipyards.com/he/קריירה/, which I did not fetch.
- Tata Advanced Systems: chroma.tcsapps.com loads its list by script, so I took no count.
- Magellan Europe page 2: one role, behind a script postback.
- Creotech's multi-city postings, and per-city counts for H&K and ELT (from wave 37).
- The rest of targets.tsv: the no-line firms and the no-count primes. Earlier notes cover their dead ends.
