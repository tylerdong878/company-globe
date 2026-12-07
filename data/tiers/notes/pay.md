# Compensation data: notes

Output: `comp.jsonl` has 409 records. It is the concatenation of `comp_h1b.jsonl` (232 records, built by `parse_h1b.py`) and
`comp_manual.jsonl` (177 records, transcribed in `manual_records.py`). Records cover 102 dataset firms, 84 of them from
candidates.tsv. 88 firms have H-1B data, 75 of them from candidates.tsv.

## What I did

1. **H-1B LCA data (h1bdata.info)**, about 140 employer pages for 2025, plus 2024 where 2025 had fewer than 3 rows.
   - Scripts: `fetch_h1b.py`, `firms_h1b.py` (search terms and entity regexes) and `parse_h1b.py`. Raw HTML is in `html/`;
     autocomplete JSON is in `html_ac/`. Both were parsed with regex only.
   - The `year=2025` rows have LCA submit dates from 2025-01-02 to 2025-12-31, so 2025 is a full calendar year.
   - Per firm I wrote `all_h1b` plus `quant_researcher`, `quant_trader`, `software_engineer` and `quant_developer` when any
     title matched. Every record has `level: "all"`, the median base and n. The notes give the entities used, the titles
     matched with counts, p25, p75, min and max.
   - Title rules, to fit firm-specific titles:
     - **QR:** QUANT(ITATIVE) RESEARCH / ANALYST / STRATEGIST, exact RESEARCHER (Jane Street), and ALGORITHM
       DEVELOPER/ENGINEER (HRT).
     - **QT:** any title with TRADER.
     - **SWE:** SOFTWARE ENGINEER/DEVELOP*, and CORE DEVELOPER (HRT).
     - **QD:** QUANT(ITATIVE) DEVELOPER / DEVELOPMENT / ENGINEER / TECHNOLOGIST.
   - Search quirks on h1bdata.info:
     - The `em=` search is a prefix match on a name with punctuation stripped, and it seems to need at least 4 characters.
       So "DRW", "QRT" and "D. E. SHAW" return nothing, while "DRW HOLDINGS" and "D E SHAW" work. I used the site's
       `employer_names.php` autocomplete to find the real entity names.
     - The entities used are listed per record, for example:
       - CITADEL AMERICAS SERVICES / CITADEL ENTERPRISE AMERICAS SERVICES for Citadel. CITADEL SECURITIES AMERICAS
         SERVICES is a separate record for Citadel Securities.
       - JUMP OPERATIONS LLC for Jump, CTC TRADING GROUP LLC for CTC, D E SHAW & CO LP for D. E. Shaw (excluding
         D E Shaw Research), and IMC AMERICAS INC for IMC.
2. **Posted base pay**:
   - Quant Blueprint: about 50 postings, reviewed 2026-09/10. Ranges are stored as separate `low`/`high` records.
   - Tradermath: the quant-comp guide and the London and Amsterdam pages, updated 2026-09-28.
3. **Graduate total comp index**: Quantt "Quant Graduate Pay Index 2026" (2026-09-24), 62 firms. Each record has
   `role: "all"` (roles pooled), `level: "new_grad"`, `stat: "mean"` (the midpoint) and `total_low_usd`/`total_high_usd`.
4. **Average pay per employee from filed UK and NL accounts**:
   - Sources: Tradermath London, and eFinancialCareers articles on Quadrature, G-Research and Maven.
   - Records use `role: "all"`, `level: "all"`, `stat: "mean"`. Where the source is in GBP or EUR, the record also has
     `currency` and `total_local`. USD uses the article's own conversion where it gives one, otherwise GBP 1.33 or
     EUR 1.15.
   - **These figures include support staff, partners and bonuses, so they are not offer pay.** Use them only for the
     European firms that have no H-1B data.
5. **Minor sources**:
   - OpenQuant: 6 single user submissions, undated.
   - levels.fyi: Jane Street only, 3 records.

Non-spec values I added: `role: "all"` (pooled roles, not H-1B) and the extra fields `currency`, `base_local`,
`total_local`, `total_low_usd` and `total_high_usd`. Intern pay is annualized (weekly x52, monthly x12, hourly x2080),
and the posted figure is in the notes.

## Reliability

- **H-1B LCA: high for base pay, US only.** These are official DoL figures, but they are the *offered wage on the LCA*,
  not total pay, and an LCA is not a hire. Small n (fewer than 5) is common for funds outside the top 40, so check `n`.
  Known oddities:
  - **SIG**: the LCA median is $90,600 (n=52, mostly Bala Cynwyd "Quantitative Research Trading Associate/Analyst"),
    far below its posted $300k base for master's graduate systematic traders in New York. Don't treat SIG's H-1B figure
    as its market pay.
  - **HRT**: the LCAs are mostly "Core Developer" at $185k. The new-grad Algorithm Developer posting is $300k.
  - **Optiver, DRW and Akuna**: the LCAs cluster at $140–150k, below their posted graduate bases. LCA wages can sit near
    the prevailing-wage floor.
  - **Jane Street and Five Rings**: a flat $300k for every role.
- **Quant Blueprint / Tradermath job postings: high.** These are posted base ranges from employer ads, which is good for
  new-grad comparison. Some ranges are wide, and "from $X" means a minimum only.
- **Quantt index: medium-low.** The ranges are bucketed and mostly drawn from Glassdoor. They are useful as a coarse
  graduate-pay ordering across 62 firms, including European firms.
- **UK accounts averages: medium.** The accounts themselves are audited, but entity scope varies:
  - G-Research's entity split doesn't reconcile. The article's combined £550k average against a headcount-weighted
    average of about £485k.
  - Millennium's UK group includes 552 admin staff.
  - HRT Europe has only 21 staff.
- **levels.fyi: low** for these firms. Jane Street's US SWE median is $300k, exactly equal to the H-1B base, and the
  per-level medians don't rise with level (L1 $367k, L2 $343k, L3 $450k, L4 $378k). I didn't collect more levels.fyi data.
  The levels.fyi 2025 year-end report had no trading firms in its page text.
- **OpenQuant: low.** It holds 6 single submissions and nothing else.

## Blocked / gaps

- No site blocked me.
- The eFinancialCareers roundup pages ("20 top electronic trading firms and what they pay in London", "20 of London's top
  hedge funds") don't expose their per-firm tables in page text, so only the per-firm articles were usable.
- No H-1B data found:
  - **Millennium Management**: no employer name like it exists in h1bdata's name list.
  - No 2024/2025 filings: QRT (QRT US Services LLC exists), XTX (only 1 in 2025), Lighthouse, Belvedere, DV Trading,
    Winton, LSV, Aquatic, Kershner, Linden, Great Point, ReadyState, Intech, Hehmeyer, Gresham, FNY and XR Trading.
- Not covered by any source: most of the Chinese, Indian, Middle Eastern and Nordic firms in candidates.tsv. Examples are
  Ubiquant, High-Flyer, Quadeye, AlphaGrep, Futures First, BHFT, Eqvilent, Danske Commodities, InCommodities and
  MFT Energy, plus Systematica, ISAM and Keyrock. None of them file US LCAs, and none appear in the sources used.
- Extra firms I added, which are not in candidates.tsv but are in known_firms.tsv: Jump Trading, Tower Research, Five
  Rings, Akuna, CTC, Old Mission, Radix, Headlands, PEAK6, Vatic, Geneva Trading, Group One and Citadel Securities. Each is
  flagged in its H-1B record's notes.

## Firms rated by sources but not in known_firms.tsv (match = null)

From the Quantt graduate pay index:
- Coatue Management (rank =13)
- Eisler Capital (=13)
- PIMCO (=44)
- Bank quant desks:
  - Goldman Sachs Strats & QIS, J.P. Morgan QR, and Morgan Stanley QDS & PDT (all =44)
  - Barclays QA, Deutsche Bank QR, and UBS QR & ETD (all =57)
