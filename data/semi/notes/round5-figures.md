# figures: semiconductors round 9 (semi_figures2) notes

All pages read on 2026-12-15. Web searches used: 0.

## Sources and reliability

- **Firms' own pages (high for dated figures, medium for undated).** Ichor ESG page ("as of December 31, 2025",
  ~2,400 employees and associates), RS Technologies company page (連結 2,744, end of Dec 2025), AXELL outline
  (連結 149, end of Mar 2026), Hermes Testing (430+), Soitec home key figures (+2,100), Weebit about (+70), Beneq
  about (170+), Entegris overview (~9,000). "N+" and "+N" recorded as N per TASK.md; "over N", "more than N", ">N"
  and "nearly N" were not recorded (see rejected.tsv).
- **Reports on firms' own sites (high).** Japan Electronic Materials 有価証券報告書 (Mar 2025, 連結 1,154), KESM Annual
  Report 2026 (FY to 31 Jul 2026, "approximately 1,500 employees"; sustainability statement: 718 employees + 735
  workers), Richtek ESG report (2024, 1,282 incl. dispatched personnel), IntelliEPI 2025 年報 (從業員工 合計 96, rows sum checked) and M31 2025 English annual report (section 4.3: 331 + 45 = 376, end of 2025; company-level, rows
  sum checked).
- **Founded:** Reed Semiconductor 2019 (own about page); Ichor 1999 (English Wikipedia infobox).
- **Websites set** for Japan Electronic Materials, AXELL and RS Technologies (our records had none); each is the
  firm's own site whose outline page names the company.
- **Wikipedia infoboxes (low yield).** A robots-aware /wiki/ crawl of the targets (en; ja for Japanese firms) found
  mostly undated or uncited figures; none were used for headcount. My parser failed to capture `<sup>` citation ids,
  so citations were not checked; figures seen are listed in rejected.tsv for a human.

## Blocked or unusable

- **Companies House PDFs are image-only** (Dynex, Pragmatic, Paragraf full/group accounts to 31 Dec 2025: no
  xhtml version, PDF text ~40 chars). No OCR available. Edwards Limited is only a UK entity of Atlas Copco's unit.
- **Japanese 有価証券報告書 PDFs on Stella Chemifa and Samco sites yield no text** (likely copy-protected); I did not
  work around this. TESEC's IR pages returned 500; Ibiden's and Tekscend's IR pages had no PDF links in their HTML.
- A guessed JEM 2026 report URL returned a non-PDF page; not used.

## For a human

- **Entegris ~9,000** (firm's current overview page) conflicts with "~7,700" seen in round 2; round 3 held it back.
- **Ichor 2,400** counts "employees and associates".
- **KESM 1,500** is the MD&A's approximate figure; the GRI table gives 718 employees plus 735 workers (1,453).
- **Richtek 1,282** includes dispatched personnel; Richtek is a MediaTek subsidiary.
- Lower-bound figures left out: Powertech "over 18,000", Taiwan Semiconductor "over 1,500", Sitronix "over 600",
  VIGO ">200", Oppstar "over 280", Acconeer "over 50", KESM "more than 2000".

## Process

- Background PIDs (mine): wiki 2570 (stopped by me at 07:20 UTC after 145 of ~200 lookups; no founded years found for the startups it reached), ch 2741, crawl 4227 and yuho 5561 (all finished).
- Downloads deleted after parsing; extracts kept in `work/*.jsonl`.

## Result

`review.jsonl`: 14 `update` records (13 set `employees`, 2 set `founded`, 3 set `website`);
`python ../check.py review.jsonl semi`: 0 issues. `rejected.tsv`: 28 firms with reasons.

## Not reached

- Most Taiwanese firms (ASE, Powertech, VIS, WIN, Unimicron, GlobalWafers, GUC, Phison and others): no annual-report
  PDF links found in crawled HTML; a targeted IR-page pass is still needed. The English-report table pattern
  ("Human Resources in the Past Two Years") worked for M31 and may work for other English reports.
- US mid-caps (10-K-only figures are barred), Israeli firms (20-F only), and most AI-chip startups (no stated headcount
  found; Wikipedia pages mostly missing).
- Ibiden, Stella Chemifa, TESEC, Samco and Tekscend: see Blocked above.
