# Wave 13: offices for large tech firms held with few (offices_big_tech)

Checked 2026-12-17, 14:02-14:15 UTC; stopped early on the coordinator's wrap-up call (usage cap). No web searches, no geocoders.
Output: `review_tech.jsonl`, `rejected.tsv`, scripts in `work/` (`probe.py` job-board probes, `pages.py` robots-aware page
fetch via tools/t.py, `build.py` builds the review file). Raw pages deleted after parsing.

## Added
- Hikvision: own Contact Us page (hikvision.com/en/about-us/contact-us/), regional HQs and largest subsidiaries with street
  addresses, up to the 25 cap with Hangzhou. All are sales/subsidiary offices (the page lists no R&D or factory sites).
- Mercury +Portland (Greenhouse: 59 of 65 postings name SF, NY or Portland as on-site options).
- GoodLeap +Roseville, CA (Lever: 4 on-site postings, one labelled 'Roseville, CA - HQ').
- Pins: city centres reused from coordinates already in the repo's datasets (which came from English Wikipedia city pages);
  `precision: "city"`. Cities missing from that gazetteer were dropped (see build output in the final reply).

## Borderline for a human
- Hikvision's sites are sales subsidiaries; Hikvision R&D centres and manufacturing bases (Chongqing, Wuhan, Shijiazhuang
  etc.) are not on the page and were not added. Hikvision USA is in City of Industry, CA; UK office is Stockley Park, Uxbridge.
- Mercury's Greenhouse board and GoodLeap's Lever board were not confirmed as linked from the firms' own sites in this round;
  postings name the firms' known cities. Roseville may be GoodLeap's real HQ (we hold SF and Plano); worth a look.

## Not reached
Second page batch was fetched but not read (Check Point offices, Nuvei, Bentley, Infor, Entain, Flutter contact, DATEV
Standorte, Nemetschek, Cegid, Fanatics, Trip.com, Experian, Zalando, Glovo). Not attempted: JD.com, Alibaba, ByteDance,
Meituan, KE, Xiaomi, OPPO, vivo, Baidu, Transsion, Kuaishou, Unisplendour, Anker, Bilibili and other Chinese firms; SAP
(jobs.sap.com country pages are the lead); Delivery Hero, Hexagon, Revolut (403 earlier); Experian, Prosus, Flipkart,
Shein, Evolution, ASUS, Sage, Advantech, Casio, Edenred, Eternal, Sega Sammy, Playtech, Nexon, Naver, Kingsoft, East Money,
Embracer, Swiggy, Tencent Music, Coolblue, iFood, miHoYo, Rappi, Capcom, Bolt, Glovo, Giant Network, Alibaba Health.
Dahua's overseas offices: dahuatech.com contact page is script-loaded; per-region sites may list them.
