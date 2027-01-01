# Wave 50: tech_cov_q (continuation of wv49/tech_cov_p)

No background processes were started. Web searches used: 2 of 2 (PowerSchool/Bain completion; Alteryx completion release).
Finished at about 11:55 UTC, before the 12:25 deadline. I stopped because I had passed the brief's soft budget of about 50 tool calls.

## Outcome
- raw.jsonl: 5 records. `python ../check_raw_tech.py raw.jsonl`: 0 issues.
  Teradata, Envestnet, Alteryx, Weibo, WEX.
- rejected.tsv: 15 lines (plus header). Seven are firm "below the bar" calls: Autohome, Weimob, XD Inc., Zhihu and Ming Yuan Cloud, all from HKEXnews annual reports, plus Duolingo and Doximity on year-end market caps. The other eight are still unsettled or not reached: PowerSchool, Euronet Worldwide, Western Union, Vipshop, iQIYI, Discord, Jamf and Qifu Technology.
- review.jsonl: none.

## How the bar was met
- Teradata: bar 3. Its own 2025 ESG Report ("Teradata at a glance", year-end 2025) says '~5,000 global employees'. **Borderline:** '~5,000' is an approximation that sits right on the threshold. A human may prefer to hold it. Confidence medium.
- WEX: bar 3. Its own 2025 Sustainability Report key-figures panel says 'Approximately 6,600 Employees' in about 15 countries. The PDF text layout is jumbled, but the numbers line up with their labels.
- Weibo: bar 3. Its HKEXnews Annual Report 2025 (stock 9898) says 'We had 5,268, 4,982 and 5,651 employees, respectively as of December 31, 2023, 2024 and 2025'. Note: this HK annual report is the same document as its 20-F. TASK.md named HKEXnews annual reports as the route, so I used it.
- Envestnet: bar 2. Its own article (envestnet.com/financial-intel/..., datePublished 2025-02-13) says 'the completed acquisition of Envestnet by Bain Capital in a transaction valued at approximately $4.5 billion'.
- Alteryx: bar 2. Its own releases give $4.4bn including debt (agreement, 18 Dec 2023) and completion on 19 Mar 2024.

## Sources and how reliable they were
- Own sites: Teradata office-location pages gave the street addresses, and its ESG PDF gave headcount, HQ and the founding year. WEX's locations page lists 19 offices; I kept 15 and left out Rome, Breda (Go Fuel Card), Manchester and Madurai. Envestnet's home-page Organization JSON-LD gives 1000 Chesterbrook Blvd, Suite 250, Berwyn PA. Its @id oddly points at navyfederal.org (a template glitch), but the block is Envestnet's own organisation entry. Alteryx's own newsroom has both deal releases. Good.
- HKEXnews: the prefix.do and titleSearchServlet.do JSON endpoints, then the PDF. This works well and in bulk (scripts/hk.py, scripts/hk2.py). It gives headcount for any HK-listed firm in one call.
- stockanalysis.com market-cap pages show only year-end caps for free (quarterly data is paid). Duolingo: $14.26bn at end-2024, $8.11bn at end-2025. Doximity: $9.97bn at end-2024, $8.34bn at end-2025. Neither has a dated 2025-2026 figure of $10bn or more.
- en Wikipedia: used only for founders, founding year and HQ cross-checks: Teradata (no founders in the infobox), Envestnet, Alteryx and WEX. No Wikipedia headcount was used.
- The Bain Capital news page (baincapital.com/news/...) was readable; its sitemap is robots-denied (wave 49).

## Borderline calls for a human
- Teradata: employees 5000 from '~5,000' (see above). Founders are empty: neither the infobox nor any own page I read named them. Products are empty. Lahore was left out because no Wikipedia pin was parsed. The Atlanta office is written as Peachtree Corners, the address city. The Pune and Munich pages gave no parsable address, so those two offices are city-only.
- WEX: founders empty ('founded 1983 as Wright Express Corp.' per Wikipedia, which names no founder). Products empty. Tag 'fleet_cards' is not in the example list.
- Weibo: parent written as 'Sina Corporation' (the report says 'SINA, our parent'; Sina itself was rejected in wave 36 as a media group). Founders empty: SINA launched Weibo in August 2009, so it was a unit at founding. native_name null, because the PDF's Chinese text was garbled. Shanghai and Tianjin come from 'Our employees are mainly based in Beijing, Shanghai and Tianjin', not from an office list.
- Envestnet: HQ only. careers.envestnet.com answered 403. employees null (Wikipedia's 3,100 for 2023 was not traced). funding_note gives no month for the valuation, because the agreement and completion dates were not on the page I read. It only says the deal was complete by Feb 2025. Products 'MoneyGuide' is named on its own why-envestnet page. Tags 'wealth_management' and 'financial_software' are not in the example list.
- Alteryx: HQ only. There is no own locations page (404), and the contact page lists no offices. HQ Irvine comes from Wikipedia and the release datelines. It markets itself around AI, but it was founded in 1997 as analytics software, so I put it under dev_cloud. Tag 'analytics' is not in the example list. Product 'Alteryx One' comes from its site navigation.

## Blocked or refused (this wave; recorded in refused.txt)
- 403: careers.envestnet.com, ir.vip.com, ir.iqiyi.com, ir.euronetworldwide.com. They probably share one IR vendor.
- Robots: corporate.westernunion.com robots.txt answered 503, so I stayed away. marketbrief.edweek.org and bizjournals.com deny us in robots.txt.
- www.powerschool.com returned near-empty bodies (212 bytes for /news/, 918 for /company/), so I stopped contacting it.
- kedglobal.com: /search?keyword= is 404, and the home page has no search form (JavaScript-driven). It is not usable for the Korean valuations.

## Not reached / still open
- PowerSchool: needs an allowed completion source (Oct 2024) and a stated HQ (Folsom, CA, per the release dateline only).
- Euronet, Western Union: no own-page headcount found. The IR host refuses us, and WU's corporate site has a 503 robots file.
- Vipshop, iQIYI: not HK-listed, and their IR hosts refuse us.
- Discord (2021 valuation source), Jamf (completion), Duolingo and Doximity (an intra-2025 cap source would need a search).
- Qifu Technology: rerun hk2.py with a tighter headcount regex ('D. Employees').
- Wave-45 leftovers untouched: Yanolja, Kakao Mobility, Karrot, Sky Mavis and Akulaku valuations; Insta360 headcount; Seismic details; Patreon and Sorare headcounts.
- More HK-listed candidates could be screened in bulk with scripts/hk2.py. Tuya (2391), Yeahka, Mobvista and China Literature were not screened. China Literature is probably out as a publisher.

## Files
- scripts/ws.py, fx.py, smap.py, wpin.py, gh.py: copied from wave 49 with the folder path changed. ws.py now matches refused.txt entries by whole host or dot-suffix, and has a few more barred hosts. refused.txt was seeded from the brief's lists; there is no bare 'ashbyhq.com' entry.
- scripts/pdfg.py: robots-aware PDF fetch, then pdftotext and grep; it deletes the download. scripts/hk.py and hk2.py: HKEXnews annual-report finder and headcount grep. scripts/wr1.py to wr5.py: record writers. scripts/kf.py: a one-off KED Global form probe.
- w*.out, sm*.out, p*.out, hk*.out, gh.out and pins.out are fetch extracts. No raw downloads are kept; dl/ holds robots files only.
