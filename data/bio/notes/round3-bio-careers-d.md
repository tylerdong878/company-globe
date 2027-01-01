# wave 55 bio_careers_d: notes

Checked 2026-12-29, 10:10-10:30 UTC. Every request went through `tools/t.py` (get / post_json / workday). No web searches.

## Outputs
- `careers.jsonl`: 38 lines (AI careers format, `checked` 2026-12-29, `students_url` null). 16 have `jobs_total`, 11 `jobs_by_city`,
  4 `jobs_early`. Four update existing "no count" lines (Virbac, Curia, Servier, Recordati: all other existing fields repeated);
  the other 34 are firms that had no line (22 of them careers URL only).
- `review.jsonl`: 4 records, 8 offices from job-board cities (2+ postings, not among our offices). City precision; pins from
  `../known_pins.tsv` or the city's English Wikipedia page (Tornesch, Didcot). `python ../check.py review.jsonl bio`: 0 issues.
- `rejected.tsv`: 72 rows: 24 barred firms (no request), 19 existing lines left unchanged (reason given), 29 others.

## Method (scripts/ in this folder)
1. `disc.py` (copied from wave 54 bio_careers_b, paths pointed here) + `disc_rev.py` (same code, other order, to finish in time):
   homepage -> careers link or /careers path -> careers page -> one "open roles" link; job-system markers recorded. The first
   runner stalled after 15 firms (threads waiting on hosts with 10-30 s crawl delays); it was stopped by PID and two more
   runners finished the list, so `disc.jsonl` has some duplicate firm lines (last wins).
2. `count.py` (copied from wave 54): Workday cxs POST via t.post_json (location facet), Phenom, Oracle HCM REST.
3. `peek.py`, `deep1.py`, `radancy.py` and inline reads for own pages: SuccessFactors labels (Servier, Recordati, Idorsia),
   onlyfy (ITM), BambooHR list (Acino), Oracle CX sites (Novotech, Curia), Workday boards found on sub-pages (Virbac, Medac).
4. `make_manual.py` (hand-read figures) + `assemble.py` (builds careers.jsonl / rejected.tsv), `make_review.py`.

`jobs_early` only where every title or a facet was read: Lakefront 2 (two intern postings), Acino 0, Idorsia 0, Virbac 15
(Workday workerSubType "Internal (Fixed Term) (Trainee)"). Workday/Oracle/Phenom/SuccessFactors otherwise null.

## Refusals / stayed away
- darwinbox.in answered 403 (Sai Life's board) and is in refused_hosts.txt.
- No robots answer (status 0, stayed away): www.pahc.com (Phibro), jobs.arsenalbio.com, uscareers-/international-medpace.icims.com.
- Robots-disallowed: career.cordenpharma.com /en/jobs, careers.iconplc.com /search-jobs/results, app.workspacerecruit.com
  (Camurus' portal script).
- Barred list (no request): AstraZeneca, Novartis, Boehringer Ingelheim, BMS, Incyte, Ascendis, Telix, Syneos, Veracyte, Abivax,
  Natera, 10x Genomics, Agilent, Allist, Belite, bioMérieux, Bruker, Danaher, Enliven, Haleon, Mettler Toledo, Parabilis, Revvity,
  Waters. SmartRecruiters (barred) sits behind Eurofins and Vetoquinol: careers URL only. Viking's board is on paylocity (barred).

## For a human to check
- **QuidelOrtho 14**: the board linked from quidelortho.com ("View positions" -> orthoclinical.wd1 /Search) has 14 postings, all
  US. Low for ~7,100 staff, but it is the firm-linked board; counted.
- **Viatris 278**, **ITM 3**, **Idorsia 8**, **Medac 48**: firm-linked boards, but low for the firms' size. Counted.
- **Curia 101**: careers.curiaglobal.com loads Oracle HCM by script; the site number (CX_1, the default) was not seen in a link.
  CX_1 and CX_2 return the same 101 requisitions, all Curia US sites. Counted.
- **Novotech 144** = CX_1 86 + CX_4 58 (China), both linked from its current-opportunities page; assumed distinct sites.
  Labels are mostly countries, so no jobs_by_city.
- **Lakefront Biotherapeutics**: known_bio has HQ Mechelen, Belgium, but lakefrontbio.com/join-us lists roles in San Francisco and
  Chicago only. Check the HQ. No offices added.
- **Worldwide Clinical Trials**: "Virtual <country>" Workday labels were counted as Remote (157); Trivandrum 26 and Kochi 18 are in
  jobs_by_city; the firm is at the 15-office cap so no offices were added.
- **Virbac offices** (animal health): Guadalajara, Bridgeton MO, Sao Paulo and Bogota added from its Workday board. Site types were
  not checked: confirm none is an animal-research site. Not added: Nice 8 (may be the Carros site's label), Trang Bom 5 and
  Vauvert 4 (no pin looked up), Westlake TX 4 (no pin in known_pins), smaller cities.
- **Acino**: Cairo (26 postings) and Abu Dhabi (2) added; BambooHR "Egypt" 11 is a country label (not counted as a city).
- **Elanco**: 353 on its linked Workday board; already at the 15-office cap, so Elwood KS (41), Fort Dodge IA (10), Cuxhaven (13)
  were not added.
- **Exact Sciences**: careers page links to Abbott's jobs site, own Workday board shows 0. Line left as is; check whether the firm
  has been absorbed by Abbott.

## Not reached / no count
Japanese, Chinese and Korean targets (Shimadzu, Ono, Kobayashi, Nippon Shinyaku, Sawai, Hisamitsu, CSPC, Hebei Changshan, Natco,
MSN, Divi's): no careers link on the English homepage and no /careers path. URL-only lines (no board or count found): WuXi AppTec,
Ipca, Hansoh, Syngene (careers.syngeneintl.com is a script shell), Kyowa Kirin (regional boards only), Sai Life, RemeGen,
Ultragenyx (own "talent hub" pages), Olon (five own listings, look like standing roles), Pharmaron (separate US and UK boards:
partial), Camurus, SK bioscience, Celltrion (recruiter.co.kr, script), LigaChem, Protagonist, Square, Apotex, DiaSorin
(30 s crawl delay; job page not read), Kodiak (Jobvite "kodiak-science" redirects back), Veradermics, Eurofins, Vetoquinol.
Not re-tried from wave 54's leads for lack of time: Astellas, Daiichi Sankyo (SuccessFactors renders by script), Bausch
Health (same), STADA/Tecan/Biocon/Bachem/ADMA (not in this agent's targets).
