# profiles_semi_n, wave 44 - notes

Started 12:30 UTC (deadline 13:10); told to wrap up at about 12:41 UTC, so about 11 minutes of fetching.
Tools: tools/g.py = wave-42 refusal-memory wrapper over t.get (whole-domain refusal memory in work/refusals.tsv,
checked before every request) with the wave 43/44 barred hosts added; scripts/prod.py (homepage + product links,
token counts), scripts/pg.py (targeted regex context on given URLs), scripts/scan.py (founded/headcount grep), scripts/add.py.
No web searches used. No Wikipedia requests.

## Sources (all firms' own pages, read 2026-12-25)
- ACM Research: homepage + wafer-level-packaging page (Ultra C Tahoe, Ultra ECP map/ap, Ultra SFP, Ultra C vac).
- Shibaura Mechatronics: Japanese semiconductor equipment page (SC300-CC/FC series, MC150 series, ARES series, TFC-6500).
- ams OSRAM: Product families page (ALIYOS, Advanced Power TOPLED, EVIYOS, OSIRE, OSLON range) + homepage highlights.
- MPI Corporation: Advanced Semiconductor Test and Thermal Test pages (TS-series probe systems, IMPACT, ThermalAir TA-5000A).
- Sensirion: homepage (SEN66, SFA40, SFM3304-D) + download centre (SCD41, SPS30).
- Siltronic: Special products page (PowerFZ, HIREF).
- Amtech Systems: Our Products page (brands P.R. Hoffman, Entrepix, BTU International, Intersurface Dynamics, Bruce Technologies).
- Samco: homepage links to model pages (PD-220NL, RIE-400iP, RIE-10NR).
- Axcelis: product page titles (Purion H, Purion M, Purion XE / H200, GSD Ovation).
- Genesem: homepage product menu (VELOCE-G7, UNICON-G7W, GWRM-2000, PLS-1000FA, GWTS-1000).

## Refusals met (no further requests after the first)
- torexsemi.com HTTP 403; ase.aseglobal.com HTTP 403; ememory.com.tw HTTP 403; globalzeus.com bot-check page;
  amec-inc.com HTTP 522; www.naura.com no answer.
- robots.txt denies us: maxscend.com, hwatsing.com, puyasemi.com, nanocorechip.com, fadu.io.

## Borderline calls for a human
- Siltronic: only two named products (its main lines are generic polished/epitaxial wafers).
- Amtech Systems: products are the brand names of its subsidiaries, as its own page presents them.
- Samco: three models taken from homepage links (URLs + link text), not from a product overview page.
- Genesem: model names from a menu; the category each belongs to is read from menu order (Korean site).
- Sensirion: SCD41 and SPS30 come from the download centre (datasheet listings), the other three from homepage news items.
- Process slip: my helper's barred substring 'micron' (meant for Micron's Eightfold host) also matched hanamicron.com, so
  Hana Micron was not fetched; it is not actually barred.
- KLA and Tokyo Seimitsu pages appeared to hit the fetcher's body-size cap (~200-255 KB) before product text; a later
  agent could try smaller sub-pages.

## Not reached
- Products for the rest of the targets.tsv firms missing products (about 240), including Huatian/UMC/TFME/Naura etc.
  (barred or refusing), Lion Electronics, Yandong, Jiejie, Nata, Union Semiconductor, Beijing E-Town, Huate Gas, KESM,
  Fujimi, Rambus, Alchip, Sitronix, Fitipower, VIGO Photonics (only the 'Eagle' product page seen), Smart Photonics,
  Mecaro, Exicon, GigaVis, ISC, JI Tech, KCTech, Neosem, nEye, Niko, iCatch, Imagis, iPronics, HiDeep and the rest of
  restP2.tsv rows 60-79 (the last scan batch was stopped at wrap-up).
- Founded years: Tecorigin (scan stopped), plus the wave-42 not-reached list (Etched, EdgeQ, Lumilens, Blaize, Eliyan,
  Efficient Computer, Tensordyne, Neurophos, SEALSQ, SiEngine, Lumotive, Point2, POET, EFFECT Photonics, SiPearl, Tachyum).
- Background processes: all started by me and recorded in work/pids.txt; at wrap-up two were still alive (3842 founded
  scan, 5204 product scan) and were stopped by PID. Their partial outputs were not used.

## Outcome (stopped about 12:42 UTC)
- review.jsonl: 10 records, products only; checker 0 issues.
- rejected.tsv: 63 rows. dl/ holds only the robots cache; no raw pages were saved.
