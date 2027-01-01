# figures_multi (wave 13): headcount and founding year for semi, aero and tech targets

Started 14:02 UTC, deadline 14:40 UTC. Read date for undated pages: 2026-12-17. Web searches: 0.

## Method
- `lib/scan.py` (PID 1906): for every semi and tech target with a website (391), fetch the home page through `tools/t.py`
  (robots-aware, 1.1 s per host), then up to 5 same-domain about/company/careers/investor links (chosen by URL path), and grep
  for headcount sentences (English, Chinese, Japanese, Korean, German, French, Italian, Spanish, Polish), JSON-LD
  `numberOfEmployees`/`foundingDate`, and founding phrases for firms whose `founded` is empty in data/<dataset>. Hits reviewed by hand.
- `lib/scan2.py` (PID 2794): second pass over targets without an accepted figure; picks links by anchor text instead
  (회사소개, 회사개요, 公司簡介, 会社概要, About, Company ...), up to 6 pages.
- Aero targets were left out of the scans: wave 11 already ran the same kind of crawl over every aero target.
- Companies House (`lib/ch.py`, `lib/ch2.py`, `lib/chpdf.py`): Paragraf (09889431), Pragmatic Semiconductor (07423954),
  Thought Machine Group (11114277) and Hi Bob Limited (09787994) file only PDF accounts (no iXBRL); the 2025 PDFs are
  image renders (PDF-1.1, no text layer), so no headcount. PDFs deleted.
- Stopped early on the coordinator's wrap-up order (usage cap), about 14:10 UTC. scan.py had 389 of 391 firms done and
  scan2.py 303+; both were stopped by PID (1906, 2794). Only part of scan2's hits were reviewed.

## Results
- `review_semi.jsonl` and `review_tech.jsonl` (checker: 0 issues each; counts in the final reply). No aero records.
- Almost every headcount is an undated "N+" or "over N" figure on the firm's own page, so `reason` carries the read
  date 2026-12-17. Dated ones: OBIC 2,256 (consolidated, 31 Mar 2026), DB HiTek about 2,000 (2024 basis),
  SS&C 29,000 (page marks its 40th year, 2026).

## Borderline calls for a human
- **JSON-LD figures** (the site's own Organization metadata, not visible text): Dayforce 9,600, Mews 1,300,
  Animoca Brands 600, Ambiq Micro 200 ("200+"). Drop them if structured metadata doesn't count as a stated figure.
- **Manhattan Associates:** home page says "over 4,150 employees", the Careers page "over 4,500"; I used 4,150.
- **Tata Electronics 45,000:** "employees across all plants" on an environment page; it likely includes its
  electronics-assembly plants, not only semiconductors.
- **Samco 200:** the English site says "nearly 200 employees" (could be old text; a 有報 would give an exact figure).
- **Allegro MicroSystems founded 1990:** from "innovate with purpose since 1990" on its About page.
- **Sitronix 600:** from a founder letter ("grown to over 600 people"), undated.
- **DB HiTek:** "약 2,000 명" (about 2,000), 2024 basis.

## Not reached
- About 25 of scan2's hits (the tail of `show2.txt`) were not reviewed; `scan2.jsonl` holds them for a follow-up.
- Aero targets (wave 11 crawled them all); Korean firms' DART reports and Taiwan MOPS/doc.twse (robots, per earlier rounds).
- Japanese 有報 PDFs for Samco, Stella Chemifa, TESEC; cninfo/HKEX for the Chinese targets (Inspur, Zhaoxin, YMTC are unlisted or group-level).
- Big US tech (Cisco, Google, HP Inc., Apple, Dell, Meta ...): no own-page headcount found in the crawl (pages built with scripts, or 403).
- Companies House: the UK targets file image-only PDF accounts (see Method).

## Files
`review_semi.jsonl`, `review_tech.jsonl`, `rejected.tsv`, `NOTES.md`, `pids.txt`; scripts `lib/scan.py`, `lib/scan2.py`,
`lib/show.py`, `lib/rec.py`, `lib/ch.py`, `lib/ch2.py`, `lib/chpdf.py`; raw hits `scan.jsonl`, `scan2.jsonl`, `show.txt`, `show2.txt`.
