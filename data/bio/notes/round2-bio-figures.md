# wave 54, bio_figures: headcounts and founding years (bio dataset)

All requests went through `tools/t.py` (get() and pdf_text()). Scripts are in `work/` (run with `python -I` from this
folder). Raw downloads: none kept (pdf_text deletes its temp files; dl/ holds only robots files).

## What I did
1. `work/site.py`: each target's homepage plus up to 7 linked about/company/careers pages; grepped headcount and
   founding phrases (214 of 215 firms; DiaSorin's site hung and the run was stopped).
2. `work/wiki.py`: English Wikipedia infobox (employees, founded, founders) with the cited reference text, 3.1 s
   between requests, firms missing `founded` first, then non-US firms. No 429s. Many small US biotechs have no
   article (404).
3. `work/ar.py` (non-US) and `work/ar_us.py` / `ar_us2.py` (US): from each homepage, investor / report /
   sustainability pages, then the best-scoring annual, integrated or sustainability report PDF through
   `t.pdf_text`, grepping headcount lines. `work/pdfgrep.py` re-read chosen PDFs with context.
4. `work/found.py` / `found2.py`: founding-year phrases and JSON-LD `foundingDate` on the pages found in step 1
   for firms missing `founded`.
5. Decisions are in `work/dec.tsv`; `work/build.py` turns them into `review.jsonl`.

## Sources and reliability
- Annual / sustainability reports on the firms' own sites (best: dated, exact): Gedeon Richter AR 2025 (file is
  labelled "non_official_draft"; the 11,955 figure appears twice in it), Sanofi Sustainability Statement 2025,
  Glenmark AR 2025-26, Camurus AR 2025, Hansoh AR 2025, BioArctic AR 2025, Laurus Labs AR 2025-26, Biocon IAR 2026,
  Eurofins AR 2025, Sysmex Report 2026, RemeGen interim report 2026, Ipca AR 2025-26, Lundbeck AR 2025, Kedrion
  Sustainability Report 2025, Syngene AR 2024-25, Hikma AR 2025, Insmed Responsibility Report 2025, Acadia CR Report
  2025, Guardant CR Report Update (May 2026).
- Firms' own pages (exact or "approximately", undated): BioMarin, Zai Lab (dated 31 Dec 2023), AbCellera, Biogen,
  Travere, ALK-Abelló, Teva.
- Wikipedia infobox with a citation to an allowed source: Bavarian Nordic (AR 2025), Virbac (Le Journal des
  Entreprises, Apr 2025), Novartis (Annual Report 2024; novartis.com refuses us), Roche (infobox footnotes cite the
  Finance Report 2024; assets.roche.com robots.txt denies us), Vetter (consolidated accounts 2025 in the
  Unternehmensregister; the figure is 6,327 FTE, not headcount).
- Founded: own pages or JSON-LD (Fagron, Airfield Bio, Acadia, PCI, Harmony, Ascendis, Wockhardt) and Wikipedia
  infoboxes (Vetter, Iovance, Beam, Sichuan Biokin, Sino Biopharmaceutical via "Sino_Biopharmaceutical_Limited").
- Same-name traps avoided: en.wikipedia "Rovi" (Rovi Corporation), "Almac" (a New Zealand firm), "Curia".
- Wikipedia infobox headcounts for US firms almost all cite a 10-K (not used); several cite nothing.

## Output
- review.jsonl: 41 records (31 employees, 12 founded); `python ../check.py review.jsonl bio` reports 0 issues.
- rejected.tsv: 46 lines (floors, conflicts, unreadable reports, same-name traps).

## Calls for a human
- TASK.md says an "N+" figure is recorded as N, but also that floors stay null; BRIEF (waves 38 and 52) says floors
  stay null. I followed the stricter rule: no floors written. The floors seen are listed in rejected.tsv
  (Pharmaron, Medpace, Incyte, Lupin, Gilead, Syneos, Curia, PCI, Bachem, Porton, Tecan, Wockhardt, Fagron,
  CordenPharma, Evotec, Labcorp, Rhythm, UCB, Almac, LEO, Menarini, Eppendorf, Servier, Mankind, Square). If the
  N+ rule is wanted, those can be applied from rejected.tsv.
- Ajanta Pharma: Wikipedia 9,628 (March 2025, citing AR 2024-25) vs the site's "13,000+ people": not written.
- Biocon 16,447 is "Total workforce" (group, FY26); check that it excludes contract staff.
- Laurus Labs 8,126 is the AR's human-capital total; the BRSR section gives 7,059 for the standalone company.
- Vetter 6,327 is FTE (Wikipedia citing the 2025 consolidated accounts); the site says "7,400+ Mitarbeitende".
- Roche 103,249 (2024): the infobox has no inline citation on the figure, only footnotes that include Roche's Finance
  Report 2024. Drop it if an inline citation is required.
- Sysmex 11,731: the report's corporate-data line; the date (likely 31 March 2026) is not in the extracted line.
- Gedeon Richter's AR 2025 PDF is labelled a non-official draft.
- Siegfried, Zentiva, Zydus, Recordati, Chiesi: report tables or pages give conflicting or unclear totals (details
  in rejected.tsv).
- Fagron's homepage shows "5,300 Employees" but its careers key figures say "5,300+", so it was treated as a floor.

## Blocked / refused
- refused_hosts.txt (written by t.py, 31 domains): abivax.com, bruker.com (bot-check page), stoketherapeutics.com,
  ascendispharma.com, telixpharma.com, alkermes.com, jazzpharma.com, ucb.com (429), incyte.com, ptcbio.com,
  celldex.com, admabiologics.com, cogentbio.com, cgoncology.com, mbxbio.com, roivant.com, xencor.com, belitebio.com,
  celcuity.com, enliventherapeutics.com, erasca.com, gcs-web.com (an IR host many firms use), corcept.com,
  lyciatx.com, relaytx.com, praxismedicines.com, tgtherapeutics.com, spyre.com, tarsusrx.com, tangotx.com,
  vaxcyte.com. Most of the US 403s came during the second pass (report discovery), after the first pass had read
  their pages normally; they look like a shared WAF rate limit.
- No prior-tools script was run; all scripts in work/ import this folder's tools/t.py and write only here. Robots-denied: assets.roche.com (Roche's report PDFs),
  static.modernatx.com, go.syneoshealth.com / pardot (Syneos reports).
- PDFs over the fetcher's 40 MB cap (not read): Torrent AR 2025-26, Lupin Integrated Report FY2026, argenx IAR 2025,
  Alnylam CR Report 2025, Amgen 2025 sustainability highlights. Tecan's report link serves an HTML viewer.
- Barred hosts skipped automatically: veracyte, 10xgenomics, agilent, bio-rad, biontech, bms, criver, csl, danaher,
  haleon, jnj, lilly, mt.com, natera, novartis, parabilismed, parexel, pfizer, qiagen, regeneron, revvity, vrtx,
  waters, zealandpharma, exelixis.

## Not reached
- Most US biotechs: their own sites state no headcount or only floors, and their annual reports are 10-Ks (not
  allowed). Sustainability reports were tried for all US targets; only Insmed, Acadia and Guardant gave exact figures.
- Asian firms whose sites are JavaScript-rendered or link no report PDFs: Celltrion, SK Biopharmaceuticals, SK
  bioscience, Hanmi, Samsung Bioepis (only a 2023 figure), CSPC, Sino Biopharm, HUTCHMED, Tiantan, Zhifei (no answer),
  Allist, LigaChem, ABL Bio, OliX, Peptron, D&D Pharmatech, Voronoi. Their HKEX / DART / cninfo reports were not tried.
- Founded is still missing for about 65 firms, mostly small US biotechs with no Wikipedia article and no founding
  year on their about pages (Krystal, Legend, Celldex, Madrigal, MBX, CG Oncology, IDEAYA, Xencor, ...), plus
  Telix, Rovi, CSPC, Orion, Jamjoom, Almac, SK Biopharm, Camurus, Sino Biopharm, CordenPharma, Recordati, Kedrion,
  Zentiva, ITM, Tiantan.
