# semi_cov11 wave 25: remaining semiconductor leads

Worked 03:07-03:16 UTC (deadline 03:23). Web searches used: 3 of 4. All fetches through tools/t.py (robots-aware, UA company-globe-research/0.1); scripts in work/ (f.py, h.py, k.py grep pages in memory; geo.py = US Census geocoder; wp.py = Wikipedia infobox/coords, 3.2 s apart; ch.py/ch2.py = Companies House; w1-w4.py write records). One PDF downloaded to dl/cgd/, parsed and deleted.

## Records
- raw.jsonl: 4 records (Dnotitia, Mobilint, Openchip, WinWay Technology). rejected.tsv: 3 rows (Tachyum, Cambridge GaN Devices, Japan Material). Checker check_raw_semi.py: 0 issues.

## Dnotitia (fabless, ai_accelerator)
- Criterion 3: etnews.com/20260421000202 (21 Apr 2026) and itdaily.kr idxno=238971: KRW 90bn Series A led by Elohim Partners. investnews.co.kr idxno=3001549 (30 Dec 2024): Pre-A of KRW 21bn took cumulative funding to KRW 35bn; founded "last year" (2023) by CEO 정무경 (Moo-Kyoung Chung, the English spelling on us.dnotitia.com/company).
- HUMAN CHECK: KRW 90bn > USD 50m is my conversion. A search snippet said KRW 125bn cumulative, but no page I read states it, so funding_usd_bn is null (never summed rounds).
- HQ 1 Gangnam-daero 51-gil, Seocho-gu, Seoul (us.dnotitia.com/company; Seoul city centre from en Wikipedia, 37.56, 126.99). San Jose office 2665 N First St geocoded with US Census (Public_AR_Current, match "2665 N 1ST ST, SAN JOSE, CA, 95134").

## Mobilint (fabless, ai_accelerator)
- Criterion 3: mt.co.kr (1 Apr 2026): KRW 70bn Series C; "이번 라운드를 포함해 모빌린트의 누적 투자유치금은 1000억원이 됐다" (cumulative KRW 100bn). zdnet.co.kr 20260401163509 same round. HUMAN CHECK: KRW-to-USD reading is mine (~USD 68-72m); funding_usd_bn left null because the total is in KRW.
- Founded 2019 out of KAIST research (mobilint.com/company/about-us). No founder named on pages read; Dongjoo Shin is CEO & CTO (not listed as founder).
- Korea HQ 3F, Yeoksam Narakium Bldg. B, 35 Seolleung-ro 93-gil, Gangnam-gu, Seoul (city centre); US office Suite 206, 2665 North First St, San Jose (same building as Dnotitia; Census geocode). Products ARIES, REGULUS and cards/boxes from the site menu.

## Openchip (fabless, risc_v)
- Criterion 2: planderecuperacion.gob.es news page "El Gobierno invierte más de 115 millones de euros en la empresa española Openchip": "Con una plantilla de 300 empleados"; founded 2021 as an initiative of GTD and BSC-CNS (organisations, so founders []). HUMAN CHECK: the page's date was not captured in my extract (a search result put a Crónica Global article from 1 Mar 2026 at "more than 300 employees"; not read).
- Offices from round-9 notes (openchip.com about-us, read 2026-12-19): Barcelona HQ Jordi Girona 29 3rd floor, Gran Via L'Hospitalet, Madrid, Rome, Limerick (a Poland office was listed without a city; left out). All city-centre coords from en Wikipedia pages read this round. Spanish addresses not run through CartoCiudad (time).

## WinWay Technology (equipment, test)
- Criterion 1: its own news page names it "穎崴科技(6515)" (Taiwan stock code). HUMAN CHECK: exchange (TWSE vs TPEx) and the USD 1bn+ market cap were not verified this round; funding_note says only "Listed in Taiwan (stock code 6515)".
- winwayglobal.com/en/about: "Founded in 2001, WinWay Technology Co., Ltd. is the worldwide leader of IC testing interface supplier"; HQ No. 68, Chuangyi S. Rd., Nanzih Dist., Kaohsiung (contact page; Kaohsiung city centre from en Wikipedia 22.615, 120.2975). Sales/service offices in Taiwan, China and the US are mentioned without cities; not added.

## Rejected (see rejected.tsv)
- Tachyum: the Oct 2025 $220m Series C was a "binding agreement" to be wired later; its own 2 Jun 2026 release (answering a shareholder petition by BWB) says counterparties failed to fulfil funding commitments, so no source shows USD 50m+ received. Borderline: offices are Sunnyvale (830 Stewart Dr, Census-matched 37.38389,-122.00963), Las Vegas (8275 S Eastern Ave, Census-matched 36.03906,-115.11836; press-release dateline city), Bratislava, Kaohsiung; co-founder and CEO Radoslav Danilak (homepage). No en Wikipedia page (404).
- Cambridge GaN Devices: rounds $9.5M Series A, $19M, $32M Series C (18 Feb 2025) on its site, no stated total; Companies House 10430656 latest accounts (small company, to 31 Dec 2025, filed 25 Sep 2026) are image-only, no text for average headcount. Lead: OCR that PDF.
- Japan Material: TSE Prime 6055 but listed as services (fab infrastructure, gas supply, maintenance plus graphics); borderline.

## Source reliability
- tachyum.com, dnotitia.com/us.dnotitia.com, mobilint.com, camgandevices.com, winwayglobal.com, etnews.com, itdaily.kr, investnews.co.kr, mt.co.kr, zdnet.co.kr, planderecuperacion.gob.es, find-and-update.company-information.service.gov.uk, Wikipedia (en, ja): allowed us and read fine. mobilint.com/company/contact-us 404 (the page is /contact-us).

## Not reached (leads for next round)
- Sagence AI, Diamond Foundry, Snowcap Compute; Openchip Spanish addresses via CartoCiudad.
- Listed Asian makers missing from known_semi (name check only, not read): Kinik (CMP pad conditioners), Optorun, Simmtech/Daeduck (package substrates, PCB-maker borderline), Hansol Chemical, Duksan, Foosung, Mitsui High-tec, Kanto Denka, Tokuyama, Sumitomo Bakelite (diversified; check largest segment).
