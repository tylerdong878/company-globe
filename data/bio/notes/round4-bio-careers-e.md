# wave 56 bio_careers_e: notes

Checked 2026-12-29 from 23:15 UTC. The system clock then read 01:31 UTC on 30 December, which is past the 00:05 deadline, so the
run stopped early and wrote what it had. Every request went through `tools/t.py` (get / post_json, Workday cxs, Oracle REST,
English Wikipedia for three pins). No web searches.

## Outputs
- `careers.jsonl`: 39 new lines, all for firms that had no careers line. 19 have `jobs_total`, 14 have `jobs_by_city`, 11 have
  `jobs_early` (0 everywhere a full title list was read: Greenhouse, Lever, Ashby, BambooHR). 20 have the careers URL only.
- `review.jsonl`: 2 records with 4 offices from job-board cities (2+ postings, not among our offices): Bora (Rockville, Taoyuan,
  Maple Grove) and Maravai (Leland, NC). City precision. `python ../check.py review.jsonl bio`: 0 issues.
- `rejected.tsv`: every other target, with the reason (barred, HQ-only, wave 55 dead end, or not reached).

## Method
`scripts/disc.py` and `scripts/count.py` were copied from wave 55 bio_careers_d, with their paths pointed at this folder (grep
checked). They ran on the 46 "no line" targets that are neither barred nor wave 55 dead ends (`targets_sub.tsv`). `probe.py`,
`probe2.py`: hand reads (Jobvite viewall, Teamtailor pages, BambooHR list, Oracle HCM CX_1003). `make.py` writes the outputs.

## Refusals
- ttcportals.com (Aurinia's board) answered 403. It is in refused_hosts.txt.
- polypeptide.com was marked refused by t.py when its Teamtailor `show_more?page=4` returned a 92-character page. That was the
  empty end of the list, after pages 1-3 had loaded, so it is probably not a block, but the domain was left marked.
- Robots-denied: careers-monterosatx.icims.com (robots answer status 0). Never-contact hosts seen and not contacted:
  recruiting.ultipro.com (Lantheus, BioCryst's second board), ats.rippling.com (Zymeworks).
- Tigermed's homepage gave no answer.

## For a human to check
- **Cadila Pharmaceuticals 1,147** (Phenom totalHits). Many postings are field-sales roles (Area Business Manager, Field Officer)
  in sales cities. Only plants are worth adding as offices: Ankleshwar (146) was not added because its English Wikipedia page has
  no coordinates. "Bhat" (78) is Cadila's Ahmedabad corporate campus area and "Jammu (Plant)" (71) is probably the existing Samba
  site, so neither was added.
- **Bora 62**: Baltimore (12) was not added as an office. It is probably the former Emergent Baltimore-Camden site; check its
  type before pinning it (the biodefence rule). Zhongli (3) is a district of Taoyuan.
- **ANI 39**: Verona, WI (5) and Baudette (3, the HQ) appear. Verona was not added, because the requisitions do not say whether
  the roles are on site. Check.
- **Perrigo 81** and **Novavax 4** (all Uppsala) are the firm-linked boards' totals, but low for the firms' size.
- **BioCryst 18**: its location labels mix states, offices and remote roles, so it has no jobs_by_city.
- **NeoGenomics 53**: counted from the distinct job links on the Jobvite viewall page; locations were not parsed.
- **PolyPeptide 41**: the sum of its four Teamtailor site boards (US 16, Strasbourg 12, Sweden 10, Belgium 3) as listed on
  careers.polypeptide.com. No city counts.
- **Maravai**: the "Join Our Talent Community" posting is excluded, giving 8.
- **Workday "early" search totals are not used**: count.py's OR search gave nonsense (48 of 62 for Bora).

## Not reached
- The 47 "no count" targets with existing lines (wave 55 left them URL-only): not retried.
- No offices were added for Cadila, ANI or Bora's Baltimore (see above).
- Barred firms got no request (see rejected.tsv).
