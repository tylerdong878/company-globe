# Semi wave 8, offices: more sites for semiconductor firms we hold at one or two (2026-12-14)

Output: `review.jsonl`: 28 update records, 201 `add_offices`, plus one `set.website` (Shindengen). All pins are
`precision: "city"`. They come from the city's English Wikipedia page, or reuse the pin already in our office tables
for the same city (Hwaseong, Penang and others). Where the source gave a street address, it is kept in `address`.
`python ../check.py review.jsonl semi` reports 0 issues. `rejected.tsv` has 36 leads that were not taken. No web
searches were used.

## Method

- Started with the firms that round 3 did not reach: Qualcomm, ASML, AMD, Lam, KLA, NXP, Vishay, Shin-Etsu,
  Ferrotec, Naura, Hitachi High-Tech and Toshiba EDS. Then worked down `targets.tsv`.
- `tools/pages.py` reads pages through `t.get`, with robots.txt checked first and one worker per host. It prints
  matching text lines and links; raw pages are never saved. Its extracts are in `work/j1.out` to `work/j5.out`.
- `tools/wd.py` probes Workday boards, and `tools/wdall.py` pages through a whole board and counts postings by
  `locationsText` (`work/wdall.jsonl`). `tools/qa.py` reads the Qualcomm and AMD job APIs (`work/qa.jsonl`).
- Decisions are in `work/specA.json` and `work/specB.json`. `tools/build.py` (round 3's, changed to reuse pins we
  already hold) writes `review.jsonl`. The Wikipedia pin cache is `work/wiki.json`.

## Sources and how reliable they are

- **The firms' own location pages (high).** Each gives a site name plus a street address:
  - Shin-Etsu: plants, branches and research centres.
  - Resonac: Japan and overseas office lists.
  - ULVAC: company profile and R&D network.
  - TOK: sites in Japan and overseas.
  - Socionext: global network.
  - MJC: locations.
  - Nisshinbo Micro Devices: business locations.
  - Tazmo: locations and subsidiaries.
  - Fujimi: 事業所案内.
  - Shindengen: Japan and overseas networks.
  - Sanken: sales offices.
  - Macronix: offices.
  - Winbond: locations.
  - AIXTRON: worldwide addresses.
  - Chipbond: plant list.
  - Innoscience: global presence.
  - LX Semicon: global network.
  - Contact pages: Everspin, Lynred, Kingsemi, Empyrean and Silergy.
- **Firm pages that give a name but no address (good).**
  - DISCO's office page names its plants and branches; the city is taken from each site's name.
  - SkyWater's careers page names Kissimmee, FL (with its street address) and Austin, TX (Fab 25, acquired 2025).
  - CXMT's profile names its Beijing DRAM project.
  - Silan's subsidiaries page names its Chengdu and Xiamen companies.
- **Job boards (good evidence of work in a city, weaker evidence of an office).**
  - KLA's own Workday board (`kla.wd1/Search`, 1,238 postings). I kept KLA's known own and regional sites and left
    out cities beside customers' fabs.
  - AMD's own careers API (`careers.amd.com/api/jobs`, 1,216 postings). I kept the top 15 on-site cities.

## Decisions for a human

1. **KLA:** these sites come from the board only. Hsinchu, Hwaseong, Shanghai and Yokohama are regional offices, but
   they are also customer-fab regions. Totowa, NJ has 23 postings and is not confirmed (see `rejected.tsv`).
2. **AMD:** Secaucus, NJ (25 postings) is likely the ex-ZT Systems site, and Penang reuses our held "Penang" pin.
3. **Disco:** the cities come from site names ("Kure Plant", "Chino Plant", "Hsinchu Office" and so on). The page
   text has no addresses.
4. **Socionext Munich:** the address is in Neuried. The firm labels it "Munich", so it is pinned at Munich.
5. **Shindengen "Seoul Office":** the address is in Anyang, so it is pinned at Anyang.
6. **Tazmo:** the Sagamihara address and the support centres at Yokkaichi and Kitakami are customer-adjacent, but Tazmo
   lists them as its own locations.
7. **Shin-Etsu Annaka (Isobe and Matsuida):** these are Shin-Etsu Handotai's semiconductor silicon plants. Shin-Etsu
   lists them as its own plants.
8. **MJC:** the US (Austin), Korea, China, Taiwan, Singapore and Munich addresses sit under country headers on MJC's
   page. The entity names were not in the extracted text.
9. **Winbond:** the Zhubei, Taipei and Tainan addresses are on its Locations page without labels in the extracted
   text.
10. **Shindengen website:** we held none, so the record sets `https://www.shindengen.com`.

## Blocked or skipped

- **Robots:** careers.qualcomm.com (job API disallowed) and winfoundry.com.
- **403:** ASE (`ase.aseglobal.com`) and Nordic's careers page.
- **404:** NXP's careers page.
- **Script-rendered:** Ferrotec locations, Taiwan Semiconductor locations, Comet locations, MPS, Inficon, Yangjie
  contact, and the Tokyo Seimitsu group page (countries only).
- **Workday guesses that failed (422/404):** Qualcomm, Lam, NXP, AMD, ASML, Synaptics, Nordic, MPS, MACOM, Vishay,
  Inficon, Socionext, SkyWater, Comet and Teledyne.

## Not reached

- **Big firms still with no sites added:** Qualcomm, ASML, Lam Research, NXP, Vishay, Hitachi High-Tech, Toshiba
  EDS, Huatian, Ferrotec, Naura and ASMPT. Next tries:
  - annual reports on the firms' IR hosts (plant and subsidiary lists);
  - Workday site names found from a careers page link;
  - NXP and Lam on Wikipedia's fab list.
- **Not reached at all:** most targets below about row 120 of `targets.tsv`.
