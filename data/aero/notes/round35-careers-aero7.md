# careers_aero7, wave 35 (2026-12-21)

Started 05:48 UTC; paused at the usage limit around 05:54 and resumed 09:21 (deadline moved to 09:55). All fetches through
tools/t.py (robots.txt checked per host). Scripts in work/ (scan.py is wave 30's scan adapted; b1, b2, p2-p24, write1-6).
No web searches. Raw pages were parsed in memory; nothing but robots files and the scripts' JSONL extracts is on disk.

## careers.jsonl (27 lines)
New lines for firms with no line (ATS boards found from the firm's own site unless noted):
- Observable Space 28 (Ashby; Los Angeles 26, Detroit 2, Adrian 1, Deerfield 1; 1 new-grad title).
- Rivet Industries 39 (Ashby; San Jose 22, Washington 11, Bellevue 4, Los Angeles 2; 3 early titles).
- REGENT 85 (Ashby; North Kingstown 82, Washington 3; 23 intern/co-op titles).
- Tiberius Aerospace 31 (Lever; board labels Orange County 17, Tucson 11, Newport Beach 2, Remote 1).
- Argotec 38 (Workday argotecgroup/ArgotecCareers; San Mauro Torinese 24, Melbourne FL 11, La Mirada 4; all Permanent).
- TYTAN Technologies 47 (Recruitee; Munich 42, Berlin 5; 2 internships).
- Dcubed 3 (Personio XML: 4 entries minus a General Application; Germering 2, Louisville 1).
- ReOrbit 20 (Teamtailor; all hybrid; Helsinki 18, Bengaluru 13, 11 naming both).
- Sensofusion 11 (Teamtailor; 13 listings minus 2 open applications).
- Foundry Robotics 30 (Ashby slug foundry-robotics, not linked from the script-only homepage, but all 30 descriptions name Foundry Robotics; Emeryville 29, 1 remote).
- Hydrosat 10 (own careers page filter; Luxembourg 4, Carlsbad 3, Athens 2, Wageningen 1, Remote 4).
- XTEND 19 (own page; Tampa 11, Tel Aviv 7, Swindon 1).
- Sentrycs 20 (own page with Comeet positions; Tel Aviv 11, Huntsville 3, plus region labels Central Europe 2, Insignito 2, APAC 1, United States 1).
- Atlas Aerospace 0 ("No open positions right now").
- SatVu 0 (Workable feed holds only a "Talented Individuals (Hybrid)" talent-pool entry).
- GomSpace 22 (its Open Positions page, roles on gomspace.hr-on.com; Aalborg 13, Esch-sur-Alzette 5, Toulouse 1; 5 without a place; 1 student worker). Earlier waves rejected it because the scan picked a news link.
- Companhia Brasileira de Cartuchos 34 (two Gupy boards linked from 'Trabalhe Conosco'; 41 entries minus 7 'Banco de Talentos' pools; all Ribeirão Pires; 1 estágio).
- Link only, count null: Advanced Navigation, Optics11, Nilesat, Kela Technologies (Comeet board renders by script), Volant Aerotech, GMV (/en/talent, linked as 'Talent'/'Join us'; earlier scans missed it).
Count added to firms with a line (existing fields repeated):
- Wisk Aero 0 (Workday cxs API: HTTP 200, total 0, no facets).
- APT Satellite 5 and DCX Systems 6 (roles listed on their own careers pages; no city per role).
- General Atomics 973: each BrassRing search page carries a hidden searchResults JSON with TotalCount (US site 5313: 947; international site 5757: 26; both linked from ga.com). No location facets in it, so no cities.

## review.jsonl (3 records, 3 offices; check.py: 0 issues)
- TYTAN Technologies: Berlin (5 on-site Recruitee postings).
- ReOrbit: Bengaluru (13 hybrid postings name it, 2 Bengaluru-only).
- Sentrycs: Huntsville, AL (3 roles under that region label, one hourly operations role).
City-centre pins from known_pins.tsv (Huntsville had two rows; used 34.7304, -86.5861).

## Human checks
- General Atomics 973 is BrassRing's TotalCount from the page JSON (the figure its 'Search from over [#jobcount#] opportunities' line uses); it covers GA and affiliated companies, not only GA-ASI.
- GomSpace: our Luxembourg office row says Luxembourg (city) while 5 postings say Esch-sur-Alzette; no office change made.
- DJI: its English careers site's own count endpoint (we.dji.com/hire_front/api/common/position/getPositionNumber, called by the page script) answered 1 location and 1 position ('Remote Others'); that looks like the English site only, so no count written.
- Wisk Aero 0: the Workday API answered 200 with total 0; a misnamed site usually errors, so 0 looks real, but worth a look.
- Sensofusion jobs_by_city: the board labels "Sensofusion Headquarters" (shown as Vantaa, our HQ city), "Sensofusion Canada" and "Sensofusion UK" (no UK city, so no UK office added).
- Sentrycs jobs_by_city keeps the page's region labels (Central Europe, Insignito, APAC, United States), which are not cities.
- Tiberius "Orange County" is the board's label (our offices: Newport Beach, Tucson).
- ReOrbit Bengaluru office rests on hybrid (not remote) postings.
- Hydrosat Athens (2 postings, "Athens (or alternate location)") not added as an office.
- Rivet's regex hit "Deployment Strategist, International" was dropped from jobs_early by hand (3 kept).

## Dead ends (see rejected.tsv)
- Script-only or tokened boards: Figeac Aéro (Cornerstone), DJI, Aselsan, HAL, JOUAV, KAI (recruiter.co.kr), Ukroboronprom, Kela's Comeet, Advanced Navigation, Optics11.
- Notice-style government pages (no open-role count): Cochin Shipyard, Bharat Dynamics, Munitions India.
- Aeronautics Defense Systems homepage 403; magniX homepage 202 with no content (not retried).
- Greenhouse slug "foundry" is a different company (left out).
- Roketsan paging is by script (query parameters return page 1); GKN Aerospace (Melrose) site 403; Intuitive Machines 302 loop; Liebherr's vacancy pages filter by hashed ids per country (not attempted further).
- CAS Space's zhiye.com board (retried at 09:31) renders by script too.

## Format notes
- `ats` uses only values already in careers_current.jsonl; Teamtailor, Comeet, hr-on, Gupy and own-site lists are `ats: "other"` with the system in `ats_name`.
- Finished 09:32 UTC; check.py on review.jsonl: 3 records, 3 offices, 0 issues. rejected.tsv: 45 rows plus header.

## Not reached
- Liebherr-Aerospace by division filter, LandSpace (Feishu), Chang Guang, the Chinese state groups (AVIC, Norinco, CSSC, CASIC, CSGC, CETC), Pivdenmash, the Japanese group recruit sites (MHI, IHI, NEC, Subaru, Kawasaki), and the earlier waves' "no careers link recognised" firms other than GMV, GomSpace and CBC (BEL, AIDC, HAI, Zastava, Space Pioneer, InSpace, Spacety).
