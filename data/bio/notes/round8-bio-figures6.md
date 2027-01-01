# wave 60, bio_figures6: headcounts and founding years (bio dataset)

Every request went through tools/t.py (get() and pdf_text()). Scripts in scripts/ (copied from wave 59 and repointed
to this folder; checked with grep): add.py, ctx.py, links.py, pagegrep.py, seqgrep.py, res.py.

## Log
- Aspen Pharmacare: 7,625 from the Sustainability Report 2026 on aspen-reports.co.za (Aspen's own report host, linked
  via aspenpharma.com /download/ redirects). The integrated report's wpdm download redirects to jumpshare.com (not used).
- PharmaEssentia: 712 from the 2025 CS report overview (HUMAN CHECK on scope: the report's four-company staff tables give
  a 2025 average of 580 and year-end sums near 650; the overview figure has no scope note).
- Mankind Pharma: 20,428 at 31 Mar 2026 from AR 2025-26 (HUMAN CHECK: standalone listed company; the group is "27,000+").
- ABL Bio: founded 2016 from its Korean history page.

## Sources and reliability
- Firms' own annual/sustainability reports were the only sources used. Indian ARs: the Board report / remuneration
  annexure ("employees on the rolls as on March 31") is standalone; BRSR tables are standalone and split employees and
  workers (Lupin's workers rows were jumbled in extraction).
- Big PDFs (Torrent AR 2025-26 and IR 2026, Lupin IR FY2026) came back empty: over t.py's 40 MB cap.

## Blocked / dead ends (don't repeat)
- assets.roche.com is robots-denied (Roche's Annual and Finance Report PDFs).
- Aspen's integrated-report wpdm download redirects to jumpshare.com (not followed); aspen-reports.co.za works.
- Hypera: ri.hypera.com.br download centre is JavaScript over the MZ API; no direct file links.
- Celltrion ESG reports download through a JS handler (encData), no plain links.
- Korean small biotechs (Hanmi homepage near-empty body of 5 chars but not marked refused by t.py; SK Biopharm, OliX,
  Voronoi, D&D, Peptron, ABL Bio) state no headcount on their sites.
- Natco /investors 404; Eris and Ajanta investor pages give no report links (JS); Piramal's financial-reports page lists
  only quarterly PDFs.

## Not reached
- Companies House accounts for the UK firms (Almac Group, Oxford Nanopore Technologies plc, Compass Pathways plc, Apollo
  Therapeutics, Verdiva Bio): the next lead, average headcount from iXBRL accounts (script scripts/ch.py written, not run).
- Chiesi, Delpharm, Medac, Alfasigma, Zentiva, Merz, ITM, Novotech, Tecnoquímicas annual/sustainability reports.
- Zydus, Wockhardt, Natco, Eris, Ajanta, Piramal annual reports; Celltrion, Hanmi, SK Biopharm sustainability reports.
- Founding years beyond ABL Bio.

Wrapped up on the coordinator's instruction at about 17:13 UTC. No background processes were started.
