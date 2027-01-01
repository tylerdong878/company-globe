# US semiconductors, round 1: notes

96 records in `raw.jsonl` (fabless 52, equipment 15, idm 14, eda_ip 9, foundry_osat 3, materials 3); 28 rejected in `rejected.tsv`.
`check_raw.py`: 0 issues.

## Sources and reliability
- **Wikipedia /wiki/ pages** (en): infobox founded, founders, HQ, employees (with the year shown in the infobox), listing, products; lead text for
  status changes. Good for listed firms. The employee year is the infobox's; I did not open the underlying citation.
- **Wikipedia "List of semiconductor fabrication plants"**: fab cities for Intel, Micron, TI, ADI (Beaverton), Microchip, onsemi,
  Skyworks + Qorvo, Wolfspeed, Diodes, Vishay, Sandisk, GlobalFoundries. Only the operating-plants table rows were used (closed plants such
  as Intel Fab 17 Hudson, TI HFAB, Microchip Tempe were skipped). Intel Fab 68 Dalian skipped (sold to SK hynix).
- **Workday job boards (location facets)**: Intel, Micron, Marvell, ADI, Applied Materials, Broadcom, Cadence, GlobalFoundries, Microchip,
  Entegris. Used for design centres/sites (top cities by postings, up to 15). Broadcom's facets name street addresses, which I geocoded.
  KLA's board returned no location facet; Lam, TI, onsemi, Qualcomm, AMD, Skyworks, Synopsys, Amkor, Teradyne, Wolfspeed returned 422
  (wrong tenant guess) and Siemens 401, so those firms have HQ plus fabs only, or HQ only.
- **Firms' own sites** (contact/locations/about, JSON-LD): indie, Allegro, GSI, AOS, Ultra Clean, Ichor, Cohu, Aehr, Amtech, Blaize,
  Navitas (IR site), QuickLogic (IR site), OpenLight. Good for HQ addresses.
- **Trade press**: semiconductor-today.com (OpenLight total USD 84m, April 2026); unite.ai (Ceres USD 65m Series A, 2026-12-08).
- **24 AI-chip firms** (Nvidia, Cerebras Systems, Groq, Tenstorrent, SambaNova, Etched, d-Matrix, Lightmatter, Ayar Labs, MatX, Mythic,
  Positron, SiMa.ai, EnCharge AI, Neurophos, Nexthop AI, Lumilens, Avicena, AttoTude, CScale, Eridu, Tensordyne, Unconventional AI,
  Volantis) are copied from the repo's `data/ai/ai_firms.json` (same names, sources, offices, funding), with category `fabless`,
  semis tags, `notable_models` emptied and offices trimmed to HQ + 15. Their facts were not re-checked in this round.
- **Pins**: US street addresses through the Census geocoder (Public_AR_Current; ACS2026 and Census2020 tried on a miss) with a
  house-number match: 40 address pins (including those carried from the AI dataset). Other pins are city centres: from the repo's
  existing city-precision pins (same rule, same Wikipedia source) or from the city's English Wikipedia page. Amtech's HQ (58 S. River
  Drive, Tempe) did not match, so it is a city pin with the address kept.

## Blocked / not usable
- SiliconANGLE REST API: 403 (blocked us), so no startup sweep there. datacenterdynamics.com: robots deny. technews180.com: 403.
- annapurnalabs.com: robots.txt gave no answer, so not fetched.
- Wikipedia returned 429 once near the end of the first batch (Eliyan, Celestial AI); later 404s are missing titles.

## Borderline calls for a human
- Qorvo folded into Skyworks (combination completed October 2026 per Wikipedia); the combined firm may have a new name.
- SkyWater: parent IonQ (acquired July 2026 per Wikipedia); kept as a distinct record.
- Altera: parent Silver Lake (51%, Intel 49%). Ampere Computing: parent SoftBank Group (since November 2025).
- MKS kept as `equipment` (Wikipedia lists chip-making first among its markets); Vishay kept as `idm` (discretes listed before passives).
  Coherent, Lumentum and Advanced Energy rejected as not semis-first: worth a second look.
- Wolfspeed: infobox HQ is Research Triangle Park; pinned at Durham, NC (where Cree was founded and RTP sits).
- KLA `founded` 1997 is the KLA-Tencor merger year per the infobox (KLA Instruments itself is older).
- Monolithic Power Systems HQ is West Palm Beach, FL per Wikipedia (it used to be Kirkland, WA).
- Broadcom HQ is Palo Alto per Wikipedia, though its largest job site is San Jose.
- Navitas HQ address: the IR page showed "Navitas Semiconductor USA, Inc. 3520 Challenger" (cut off); the Census geocoder matched
  3520 Challenger St, Torrance. Ichor: "3185 Laurelview" matched 3185 Laurelview Ct, Fremont.
- Ceres: no website found; name is shared with other firms (e.g. Ceres Power); confidence low.
- Employees left null where the source figure was undated or dubious: Impinj (infobox says 241 in 2024, looks low), FormFactor
  (2,300, undated), Axcelis (1,004 in 2020), Veeco (1,091 in Dec 2021), MKS (10,000 marked citation needed), Entegris (~9,000, undated),
  Siemens EDA (5,968 in 2017, pre-acquisition Mentor).
- Employee figures used (Wikipedia infobox year): AMD 31,000 (2025), Qualcomm 52,000 (2025), Broadcom 33,000 (2025), Marvell 7,480
  (2026), Intel 85,100 (2025), Micron 53,000 (2025), TI 34,000 (2025), ADI 24,500 (2025), Microchip 19,400 (2025), onsemi 22,600 (Dec
  2025), Skyworks 10,000 (2025, before the Qorvo combination), Applied Materials 41,500 (2026), Lam 23,300 (2026), KLA 15,000 (2025),
  Synopsys 24,725 (2026-10-31), Cadence 13,800 (2025), SiTime 377 (2022-12-31), Everspin 75 (2021), Rambus 623 (2023), Amkor 28,700
  (2023), Photronics 1,885 (2023-10-31), ACM Research 1,590 (2023), SiFive 500 (2023); others as in the records.

## Not reached
- Offices for Qualcomm, AMD, Lam, KLA, Synopsys, Teradyne, Amkor, Wolfspeed (beyond HQ) and most mid-caps: HQ only.
- Founded/employees for several mid-caps without a Wikipedia page (Allegro, GSI, AOS, Ultra Clean, Ichor, Aehr, Navitas, QuickLogic).
- Credo, NVE, Efinix, Eliyan, Ideal Power, HyperLight, Celestial AI, Rivos, Enfabrica: see rejected.tsv.
- Startup sweep (TASK step 3) only partly done: one web search (photonics), giving OpenLight and Ceres. Other candidates not checked:
  Substrate (lithography), xLight, Efficient Computer, Baya Systems, Normal Computing, Frore Systems, Mojo Vision.
- Firms not looked at: Littelfuse, Kopin, Netlist, Pixelworks' peers, Amtech-size equipment makers (inTEST, CVD Equipment, Trio-Tech),
  GlobalWafers America and other foreign-owned US units.

## Exchange listings not seen in fetched text
Tickers were confirmed on the firm's own pages for Blaize (NASDAQ: BZAI), QuickLogic (NASDAQ: QUIK), Aehr (NASDAQ: AEHR), Ultra Clean
(UCTT, NASDAQGS in a page link), AOS (AOSL) and Amtech (ASYS, exchange not named), and in Wikipedia infoboxes for the others with a
Wikipedia page. Not seen in fetched text (written from general knowledge, please verify): indie (Nasdaq: INDI), Allegro (Nasdaq: ALGM),
Ichor (Nasdaq: ICHR), Cohu (Nasdaq: COHU), Navitas (Nasdaq: NVTS, only in an IR asset path), GSI Technology (Nasdaq: GSIT, only in a
logo file name). Product brand names for AMD (Ryzen, EPYC, Radeon, Instinct) and Intel (Core, Xeon, Arc, Gaudi) are also from general
knowledge, not from fetched text.
