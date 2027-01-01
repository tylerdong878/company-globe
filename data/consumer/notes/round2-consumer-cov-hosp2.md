# consumer_cov_hosp2 (wave 72): notes

Scope: restaurants_hospitality and leisure_home. Web searches used: 0 of 3.

## Own slips
- Sent a robots request to a malformed host `https://www.beko` (no answer).
- Typed `smart-home.haier.com` from memory and fetched pages before confirming it; later found linked from the firm's Wikipedia article.
- Typed `www.sands.com` after the http address of sands.com, listed on Wikipedia, answered 400.
- Typed amersports.com/about-us/operations/ before seeing it linked (it was).
- An encoding fault sent about 17 garbled ja.wikipedia requests (404s), and a parsing fault fetched a few pages twice. Both fixed.
- TASK's prior-notes files were missing, so I read wv71/consumer_cov_hosp read-only.

- Typed `www.coway.com` and `www.hyundailivart.co.kr` from memory; the first is denied by robots.txt, the second came back near-empty and is recorded as refused.
- Market cap page addresses were built from the firm name, so a few returned 404.

## Borderline calls already in raw.jsonl
- Husqvarna Group: garden equipment plus construction tools; medium confidence.
- Yamaha Corporation (instruments; 17,886 staff is from the 2026 profile). Kokuyo (furniture plus stationery). Okamura, Itoki (office furniture). Rinnai (water heaters; named in TASK). Villeroy & Boch (bathroom ceramics). H.I.S., JTB (travel agencies).
- Saizeriya 2,302 is a non-consolidated count of regular staff.
- Merlin 20,890, SSP 44,347 and Wetherspoon 42,409 are averages for the year, not year-end counts.
- Toyoko Inn 17,046 includes part-timers (the firm says so). Aim Services 43,302 is all staff (9,425 regular). Koshidaka 6,485 is a full-time equivalent (8 hours a day). Route Inn 22,021 and Nissin Healthcare 75,777 do not say whether part-timers are counted. Knaus Tabbert 3,306 includes 592 agency workers.
- Marston's 8,327 is my sum of bar staff (7,292) and management (1,035), averages for the 2026 year.
- Rank 7,431, Domino's Pizza Group 2,402, Thule 3,038 and Partouche 4,066 are averages for the year. Domino's is above 2,000 only from 2025 (1,832 in 2024).
- Route Inn, Toyoko Inn and Nissin Healthcare also pass the revenue bar at roughly JPY 155 to the dollar; Toyoko Inn only just.
- Route Inn names both a Nagano and a Tokyo head office; I used Nagano, which is listed first. Koshidaka names Tokyo and Maebashi; I used Tokyo, listed first, though Maebashi is the registered head office.
- Partouche: GLEIF (HQ changed July 2026) gives 10 avenue de la Grande Armee; the 2024/25 report still says 141 bis rue de Saussure. I used GLEIF; medium confidence.
- V-Guard and Voltas: electricals and air conditioners, medium confidence. V-Guard's 3,581 is read from a table whose label follows its figures; 5,966 in the same table is revenue in crore.
- Aim Services is owned by Mitsui & Co. Koshidaka is karaoke, filed under leisure_home like Round One.
- Flight Centre 12,411 is from the FY25 report's data table; the FY26 annual report gave no headcount.
- SSP products, and tickers for SSP, TUI, AmRest, Thule, Partouche, Knaus, SEB and Villeroy & Boch, were cut back because I had no page confirming them.
- Ferretti: own contact page says headquarters Forli; GLEIF 815600F40754716D2D91 says Cattolica. I used the firm's page. Its Monaco and Shanghai addresses were left out.
- Some GSI pins match the block, not the building. Kura Sushi is a city pin because GSI matched only the district.

## Refusals and bars
- Later: takara-standard.co.jp 403, shillahotels.com block page, hyundailivart.co.kr near-empty. robots.txt: cleanup.co.jp, coway.com and pressroom.jdwetherspoon.com closed to us, hankyu-travel.co.jp 503. Already barred, not contacted: technogym.com, fluidra.com, centerparcs.co.uk, jubilantfoodworks.com.
- 403: marriottvacationsworldwide.com, oberoigroup.com, irisohyama.co.jp, seibuprince.com. Challenge pages: la-z-boy.com, ashleyfurniture.com.
- robots.txt denies: jollibeegroup.com, brevillegroup.com, acushnetgolf.com, dometicgroup.com.
- robots.txt no answer: olc.co.jp, mgmresorts.com, haidilao.com, collinsfg.com.au. hollywoodbowlgroup.com 522.
- No answer: subway.com, midea.com.cn. sands.com 400, puregym.com redirect loop, kntcthd.co.jp error page.
- TASK names BRP as a lead but brp.com is on the barred list; the refusal rule was followed. Shimano, Toridoll, Jubilant: same.

## Leads, one fact short
- Headcount: Greggs, Beneteau, Hanssem (2026 sustainability report), Johnson Health Tech, Havells, Nobia (note 5 of the annual report), Devyani, SATS, Sanrio (date).
- Head office wording: SkyCity (4,638 staff), Tobu Top Tours (2,466 staff; overseas offices at /company/branch/overseas.html), Haier Smart Home, Carnival, NCLH, Amer Sports, Gree, Supor.

## Not reached
Uokuni, Greene King (only "more than 38,000"), Stonegate, David Lloyd, Nando's, Ravensburger, Zwilling, Simba Dickie, Kangwon Land, Hisense Home, Crown, Star, Sands China, SJM, Minor, Indian Hotels, Tupperware, Steelcase. No review.jsonl was written. No existing firm was given new offices.
