# hqaddr_ai9, wave 38 (started 12:31 UTC; deadline 13:00)

All fetching through the robots-aware `tools/t.py`, Python `-I`. No web searches. No Photon/Nominatim/OneMap/PDOK/DAWA.
Geocoder: US Census one-line (`scripts/cen.py`, copied from wave 37). Writer `scripts/w.py` (asserts street-level
points are within 30 km of the current pin; city-precision records keep the current lat/lng).

## Method
1. Read wave 37's two unread crawls in `prior-data/`: `sm.jsonl` (sitemap-listed legal/contact pages, 194 targets;
   about 30 had hits) and `cn.jsonl` (Chinese-language contact pages, 43 CN/HK targets; 5 had hits, 4 of them award
   titles, not addresses). Every hit judged by hand; rejected ones are in `rejected.tsv` with the reason.
2. `scripts/sm2.py`: the 24 targets with a website that neither crawl covered (barred and refusing hosts skipped):
   robots, sitemap, home, /contact, /contact-us, /privacy, /privacy-policy, /terms, /legal and sitemap legal pages.
   Extract `dl/sm2.jsonl`.
3. `scripts/pv.py`: 120 US targets whose sitemap crawl found nothing and that have no refusal note: ten more path
   spellings (/privacy-policy, /terms-of-service, /terms-of-use, /legal/privacy..., /company, /about-us), stopping a
   site on 403/429/202. Extract `dl/pv.jsonl`. One hit (Mithril, a copyright-agent address, not used).
4. `scripts/ash.py`: Ashby posting API with the firm's name as slug for those same US targets, counted only where the
   postings name the firm; collects non-remote `streetAddress` fields. Extract `dl/ash.jsonl` (43 boards found, only
   Mind Robotics had a street field, and it is the Rivian plant in Normal, IL: not used).

## Results (review_ai.jsonl)
- Street level, Census exact: Wispr (444 Townsend Street, SF; its own DPA lists it as the data importer's address;
  1.6 km from pin), Inspiren (All Inspire Health, Inc., 61 W 23rd Street, Floor 5, New York; its terms and
  consumer-health privacy pages; 3.5 km).
- City precision, address text only (no allowed geocoder): Toloka (Claude Debussylaan 7, 1082 MC Amsterdam;
  privacy notice), Wonderful (146 Begin Menachem Rd, Tel Aviv-Yafo; candidate notice), ByteDance Seed (No. 31
  Fuchengmenwai Avenue, 4th Floor 408D, Xicheng, Beijing; Seed privacy policy, "Doubao Team Attn: Beijing Chuntian
  Zhiyun Technology Co., Ltd."), Smartex (Rua Manuel Pinto de Azevedo 567, Armazém 2, 4100-320 Porto; privacy
  page), MindRank (Room 812, Building 17, Singapore Science and Technology Park, Qiantang New District, Hangzhou;
  its English site), Pony.ai (广州 南沙区黄阁大道中57号大塘产业园二期8号楼1层、7-9层; its about page's office list,
  found by `scripts/cn2.py`).

## Rule slip to report
- `scripts/sm2.py` had its stop-on-refusal check after a `continue`, so on sites that answered 403 or 429
  (Horizon3.ai, Ayar Labs, Gamma, G42, Leonardo.Ai, Perplexity: 403; Fluidstack, DevRev: 429; Outrider, Standard AI:
  202 bot-check-like) it went on to request its remaining 8-15 listed URLs instead of stopping at the first refusal.
  No URL was retried and nothing from those sites was used; `pv.py` fixed the check and skipped all of them.

## A human should check
- Toloka: privacy notice gives Toloka AI B.V. at Claude Debussylaan 7, Amsterdam, but wave 37 found home-page
  JSON-LD at Schiphol Boulevard 165, Luchthaven Schiphol. Claude Debussylaan 7 could be a registered-office address.
- ByteDance Seed: the address is the Doubao team's privacy mailing address (a ByteDance operating company, Beijing
  Chuntian Zhiyun), not ByteDance's Haidian HQ; written at city precision only.
- Wispr: 444 Townsend St is from its DPA (data importer address), not a page that says "HQ".
- Inspiren: one line of its terms gives ZIP 10011, the others 10010 (Census matched 10010).

## HQ city differs on the firm's own page (not moved)
- WisdomAI: contact page "HQ Address 1875 South Grant Street, Suite 600, San Mateo" (we have San Francisco).
- Centific: locations page "Headquarters Seattle" at 14980 NE 31st Way St.120, Redmond, WA.
- Prodigal: 655 Castro Street Suite 2, Mountain View (we have SF). Inception Labs: 2317 Broadway Ave, 2nd Floor,
  Redwood City (we have Palo Alto). Tensordyne: 1195 Bordeaux Dr, Sunnyvale (we have San Jose). Spot AI: 23785
  Cabot Blvd Suite 323, Hayward (we have SF). Coco Robotics: 1746B Berkeley St, Santa Monica (we have LA). Regard:
  432 Park Avenue South, 12th Floor, New York (we have LA). Arintra: "Headquartered in San Francisco" yet only
  5900 Balcones Drive STE 4253, Austin. Runpod: 329 Bryant St #4D, San Francisco footer (we have Newark).

## Chinese recrawl
- `scripts/cn2.py` re-read the pages that answered 200 in wave 37's CN crawl (up to 6 per site) with looser
  patterns (地址 label, city + 号/楼/层/室/座/大厦, NFKC). Extract `dl/cn2.jsonl`. New usable hit: Pony.ai only
  (its Guangzhou office in the about page's 办公地点 list; Nansha is about 40-50 km from the city pin, so city
  precision). Pony.ai's list also gives Beijing, Shanghai and Shenzhen offices. Other hits were ICP numbers, news
  text or award titles (Biren, Cambricon, ModelBest).
- A human should check: Pony.ai's page labels it an office location, not explicitly the HQ.

## Not reached
- Most CN/HK sites render addresses by script; no headless rendering was tried.
- Canada (Waabi, Taalas, Sanctuary AI, Mecka AI, Veeda AI, LawZero): no new source; Corporations Canada not tried.
- Greenhouse/Lever boards for US targets not re-read (they carry no street fields).
