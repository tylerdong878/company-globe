# figures_aero, wave 25: notes

Started 03:07 UTC with a 03:23 deadline, so this was a short round.

## What ran
- `work/wemp.py`: reads each target's English Wikipedia `/wiki/` page through `tools/t.py`, one request per ~3.5 s, and parses the
  infobox "Number of employees" row, the citations on that row, the Parsoid `data-mw` wikitext (`num_employees`,
  `founded`, `footnotes`) and the infobox website (matched to ours). Output `work/wemp2.jsonl` (first 127 of 219 targets; no HTTP 429 seen; none had a citation on the employees row).
  `work/wemp_v1.jsonl` / `work/wemp.jsonl` are an earlier pass with a broken citation parser (ignore).
- `work/site.py`: firms' own home, /about, /about-us, /company, /careers pages for the first ~20 targets, grepping for
  "N employees/staff/people" and JSON-LD numberOfEmployees/foundingDate. Output `work/site.jsonl`. Found nothing.
- Hand-picked own about/investor pages for ~30 firms: `work/direct.jsonl`. One hit (Zastava Arms).
- Companies House for Martin-Baker (00868042): latest accounts (filed 10 Dec 2026) are a scanned PDF with no text layer;
  `format=xhtml&download=1` gives HTTP 500 for its filings. Dead end without OCR.

## Findings
- **Wikipedia infobox headcounts for these targets carry no citation on the employees row** (Kratos 3,600 Dec 2024,
  AeroVironment 4,400 2026, KAI 5,222 Mar 2024, Norinco 216,339 2023, CSGC 172,030 2013, IAI 15,000, Rafael 10,000,
  Magellan 3,723 2025, Iridium 975 2025, Archer 900 2025, Virgin Galactic 1,166 2022, Plasan 650, Milkor 450+, ...).
  Where the infobox has `footnotes`, they are SEC 10-K links (Kratos, AeroVironment), which are barred. None used.
  A human could take these as leads and find the firm's own annual report for each.
- No `founded` gaps among the 127 targets reached: every one already has `founded` in data/aero/aero_firms.json.
- Firms' own sites rarely state a headcount on home/about pages; many are JS-rendered (Bombardier, Planet, Zipline,
  Telesat returned 200 with no figure in the HTML).

## Blocked
- robots.txt denies us on plasan.com, ovzon.com, and grse.in (robots fetch failed: stay away).
- edgegroup.ae /about: HTTP 403. iai.co.il and rafael.co.il return status 247 (bot wall); not retried.

## Borderline for a human
- **Zastava Arms 2,315**: the firm's own About page states "Number of employees: 2315" with no as-of date (read
  2026-12-20). Wikipedia's uncited infobox says 2,507 (2023). Written as 2,315 from the firm's page.

## Not reached
- Rows 128-219 of `targets.tsv` on Wikipedia, and own-site checks after about row 20.
- Annual-report PDFs on investor sites (INVISIO, KAI, Magellan, Bombardier, Telesat, AIDC, Figeac Aero, Astroscale's
  有価証券報告書): the best next source for the listed firms here.
