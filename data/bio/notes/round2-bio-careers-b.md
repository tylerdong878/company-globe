# wave 54 bio_careers_b: notes

Checked 2026-12-29, 09:25-09:50 UTC. Every request went through `tools/t.py` (get / post_json / wiki). No web searches.

## Outputs
- `careers.jsonl`: 97 lines (AI careers format, `checked` 2026-12-29, `students_url` null throughout). 50 have `jobs_total`,
  38 `jobs_by_city`, 21 `jobs_early`.
- `review.jsonl`: 12 records, 32 offices added from job-board cities (2 or more postings) that are not among our offices.
  All city precision, pins from `../known_pins.tsv` or the city's English Wikipedia page. `python ../check.py review.jsonl bio`: 0 issues.
- `rejected.tsv`: 35 firms.

## Method (scripts in this folder)
1. `disc.py`: homepage -> careers link (or /careers paths) -> careers page -> one "open roles" link; scans each page for
   job-system markers. Redirects followed one hop at a time through t.get.
2. `count.py`: Greenhouse, Lever and Ashby public APIs (api.ashbyhq.com only), Workday via the cxs jobs POST (location
   facet), Phenom `eagerLoadRefineSearch` (totalHits and city facet), SuccessFactors pagination label.
3. `probe.py`: for firms with no board found, name-derived Greenhouse/Lever/Ashby slugs. `extra.py` kept a probed board
   only if the firm's page code calls it (AbCellera, Amylyx, Spyre) or 90%+ of postings name the firm (Acadia, Beam,
   Erasca, Relay, Scholar Rock, Kymera: all 100%). Cellarity's probed board is empty and unlinked: not used.
4. `fix.py`, `deep.py`: Phenom sites under /global/en, Oracle HCM (Quest), JazzHR, Menarini's Workday, ADP (Harmony),
   Paylocity listing (Cardurion), HRMOS (Taisho), ICON's page text.
5. `assemble.py` + `overrides.json`: builds the lines. City labels are normalised (Workday "USA - New Jersey - Rahway"
   -> Rahway); remote/home-office labels -> "Remote"; field, territory, state and country labels are dropped; a board
   whose labels are mostly countries gets no jobs_by_city.

`jobs_early` = titles matching intern / co-op / graduate / trainee / apprentice / student / postdoc. Only boards where
every title was read (Greenhouse, Lever, Ashby, JazzHR, ADP, Paylocity) have it; Workday, Phenom, SuccessFactors and
Oracle stay null (Workday's full-text search for "intern" also hits job descriptions and was not used).

## Refusals this run (in refused_hosts.txt, not contacted again)
almirall.com (bot check), bruker.com (bot check), syneoshealth.com (403), biomerieux.com (403), allist.com.cn (403).
No robots answer (stayed away): careers.cambrex.com, jobs.arsenalbio.com. Robots-denied: career8.successfactors.com
(Lupin's search), careers-celldex.icims.com, olixpharma.career.greetinghr.com (on the barred list).
Barred (BRIEF wave 54 list, not contacted): AstraZeneca, Boehringer Ingelheim, Veracyte, 10x Genomics, Agilent,
Bio-Rad, Charles River, Eli Lilly, Haleon, Johnson & Johnson, Mettler Toledo, Revvity, Vertex, Waters, Parexel.
SmartRecruiters (barred) is behind Dr. Reddy's, Santen and Sobi; Workable (apply.workable.com barred) behind Ascendis:
those lines have the careers URL only.

## For a human to check
- **Exact Sciences:** its careers page links to Abbott's jobs site, and its own Workday board shows 0 postings. Count
  left null. Abbott may have completed the acquisition, so check whether the firm still belongs in the dataset.
- **Legend Biotech:** the linked Greenhouse board is "Legend Biotech US" (94 postings, all US). It looks partial
  (the firm also has Ghent and Nanjing sites), so the count is held (null).
- **Possibly partial boards, counted:** Gedeon Richter 89 (careers.gedeonrichter.com, Hungarian label), Intas 37
  (intasaccordcareers.com/intas/ subsite), Tecan 27 (careers.tecan.com), Hikma 128 (talents.hikma.com/us/en, but it
  lists Portugal, Jordan, Morocco and others). Low counts for firms this size.
- **Not counted:** Astellas' careers.astellas.com shows "Results 1 – 25 of 51", which looks too low for ~14,500 staff
  (maybe one region). Daiichi Sankyo's US Phenom site (careers.daiichisankyo.us) is a subsidiary board (partial), and
  its global SuccessFactors site gave no total.
- **ICON plc 900:** from the page text "900 results" on careers.iconplc.com/search-jobs (Radancy). That may be a
  display cap.
- **Taisho 12:** distinct postings on its HRMOS board (hrmos.co/pages/taisho/jobs), linked from taisho.co.jp/en as
  "recruit". Probably mid-career hiring only.
- **Tenvie Therapeutics 0:** tenvie.com/careers links a JazzHR board named "nicotherapeutics" that lists no postings.
- **Insmed:** most Workday location labels are site names ("NJ Corporate Headquarters", "Research Development Lab -
  ...") and were dropped, so its jobs_by_city holds only small field cities.
- **Offices not added (decide):** Merck & Co. Boxmeer (38 postings; MSD Animal Health R&D and production, may include
  animal research, so it is held under the sensitive-site rule); Genentech Holly Springs (27; a new plant that may not
  be open yet); Replimune Milton Park (24; a business park near Abingdon, not a city); Hikma "Bedford" (12; probably
  Bedford, Ohio, not checked); Bavarian Nordic Thörishaus (8; Wikipedia 404) and Zentiva Ankleshwar (22; no Wikipedia
  coordinate); AGC Biologics Bothell (7; may be the same site as our Seattle office); UCB Anderlecht (our Brussels HQ).
- **Bavarian Nordic Kvistgaard** was added (city pin, a commercial vaccine plant). Confirm it is not a sensitive site.
- **Coordinates:** known_pins' Raleigh pin (35.8542, -78.7619) is not the city centre; it was used as given.

## Not reached / no count
47 lines have a careers URL but no count: their own job systems (Novo Nordisk, Krka, Fosun, Lundbeck's AEM JSON
returned nothing parseable), SuccessFactors sites with custom themes (STADA, Bausch Health, ADMA, Servier, Recordati),
iCIMS (Medpace, Celldex), Oracle without a site number (Curia), ADP without a full cid (Arcutis, CG Oncology),
TalentLyft (Jamjoom), or no system visible in the page (Incyte, Denali, TG Therapeutics, Zai Lab, Encoded, Orion,
Virbac, Sysmex, Aspen, Laurus, Mankind, Torrent, Ajanta, Sino Biopharm, Porton, Avantor, CordenPharma, Almac, Samsung
Biologics, Samsung Bioepis, HUTCHMED (links LinkedIn only)).
Rejected for no careers link on the homepage (script-rendered or none): Divi's, Tsumura, Kobayashi, Sawai, Sichuan
Biokin, Abivax, SK Biopharmaceuticals, Zhifei (homepage gave no answer on a second visit), Cellarity, Airfield Bio,
Crystalys. Allist refused us (403).
