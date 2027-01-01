# Wave 54, figures_aero: notes

## Output
- review.jsonl: 6 headcount updates (checker: 0 issues). No `founded` values were written. Only 25 targets lack
  `founded` in data/aero/aero_firms.json, and none of them got a Wikipedia infobox match.
- rejected.tsv: 36 rows. 4 firearms makers held, plus the firms I checked that gave no usable figure, each with
  the reason.

## Records and how reliable they are
| Firm | Employees | Source | Reliability |
|---|---|---|---|
| LIG Defense & Aerospace | 5,382 (31 Dec 2025) | 2025 사업보고서 (business report, filed 2026-03-23) on the firm's own IR site, 직원 등의 현황 table total | High. Includes fixed-term staff; 5,169 are permanent. Registered officers excluded. |
| Kongsberg Satellite Services | 580 (end 2025) | KSAT Annual and Sustainability Report 2025 | High. Includes temporary staff and replacements. |
| Hispasat | 550 (31 Dec 2025) | Informe de Sostenibilidad 2025 (VSME), headcount table | High. 102 external workers are listed separately and not counted. |
| Summa Defence | 290 (31 Dec 2025) | Tilinpäätös ja toimintakertomus 2025 (financial statements) | High. |
| Norsk Titanium | 127 (31 Dec 2025) | Annual Report 2025 | High. The note gives FTEs; the report text also says "127 people globally". |
| Avioane Craiova | 318 (undated) | acv.ro About us page ("Number of employees: 318") | Medium. The page has no date; I read it on 2026-12-29. **A human should check this one.** |

## What worked and what didn't
- t.pdf_text on firms' own annual and sustainability reports was the only source that produced figures.
- Wikipedia sweep over all targets (wiki_hits.jsonl): no usable figure. Nearly every infobox headcount has no
  citation, or cites LinkedIn, Sifted, macrotrends or the SEC. No HTTP 429s.
- **Rules issue:** I stopped the first sweep's process with `kill <PID>` in Git Bash. That ended the bash wrapper,
  but the Windows python child kept running. For about 10 minutes two sweeps ran at once, so this agent sent up to
  about 2 Wikipedia requests per 3 s instead of 1. Next time, stop the python child's own PID. ps -ef shows it.
- Site exploration over all targets (explore_hits.jsonl): mostly floors ("2,100+", "+180", ">350", "150+") or the
  parent's figures. Several counters are drawn by JavaScript (Auterion, Rocket Factory Augsburg, Nilesat).
- Image-only PDFs with no text: Martin-Baker's Companies House accounts, PT Dirgantara Indonesia's Annual Report 2025,
  Embention's half-year report and presentation, AeroVironment's CSR report (avinc.com had already refused us).
- Japanese firms: Astroscale's documents sit on xj-storage.jp (barred). ACSL and AeroEdge list no PDF links in their
  HTML.
- Korean small caps (Firstec, Huneed, Contec, APSI, Innospace, Nara): their IR pages only link to DART or KIND
  (barred).
- Report lists drawn by JavaScript (not reached): Unibap (investor.unibap.com), Scanway, Hindustan Shipyard,
  Aircraft Industries (let.cz).

## New refusals this run (refused_hosts.txt, recorded by t.py)
avinc.com, kratosdefense.com, elroyair.com, merlinlabs.com, momentus.space, hydrosat.com, comac.cc, motorsich.com,
amos-spacecom.com, subaru.co.jp, hondajet.com, parker.com (all HTTP 403). Robots.txt gave no answer for grse.in,
mke.gov.tr, sami.com.sa and csgc.com.cn. pal.co.id disallows us.

## For a human
- Avioane Craiova 318: the page is undated.
- NextVision: the Periodic Report 2025 says "employs 164 employees and service providers". I did not write it,
  because it is not a pure headcount.
- Makine ve Kimya Endüstrisi: held as a firearms maker (it makes rifles). It is not on the BRIEF's held list, so
  please confirm.
- Firms whose own domains are barred or refused (IAI, Rafael, Plasan, EDGE, TransDigm, HEICO, Gilat, Leonardo DRS
  and others): none of their Wikipedia figures has a usable citation, so nothing was written.

## Not reached
About 180 of the 238 targets got only the automated homepage and about-page pass and the Wikipedia pass: mostly
private venture-backed firms with no published headcount, plus divisions (Panasonic Avionics, Parker Aerospace,
Subaru Aerospace and others) whose sites only give the parent's figures.
