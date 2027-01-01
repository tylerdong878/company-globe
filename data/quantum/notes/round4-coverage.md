# Quantum coverage, wave 10 (quantum_cov4): notes

## Process
- Four background jobs, each launched once and each exited on its own (DONE in its log): s1.py (PID 1126: TQI WordPress REST searches,
  SiliconANGLE REST search, en/de Wikipedia pages, firm sites with about/contact/imprint/careers pages), s2.py (PID 1398: targeted TQI
  searches with orderby=relevance, started only after s1 finished so TQI's 10 s crawl delay was kept), s3.py (PID 1717: Census geocoder,
  Wikipedia city pins, own-site headcount scan of held firms lacking employees), s4.py (PID 2025: Wikipedia infobox headcounts and UK
  Companies House accounts). No web searches used. Scripts are in scripts/.
- All fetches went through tools/t.py (robots.txt checked first per host). The Companies House PDFs were downloaded with curl after a
  robots check of the document host and of the S3 redirect host, parsed with pdftotext and deleted.

## Results
- raw.jsonl: 1 record (check_raw: 0 issues): Equal1.
- rejected.tsv: 15 lines (11 re-checked TASK.md leads, 4 barred names not checked).
- review.jsonl: not written. No held firm lacking a headcount got a usable figure (see below).

## Sources and reliability
- The Quantum Insider WordPress REST (robots allow; 10 s delay): reliable for press-release facts. Plain search sorts by date, so the
  first pass mostly returned recent posts; orderby=relevance in the second pass found the funding posts (Equal1 $60M, 2026-01-15;
  Terra Quantum $60M Series A, 2022-01-20; Atlantic Quantum joining Google Quantum AI, 2025-10-03).
- SiliconANGLE REST search returned nothing for these names.
- Firm sites (all loaded): equal1.com (company/contact pages list five sites with street addresses plus a Japan contact with no city),
  aqt.eu, orcacomputing.com, terraquantum.swiss, kipu-quantum.com (JSON-LD address), montanainstruments.com, aosense.com,
  evolutionq.com, isara.com.
- Wikipedia: no en/de article for Terra Quantum, Equal1, AQT, Kipu, Montana Instruments, AOSense, ISARA, evolutionQ or Atlantic Quantum.
- Coordinates: Equal1 Fremont from the US Census geocoder (exact match "101 HAMMOND AVE, FREMONT, CA, 94539", precision address);
  Dublin, Delft, Sherbrooke and Timișoara are city centres from English Wikipedia (street addresses kept in `address`).

## Borderline calls for a human
- Equal1: qualifies on the $60M round led by ISIF (TQI 2026-01-15, criterion 3). funding_usd_bn null because no source states a total
  (TQI 2021-10-05 said initial capital passed €10M; the EIC STEP up-to-€30M equity, TQI 2026-11-27, is only at due diligence).
  Founders = ["Dirk Leipold", "and others"]: its company page titles him "President/Co-Founder" without naming the other co-founders.
  Category photonic_spin (silicon spin qubits). Products: RacQ only (the current product on its site); the January 2026 release
  called the server "Bell-1", which may be the earlier name. Founding year not found on its pages or in TQI posts read.
  TQI 2026-12-03 (CFO appointment) mentions a public listing in the context of the CFO's past; no Equal1 listing was found.
- Terra Quantum: its homepage says "$100M accumulated funding", but the only round found is the 2022 $60M Series A; rejected for no
  round since 2023. A human could re-check if a 2023+ round exists.
- ORCA Computing: own about page says 45 people (below 50); $15M Series A; still rejected.
- AQT: no equity round or headcount in any source read; its money is grants and consortium shares. Still rejected.

## Headcount review (held firms lacking employees): dead ends
- Own-site scan (home plus up to five about/company/team/careers pages for 48 held firms) found no headcount statement about the firms
  themselves (many sites render with JavaScript).
- English Wikipedia infoboxes: Rigetti "140 (2025)" and Oxford Quantum Circuits "About 120 (2024)" carry no citation in the row;
  Zurich Instruments "168" has no date; 1QBit "100 (2019)" is too old. None used.
- UK Companies House: latest accounts for Oxford Quantum Circuits (group, to 30 June 2025), Quantum Motion Technologies (to
  31 Dec 2025) and Arqit Limited (to 30 Sep 2025) are image-only PDFs (pdftotext returns no text; no OCR available); Universal Quantum
  showed no accounts PDF. A human with a PDF viewer could read the average headcount note from those filings
  (company numbers 10803852, 10867089, 10544841).

- Equal1 Ashby board (api.ashbyhq.com, linked from equal1.com/company; read 2026-12-16): 13 postings, locations Dublin 8 (+1 secondary),
  Delft 3 secondary, Sherbrooke 1 (+3 secondary), Timișoara 2 (+1), California 2: consistent with the five sites on its company page.

## Not reached
- Zhongke Qingneng and YOFC's quantum unit: still only TQI's paid-platform estimates; no Chinese-language sources tried.
