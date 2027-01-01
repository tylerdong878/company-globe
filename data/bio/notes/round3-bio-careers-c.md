# wave 55 bio_careers_c: notes

Checked 2026-12-29, 10:09-10:27 UTC. Every request went through `tools/t.py` (get / post_json / workday / wiki). No web
searches. No refusals this run (`refused_hosts.txt` was never written).

## Outputs
- `careers.jsonl`: 43 lines (AI careers format, `checked` 2026-12-29, `students_url` null). 14 have `jobs_total`
  (2 of them update existing lines: Novo Nordisk, Lupin), 10 have `jobs_by_city`, 4 have `jobs_early`. The other 29 are
  new careers-link-only lines (page loads with HTTP 200 on the firm's own site; no public count read).
- `review.jsonl`: 7 records, 39 offices added (city precision) and 1 office removed. `python ../check.py review.jsonl bio`: 0 issues.
- `rejected.tsv`: 67 firms (barred, robots, not reached, or existing line kept unchanged).

## Method (scripts in `scripts/`, copied from prior-tools with paths pointed at this folder)
1. `disc.py` (wave 54 bio_careers_b's): homepage -> careers link -> careers page -> one openings link; ATS markers.
2. `count.py`: Greenhouse, Workday (location facet), Oracle HCM, SuccessFactors label, Phenom.
3. Hand probes (`probe.py`, `batch2-5.py`, `novo*.py`, `teva.py`, `slugs.py`, `guardant.py`) for the big firms.
4. `assemble.py` builds careers.jsonl and rejected.tsv; `review.py` builds review.jsonl; `pins.py` read city-centre
   coordinates from English Wikipedia (3 s apart, no 429s).

## Counts and their sources (all read 2026-12-29)
- AbbVie 1,759: Attrax search page careers.abbvie.com/en/jobs, "1759 result(s)" (1758 a few minutes earlier). No city facet in the HTML.
- Novo Nordisk 644: the find-a-job page's own count source, /bin/nncorp/careercontent?content=jobCountDictionary (sum of
  jobCount by country and category, as the page's script does). Countries only, so no jobs_by_city.
- Teva 528: Eightfold on Teva's own .teva domain (careers.teva -> www.careers.teva/careers), API
  /api/apply/v2/jobs?domain=tevapharm.com. All 528 postings paged: global board (Ulm, Zagreb, Sofia, Haarlem, ...). 16 intern titles.
- Organon 103 (Phenom, jobs.organon.com), Lupin 62 (SuccessFactors "Results 1 to 25 of 62"), Bachem 91 (SuccessFactors, all
  rows read), Alfasigma 84 (SuccessFactors), LFB 125, Piramal Pharma 279, Alvotech 19 (Workday), Myriad Genetics 43 (Oracle HCM
  CX_2001), Schrödinger 34 (postings listed on its own careers page with office tags), Kardigan 20 and Kailera 27 (Greenhouse,
  linked from their sites, board names match).

## For a human to check
- **LFB Charlton removed (review.jsonl):** LFB's Workday location facet names the Charlton site "Rabbit Operations -
  Charlton", so our Charlton office is an animal operations site under the sensitive-site rule. Left out of jobs_by_city too.
- **Zoetis count held:** the linked Workday board (zoetis.wd5.myworkdayjobs.com/zoetis) shows 153 postings, every location in
  its facet is in the US: probably the US board only, so jobs_total is null.
- **Merz Group count held:** the linked softgarden board (Merz Pharma GmbH) has 23 postings, all in Germany.
- **Organon:** 29 postings carry the facet label "Molenstraat" (a street; Organon's Oss site is on Molenstraat) and were dropped
  from jobs_by_city; Oss was added as an office from its 2 postings labelled "Oss". Plymouth Meeting (6) and Florham Park (4)
  were not added as offices (could be field or hybrid roles): decide.
- **Teva offices:** our record had only Tel Aviv; 24 board cities (2+ on-site or hybrid single-location postings) were added to
  reach the 25-office cap. Weston and Davie (Florida) are close together; Blaubeuren is the board's "Blaubeuren-Weiler".
  Madrid (5), Debrecen (4), Kyiv (4) did not fit.
- **Piramal:** the facet label "Lexington" (30) was read as Lexington, Kentucky (it sits under the US country facet). Digwal
  (18, no Wikipedia coordinate) and Dhar (17, may be the Pithampur site) were not added. "Piathampur" is written Pithampur.
- **Myriad:** South San Francisco and San Diego were added from the Oracle location facet, which does not say on-site.
- **Precision for Medicine:** Greenhouse board "Precision Medicine Group" (127 postings, group-wide, not seen linked) held.
- **Low counts for big firms:** Lupin 62, Teva 528, Novo Nordisk 644 are what the firms' own boards show.

## Blocked / not used
- STADA and Kedrion: the SuccessFactors /services/recruiting jobs API is disallowed by robots.txt; their HTML has no count.
- Biocon and Vetter: SuccessFactors career10/career5 hosts robots-denied. IQVIA: jobs.iqvia.com robots-denied.
- Glenmark: job list loads through an AJAX call that needs an API key from the page script (not used).
- Guardant Health: jobs load through a WordPress AJAX call that needs a nonce from the page (not used); its script also
  names SmartRecruiters (barred).
- Sobi (SmartRecruiters, barred), OliX / ABL Bio / Voronoi (greetinghr hosts barred), Cambrex (no robots answer).
- Guessed boards that do not exist: Greenhouse schrodinger, guardanthealth; Workday sandoz/Sandoz_Careers (HTTP 422);
  name slugs for Denali, Encoded, Abcuro, AirNexis, Dren Bio, Verdiva, Aviceda, Frontage (no Greenhouse/Lever/Ashby board).

## Not reached
- Japanese firms (Eisai, Sumitomo Pharma, Tsumura, Towa, JEOL, Chugai): no careers link found by script on the English
  homepages; Otsuka's link goes to a sustainability page.
- Script-rendered job systems with no count: Sandoz, Werfen, Krka, Lundbeck, Fosun (zhiye.com), Innovent, Shionogi, Zydus,
  Aurobindo, Wockhardt, Orion, Almac, Denali, Encoded, Arcutis, and the other link-only lines.
- AbbVie jobs_by_city (the Attrax page shows 12 postings per page; 147 pages were not read).
