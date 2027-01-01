# Semi careers, wave 10 (semi_careers3), 2026-12-16 UTC

No web searches. Every request went through `tools/t.py` (robots.txt for ClaudeBot, anthropic-ai, Claude-Web and `*` checked
first, Crawl-delay, 1.1 s per host). Pages parsed in memory; `work/` keeps compact JSON extracts only.
Scripts: `tools/scan1.py` (ATS-link scan of 30 big `no count` careers pages), `scan2/3/5/6/7.py` (public job APIs), `tata.py`,
`nova*.py`, `wk.py` (Wikipedia city centres), `build.py`; `tools/scan4.py` (background ATS-link scan of the remaining
non-CJK `no count` careers pages, PID in `work/pid_scan4.txt`).

Round 3's `no count` explorer only recorded an ATS name; a broader link regex (ADP, Personio, softgarden, Comeet, Workable,
Recruitee, Talentsoft, iCIMS careers-home and more) turned up boards it missed.

## Counts found (careers.jsonl, `checked: "2026-12-16"`, each line repeats the firm's existing fields)

- **Tata Electronics 102** (SuccessFactors career site careers.tataelectronics.com, linked from tataelectronics.com/work-with-us;
  'Showing 1 to 25 of 102 Jobs', all 102 read with locations). Jagiroad 35, Dholera 27, Vemagal 19, Kolar 9, Ahmedabad 4,
  Narasapura 3, Bengaluru 3, Kelamangalam 2. No early-career titles.
- **Nova 115** (Comeet company A5.007, embedded on novami.com/careers; public page comeet.com/jobs/nova/A5.007; every posting's
  company name is 'Nova Ltd.'; 110 on-site, 5 hybrid). Rehovot 46, Fremont 21, Bad Urach 9, Hsinchu 8, Mannheim 6 ...
- **PDF Solutions 19** (careers.pdf.com, the iCIMS careers-home site linked from pdf.com/company/careers; public `/api/jobs`,
  totalCount 19, all read). Labels tidied: Shibuya-ku -> Tokyo, Yangpu -> Shanghai, 'PDF Ireland Dublin' -> Dublin, 'PDF Remote' -> Remote.
- **Lynred 48** (Talentsoft board: 'Nombre de résultats : 48 offre(s)'); cities and early roles not read (null).
- **Everspin Technologies 4** (ADP Workforce Now career center linked from everspin.com/careers; public job-requisitions feed,
  meta.totalNumber 4; all in Chandler).
- **Paragraf 3** (Workable account 577361 embedded on paragraf.com/pages/careers; feed names the account 'Paragraf';
  Somersham 2, Huntingdon 1; 1 internship).

## review.jsonl (check.py: 0 issues)

- Tata Electronics + Ahmedabad (4 postings) and Kelamangalam, Tamil Nadu (2), city-centre pins from English Wikipedia.
- Nova + Mannheim (6 on-site postings at Dudenstraße 27-35, 68167 Mannheim), city-centre pin, street address kept.

## Borderline calls for a human

- **Tata Electronics:** Vemagal (19) and Narasapura (3) not added: neither has an English Wikipedia page with coordinates
  (Narasapura redirects to Narasapuram, another place), and Kolar (9) is a district-level label that may overlap them.
- **Nova:** Austin's 4 postings sit at 3501 Ed Bluestein Blvd (a customer fab address, so not added); Chitose, Leixlip (R148)
  and Tainan (2 each) are field-service roles at customer sites with no Nova address; not added.
- **PDF Solutions:** Phoenix 2, Boise 2, Tokyo 2 not added: the API's workplace type wasn't read, and the Phoenix/Boise roles are
  field/applications roles that may sit at customer sites.
- **Siltronic:** softgarden page states 28 openings for Siltronic AG, but its US UltiPro board is barred by robots.txt, so no
  group total. **Rohm** and **TSMC** link Personio boards of subsidiaries (ROHM Europe; ESMC Dresden): not used as group counts.

## Blocked or not reached

- Robots bans: jobs.infineon.com API (Eightfold), careers.qualcomm.com API (Eightfold), recruiting(2).ultipro.com search
  (UCT, Siltronic US), api.smartrecruiters.com (Silvaco). Cloudflare 403: careers.synaptics.com.
- Script-rendered: Sandisk (Avature), SkyWater and UTAC (Dayforce), SiMa.ai (Jobvite redirects to an iframe on sima.ai),
  Advantest (ADP Recruiting myjobs.adp.com), Sensirion (jobs.sensirion.com list 404).
- No board link in the static HTML: Qualcomm, Amkor, ASML, ASMPT, Carl Zeiss SMT, Edwards Vacuum, Ichor, Photronics, AOS,
  BESI, Ampleon, Silicon Motion, Innoscience, Kioxia, Magnachip, KESM. No Workday tenants were guessed (round 5: guessing
  site names gave 422s).
- Chinese, Japanese, Korean and Taiwanese careers pages were not rescanned (they list jobs inline or on zhiye/hotjob/mokahr).

## Wrap-up (told to stop at 04:13 UTC)

- `scan4.py` (background, PID in `work/pid_scan4.txt`) was stopped by that PID after 102 of its 186 pages; the rest of
  the non-CJK `no count` careers pages were not rescanned. Its hits: Lynred, Paragraf (counted), TSMC (ESMC Personio,
  subsidiary only), Synaptics (403) and Smart Photonics (Recruitee widget; the guessed `smartphotonics.recruitee.com` API
  answered 404, no count).
- **Fix for a human:** Smart Photonics' existing `students_url` in careers_current.jsonl is a www.google.com/maps link (a barred
  host and not a students page); it should be cleared. Not touched here because no new line was written for that firm.
- `tools/scan8.py` (static link check of Amkor, Ichor, Photronics, AOS, ASMPT, BESI pages) finished at wrap-up; its
  output was not used.
