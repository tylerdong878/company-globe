# semi_cov19 wave 34: remaining semiconductor leads

Started 05:14 UTC (deadline 05:50). All fetches through tools/t.py (robots-aware, UA company-globe-research/0.1). Scripts in work/. No web searches used (0 of 3). No PDFs downloaded.

## raw.jsonl
- **AT&S** (materials; in scope by the wave-34 project decision on package substrates). Own site ats.net: /en/company/ (founded 1987; ~16,000 employees banner; leading supplier of high-end PCBs and IC substrates), /en/company/ats-worldwide/ (six production sites with street addresses: Leoben HQ, Fehring, Chongqing, Shanghai, Nanjangud, Kulim; sales support offices Düren, San Jose, Des Plaines, Taipei, Hong Kong, Tokyo, Bangalore, Solna, Seoul), /en/company/history/ (1987 merger of state-owned Austrian companies; 2008 switch to the Vienna Stock Exchange; 2025 sale of AT&S Korea), /en/investors/key-figures/ (headcount incl. contract staff "As of June 30, 2026: 14,939", used as employees). All read 2026-12-21 05:15 UTC. Pins: San Jose and Des Plaines US Census street matches; Tokyo GSI match to 赤坂五丁目4番 (block level); Leoben, Fehring, Nanjangud, Düren from en.wikipedia /wiki/ pages; others known_pins.tsv. Hong Kong ALS returned a different building (333 Canton Road), so city pin. Ticker not read, so funding_note names only the exchange.
- **Korea Circuit** (materials; in scope by the project decision). Own English site koreacircuit-en.imweb.me (linked from kcg.co.kr): products (HDI, package substrates FCBGA/FCCSP/SiP/CSP/PBGA, MLB), HQ and Plants 1-4 in Ansan. Korean history page kcg.co.kr/history: "1972 ㈜코리아써키트 설립" (stockanalysis says 1964; I used the firm's own 1972). Employees 1,370 from stockanalysis.com/quote/krx/007810/company/ (read 05:18 UTC; no date on the page). Confidence medium. Left out the "Overseas Networks" entries (Scottsdale, Singapore KCC Asia, Augsburg): they are named individual sales representatives, not Korea Circuit offices. Parent left null: Young Poong appears only in a "Family Site" list.
- **Kulicke & Soffa** (equipment). Not in any known_*.tsv (found by a name sweep). Own site kns.com: /company ("Founded on innovation in 1951"), the office list CSV behind /contact (/-/media/document/contact-us/pill-table-1-kns-offices_Updated24Nov26.csv: corporate HQs Singapore and Fort Washington, 18 site offices), investor.kns.com/FAQs (Nasdaq KLIC). 15 of 20 sites kept (all R&D/manufacturing sites plus the main sales offices; left out Shenzhen, Kaohsiung, Bangkok, Ho Chi Minh City). Pins: Fort Washington and Santa Ana US Census; Tokyo GSI full match (北品川一丁目3番12号); Berg TG geo.admin.ch street-and-number match (Andhauserstrasse 52, 8572); rest known_pins. Employees null: no figure on the firm's own pages (the usual source is its 10-K on sec.gov, barred).
- **Mattson Technology** (equipment; parent Beijing E-Town Semiconductor Technology, which we hold). mattson.com/about-us/ says it keeps "dedicated management, operations, research and development ..." and its Fremont HQ after the 2016 acquisition and BEST's July 2025 STAR Market IPO, so I treated it as a distinct brand. Founded 1988 in Fremont by Brad Mattson. 12 sites from /contact-us/worldwide-locations/. Pins: Fremont US Census, Tokyo GSI full match, Dornstadt en.wikipedia; rest known_pins. Employees null. **Human check:** whether Mattson should be a separate record or folded into the BEST record.

- **Raith** (equipment; electron-beam lithography). raith.com/company/about/ ("RAITH employs 500 people in 10 offices"; HQ Germany; undated, read 2026-12-21 05:28 UTC) and /company/locations-and-representatives/ (11 own sites: Dortmund HQ, Münster, Best, Eindhoven, Troy NY, Bangalore, Hong Kong, Seoul, Beijing, Shanghai, Køge (Xnovo, "a RAITH company"); distributors left out). Founded year not stated ("> 45 years of experience"), so null. Pins: known_pins plus en.wikipedia Münster, Køge and Troy, New York (Census found no match for 300 Jordan Road). Confidence medium: semiconductors are one of several sectors it serves (also research, photonics, quantum).

## rejected.tsv
Alif Semiconductor (acquired by ADI, Nov 2026), JX Advanced Metals (Metals & Recycling far larger by operating income), Taiyo Holdings (PCB solder resist), Japan Pure Chemical (plating chemicals for electronic components; borderline), Zhen Ding (PCB maker), Shennan Circuits (site did not answer), Lintec (printing materials largest), Heidelberg Instruments and Palomar Technologies (no headcount, listing or funding total), Plasma-Therm (not assessed), Ushio (HELD), Nissan Chemical (HELD), Advanced Energy (HELD), Qorvo (site 429; lead).

## Items for a human
- Ushio, Nissan Chemical, Advanced Energy: HELD with facts in rejected.tsv; each needs a revenue split by segment or market.
- Qorvo is in no known_*.tsv. qorvo.com answered 429, so I didn't retry it. Check whether Skyworks' acquisition of Qorvo has closed.
- Mattson Technology vs BEST (above). Japan Pure Chemical scope (above).
- AT&S employees 14,939 counts contract staff ("Incl. contract staff").
- Korea Circuit founding year: own site 1972 vs stockanalysis 1964.

- known_pins.tsv trap: its "Troy / US" row is Troy, Michigan (42.58, -83.14); Raith's Troy, New York site uses en.wikipedia /wiki/Troy,_New_York instead.

## Source reliability / blocks
- Mistake: a link loop on palomartechnologies.com passed a LinkedIn URL to t.get, which fetched linkedin.com/robots.txt (it refused us; no page was requested). No LinkedIn data used.
- Firms' own sites (ats.net, kcg.co.kr / koreacircuit-en.imweb.me, kns.com, mattson.com, jx-nmm.com, lintec-global.com, taiyo-hd.co.jp, netjpc.com, nissanchem.co.jp, ushio.co.jp, zdtco.com, advancedenergy.com, alifsemi.com): high.
- stockanalysis.com: medium (employees only).
- No answer to robots.txt (stayed away): www.scc.com.cn (Shennan Circuits), www.koreacircuit.co.kr, www.cwtc.com.tw (Chang Wah Technology), www.vpec.com.tw (Visual Photonics Epitaxy).
- HTTP 429: www.qorvo.com (not retried).

## Not reached (leads for the next wave)
- Unheld equipment names from the name sweep (05:26 UTC), not assessed: Evatec (Trübbach, private; about page has no headcount), Plasma-Therm, Trymax, inTEST, Pfeiffer Vacuum (semi share check), Yamaha Robotics/Shinkawa, Muehlbauer, Hirata, Mirae; diversified (likely out): Ebara, Nordson, Jenoptik, Mycronic, Canon, Nikon, Trumpf, Thermo Fisher.
- Unheld Taiwan materials: Chang Wah Technology (lead frames) and Visual Photonics Epitaxy, but their sites did not answer.
- Hoya, Toppan, DNP, Kyocera, AGC, Adeka: diversified, not checked.

## Cleanup
- Page-text extracts in work/*.txt deleted after parsing; dl/ holds only robots files. Finished 05:31 UTC.
