# semi_cov17 wave 32: remaining semiconductor leads

Started 08:58 UTC (deadline 09:22). Fetches through tools/t.py (robots-aware, UA company-globe-research/0.1); one PDF fetched with curl after t.get had read the host's robots.txt (www.kinik.com.tw robots.txt answers 404 = no rules), converted with pdftotext and deleted at once. Scripts in work/.

## Kinik (raw.jsonl, written 09:02 UTC)
- Settled the wave-31 HOLD from Kinik's own IR deck: the en-us site's Investor/Conference.html lists the decks; the 2026Q3 deck (www.kinik.com.tw/upload/Investors/Conference/2026Q3 KINIK Company investor meeting.pdf, read 2026-12-20 09:00 UTC) says "In 2025, revenue from semiconductor industries was ~6.6 billion (80% of total Kinik's revenue)", with 2025 sales ratio Grinding Wheel 23% / CMP Diamond Disk 31% / Reclaim & Test Si Wafer 46%; "Company established in 1953"; "Employees: ~2500 worldwide. (~2000 in Taiwan.)"; 2025 revenue NTD 8,149M. Category materials (largest line reclaim and test wafers).
- How to reach the IR pages: the site is an AngularJS shell; menu JSON at www.kinik.com.tw/APIHtml/Menu/en-us; IR pages are static HTML under /en-us/Investor/.
- Offices from Support/GlobalService.html (street addresses for every site). Pins: Iruma (Max Kinik Seimitsu) geocoded by Japan GSI (match "埼玉県入間市狭山ケ原11番地", precision address); Prachinburi from en.wikipedia /wiki/Prachinburi (14.05667, 101.37389); the rest from known_pins.tsv at city precision.
- Left out as same-city duplicates: Shulin factory (No.16, Ln. 151, Sec. 2, Zhongshan Rd., Shulin Dist., New Taipei) and Hongia Industry (Yingge, New Taipei), both inside the New Taipei HQ pin; Changhua sales office (no pin in known_pins.tsv).
- Employees 2500 is the deck's "~2500 worldwide"; stockanalysis.com shows 1,643 (likely parent-only). A human may prefer either.

## Sumitomo Bakelite North American sites (no review line: record already at the 15-office cap)
- known_semi.tsv shows 15 offices and 7,524 staff, so the 15-office cap for a firm under 10,000 staff is reached after wave 31 added seven overseas sites. A human can swap some in. From sumibe.co.jp/english/company/overseas/ (read 2026-12-20 09:03 UTC), North America section:
  - Sumitomo Bakelite North America Holding, Inc. and Durez Corporation HQ: 4400 Haggerty Road, Commerce Township, MI 48390 (US Census geocoder: no match on the current benchmark; use city precision).
  - Sumitomo Plastics America, Inc.: 4675 Stevens Creek Blvd. Suite 101, Santa Clara, CA 95051 (Census match 37.323233, -121.98523).
  - Promerus, LLC: 225 W Bartges St, Akron, OH 44307 (Census match 41.070515, -81.534145).
  - Durez plants: 13717 US-68, Kenton, OH 43326; 5000 Packard Road, Niagara Falls, NY 14304. Durez Canada: 100 Dunlop Street, Fort Erie, Ontario L2A 4H9.
  - Sumitomo Bakelite North America, Inc.: 24 Mill Street, Manchester, CT 06042. Vaupell Industrial Plastics: 11323 Commando Rd West, Everett, WA 98204. Also a Constantine, Michigan plant (485 Florence Road), Russell Plastics (521 W. Hoffman Ave, Lindenhurst, NY 11757) and Kawasumi Laboratories America (Tampa, FL).
- For a chip-materials map, Santa Clara (semiconductor materials sales) and Commerce Township (regional HQ) are the most relevant swaps.

## Chip startups with USD 50m+ rounds (Semiengineering "Startup Funding" quarterly pages)
- semiengineering.com allowed by robots; its quarterly "Startup Funding" pages (q3-2025 to q3-2026 read 2026-12-20 09:04-09:05 UTC) list each round with amount, product and HQ: a good bulk source. Script work/se3.py matches names against every known_*.tsv; nearly all USD 50m+ names are already held (Celero, Cornelis, Eliyan, Delos Data, Efficient Computer, SambaNova, Positron, OLIX, SiMa.ai, Velaura, Ayar Labs, Polaris Electro-Optics, nEye, d-Matrix, Salience, iPronics, Acrab, HyperAccel, EnCharge).
- Primemas (raw.jsonl, 09:08): HQ Santa Clara and R&D center in Seongnam from its own about and newsroom footer; USD 72M Series B from Semiengineering Q1 2026 (a round, not a stated total, so funding_usd_bn is null). Semiengineering says "Founded in 2023"; I left founded null because the Korean entity may be older; a human can set 2023 if satisfied. US Census geocoder found no match for 5201 Great America Pkwy, so city pin.
- Empower Semiconductor rejected: acquired by Analog Devices (completed 2026-07-07 per its own home page link).
- Left unchecked from the scan (work/se_cands.txt): Mesh Optical Technologies (USD 50M Series A, optical transceiver manufacturing: borderline scope), Teradar (USD 150M Series B, solid-state terahertz sensors: borderline scope), Fabric8Labs and Teramount (already in prior rejected lists).
- Fab2 (formerly Atomic Semi; USD 500M Series A, Semiengineering Q3 2026): fab2.com robots.txt bars us, so left out.
- Enfabrica left out: its own about page says it "completed a transaction with NVIDIA in September 2025" and offers its IP for licence. Celestial AI: site redirects to Marvell.

## Other leads this round
- Hansol Chemical: still HELD. Own site financial-info gives consolidated sales (2025 KRW 883,969M) without an end-market split; its IR page has no deck; dart.fss.or.kr robots.txt disallows the report viewer (/dsaf001/). opendart.fss.or.kr needs an API key (not used).
- Simmtech, Duksan (Neolux and Hi-Metal), Foosung, Mitsui High-tec: market caps were settled in wave 31 from stockanalysis.com quote pages (only Simmtech clears USD 1bn); nothing new to add. Simmtech still needs the human scope call on package-substrate/PCB makers.
- mopsov.twse.com.tw and doc.twse.com.tw: robots.txt bars us (not needed now that Kinik's own decks are readable).

## Source reliability
- www.kinik.com.tw: own site, robots.txt 404 (no rules); IR decks are the firm's own statements. High.
- semiengineering.com Startup Funding pages: trade press compiled from announcements; good for round sizes and HQ, not for totals. Medium.
- primemas.com: own site (HQ, R&D center, products). High for those facts.
- Japan GSI (Iruma), US Census (Sumitomo Bakelite notes), known_pins.tsv and en.wikipedia /wiki/Prachinburi (one request) for pins.

## Web searches
- 1 of 3 used (2026 chip-startup rounds); it pointed to Semiengineering's quarterly pages.

## Not reached
- Teradar (robots fetch got no answer), Mesh Optical (left out on scope, a human may disagree).
- Semiengineering Q1 2024 page answered 404 (other URL slug); 2024 Q1 rounds not scanned.
- Osaka Organic Chemical, Pulsic, SmartKem, Semron: unchanged from wave 31 (blocked or barred).
- Sumitomo Bakelite North American sites: listed above for a human swap; no review line because of the 15-office cap.
