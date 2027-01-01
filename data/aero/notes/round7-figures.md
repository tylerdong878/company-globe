# aero_figures (wave 7): headcount and founding years

Output: `review.jsonl` has 16 update records: 14 `employees` and 2 `founded`. They cover 16 of the 227 firms in
`targets.tsv`. `python ../check.py review.jsonl aero` reports 0 issues. Each `reason` quotes the source and gives the
figure's date, or the read date (2026-12-14) when the page has none. `rejected.tsv` lists the figures and candidates
I checked and left out.

## Records and sources

| Firm | Value | Source | Reliability |
|---|---|---|---|
| China Electronics Technology Group | 239,000 (page of 10 Oct 2025) | cetc.com.cn 单位简介: 员工总数23.9万人 | high: own page, dated |
| Moog | 13,500 (FY to 27 Sep 2025) | 2025 Annual Report PDF on moog.com ("more than 13,500 employees") | high, lower bound |
| Albany Engineered Composites | 4,400 | AEC page on albint.com ("Join the more than 4,400 employees") | medium: see borderline calls |
| Cochin Shipyard | 3,542 (31 Mar 2025) | Annual Report 2024-25 ("Total workforce as on March 31, 2025") | high: see borderline calls |
| Ducommun | 2,130 (31 Dec 2025) | 2025 Annual Report PDF on ducommun.com | high |
| Hellenic Aerospace Industry | 1,380 | own HR page ("amounting to 1,380 employees"), undated | medium |
| John Cockerill Defense | 600 | own site key figures ("600 colleagues"), undated | medium |
| Israel Shipyards | 500 | own About page ("500+ Employees"), undated | medium |
| Electro Optic Systems | 436 (31 Dec 2025) | 2025 Annual Report, workforce table total | high |
| Creotech Instruments | 350 | own home page ("350+ Team members"), undated | medium |
| Axelspace | 200 | own home page ("more than 200 professionals"), undated | medium |
| APT Satellite | 127 (30 Jun 2026) | Interim Report 2026 on HKEXnews | high |
| Kraken Technology | 59 (2025 average) | Companies House iXBRL accounts of Kraken Works Ltd (10685053) | medium: see borderline calls |
| Horizon Aircraft | 50 | own Our Story page ("50+ Employees"), undated | medium |
| Star Catcher Industries | founded 2024 | own news-page boilerplate | high |
| TCab Tech | founded 2021 | English Wikipedia article text ("founded in May 2021") | medium: not the firm's own page |

## Method (scripts in `lib/`)

- `crawl.py` + `f.py`: home page, then same-site links matching about/company/investor/report keywords (2 levels, 7-12
  pages per firm), robots-checked through `tools/t.py`. Greps headcount and founding phrases in 12 languages, JSON-LD,
  and report PDF links. 208 firms in four groups, plus 11 re-seeded with IR or Chinese home pages (`g1-g5.json` -> `c1-c5.jsonl`, logs `c*.log`).
  Known bug: the same-site test compares the last two host labels, so on .co.jp / .com.cn hosts it can wander onto
  other sites (it reached Yahoo Finance Japan from ACSL's IR page). Nothing from those pages was used.
- `pdf.py` / `peek.py`: robots-checked PDF download, `pdftotext -enc UTF-8`, grep or windowed print, then delete.
- HKEXnews title search (prefix.do + titleSearchServlet.do JSON; robots.txt 404 = no rules) found APT Satellite's
  reports.
- Companies House filing-history pages and `format=xhtml&download=1` iXBRL accounts (Kraken).
- `wk.py`: English Wikipedia infobox and body founding lines for 23 firms missing `founded`; 17 had no article.
- Web searches: 2. TransDigm (found only other firms' q4cdn PDFs; transdigm.com overview page returned 403) and
  Bombardier (found the 2025 Financial Report URL, but bombardier.com served our fetcher an 83-character stub, so I
  could not read it and did not use the search summary's 18,900).

## Borderline calls for a human

- **Cochin Shipyard:** 3,542 is the report's "Total workforce" headline and includes 1,401 non-permanent staff (BRSR:
  894 employees + 2,647 workers). Permanent staff alone are 2,140 (695 employees + 1,445 workers). Round 4 used Zen
  Technologies' employees-only figure; pick one convention.
- **Kraken Technology:** 59 is the 2025 average of Kraken Works Ltd, the operating subsidiary at the group's
  registered office. The parent Kraken Technology Group Ltd reports 0 employees and says the option holders are employed
  by a subsidiary. I didn't check whether other subsidiaries employ staff. Kraken Works was incorporated in 2017,
  while the dataset's founded year (2020) is the holding company's.
- **Albany Engineered Composites:** the sentence sits on the AEC page beside AEC's "9 Facilities - 4 Countries", but it
  may describe all of Albany International.
- **TCab Tech founded 2021:** from Wikipedia article text; I didn't check the citation.
- Undated own-page figures (HAI, John Cockerill Defense, Israel Shipyards, Creotech, Axelspace, Horizon) carry the read
  date.

## Blocked, refused or unreadable (not worked around)

- Bot walls or odd statuses: transdigm.com 403, bombardier.com PDF stub, heico.com 202, gilat.com 307, iai.co.il and
  rafael.co.il status 247, he360.com 403, edgegroup.ae 403, motorsich.com 403, hondajet.com 403, iridium.com 403.
- robots.txt unreachable or barring us: hexcel.com (deny), triumphgroup.com (deny), space42.ai (deny),
  ramon.space (deny), arcadefense.com.tr (deny), yuzhnoye.com (deny), and no answer from csgc.com.cn,
  norincogroup.com.cn, chinasatnet.com.cn, i-space.com.cn, adaspace.com, cas-space.com, tcabtech.com, dorbit.space,
  divergent3d.com, mke.gov.tr (part). dart.fss.or.kr and doc.twse.com.tw disallow us; I didn't use them.
- Companies House PDFs with no text layer: Martin-Baker (accounts to 31 Mar 2026, filed 10 Dec 2026) and Vertical
  Aerospace Group Ltd (to 31 Dec 2025). No OCR.
- ACSL: the 有価証券報告書 link the crawl found is a Yahoo Finance Japan copy with no text layer; not used.

## Not reached (still missing)

- **Listed, employees:** Kratos, AeroVironment, TransDigm, HEICO, Hexcel, Iridium, EchoStar, Planet, Spire, Archer,
  BlackSky, Virgin Galactic, Voyager, Loar, Red Cat, Sidus, Bombardier, Magellan (only a 2022 annual report is
  linked), Telesat, Figeac (site gives only JSON-LD founding data), INVISIO (investor page 404), Terma, KAI, LIG,
  Korean small caps, AIDC, PIESAT (annual report would be on static.sse.com.cn, which allows us, but I had no URL),
  iQPS, Astroscale, ideaForge, DCX, GRSE, Hindustan Shipyard.
- **Next step:** Moog and Ducommun show some US firms host their annual-report PDF on their main domain; the Q4-hosted
  ones need the PDF URL. Japanese firms: EDINET (robots allows) would need its API key. PIESAT: SSE announcement
  search. Chinese SOEs (CASC, COMAC, AECC): their Chinese 集团简介 pages, not reached by the crawl from the home
  pages (JavaScript menus).
- **Founded:** most US startups still missing; none of the 23 Wikipedia lookups other than TCab gave a usable year.
- Group 3's last firms (Parker Aerospace, Sierra Space, Subaru Aerospace Company) weren't crawled before I stopped it.

## Files

- `review.jsonl`, `rejected.tsv`, `NOTES.md`; `pids.txt` (crawl PIDs 2939-2942 and 4100; all exited or stopped by PID).
- `lib/`: `f.py`, `crawl.py`, `pdf.py`, `peek.py`, `show.py`, `wk.py`; inputs `g*.json`, `p1.json`, `pk*.json`,
  `apt.json`, `mb.json`, `vert.json`, `wk.json`; outputs `c*.jsonl`, `pdf_out.jsonl`, `wk_out.jsonl`.
- Raw downloads were deleted after parsing; `dl/robots/` holds the cached robots files.
