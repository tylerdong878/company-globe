# semi_cov16 wave 31: remaining semiconductor leads

Worked 08:27-08:36 UTC (deadline 08:46). Web searches used: 4 of 4. Page fetches through tools/t.py (robots-aware, UA company-globe-research/0.1). Two PDFs (a Hansol Chemical research note on stock.pstatic.net and Tokuyama's 2Q FY2026 results summary) were fetched with curl after t.get had read each host's robots.txt, converted with pdftotext and deleted at once. dl/ holds only robots files; work/ holds my scripts.

## Outputs
- raw.jsonl: 0 records (empty file; check_raw_semi.py: 0 issues). No lead cleared both the market-cap bar and a sourced main-business test.
- review.jsonl: 2 lines (check.py semi: 0 issues): Openchip employees; Sumitomo Bakelite +7 overseas offices.
- rejected.tsv: 10 lines (Mitsui High-tec, Foosung, Duk San Neolux, Duksan Hi-Metal, Kanto Denka Kogyo, Optorun, Tokuyama left out; Simmtech, Kinik, Hansol Chemical HELD).

## Market-cap source (task item 2)
- stockanalysis.com quote pages (robots allowed via t.get) state market cap, revenue, employees, founding year and industry for KRX/KOSDAQ, TSE and TWSE listings. Read 2026-12-20 08:28-08:34 UTC. Figures are in local currency; the USD equivalents in rejected.tsv are rough conversions (about 1,450 KRW, 150-155 JPY and 31-32 TWD per USD), not figures from the source.
  - Simmtech KRW 4.21T (over USD 1bn) - HELD, see below.
  - Kinik TWD 94.23B (over USD 1bn) - HELD, see below.
  - Mitsui High-tec JPY 145.47B (just under USD 1bn), Foosung KRW 1.02T (about USD 0.7bn), Duk San Neolux KRW 464B, Duksan Hi-Metal KRW 358B, Kanto Denka JPY 97B, Optorun JPY 86.6B: all under the bar.
- companiesmarketcap.com did not list these firms (wave 29), so stockanalysis.com is the usable source.

## Items for a human
- Openchip (review): about page says "2025. Intensive R&D Over 200 professionals, mostly in R&D." I set employees 200 as the task asked, but the held record already shows 300: keep 300 if it has its own newer source.
- Simmtech: market cap and 3,013 employees fine; it makes package substrates and module PCBs, the same profile as Daeduck, which was ruled out. Needs the same scope call (substrates as materials vs PCB-maker exclusion).
- Kinik: market cap TWD 94.23B, 1,643 employees, founded 1953, HQ No. 64 Zhongshan Road, New Taipei City. A web search said its 1Q26 investor presentation puts semiconductor industries at about 80% of 2025 revenue (CMP diamond disks 31%, reclaim and test wafers 46%), but the only copy found is on financialreports.eu, whose robots.txt bars us; kinik.com.tw is a JS shell; taiwannews.com.tw and semi.org answer 403. If Kinik's own IR deck can be read, it qualifies as `materials` (reclaimed wafers, CMP pad conditioners).
- Hansol Chemical: still no sales split by end market. The 2026-05-19 research note (stock.pstatic.net/stock-research/company/66/20260519_company_41517000.pdf) gives 2025 sales KRW 884bn and 1Q26 KRW 231.9bn, and its title says semiconductor sales growth offset the QD decline, but its segment table (fine chemicals / electronic and battery materials / paper and environmental / Hansol Electronic Materials / Tapex) did not parse cleanly and has no semiconductor share. The DART business report's sales-by-product table is the place to settle it.
- Tokuyama left out: its 2Q FY2026 results summary shows Chemicals (about JPY 52bn for the half) well ahead of Electronic & Advanced Materials (JPY 19-29bn).
- Sumitomo Bakelite offices: seven of about twenty overseas group sites added (Suzhou, Singapore, Kaohsiung, Shanghai, Nantong, Wuxi, Ghent) at city-centre pins from known_pins.tsv, street addresses kept; Genk (Europe NV) was skipped only because known_pins.tsv has no Genk pin.

## Source reliability / blocks
- stockanalysis.com: allowed; profile pages are third-party summaries (S&P-style descriptions); used for market cap and as a pointer, not for main-business calls.
- asiae.co.kr (English): allowed; analyst-forecast articles, no segment split.
- stock.pstatic.net: allowed; Korean research PDF, table layout breaks in pdftotext.
- tokuyama.co.jp, sumibe.co.jp: allowed.
- Blocked or refused: home.imeritz.com and www.ooc.co.jp (robots.txt no answer), financialreports.eu (robots bars us), taiwannews.com.tw and semi.org (403), siliconangle.com REST search (403 on 2026-12-20 08:33 UTC, after one empty pass), en.wikipedia /wiki/Kinik_Company (404).

## Not reached
- Chip startups with a USD 50m+ round since 2024: SiliconANGLE's REST search returned 403 this round; not reached.
- Kinik's own IR presentation or annual report (TWSE MOPS) for the segment split.
- Hansol Chemical DART business report.
- Osaka Organic Chemical, Pulsic (robots no answer), SmartKem (captcha), Semron (robots bars us): unchanged.
- Sumitomo Bakelite North American sites (page section not read in full).

## Late addition (08:35 UTC)
- Kinik own site: www.kinik.com.tw redirects to /zh-tw/; /en-us/ is an Angular shell whose menu is built in JS (static links: an old ESGReport2022.pdf, ir@kinik.com.tw, contact page template). No IR deck reachable statically; /en/investor is 404. zh.wikipedia /wiki/中國砂輪 is 404. The fourth web search found no copy of the 1Q26 deck on a host we may read. Next round: TWSE MOPS investor-conference filings for 1560, or the zh-tw site's JSON endpoints if robots allows.
