# Semi round 3, offices: more sites for semiconductor firms we hold at one or two (2026-12-14)

Output: `review.jsonl` (update records with `add_offices` only; counts at the end). All pins are `precision: "city"`
from the city's English Wikipedia page; where the source gave a street address it is kept in `address`. No web searches.
Every request went through `tools/t.py` (robots.txt first, 1.1 s per host). Raw pages were never saved; `dl/robots/`
was deleted at the end.

## Method

- `tools/crawl.py` (wave 6a's crawler, gazetteer now includes `semi_offices.csv`, extra semiconductor keywords and
  link patterns, up to 4 location/contact links per firm) read the homepage and location pages of all 326 targets.
  Extracts are in `work/crawl.jsonl` (short text lines only).
- `tools/deep2.py` / `tools/deep3.py` re-read chosen pages in full (one worker per host, so per-host delays hold);
  outputs `work/deepA.txt`, `deepB.txt`, `deepC.txt`.
- `tools/boards.py` read the Greenhouse, Ashby, Rippling and Workday boards known from `data/semi/careers`
  (`work/boards.jsonl`). Two or more on-site postings make an office; cities beside customers' fabs (field service),
  remote roles and country labels do not.
- Wikipedia's "List of semiconductor fabrication plants" was parsed (`work/fablist.json`) for leads; no site was added
  on its word alone.
- Decisions are in `work/specA.json`, `specB.json`, `specC.json` (later files override earlier ones for the same firm);
  `tools/build.py` turned them into `review.jsonl` with pins cached in `work/wiki.json`.

## Sources and reliability

- **Firm locations / contact / group-company pages:** high. Biggest: ROHM Group Locations (plants with addresses),
  MediaTek Global Offices, TEL group-company and R&D-site pages, Teradyne contact list, Rambus locations, Sandisk
  office locations, Advantest offices, ams OSRAM design/application/test centers, Photronics "Our Offices", Himax and
  Silicon Motion locations, Nova offices, GigaDevice branches.
- **Firm "about" and milestone lines:** good but thinner (one line names the city): Tongfu's seven production bases,
  Novatek's subsidiary cities, SG Micro's technology centers, Sigurd's factories, Ingenic, uPI, Jingjia, Piotech,
  Cirrus Logic's Edinburgh, Edwards's Qingdao, FuriosaAI's Singapore hub.
- **Job boards:** ASM (Greenhouse, 554 postings), Axcelis (Workday), Eridu (Rippling), AttoTude (Greenhouse).
  Board cities are good evidence of work in a city, weaker of an office.

## Decisions for a human

1. **ASM International** sites come from its board only (its contact page names "7 manufacturing facilities" and R&D
   centers without listing them in the HTML). Added Singapore, Hwaseong, Tama, Leuven, Helsinki. Hwaseong is also a
   Samsung fab city; 49 postings there suggest ASM Korea's own campus, but please confirm.
2. **ACM Research** Hillsboro (OR) and Icheon, and **Rambus** Hillsboro, are offices the firms list, though both cities
   host big customer fabs.
3. **Sandisk Kitakami** is the Kioxia/Sandisk JV plant, listed on Sandisk's own page; Yokkaichi was already held.
4. **ROHM**: LAPIS Semiconductor's Yokohama head office was left to the separate Lapis record; LAPIS's Miyazaki plant
   was added to ROHM as a group plant.
5. **Screen Holdings Takaoka and Tokyo (Monzen-nakacho)**, **Kokusai Toyama/Tonami**: city taken from the site's name,
   consistent with the postcode the page gives.
6. **PixArt Penang** pinned at George Town (the page says "11800 Penang", the USM campus).
7. **Powertech Fengshan plant** pinned at Kaohsiung (Fengshan is a district of Kaohsiung).
8. **MediaTek, Teradyne, Rambus** were capped at 15 sites; the dropped cities are in `rejected.tsv`.
9. **Teradyne Alajuela** (Costa Rica) is a new country code for the semi table (CR).

## Blocked or skipped

- robots.txt disallowed us or gave no answer: ASML (5xx), Nexchip, MACOM, Formosa SUMCO, Hwatsing, Hana Micron,
  Unimicron, Wonik QnC, SPIL (5xx), SilTerra, Fujian Jinhua, EM Microelectronic, Q.ANT, Richtek's AEM host, Wingtech.
- 403/404/blocks: NXP (404), Huatian, Toshiba EDS, Hitachi High-Tech, Vishay company pages, Lam Research (Incapsula),
  Nordic, Torex, Enflame, Pragmatic, Altera, Ayar Labs, NeuReality, TDK-Micronas; Teledyne DALSA and AMEC (5xx).
- Script-rendered location pages: Qualcomm, AMD, KLA, ASMPT, TOWA overseas, Park Systems, MaxLinear, Montage, Alchip,
  GUC, Valens, VeriSilicon, Resonac, Tokyo Ohka Kogyo.

## Not reached

- Big firms with no sites added: Qualcomm, ASML, NXP, AMD, Lam Research, KLA, Vishay, Hitachi High-Tech, Toshiba EDS,
  Naura, Shin-Etsu, Ferrotec. Their own pages either blocked us or render sites by script; a later round could try
  their annual reports (fab and subsidiary lists) or Workday boards found from careers pages.
- Pages cut off before the end: Sandisk (after Japan), Teradyne (after Shanghai), ROHM Asia sales offices.
- Wikipedia fab-list leads not confirmed on firm pages: NXP (Austin, Chandler, SSMC Singapore), Tower (San Antonio,
  Tonami, Uozu, Arai), Bosch (Roseville), DB HiTek, Hua Hong (already held), Vanguard (held), Nanya, Winbond, CanSemi.

## Counts and checks

- `review.jsonl`: 76 update records, 295 `add_offices` (largest: Rohm, MediaTek, Tokyo Electron, Teradyne, Rambus at
  the 15-site cap). `python ../check.py review.jsonl semi` reports 0 issues. Offices already held were skipped.
- `rejected.tsv`: 51 leads not taken, with reasons.
- English Wikipedia's "Hwaseong" page has no coordinates; the five Hwaseong pins (TEL, ASM, Nova, Axcelis, KCTech)
  use "Hwaseong, Gyeonggi".
- About 58 tool calls, no web searches. One background crawl (PID 41292) ran and exited on its own; nothing was killed.
