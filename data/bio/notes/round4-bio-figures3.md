# wave 56, bio_figures3: headcounts and founding years (bio dataset)

Every request went through tools/t.py (get() and pdf_text()). My scripts are in scripts/: probe.py is a threaded
crawler that calls t.get only. It opens a firm's homepage plus up to 5 about/investor/sustainability pages, greps
headcount and founding phrases and JSON-LD, and reads one report PDF. pdfgrep.py greps chosen report PDFs. The raw
results are in scripts/probe.jsonl and scripts/pdfgrep.jsonl. No downloads are kept: dl/ holds only robots files.

## Timing (important)
The system clock jumped from about 23:23 to 01:30 UTC while one view command was running. The 00:05 deadline
was missed before I could act on it. I stopped my own probe processes (PIDs 2468 and 2561) by PID and wrapped up
with what was on disk. The probes had covered 82 of 115 queued firms. Few results were turned into records.

## Output
- review.jsonl: 2 records, both employees. `python ../check.py review.jsonl bio` reports 0 issues.
  - Vetter Pharma: 7,174 employees in 2025 (6,987 in 2024), from the KPI table of Vetter's Sustainability Report
    2025 on vetter-pharma.com. Reliable.
  - uniQure: 221 employees at 31 Dec 2025, from the FY2025 Annual Report PDF linked from uniqure.com. HUMAN CHECK:
    the paragraph uses 10-K wording, but the PDF carries Dutch statutory accounts (an average of 215 for 2025). It
    was treated as the Dutch annual report, as wave 55 treated HUTCHMED's HKEX report.
- rejected.tsv: 19 lines (floors, approximate or undated figures, unreadable PDFs, a founding-year conflict).

## Calls for a human
- Pharvaris founded: the about page says 2016, the homepage JSON-LD says 2015-09-30. Not written.
- PolyPeptide Group: the homepage says "1,469 employees", undated. Not written; the annual report would confirm it.
- targets.tsv is partly stale. Kedrion, Olon, Sobi, Travere, Orion, Rovi, Tigermed, Asymchem, CSPC, Tiantan and
  Precision for Medicine already have employees in ../known_bio.tsv. FYI: Kedrion's ESRS Sustainability Report 2025
  says "As of 31 December 2025, Kedrion employed 5,483 people". Olon's 2024 sustainability report says it employed
  1,858 people in 2024, while olonspa.com says "2,800 professionals". Use either only if the stored figure is older.

## Sources
- Firms' own sites: mostly floors ("over N", "more than N") or no figure. Sustainability and annual-report PDFs were
  the useful source (Vetter, uniQure, Kedrion).
- argenx's 2025 Integrated Annual Report and Ceva's 2025 extra-financial report would not read through pdf_text
  (probably over the 40 MB cap or a timeout).
- investors.kailera.com, ir.kodiak.com and investors.ocutx.com answered 403. t.py marked them refused; they were
  not contacted again.

## Not reached
- The remaining queued firms and every PDF follow-up: Servier's 2024/25 sustainability report, Perrigo's 2024 report,
  and the Indian annual reports and BRSRs (Zydus, Torrent, Ajanta, Mankind, Jubilant, Neuland, Dr Lal PathLabs).
  The probe output for these is partly in scripts/probe.jsonl but was not reviewed.
- Founded years for the 88 targets that lack them: only Pharvaris was found, and it conflicts. US biotechs' about
  pages rarely state a year.
- Korean (DART barred), Taiwanese, ASX and barred-host firms were not tried.
