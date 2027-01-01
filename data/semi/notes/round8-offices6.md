# Semi wave 12, offices round 6: sites for semiconductor firms held at their HQ only (2026-12-17 UTC)

Output: `review.jsonl` (update records, `add_offices` only, all `precision: "city"`; pins are city centres from each
city's English Wikipedia page via `t.wiki`, cached in `work/wiki.json` on top of the prior caches). Street addresses
kept in `address` where the firm's page gave one. `rejected.tsv` lists firms checked and left out. No web searches.
Stopped early on the coordinator's wrap-up message (about 11:20 UTC).

## Method

- `work/disc.py`: robots-aware (`t.get`) crawl of 40 homepages (one thread per firm), following up to six
  contact/location links and printing address-like lines; also collects ATS links. `work/ctx2.py`/`ctx3.py` re-read
  the useful pages with labels. `work/boards.py`: Greenhouse/Lever/Ashby probes for 45 firms (slug guesses; boards
  kept only where posting texts name the firm). Decisions are in `work/build1.py` (helper `work/lib.py`).
- `work/disc_b.py` (42 more firms, mostly Korean/Taiwanese/Japanese) was launched but its output was not reviewed
  before the wrap-up; `work/disc_b.out` may hold leads for the next round.

## Records and sources (all firms' own pages or boards; high reliability)

- **VeriSilicon** (15): Contact Us "Worldwide Offices" (en): Beijing, Chengdu, Nanjing, Shenzhen, Haikou, Guangzhou,
  Hong Kong, Taipei, San Jose, Plano (labelled "US Dallas Office"), Sophia Antipolis (labelled "France Nice Office";
  city set to Sophia Antipolis, pinned from its Wikipedia page), Munich, Tokyo, Seoul (no address), Ho Chi Minh City.
- **Global Unichip** (11): Worldwide Offices page, every office labelled (GUC Taipei, Tainan, North America, Europe
  B.V., Japan, Korea, Vietnam, Shanghai, ShenZhen, Beijing, Nanjing).
- **Goodix** (14): Contact Us page addresses; Campbell, CA dropped to stay within 15 sites. Office types (R&D vs
  sales) were not labelled in the extracted text.
- **Hanmi Semiconductor** (4): Global Network page, own offices only (Seoul, Taoyuan, Suzhou, Bac Ninh); agents and
  distributors left out.
- **GSI Technology** (1): Contact Us: Software R&D Center, Tel Aviv (no street address).
- **Shibaura Mechatronics** (1): Japanese locations page: Sagamino works in Ebina (address on page).
- **MatX** (1): Ashby board, three hybrid Tel Aviv postings.
- **Nuvacore** (2): Lever board, 12 hybrid Austin postings and two hybrid Bangalore postings (Nuvacore has no website
  in our data; the board's posting texts name NUVACORE).

## Decisions for a human

1. **VeriSilicon Sophia Antipolis:** 400 avenue Roumanille lies in the Sophia Antipolis park (Biot commune); the page
   calls it the Nice office. Goodix's Sophia Antipolis office is kept as Valbonne, as its address says.
2. **Hybrid board postings** (MatX Tel Aviv, Nuvacore Austin/Bangalore) were counted as on-site; MatX marks them
   `isRemote: true` with workplaceType Hybrid.
3. **Cap of 15:** VeriSilicon has exactly 15 added sites plus the HQ; drop one if the cap includes the HQ.

## Blocked or skipped

- Robots 5xx: SPIL (500), AMEC (522). Robots deny: Impinj, Unimicron; Richtek contact page redirects to a denied
  host. 403: Melexis, eMemory.
- Script-rendered or no address text: Park Systems (country list only), Ferrotec (subsidiary names only, again),
  Montage, Awinic, UNISOC, Credo, Ampere, MaxLinear (iCIMS boards found: careersus-maxlinear / careersintl-maxlinear
  on icims.com, not probed), Valens, Morse Micro (Ashby slug `morse-micro` found on its site, not probed), Wingtech,
  Tera Probe, MPI, ChipMOS (Chinese contact page had no matching lines), Holtek, ELAN, Faraday, GalaxyCore,
  Novosense, Egis, Kaynes, QuickLogic (sales-locations page is mostly reps; not reviewed), Aehr.

## Not reached

- `work/disc_b.out` leads (Primarius, Semitronix, Allwinner, Bitmain, THine, AXELL, Tri Chemical, Mimasu, Eugene
  Technology, EO Technics, Techwing, ISC, Telechips, Dongjin Semichem, Wonik IPS/QnC, Haesung DS, ASMedia, Genesys
  Logic, ALi, Generalplus, Gudeng, ESMT, Weltrend, Taiwan Mask, Scientech, Atomera, poLight, Taalas, Xsight Labs,
  FADU, SEMIFIVE, OPENEDGES, Dynex, Huatian, Maxscend, Puya, Giantec, Sensortek, iCatch, Valens).
- Morse Micro Ashby board (`morse-micro`), MaxLinear iCIMS, QuickLogic sales-locations review, Hitachi High-Tech,
  MPS, Inficon, Naura and most Chinese targets.
