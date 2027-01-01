# wave 61, bio_figures7: headcounts and founding years (bio dataset)

Every request went through tools/t.py. Scripts in scripts/ (add.py copied from wave 60 and repointed; ch.py new).

## Log
- Companies House: search and filing history work through t.get (find-and-update.company-information.service.gov.uk);
  document links redirect to s3.eu-west-2.amazonaws.com. Almac Group Ltd (NI041551, group accounts to 30 Sep 2025)
  and Apollo Therapeutics Group Ltd (13393274, group accounts to 31 Dec 2025) are image-only PDFs with no text layer
  (80 and 37 characters from pdftotext) and no iXBRL; no OCR tool on this machine, so not read. Oxford Nanopore plc,
  Compass Pathways plc and Verdiva Bio Ltd (incorporated July 2024, no accounts yet) show no recent iXBRL accounts.
- Oxford Nanopore Technologies: 1,335 (group monthly average, 2025) from the Annual Report & Accounts 2025 on
  nanoporetech.com.
- Zentiva: 5,411 (2025 headcount, ESRS S1 table) from the 2025 Sustainability Report on zentiva.com.
- Eppendorf: 4,125 (average people employed in FY2025) from the Annual Report 2025 financial section on
  annual-report.eppendorf.com; year-end figures there are FTEs only.
- Floors/undated/FTE only (rejected.tsv): Novotech, Delpharm, Chiesi, Synlab; Aurobindo and Zydus held (see reasons).
- Samsung Bioepis: 1,034 (consolidated, 2024) from the ESG Data Book 2025 xlsx (parsed in memory with zipfile).
- Piramal Pharma: 6,617 permanent employees (FY2026) from the Sustainability Report 2025-26 (file host ppl-da-website...azurefd.net, linked from piramalpharma.com). HUMAN CHECK: table extracted jumbled; male 5,259 + female 1,358 = 6,617 confirms the permanent total.

## Sources and reliability
- Firms' own annual/sustainability reports and data books only (nanoporetech.com, zentiva.com, annual-report.eppendorf.com,
  samsungbioepis.com, Piramal's azurefd.net file host linked from piramalpharma.com). No SEC material, no Wikipedia.
- Companies House works through t.get, but the accounts of the large UK firms are image-only PDFs (no text layer, no
  iXBRL); no OCR is available, so the CH route gave nothing for Almac and Apollo.

## Blocked / dead ends (don't repeat)
- natcopharma.co.in: 23-character homepage reply; added to refused_hosts.txt by hand.
- esg.wockhardt.com: robots-denied (no robots answer). wockhardt.com annual-report page has no PDF links in its HTML.
- Cohance ESG Report 2024-25 PDF gave no text. Piramal ESG supplementary FY26 has no headcount total.
- Medac, ITM, Apotex about pages: no headcount. Synlab: floor and FTE only. Merz: only a 2008 floor.

## Not reached
- Dr Lal PathLabs (annual-report page lists no PDF links in HTML), argenx (argenx.com/investors/financial-reports not
  read), Jamjoom (no report links on its site), Sichuan Biokin (cninfo), Menarini, Intas, Alfasigma, Tecnoquímicas,
  Ceva, Caliway, Cadila, MSN, CordenPharma, Korean small biotechs, and all US firms.
- Founding years: none checked.

Wrapped up on the coordinator's instruction at about 17:40 UTC. Background tasks (three PDF greps) all finished on their
own; none left running.
