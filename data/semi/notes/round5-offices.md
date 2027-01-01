# Semi wave 9, offices round 2: more sites for semiconductor firms we hold at one or two (2026-12-15)

Output: `review.jsonl`, 54 update records, 196 `add_offices`, all `precision: "city"` (pins from the city's English
Wikipedia page via `t.wiki`, or the same city's pin already in our office tables). Street addresses are kept in
`address` where the page gave one. `python ../check.py review.jsonl semi`: 0 issues. `rejected.tsv` lists the leads
that were checked and not used. No web searches. About 30 tool calls.

## Method

- Reused round 4's `pages.py` (robots-aware via `t.get`, one worker per host, raw pages not saved) and `build.py`
  (copied to `tools/`; I only added country names for RS, GR, IL, PH, VN, MX, IT, HK, AU and IN).
- Started at about row 116 of `targets.tsv` as asked, then rows 171-235, 236-300 and 301-360. Each batch read the
  homepages for contact/location links, then read those pages and printed the address lines (`work/j1.out` to
  `work/j8.out`).
- Decisions are in `work/specA.json` to `work/specD.json` (written by `work/mkspec*.py`); the Wikipedia pin cache is
  `work/wiki.json`.
- New kind of source for the big firms: Wikipedia's "List of semiconductor fabrication plants", parsed by table row
  (`work/fab.py`). It added NXP's fabs (Austin Oak Hill and ATMC, Chandler, Singapore SSMC). For Nanya, Nexchip and AWSC
  it gave only the HQ city we already hold.

## Sources and how reliable they are

- **The firms' own contact, location and global-office pages (high).** Every record except NXP comes from one of
  these. Most give a street address per site.
- **Wikipedia fab list (good):** NXP only. SSMC is a joint venture that Wikipedia lists under NXP. Nexperia rows
  (formerly NXP) were left out. The Jilin JV row was also left out because it gives the province only.

## Decisions for a human

1. **PSK:** the global-networks page lists about 20 service offices beside customers' fabs (Hillsboro, Boise, Round
   Rock, Chandler and Chinese and Taiwanese cities). I kept 14 plus the HQ, to stay within the cap of 15. Xi'an, Taoyuan,
   Taichung, Tainan, Dalian and Dublin were left out.
2. **Ibiden:** 14 sites kept from the four Global Network pages. The Japanese plants (Ogaki, Gama, Ono, Godo and
   others) are named without cities in the extracted text, so only the Tokyo Branch was added from Japan. Some overseas
   sites (Caselle Landi, Villa de Reyes, Hoofddorp, Levallois-Perret) may belong to Ibiden's ceramics side.
3. **Alcor Micro, Excelliance MOS, Gallant:** the address lists have no labels in the extracted text, so which
   address is the HQ is unclear.
4. **Leeno:** the "Seoul Branch" address is in Bundang, Seongnam, so it is pinned at Seongnam.
5. **UCT and Veeco:** only the first part of each page was extracted. Veeco's St. Paul and Somerset have no street
   address because the pairing of the extracted lines was unclear.
6. **Weebit Nano:** Melbourne (385 Bourke St.) is probably its ASX registered office. Grenoble is at the CEA-Leti
   address.
7. **HiSilicon:** the Shanghai and Wuhan addresses come from the site footer of a product page.
8. **Ceva, Camtek, Andes, Sitronix:** entries with no city in the extracted text (Cork?, Tokyo?, Burnaby?, Korea,
   Japan, Taipei, Shenzhen) were left out.

## Blocked or skipped

- **Robots deny:** Semitronix, Puya, Dosilicon, Oriental Semi, AblePrint, ALi, Auros, AXELL, BCnC, CYMECHS, ENF,
  FADU, Fidelix, FocalTech, Gudeng, Foxsemicon, Hana Materials, Impinj, HPSP and the Richtek contact page.
  Weltrend's robots.txt returned 500.
- **403:** Enflame, eMemory and Melexis.
- **Wikipedia 429:** Siltronic (not retried).
- **Script-rendered or no addresses:** Primarius, Park Systems, ESMT, Brite, Allwinner (anti-bot), MPI, Dongwoon,
  Atomera, ASICLAND, Imagis, Aehr and GlobalWafers' contact window.

## Not reached

- Qualcomm, ASML, Lam Research, Huatian, Ferrotec, Hitachi High-Tech, Naura, ASMPT and Siltronic still have no sites
  added. Lam's Wikipedia page names only Fremont. The next try is the plant and subsidiary lists in their annual
  reports on their IR hosts (PDFs).
- Targets below about row 360, and rows 171-360 whose homepage had no contact or location link.
