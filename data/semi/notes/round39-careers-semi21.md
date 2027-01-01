# Semi careers, wave 43 (careers_semi21), 2026-12-25 UTC

Started 08:13 UTC. The coordinator told me to wrap up at about 08:17 UTC, and I sent no web requests after that. I did no
web searches. Every request went through tools/g.py, which is wave 42's refusal-memory wrapper with these changes: the
wave 43 never-contact hosts added, ultipro.com blocked as a whole domain, and refusals now remembered per whole domain.
I ran no background processes. Parsed extracts are in work/ (a1.jsonl, a2.jsonl, disco.jsonl). No raw downloads were
saved.

## careers.jsonl (4 lines, each repeats the existing line's fields)
- Siltronic: Softgarden board linked from siltronic.com/en/career.html ("Open positions in Germany"). Its feed
  jobs.feed.json lists 30 postings, all by "Siltronic AG": Burghausen 23, Freiberg 13, Munich 2. The 2 Munich entries
  are open-application postings. jobs_early 14 (student roles; apprenticeships not counted).
- Unisem: current-openings page lists 20 postings (163 positions), all in Ipoh (Simpang Pulai), all dated 16-Jul-26.
  jobs_early 1 (Graduate Engineer). The Chengdu postings are inside an HTML comment dated 2018, so they are not shown
  and were not counted.
- Disco Corporation: own mid-career list (kyujin): 181 items, 42 hidden as closed, so 139 open. jobs_by_city has
  Tokyo 90 and Singapore 2. Hiroshima works 21 and Nagano works 18 were left out: the site tags name prefectures,
  not cities. There are also 13 Taiwan local-hire roles (country only). jobs_early is null because new-graduate
  hiring is on a separate site.
- Forehope Electronic: experienced-hire list lists/27.html shows 6 postings (46 openings). The campus list
  lists/28.html shows none. The postings give no locations or dates.

## review.jsonl: 0 records (check.py: 0 issues). rejected.tsv: 4 rows (UTAC, SkyWater, Chipbond, Ultra Clean).

## Refusals met
- None this wave. dl/refused.json stayed empty, and every host I contacted answered HTTP 200.
- Not contacted by rule: recruiting2.ultipro.com (Ultra Clean), because ultipro.com is a never-contact domain.
- Not used by rule: the Dayforce job API (jobs.dayforcehcm.com) for UTAC and SkyWater, because it needs an apiKey
  embedded in the page.

## For a human
- Siltronic's count covers the Germany board only. Its USA UltiPro board and Singapore JobStreet listings were not
  read.
- Unisem's postings are all dated 16-Jul-26, so the list may be stale.
- Forehope: the page has three category tabs. All 6 postings appeared in the one page HTML, but I did not check
  whether any tab loads more postings separately.
- Disco: 2 of the 139 open items are information sessions, not jobs.

## Not reached
- Wave 42's other leads: SiMa.ai Jobvite, Origin Quantum, SEEQC, Sparrow Quantum, Quantum Machines, Bose Quantum.
- The board scan past the first ~50 no-count and ~50 no-line firms in targets.tsv (wave 42's scan output is
  prior-tools/wave42-work/scan_*.jsonl). The rest of targets.tsv was not scanned.
- Carried: Sandisk's last job pages, Infineon jobs_early, Tokyo Electron group count, Moka boards (encrypted).
  Qualcomm and Micron were skipped as told.
