# wave 56, bio_offices_f: notes

I made every request through tools/t.py (get, workday/post_json, greenhouse/lever/ashby). I ran no web searches.
The scripts in scripts/ are disc.py, pg.py, geo.py and wd.py, copied from wave 55 bio_offices_d. I pointed their
paths at this folder, and grep shows no other wave's folder in them. I also wrote three new scripts: boards.py (job
boards), lk.py (link lister) and build.py (writes review.jsonl). disc.py ran once in the background (PID 2150) and
finished. `python ../check.py review.jsonl bio`: 0 issues.

I worked past the 00:05 UTC deadline: the clock read 01:30 UTC when I wrote the records. I wrapped up straight away.

## Written (review.jsonl: 5 records, 25 offices added)
- Dr. Reddy's Laboratories (8 offices): from its own careers page careers.drreddys.com/offices (on the firm's own
  domain, built on SmartRecruiters Attrax).
  - Plants and R&D: Bachupally (IPDO R&D, FTO 2/3, Biologics), IDA Bollaram (CTO 1-3 API), Ranastalam (CTO SEZ), Mirfield
    (API plant), Cambridge (Technology Development Centre) and Bengaluru (Aurigene Discovery).
  - Offices: Mississauga and Princeton.
  - Mirfield and Cambridge are postcodes.io pins.
- Haw Par (2 offices): Tiger Balm (Malaysia) at Senai, Johor and Xiamen Tiger Medicals, from its own Contact Us page.
- Hebei Changshan (1 office): Changshan Biochemical Pharmaceutical (Jiangsu) Co., Ltd. in the Wujin Economic Development
  Zone (Changzhou), from its own contact page.
- BML (13 offices): regional registered clinical labs (検査所) from its own "Offices and labs" page. Addresses are kept in
  Japanese as the page gives them.
- Maravai LifeSciences (1 office): Leland, NC, from 3 on-site postings on its Greenhouse board, which maravai.com/careers
  links to.

## For a human to check
- Dr. Reddy's "Princeton": the page lists an office with this label but shows no address. I pinned Princeton, New Jersey.
- Dr. Reddy's sites in the Hyderabad area:
  - Bachupally and IDA Bollaram are suburbs or industrial areas next to Hyderabad. They are pinned as separate cities
    from their English Wikipedia pages.
  - Miyapur (Aurigene Pharmaceutical Services) was not added, because it lies inside Hyderabad, which is already held.
- Dr. Reddy's Bengaluru is a subsidiary's site (Aurigene Discovery Technologies). The parent's own careers page lists
  it, which is why I added it.
- Haw Par's two healthcare sites are subsidiaries listed on the parent's page. Senai is probably a factory, but I did
  not confirm what kind of site either one is.
- Hebei Changshan: the page says 武进 (Wujin), not Changzhou. Wujin is a district of Changzhou, so I pinned Changzhou.
- BML: I chose 13 of about 50 registered labs to stay within the 15-site cap. A row in Yodogawa, Osaka had no lab name
  and was skipped.

## Sources and reliability
- All sources are the firms' own pages and their linked job boards, read 2026-12-29. They are reliable.
- City pins come from known_pins.tsv or English Wikipedia. dl/geo.jsonl keeps the Wikipedia URLs; 6 Wikipedia requests
  at 3 s spacing, no 429s.
- New refusal: ir.biohaven.com answered 403, so biohaven.com is now in refused_hosts.txt.

## Not reached (deadline)
- Orion: orionpharma.com/about-us/our-locations/ gives counts (six Finnish plants, one in France, one in Belgium, three
  R&D centres in Finland, the UK and the US) but no town names in the HTML. The next step is its contact page or annual
  report.
- Krka: its pages name countries only; its annual report PDF is the route.
- Aspen: its integrated report is the route.
- Neuland: its unit pages were not found.
- Sino Biopharmaceutical: subsidiary sites (Chia Tai Tianqing in Nanjing and others) were not reached.
- Innovent and Natco: their sites are script-rendered.
- Labcorp and Precision for Medicine: not pursued (see rejected.tsv).
- Barred-site firms: 18 targets, not contacted.

Raw downloads (dl/pages, dl/pages2) were deleted after parsing. dl/ keeps disc.jsonl (links and statuses),
boards.jsonl, geo.jsonl and the robots files.
