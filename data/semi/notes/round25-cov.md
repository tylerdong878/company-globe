# semi_cov14 wave 29: remaining semiconductor leads

Worked 07:49-07:53 UTC (deadline 07:59; started 07:49, so a very short round). Web searches used: 0 of 4. All page fetches through tools/t.py (robots-aware, UA company-globe-research/0.1); US addresses geocoded with the US Census geocoder (street-and-number match). No downloads kept (work/ holds only my scripts).

## Records
- raw.jsonl: 1 record (Tachyum). Checker check_raw_semi.py: 0 issues.
- rejected.tsv: 3 HELD lines (Daeduck Electronics, Hansol Chemical, Sumitomo Bakelite).

## Tachyum (project decision: in scope)
- Offices from tachyum.com/contact/ (read 2026-12-20): Sunnyvale (830 Stewart Drive, Suite 218), Las Vegas (8275 South Eastern Ave, Ste 233), Bratislava (Savoy Offices, Mostova 4), Kaohsiung (DaoTeng International Business Hub, 28F, No.251 Minquan 1st Rd). US pins are Census street matches; Bratislava and Kaohsiung are city centres from en.wikipedia.
- Funding: release of 2025-10-14 (tachyum.com/media/press-releases/2025/10/14/tachyum-signs-220-million-funding-and-500-million-purchase-order/): "With a total of more than $300 million invested over three funding rounds"; stored as 0.3.
- Founders: the homepage and the 2023-01-03 release call Dr. Radoslav Danilak "Co-founder", so founders = ["Radoslav Danilak", "and others"].
- HUMAN CHECK: HQ set to Las Vegas because the press releases are datelined LAS VEGAS; the contact page lists Sunnyvale first under "Our offices in the US" and names no HQ. Founded year and headcount not stated by any page read (no en.wikipedia article: /wiki/Tachyum is 404).

## Source reliability
- tachyum.com: robots allowed; press-release listing loads by JS, but /en-us/sitemap.xml lists every release URL.
- companiesmarketcap.com: robots allowed; country list pages give market caps (Korea page 1-2, Japan page 3-4 read).
- sumibe.co.jp/english/ir/segment/: segment names only, no figures in static HTML.

## Not reached (leads for next round)
- Sagence AI, Snowcap Compute (recheck for a round after the June 2025 USD 23M seed), Simmtech, Duksan, Foosung, Mitsui High-tec (not found on companiesmarketcap Korea p1-2 / Japan p3-4 scans: check other pages or their own IR), Tokuyama, Kinik.
- Hansol Chemical and Sumitomo Bakelite segment splits; Daeduck PCB-vs-substrate call.
- Openchip, Osaka Organic Chemical, SmartKem, Racyics, Semron, Pulsic, Cambridge Mechatronics, CG Semi (older round9 leads) not touched.

## Late addition (07:52 UTC)
- companiesmarketcap.com scan: Tokuyama USD 1.66B (Japan p6; HELD, main-business check needed). Simmtech, Duksan, Foosung, Mitsui High-tec and Kinik did not appear on Korea pages 1-2 (page 3 is 404) or Japan pages 2-6, so the list states no market cap for them; the USD 1bn bar is unconfirmed for all four.
