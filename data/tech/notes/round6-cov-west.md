# Wave 12, tech coverage West (US, Canada, Europe, Israel)

Run 2026-12-17 11:08-11:25 UTC, cut short by a wrap-up order. Scripts in `work/` (cand.py, chk.py: candidate lists checked
against every known_*.tsv and rejected_before.tsv; s1.py/s3.py: Wikipedia and companiesmarketcap fetches via tools/t.py;
s2.py: Wikipedia unicorn list parse; build.py writes raw.jsonl). One background fetch (s3.py, harness task b9h3owwf5) was
launched once; it only reads pages and ends by itself.

## Output
- `raw.jsonl`: records for ServiceTitan, Copart, Tipalti, Netlify, Strava (HQ-only, except Tipalti + Vancouver). All
  coordinates are city centres from each city's English Wikipedia page (precision city). Employees null in all (infobox
  figures not checked against their citations: ServiceTitan 2,870 (2024), Copart 11,600 (2025), Tipalti 1,250 (2024),
  Netlify 244 (2023)).
- `rejected.tsv`: 22 rows.

## Sources and figures
- companiesmarketcap per-company pages (2026-12-17): ServiceTitan $10.08bn end-2025 (qualifies); Copart $38.04bn end-2025.
- en Wikipedia: ServiceTitan (founded 2007, founders Ara Mahdessian, Vahe Kuzoyan, HQ Glendale CA); Copart (founded 1982 in
  Vallejo, founder Willis J. Johnson, HQ Dallas); Tipalti (founded 2010, founders Chen Amit, Oren Zeev, HQ Foster City;
  $8.3bn valuation Dec 2021 cited to Business in Vancouver 2022-01-17 and TechCrunch; BIV is the source used); Netlify
  ("On November 17, 2021, Netlify secured $105 million in a series D ... at a $2 billion valuation"; founded 2014; HQ SF);
  Strava ("In May 2025 ... increasing its valuation to around $2.2 billion, including its debt", cited to WSJ 2025-05-22;
  HQ at 181 Fremont, San Francisco, cited to SFGate).

## Borderline calls for a human
- Copart filed as `consumer_internet` (online vehicle auctions, tag marketplace); Wikipedia's industry is "Automotive" and
  it runs 281 physical yards. Drop it if vehicle auctions are out of scope.
- Strava's valuation includes debt; founded 2009 is the app's release year. Founders (Mark Gainey, Michael Horvath per
  common knowledge) not set: the sentence read was truncated.
- Netlify founders (Mathias Biilmann, Christian Bach) not set: the infobox lists them only as key people.
- Tipalti's sources entry points to biv.com's home page plus the article title; the exact article URL was not captured.

## Not reached (leads)
- Squarespace: NOT in known_tech (my matcher falsely matched it to Block's alias "Square"). Private since Permira's
  $6.9bn take-private (2024); $10bn round in March 2021. Strong candidate.
- Genesys (Menlo Park; Wikipedia "6000+ (2023)", owners H&F/Permira): valuation sentence not yet read (s3.json may hold it).
- Unicorn-list rows (US/Canada/Europe/Israel, $2bn+, 2021+) whose rows carry no citation, so each needs the firm's own
  announcement: Branch Metrics $4bn (Feb 2022), Articulate $3.75bn (Jul 2021), SpotOn $3.15bn, TradingView $3bn (UK),
  DriveWealth $2.85bn, Nextiva $2.7bn, Tradeshift $2.7bn, DriveNets $2.5bn+ (Israel), HoneyBook $2.4bn, BitSight $2.4bn,
  Exabeam $2.4bn, Algolia $2.25bn, Acorns $2.2bn, Blackwall $2.2bn (Estonia, Oct 2026), Mural $2bn, Clubhouse $4bn.
- Left to the AI dataset (not checked further): VAST Data ($30bn, Mar 2026, "Artificial Intelligence"), Cursor, DataRobot,
  Dataiku, 6sense, Eightfold, Hive. Motive (KeepTruckin) and Quince not checked.
- Office lists for all five records.

## Second pass (11:30-11:33 UTC)
- **Copart removed** from raw.jsonl (coordinator: not a tech company); now in rejected.tsv.
- **Squarespace added**. It is private: Permira took it private in a $6.9bn deal (Associated Press, 2024-05-13, cited on its
  Wikipedia page; completed October 2024). This counts as a share sale, as the Software AG precedent did. The $10bn March 2021
  round is cited only to TechCrunch (barred), so it is not used. HQ is 225 Varick Street, New York (Wikipedia infobox). The US
  Census geocoder matched "225 VARICK ST, NEW YORK, NY, 10014" (precision address). Dublin (4 postings) and Aveiro, Portugal
  (3) come from Greenhouse board `squarespace` (24 jobs, 17 in New York City). The board was matched by name; I didn't confirm a
  link from squarespace.com. Employees 1,749 (2023) is cited to a 10-K, so `employees` is null. Founded is null (the infobox
  gives only a January 2004 launch).
- **ServiceTitan offices**: Bengaluru (17 postings, "Bangalore (EcoWorld)"), Yerevan (8; Wikipedia also cites "ServiceTitan
  Announces Office in Armenia") and Toronto (5), from Ashby board `servicetitan` (78 jobs, 5 in Glendale, 36 US remote).
- **Strava offices**: New York (4+1) and London (4+1) from Ashby board `strava` (27 jobs, 17 "Strava SF"). Denver and Berlin
  had 1 posting each, so they are not added.
- Netlify's Greenhouse board has only 4 remote jobs, so no offices were added. No board was found for Tipalti.
- **Genesys**: left out. Its own page gives the HQ (1302 El Camino Real, Suite 300, Menlo Park CA 94025), but the only headcount
  is Wikipedia's uncited "6000+ (2023)" and no valuation since 2021 was found. A human could accept the floor.
- **Uncited unicorn-list firms**: none is confirmed from the firm's own announcement.
  - Branch ($4bn) and DriveNets ($8.5bn, June 2026) are cited only to barred sites (Reuters, Calcalist).
  - BitSight and Nextiva pages give no qualifying figure.
  - Algolia ($2.25bn July 2021) and Exabeam ($2.4bn June 2021) have the valuation as Wikipedia sentences, but their own
    newsrooms showed nothing.
  - HoneyBook's own about page shows only a TechCrunch headline.
  - Wikipedia had no page under the titles tried for SpotOn, DriveWealth and TradingView. Articulate's page was not read.
  - Not tried: Acorns, Mural, Blackwall, Clubhouse.
  - Algolia (SF HQ; Paris 8, London 6, New York 3 on Greenhouse `algolia`) and Exabeam (Broomfield HQ) are ready to add once a
    valuation source is accepted.
- Employees are still null in all records.
