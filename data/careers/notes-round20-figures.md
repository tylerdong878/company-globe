# quant_figures (wave 10) - headcount for quant firms missing one

Started 04:01 UTC, deadline 04:30 UTC. No prior-notes files were in the folder; prior-tools held only city-scan output
(scan.jsonl / scan2.jsonl), whose working page lists I reused as the first set of pages to read per firm.

## What was run (all scripts in work/, all fetches via tools/t.py, robots-aware)
1. `work/scan.py`: every target with a website (362 of 416); read up to 6 pages per firm (prior page lists, or homepage +
   same-host about/careers/team/company links), regex for "N employees/people/team members/professionals/staff",
   "team of N", JSON-LD numberOfEmployees/foundingDate; founded-year phrases where our dataset has no `founded`.
   30 sites failed (non-200 / robots).
2. `work/scan2.py`: second pass over firms with no hit, explicit paths /about, /about-us, /careers, /company, /join-us,
   /team, /our-story, /en/about.
3. `work/ch.py`, `work/ch2.py`: UK Companies House (find-and-update) search, filing history, latest AA document
   (iXBRL `format=xhtml&download=1`, else PDF + pdftotext) for the UK-HQ independents.
4. `work/wiki.py`, `work/wiki2.py`: English/other-language Wikipedia infoboxes for ~50 of the biggest targets.
5. `work/ir.py`, `work/si.py`: annual reports on listed firms' own IR pages (Hilbert Group, True Partner Capital,
   Share India Securities).

## Source reliability
- Firm sites: few quant firms state a headcount. Most hits were divisions quoting the parent's total (rejected),
  ranges in JSON-LD (rejected) or JavaScript counters that render "0+" in the HTML (rejected).
- Companies House: search and filing history work; LLP accounts give members, not employees (OxAM); micro accounts
  gave 0; Wintermute's 2024 group accounts and Fourier's accounts are scanned PDFs with no text layer (no OCR
  available), so their headcounts were not readable.
- Wikipedia: Jump Trading (2000+), Akuna Capital (580, 2022), BlueCrest (600, 2015), Robeco (741 FTE 2018, parent)
  have infobox figures but none carries a citation, so none were used.
- ir.hilbert.group is denied by robots (redirect from hilbert.group/investor-relations); truepartnercapital.com has
  no IR path at the usual URLs.

## Borderline calls for a human
- Veerpoint Capital: site JSON-LD says numberOfEmployees value 1 (markup only, not visible text). Not recorded.
- Astratinvest: homepage says "built in India. Since 2019" - probably founding year, not recorded.
- Constancia Investimentos: "+40 professionals including 30 advanced degrees" (about page). See review.jsonl.
- EverestQuant: CH micro accounts show average employees "0" with a "7" next to it (likely prior year); not used.

## Not reached
- Companies House for UK subsidiaries of non-UK firms (would give UK-entity headcount, not firm-wide).
- Dutch/Irish published accounts; HKEXnews annual report for True Partner Capital (needs the HKEX title search).

## Results (final, 04:13 UTC; wrapped up on coordinator request)
- review.jsonl: 5 records (4 employees: Rock Bund Capital 100, CMT Digital 100, Peanut.Trade 70, Constancia
  Investimentos 40; 1 founded: RPM Risk & Portfolio Management 1993). Checker: 0 issues.
- rejected.tsv: 411 rows - every other target, with the specific reason where one was found and otherwise
  "no headcount stated on site pages read" / "site fetch failed" / "no website in our dataset".
- Third pass (`work/scan3.py`) grepped raw HTML including script payloads for the top 90 targets: no new figures.
- A last check of older Companies House accounts (Wintermute 10882520, Fourier OC451580, Wintermute holdings
  14063288) for an iXBRL version was cut short by the wrap-up; nothing from it was recorded.
- RPM Risk & Portfolio Management: founded added, headcount still missing (none stated on rpm.se pages read).
- Raw downloads were parsed in memory; temporary PDFs were deleted after pdftotext.
