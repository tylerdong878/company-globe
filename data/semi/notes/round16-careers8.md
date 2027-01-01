# Semi careers, wave 20 (careers_semi8), 2026-12-19 UTC

No web searches; every request through tools/t.py robots checks (myjobs.adp.com robots allowed). Deadline cut to 08:00, so one firm.
Scripts: work/a1.py-a4.py; extracts work/adp_jobs.json.

## careers.jsonl (1 line)
- Advantest 763 open roles, 87 early. The NA, India, SEA and EU (advantest-career.de) job pages all link one ADP board,
  myjobs.adp.com/advantestcareers. Its public JSON API (job-requisitions, needs the orgoid header that the board's own public
  career-site config publishes: 88B360DE6E1031D8) reports count 763, which we paged in full. Korea uses advantest.recruiter.co.kr
  (Next.js, not read); Taiwan's page asks for applications by email. Japan not seen on ADP except a few Tokyo/Fukuoka/Aichi rows.
- Top cities: Boeblingen 114, Shanghai 79, Taoyuan City 75, San Jose 68, Karachi 68, Zhubei City 56, Lake Forest 36, Islamabad 35, Singapore 31, South Plainfield 24, Munich 21, Penang 21

## For a human
- The ADP call sends an orgoid header copied from ADP's public site config, as the browser does; check you are happy with that.
- Early count (87) comes from matching words in job titles (intern, co-op, graduate, student, trainee, apprentice, Werkstudent, Praktikum, thesis), so it is approximate.
- Board offices not written to review.jsonl (no time to pin): cities with 2+ postings include Boeblingen, Shanghai, Taoyuan,
  San Jose, Karachi, Zhubei, Lake Forest, Islamabad, Singapore, South Plainfield, Munich, Penang, Chennai, Amerang, Chandler,
  Austin, Duisburg, Tokyo, Muntinlupa, Richardson, Petach Tikva, Taichung, Xian, Dresden, Berlin, Grenoble, San Diego, Bristol,
  Suzhou. Compare with our 13 Advantest offices next round (Karachi/Islamabad are likely the former Pakistani subsidiary, check).

## Not reached
- TSMC, Qualcomm, ASML, JCET and every other no-count/no-line firm in targets.tsv; Advantest Korea board.
