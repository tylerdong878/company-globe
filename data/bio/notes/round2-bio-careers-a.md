# bio_careers_a, wave 54: notes (2026-12-29)

## Method
- `discover.py`: for each of the 132 targets, load the homepage through `tools/t.py` (`get()`, redirects followed one hop at a time
  through `get()`), score careers links, load the careers page, follow one "search jobs" link if no job system showed, and
  record the job-system markers found (Greenhouse, Lever, Ashby, Workday, Oracle HCM, Phenom, SuccessFactors and others). The
  14 barred firms were skipped without a request. Output: `discover.jsonl`.
- `count.py` read the boards: Greenhouse / Lever / Ashby public APIs, Workday via `t.post_json` (every page read when total is
  500 or less, so `jobs_early` is counted from all titles), Phenom's `/search-results` embedded totals and city facet, and Oracle
  HCM's public requisitions API. `count2.py` read Radancy (Sanofi, Takeda) search-results JSON, SuccessFactors career-site
  "Results 1 – 25 of N" labels (Chiesi, Grünenthal, LEO Pharma), Pinpoint (Kriya), BambooHR (Celcuity), Teamtailor (BioArctic,
  ALK) and the firms' own job pages (BioMarin, Arrowhead, Rhythm's JazzHR page).
- `guess.py` tried name-based Greenhouse/Lever/Ashby slugs for firms with a careers page but no detected board. A guessed board
  was kept only where every posting's `company_name` is the firm's name (Summit, Axsome, Corcept, Dispatch Bio, Mirum, Alnylam);
  rejected guesses: `kodiak` (names "Kodiak", likely Kodiak Robotics), `protagonist` (a DC data-science organisation),
  `solstice` (software firm), `apollo` (0 postings, not the firm).
- `jobs_early` = titles matching intern / internship / co-op / graduate / new grad / trainee / apprentice / entry level /
  student / Werkstudent / Praktikum / placement and similar. It is null where titles weren't all read (Labcorp, Phenom, Radancy,
  SuccessFactors, own-page counts).
- No refusals this run (`refused_hosts.txt` was never written). No web searches used.

## Borderline calls for a human
- **Guessed Greenhouse boards** (not seen linked from the pages read, but 100% of postings name the firm): Summit Therapeutics
  (57), Axsome (117), Corcept (61), Dispatch Bio (8), Mirum (24), Alnylam (96). Alnylam's careers page loads its search by
  script, so it is probably the board behind it.
- **Workday `jobs_by_city`** comes from the location facet. Postings with several locations count once in each, and "Remote"
  was left out because Workday lists remote roles per state, so those facets overlap (PTC's remote facets add up to more than
  its 38 postings).
- **Labcorp**: Madison, WI (24 postings) was left out of `jobs_by_city` as a preclinical/toxicology site (Labcorp Early
  Development). Indianapolis (central laboratory) was kept. `jobs_early` is null because 1,597 postings were not paged.
- **Fortrea**: Madison, Daytona Beach, Dallas and Leeds are clinical research units (human trials), so they were kept.
- **Vaxcyte**: Visp (6 postings) is in `jobs_by_city` but was not added as an office. Vaxcyte staff there work at its
  manufacturing partner's site, which is a customer site.
- **Thermo Fisher**: the Phenom city facet has "Remote" 705 of 3,074; kept as a Remote key, and "Unspecified" was dropped.
- **Takeda**: Radancy API total 910. The page HTML said 912 a few minutes earlier, so the count moves.
- **GRAIL**: `careers_url` is the homepage's Careers link (jobs.lever.co/grailbio). That page was not loaded because
  jobs.lever.co's robots.txt bars us, so `careers_status` is null. The count comes from api.lever.co. **Moderna**: the
  homepage links only individual Workday postings, so `careers_url` is the board root (not loaded on its own;
  `careers_status` null).
- **Roivant**: board locations are not city names, so `jobs_by_city` is null.
- **Recipharm**: rejected. Its linked Personio board lists only roles at its German site (Wasserburg am Inn), so it is a
  partial board.
- **review.jsonl** offices (13, city precision, pins from ../known_pins.tsv or the city's English Wikipedia page):
  - ImmunityBio: El Segundo, Louisville CO, Dunkirk NY, Summit NJ.
  - Sartorius: Guxhagen, Incheon (Songdo), Bengaluru, Aubagne, Ann Arbor, Tokyo.
  - PTC: Bridgewater NJ. Sarepta: Bedford MA (2 single-location postings). Madrigal: Milan (2 postings).

  Not added:
  - Repligen and PCI are already at the 15-office cap.
  - Sartorius's Mohamdia (Tunisia, 9 postings) has no coordinates on its Wikipedia page.
  - Labcorp's onsite figures came only from the first 20 titles.
  - Axsome's cities are field-sales postings.

## Sources and reliability
- Public board APIs (Greenhouse, Lever via api.lever.co, Workday CXS, Oracle HCM REST, Pinpoint, BambooHR) are exact counts
  at read time.
- Phenom, Radancy and SuccessFactors totals are the site's own displayed totals and are reliable.
- The own-page counts (BioMarin "106 jobs at BioMarin matched your search", Arrowhead "54 Results", ALK "43 jobs", Rhythm
  "7 jobs") are text on the page.

## Not reached / left out (see rejected.tsv, 85 rows)
- Barred (14): Bayer, Lonza, BioNTech, BMS, CSL, Danaher, Exelixis, Natera, Novartis, Parabilis, Pfizer, Qiagen, Regeneron,
  Zealand.
- Robots or barred boards: IQVIA (jobs.iqvia.com robots), ABL Bio and Voronoi (greetinghr), Viking (paylocity), Belite
  (trinethire robots), Vetter (SuccessFactors robots), Xencor (dayforce), Eurofins (SmartRecruiters), Biosplice (LinkedIn only).
- Careers page found, but jobs load by script or sit in an unread system: AbbVie, Sandoz, WuXi AppTec, Guardant, Organon, Jazz,
  Telix, Enliven, Pharmaron, Glenmark, Syngene, Genmab, Alkermes (Taleo), Biocon and Bachem (SuccessFactors), Kedrion,
  Celltrion, GC Biopharma, Fagron, Kodiak (Jobvite iframe), and others.
- Most Japanese, Chinese, Korean and Indian targets (Shimadzu, Eisai, Shionogi, Otsuka, Sumitomo Pharma, Towa, Ono, Nippon
  Shinyaku, Hisamitsu, Kyowa Kirin, Innovent, Hansoh, CSPC, Tiantan, RemeGen, SK bioscience, LigaChem, Hanmi, Zydus,
  Aurobindo, Ipca, Wockhardt, Square): no English careers link or board, or /careers returned 404.
