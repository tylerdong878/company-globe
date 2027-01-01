# figures: semiconductors wave 10 (semi_figures3) notes

All pages read on 2026-12-16 (UTC). Web searches used: 0.

## Method

- `work/rep.py`: one robots-aware pass (tools/t.py for pages, a curl downloader that checks robots.txt for each host
  and redirect, 1.1 s per host) over 67 targets with websites (US 10-K-only firms, Magnachip, Camtek and Innoscience's
  site left out). For each firm: home page, up to ~15 investor/report/ESG pages, then the two newest annual/ESG/
  sustainability PDF links found, read with pdftotext (raw mode, NFKC) and searched for employee phrases.
  Innoscience was tried through HKEXnews (its own /mtsc/uploads path is disallowed by robots.txt).
- A first launch that used curl's `-k` flag was refused by the session's permission check; the flag was removed and
  the script run once without it (no TLS workarounds were used).
- Second batch: the remaining 125 non-US targets with websites, same script (`work/rep2.jsonl`). Both runs were
  harness-managed foreground commands that finished on their own; no processes left running.
- PDFs and text were deleted after parsing; extracts kept in `work/rep.jsonl`, `work/rep2.jsonl`, `work/hits*.txt`.

## Sources and reliability

- **HKEXnews (high):** Innoscience 2025 annual report, 1,359 at 31 Dec 2025 (function rows sum checked).
- **Firms' own ESG/sustainability reports (high, dated):** UTAC 11,577 (31 Dec 2025, includes 1,780 temporary),
  Phison 4,913 (group, 31 Dec 2025), Nuvoton 3,723 (2025 ESG report company overview), VisEra 1,550, MPI 2,336
  (group; parent 2,046), GMM 302, Jih Lin 281, MOSPEC 33, JF Technology 166 (30 Jun 2025), Amazing Microelectronic
  132 (end of 2024, the newest report found).
- **Firms' own annual reports (high):** Parade 775 (English AR 2025), SiS 188 (從業員工 table, consolidated per its note),
  Sensortek 210 (從業員工 table, rows sum checked), GlobalWafers 7,061 (direct 4,227 + indirect 2,834),
  Raydium 999 (2025 column of the annual report's energy-intensity table).
- Lower bounds not recorded: Taiwan Semiconductor "more than 1,462", Inari "more than 6,000".

## For a human

- **GlobalWafers 7,061:** the text read does not say whether the table is consolidated or company-level.
- **Raydium 999** comes from the energy-intensity table's 員工總人數 row, not the 從業員工 table.
- **MOSPEC 33** covers only its Tainan Xinshi plant, per the report; small for a listed IDM, but it is what the report says.
- **UTAC 11,577** includes temporary staff; **MPI 2,336** is the group figure (parent 2,046).
- **Taiwan Semiconductor:** 1,396 full-time staff in Taiwan and China (2025) is partial scope; not recorded.

## Not reached / dead ends

- Most Taiwanese and Korean IR pages link to MOPS/DART rather than hosting PDFs, so the crawl found no report for them.
- Founded: all firms with new headcount already have `founded` in data/semi; no founded work was done.
- Japanese firms (Ibiden, Stella Chemifa): no PDF links found again. Wrapped up early when the coordinator asked.

## Result

`review.jsonl`: 16 `update` records, all set `employees`. `rejected.tsv`: see file. Web searches: 0.
