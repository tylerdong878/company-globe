# figures3 (aero round 5): headcount, founding years, funding totals

Output: `review.jsonl` holds 24 update records covering 24 of the 229 firms in `targets.tsv`: 7 `employees`, 12 `founded`,
and 5 funding totals (`funding_usd_bn` plus `funding_note`). `python ../check.py review.jsonl aero` reports 0 issues.
Each `reason` quotes the source and gives the figure's date, or the read date (2026-12-09) when the page has none.
`rejected.tsv` lists 24 figures I found and left out, with the reason.

## Records and sources

| Firm | Value | Source | Reliability |
|---|---|---|---|
| Mitsubishi Heavy Industries Aircraft, Defense & Space | 12,048 employees (31 Mar 2026) | MHI 2025年度 有価証券報告書, 連結会社の状況, segment 航空・防衛・宇宙 | high. Leaves out 1,243 temporary staff; the parent company alone has 8,471 |
| Kawasaki Heavy Industries Aerospace Systems Company | 6,054 (31 Mar 2026) | KHI 2025年度 有価証券報告書, 従業員の状況等, segment 航空宇宙システム | high, but see borderline calls |
| SKY Perfect JSAT | 767 (31 Mar 2026) | own company profile (会社概要) | high |
| IHI Aerospace | about 1,300 | own company outline (会社概要), no date | medium: rounded |
| ArkEdge Space | 181 (Sep 2025) | own company page, 社員数 incl. part-time staff | medium: includes part-timers |
| Shield AI | 2,400 | ZDNet Korea 2026-11-30, quoting its Korea country head ("more than 2,400") | medium: a news quote of an executive |
| X-Bow Systems | 500 | SiliconANGLE 2026-10-26 feature ("more than 500 employees", next to a quote from CEO Jason Hundley) | medium: a lower bound |
| Mercury Systems | founded 1981 | GLEIF creationDate 1981-07-14 (MERCURY SYSTEMS, INC.) | high |
| Liebherr-Aerospace | founded 1960 | GLEIF, Liebherr-Aerospace Lindenberg GmbH, 1960-06-08 | medium: the group's other unit (Toulouse) shows 1954-12-31 |
| Loar Group | founded 2011 | GLEIF, LOAR GROUP INC., 2011-12-20 | high |
| Paras Defence and Space Technologies | founded 2009 | GLEIF 2009-06-15 | high |
| Fleet Space Technologies | founded 2015 | GLEIF 2015-08-31 | high |
| Digantara | founded 2018 | GLEIF, Digantara Industries Pvt Ltd, 2018-12-19 | high |
| Raphe mPhibr | founded 2017 | GLEIF 2017-07-20 (registered in Noida, our HQ is New Delhi) | high |
| Harmattan AI | founded 2023 | GLEIF, Harmattan AI (Paris), 2023-07-25 | high |
| Hypersonica | founded 2023 | GLEIF, Hypersonica GmbH (Feldkirchen near Munich), 2023-11-17 | medium: suburb, not Munich proper |
| John Cockerill Defense | founded 2014 | GLEIF, JOHN COCKERILL DEFENSE (Ans), 2014-10-09 | medium: see borderline calls |
| Kraken Technology | founded 2020 | Companies House 13099283, incorporated 2020-12-24 as Kraken Marine Group Ltd | high |
| Hidden Level | founded 2018 | own site's JSON-LD foundingDate "2018-09" | medium |
| Kepler Communications | total > $650m | SiliconANGLE 2026-11-30 | high |
| Hubble Network | total $300m | SiliconANGLE 2026-09-23 | high |
| Pixxel | total $192m | SiliconANGLE 2026-09-07 | high |
| Muon Space | total > $386m | SiliconANGLE 2026-08-20 | high |
| Hadrian | total > $500m | SiliconANGLE 2025-07-17 | medium: a later round could exist |

## Method (scripts in `lib/`)

- `sa_scan.py`: SiliconANGLE WordPress REST search for 147 private firms. It keeps sentences on totals, headcount and
  founding from articles that name the firm. Log: `sa_log.txt`. This was the best source for funding totals, but most
  articles give only the round, not a total.
- `crawl.py`: each firm's about, company and careers pages plus same-host links (Japanese and Korean keywords too). It greps
  headcount and founding phrases and JSON-LD. Logs: `jp_log.txt`, `kr_log.txt`, `crawlA/B/C_log.txt` (112 firms).
  It found little: most startups state no headcount, and many sites render with JavaScript.
- `pdf.py`: downloads a report after a robots check, then pdftotext and grep. **pdftotext needs `-enc UTF-8`**: its
  default Latin-1 output drops all Japanese text. With that flag, KHI's and MHI's 有価証券報告書 read fine.
- `wiki2.py`: English Wikipedia infobox Founded and Employees rows, with each citation's text and URL (133 pages,
  `wiki_log.txt`). Only Shield AI's cited figure was usable. The other cited rows were too old or cited SEC, LinkedIn or
  Sifted (see `rejected.tsv`).
- `gleif.py`: GLEIF full-text search for 53 firms still missing `founded` (`gleif_out.json`). I matched each record by
  legal name and city against our HQ.
- `peek.py`: windows around keywords on single pages (register pages, IR library pages, articles).
- I used 0 web searches.

## Borderline calls for a human

- **Kawasaki Aerospace Systems Company:** the 有報 table I read is in 第4 提出会社の状況, so 6,054 is the parent company's
  segment headcount. It doesn't include aerospace staff at subsidiaries. That suits an internal company, but MHI's figure
  is consolidated (12,048), so the two aren't counted the same way.
- **MHI ADS:** I used the consolidated segment (12,048) rather than the parent-only figure (8,471).
- **John Cockerill Defense:** 2014 is the Ans entity's registration date. I didn't check whether the business existed
  earlier under another name.
- **Liebherr-Aerospace:** I used the Lindenberg GmbH date (1960) because our HQ is Lindenberg.
- **Shield AI / X-Bow:** both figures come from news articles ("more than"), not the firms' own pages.
- **Founded for divisions** (MHI ADS, Kawasaki, Subaru, ShinMaywa): no source states a founding year for the division
  itself. I didn't use the parent's founding year (MHI: "1884年の創立").

## Blocked, refused or unreadable (not worked around)

- leonardodrs.com home page: 403. LIG's 사업보고서 attachment is behind a `javascript:` link. KAI's annual and ESG report
  pages list no PDF links (they render with JavaScript).
- The Subaru (ms_95.pdf) and ShinMaywa (102_4_FR.pdf) 有価証券報告書 PDFs give no text to pdftotext, even with UTF-8 output.
- I skipped the hosts round 4 listed as refused.

## Not reached (still missing)

- **Listed, employees:** the US firms (Kratos, AeroVironment, Ducommun, Planet, EchoStar, Moog, Spire, Hexcel, Iridium,
  HEICO, TransDigm, Triumph, Archer, Virgin Galactic, Voyager, BlackSky, Red Cat, Sidus and others). Their own about
  pages state no headcount, and their 10-K copies sit on Q4 or blocked IR sites. The Korean small caps (Firstec, Victek,
  Contec, Innospace, Lumir, Nara Space, APSI) don't state headcount on their sites. **Next step:** Korean 사업보고서 come
  as PDFs only through JavaScript, so DART would be the route if its robots.txt allows it. ACSL, Axelspace and iQPS have
  有報 or company pages without a headcount, or ones loaded by JavaScript.
- **Founded:** Viasat, Karman, BlackSky, CHAOS, Sidus, Red Cat, Air Industries, Diehl Defence, Beyond Gravity, Quickstep
  and most US startups (none has an LEI). The Swiss H55 and the German Stark aren't in GLEIF.
- **Funding totals:** most private firms. Their SiliconANGLE articles give only the latest round (Saronic, CesiumAstro,
  True Anomaly, Xona, Gallatin, Impulse, Starcloud, Hermeus, Defense Unicorns, Divergent, Kraken, D-Orbit, Singularity).

## Files

- `review.jsonl`, `rejected.tsv`, `NOTES.md`.
- Logs and snippet outputs: `sa_log.txt`, `sa_out_all.json`, `jp_*`, `kr_*`, `crawl*_out.json`, `wiki_out.json`,
  `gleif_out.json`. Inputs: `*.json`, `p*.json`, `add*.jsonl`.
- Raw PDFs were deleted after parsing (`dl/pdf` removed). `dl/robots/` holds the cached robots files.
