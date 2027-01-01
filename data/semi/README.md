# Semiconductor dataset

**598 companies · 2,101 offices · 628 cities · 44 countries and territories** (7 research rounds, 2026-12-14 to 17)

Companies that design, make, package or test chips, or supply the equipment, software, IP and materials chips are
made with. `SCHEMA.md` has the inclusion rule. In short, a company must be notable, meaning any of these:
- on a published top-25 semiconductor ranking, or listed with chips, chip equipment, EDA or chip materials as its
  main business
- 50+ staff
- $50m+ raised with a round since 2023
- a named semiconductor unit of a larger company (Samsung's Device Solutions, Sony Semiconductor Solutions)

Distributors, contract electronics makers, PCB, display-panel, solar-cell and LED-lighting makers, government labs
(imec, CEA-Leti, ITRI) and companies in Russia and Belarus are left out.

| File | What it is |
|---|---|
| `semi_firms.json` | Merged, deduplicated companies with all offices. The app loads it with `?vertical=semi`. |
| `semi_offices.csv` | One row per office. |
| `careers.json` | Careers links, job boards and open-role counts (built from `careers/careers.jsonl`). |
| `raw/*.jsonl` | Research records, one company per line, by round and region. |
| `review/*.jsonl` | Corrections applied after the merge, in filename order (same format as the other datasets). |
| `rejected/*.tsv` | Candidates checked and left out, with the reason, so later rounds don't re-check them. |
| `notes/` | Each agent's research notes, with what was blocked and the calls left for a human. |

Rebuild: `python scripts/merge_firms.py --vertical semi --report`, then
`python scripts/build_careers.py --vertical semi` and `python scripts/fetch_logos.py --vertical semi`.

## Coverage

| Category | Companies |
|---|---|
| `fabless` | 249 |
| `equipment` | 115 |
| `idm` | 72 |
| `foundry_osat` | 67 |
| `materials` | 61 |
| `eda_ip` | 28 |

HQ countries: China 116, US 115, South Korea 108, Taiwan 100, Japan 53, Germany 14, Israel 14, Netherlands 11,
UK 11, Switzerland 8, others below 8.

Quality: 191 high / 354 medium / 47 low confidence. 56 records are units of larger companies or companies with a
controlling owner (`parent` set), such as Samsung Electronics Device Solutions, Siemens EDA, Airoha (MediaTek) and
SPIL (ASE).

Fields: websites for 550 companies, headcount for 321, founding years for 489, founders for 182, products for 188,
native names for 353. 450 are listed. Offices: 299 at street level (132 of them HQs), through the US Census geocoder
Japan GSI and the other official geocoders; the rest are city centres from the city's English Wikipedia page. 267 companies hold only their HQ.

**AI chip companies** (Nvidia, Cerebras, Groq, Tenstorrent, Cambricon, Rebellions and the rest of the AI dataset's
`ai_hardware` category) have a record here too. The app's combined view merges the two copies into one entry that
reads as a chip company and keeps its AI category as a second membership.

## Round 1 (2026-12-14)

Four regional agents (US; Europe, Israel and Canada; Taiwan, Japan and Korea; China, Southeast Asia, India and
Oceania) wrote 381 records from Wikipedia's revenue rankings and "List of semiconductor fabrication plants" (fab
cities for the big chip makers), the firms' own sites and investor pages, Workday job boards' location facets (other
sites for Intel, Micron, Marvell, Analog Devices, Applied Materials, Broadcom, Cadence, GlobalFoundries, Microchip
and Entegris), Japan GSI and the US Census geocoder.
- **Status changes found:** Skyworks has acquired Qorvo (Qorvo is folded in), IonQ bought SkyWater in July 2026,
  Qualcomm bought Alphawave, Molex bought Teramount, and Silver Lake owns 51% of Altera.
- **Same-name traps caught:** English Wikipedia's "Nanya Technology" redirects to Formosa Plastics and "Tokyo Ohka
  Kogyo" to IBM, "Novatek" is the Russian gas company, and Japanese Wikipedia's ローツェ is the mountain Lhotse.
- **Rejected:** 140 candidates, among them Coherent, Lumentum and Advanced Energy (chips aren't their main line),
  Ebara (pumps), Rakon (quartz crystals) and Silicon Quantum Computing.

## Round 2 (2026-12-14)

- **Coverage:** 39 more companies. Most of the 25 from Taiwan come from the Taiwan Stock Exchange's open data file of
  listed companies (VIA, ChipMOS, Sunplus, Sigurd, VisEra, Airoha and others). Also GalaxyCore, SmartSens, Fudan
  Microelectronics, ASR, Awinic, KCTech, Hansol IONES, Amlogic, Credo, Wiliot, Eliyan, Efficient Computer and
  HyperLight.
- **Figures:** products for 57 companies, 9 headcounts (SUSS, Technoprobe, Himax, Cerebras and others), founders
  for 6, and 4 parents: Richtek (MediaTek), SPIL (ASE), NuFlare (Toshiba) and u-blox (Advent International, which
  took it private in 2025).
- **Careers:** careers links for 247 companies, 64 of them with a live open-role count (19,490 postings: Nvidia
  2,646, Applied Materials 2,230, KLA 1,210, Intel 914, GlobalFoundries 897, Texas Instruments 850, Synopsys 822),
  read from Workday, Ashby, Greenhouse, SuccessFactors, Oracle HCM and BambooHR. 48 have early-career counts and 64 a
  students page.
  - **Boards found by name (21):** a board found by trying the firm's own Workday tenant or job-board slug was kept
    only when its tenant was the firm's or its postings named the firm. For 10 firms whose homepage refused us
    (Intel, Applied Materials, Analog Devices, Marvell, KLA, Cadence, Texas Instruments and others), the careers link
    is the board itself.
  - **Same-name boards rejected:** Ashby `astera` (a research institute, not Astera Labs), Greenhouse `st`, `silicon`
    and `impinj`, and Lever `zeiss`.
- **Offices from job boards:** 108 more for 25 companies (Qnity 9, Synopsys 8, Semtech 8, Cadence 7, MKS 7), leaving
  out equipment makers' field-service cities near customer fabs.
- **Corrections:** Elmos is now `fabless` (its own release says the sale of its Dortmund fab to Littelfuse completed
  its fabless transformation). X-FAB's HQ stays at Tessenderlo-Ham and Lynred's at Veurey-Voroize, as their own
  sites say.

## Round 3 (2026-12-14)

- **Coverage:** 136 more listed companies, each with its HQ only: 50 from South Korea (Korea Exchange's KIND list:
  KEC, Tokai Carbon Korea, DNF, MK Electron, Wavice and others), 42 from China (cninfo's company API: SICC,
  StarPower, Novosense, Anlogic, Primarius, Yangjie), 37 from Taiwan (the OTC exchange TPEx's open data, which answered
  this time: WIN Semiconductors, eMemory, Parade, MPI, Gudeng, Etron, Genesys Logic), 4 from Japan (Tekscend
  Photomask, RS Technologies) and 3 from the US (Global Communication Semiconductors, plus two startups from FinSMEs:
  Nuvacore's USD 200m+ Series A and Polaris Electro-Optics' USD 50m round). stockanalysis.com profiles filled in
  where a firm's own site refused us.
- **Offices:** 295 more for 76 companies from their own locations, contact and group-company pages (Rohm, MediaTek,
  Tokyo Electron, Teradyne and Rambus reach the 15-site cap; Sandisk 13, Advantest 12, Photronics 12), and 40 from
  job boards with 2+ postings in a city (Renesas 11, Nexperia 10, Altera 7, Mobileye 6). ASM's Singapore, Hwaseong,
  Tama, Leuven and Helsinki sites rest on its Greenhouse board alone.
- **Headcount:** 32 more, from FY2025 annual reports: 16 Chinese firms from cninfo (JCET 24,952, Hua Hong 7,628,
  Wingtech 3,548), 8 Taiwanese firms from their own annual reports (these count the listed company only, not the
  group), 5 Japanese company outlines (Resonac 21,525) and indie, Sivers and FormFactor. Amtech's 267 is left out
  because its only source is its 10-K.
- **Careers:** 27 lines, 14 of them new counts (Renesas 578, Microchip 537 from the `microchiphr` Workday board,
  Nexperia 260, Altera 204, Mobileye 166). 264 companies now have a careers link and 78 a count (21,665 postings).
- **Settled:** Kulicke & Soffa's annual report says it is "headquartered in Pennsylvania and Singapore" (still not in);
  Resonac's semiconductor materials segment is its largest, so `materials` stays; indie's and Allegro's tickers are
  confirmed.

## Round 4 (2026-12-15)

- **Offices** (`review/s4-offices.jsonl`, notes `notes/round4-offices.md`): 201 sites for 28 firms (KLA, AMD,
  Shin-Etsu, Resonac, Disco, Tokyo Ohka Kogyo, Socionext and others) from their own location pages; KLA's and AMD's
  from their job boards only. Qualcomm (job API barred), Lam, NXP and Vishay are still HQ-only.
- **Headcount** (`review/s4-figures.jsonl`, notes `notes/round4-figures.md`): 60 headcounts and 5 founding years, 42
  of them from Chinese FY2025 annual reports on cninfo, kept only when the table's parts add up to its total. Korea's
  KIND answers with a firewall page and DART bars us, so about 85 Korean firms still have none.
- **Coverage** (`raw/s4_cov.jsonl`, notes `notes/round4-coverage.md`): 36 new companies in Japan, Europe, Israel,
  Southeast Asia and US startups (Gigaphoton, ABLIC, MIRISE, Lightelligence, Ambiq, Paragraf, Retym and others).
  Twelve startups rest on one funding excerpt each and are low confidence; seven got websites from a robots-aware
  homepage check at merge. DreamBig was dropped: its site now redirects to arm.com.

## Round 5 (2026-12-15)

- **Offices** (`review/s5-offices.jsonl`, notes `notes/round5-offices.md`): 196 sites for 54 firms held at one or two
  sites (PSK and Ibiden 14 each, Alchip, Ceva and Arteris 7, Camtek, Raydium and Chunghwa Precision Test 6, Veeco,
  UCT, Parade, Weebit Nano, proteanTecs and others) from their own contact and location pages. NXP's Austin, Chandler
  and Singapore (SSMC, a joint venture) fabs come from Wikipedia's list of semiconductor fabrication plants. A
  second pass (`review/s5-offices3.jsonl`, notes `notes/round5-offices3.md`) added 33 plants and sites for 13 big
  firms from the fab list, company articles and ASMPT's annual report: Carl Zeiss SMT 6, StarPower 5, Tower 4,
  Siltronic 3, Jiejie 3, ASMPT 3, Lam (Batu Kawan, Bengaluru), VAT (Penang, Arad), ST Singapore, ASML Berlin and
  others. Plants whose only source gives no current status (Diodes' Greenock and Lee's Summit, Siltronic Portland,
  Huatian Nanjing) were left out.
- **Headcount** (`review/s5-figures.jsonl`, notes `notes/round5-figures.md`): 13 headcounts from the firms' own
  annual and ESG reports and pages (Japan Electronic Materials, KESM, Richtek, RS Technologies, Ichor, Entegris and
  others), plus 2 founding years and 3 websites. Entegris's undated "about 9,000" replaces round 2's 7,700; Richtek's
  figure includes dispatched staff.
- **Careers** (`careers/careers.jsonl`, notes `notes/round5-careers.md`): AMD's count (1,214 postings from its own
  jobs API) and 49 new careers links (ASML, YMTC, VisEra, Airoha, Novosense, SICC, Gigaphoton and others). 313
  companies had a careers link and 79 a count after that pass. A second pass (`notes/round5-careers2.md`) covered the
  166 smaller firms below it: 70 links, 7 counts (Velaura AI 47, Ambiq 42, Ethernovia 31, Eliyan 22 and others) and
  6 offices from their boards (`review/s5-careers.jsonl`). 383 companies now have a careers link and 86 a count
  (23,079 postings). Skyworks', Vishay's and Q.ANT's sites bar us in robots.txt.

## Round 6 (2026-12-16)

- **Offices** (`review/s6-offices4.jsonl`, notes `notes/round6-offices4.md`): 92 sites for 16 firms outside Korea,
  China and Taiwan, from their own pages (Japan Electronic Materials, Synaptics, SUSS MicroTec, RS Technologies, Samco,
  Elmos, ViTrox, TOWA and others) and Wikipedia (Nordic Semiconductor, Teledyne DALSA, EM Microelectronic). Elmos's HQ
  moves to Leverkusen, per its locations page.
- **Headcount** (`review/s6-figures3.jsonl`, notes `notes/round6-figures3.md`): 15 headcounts from the firms' ESG and
  annual reports and HKEXnews (UTAC 11,577, GlobalWafers 7,061, Phison 4,913, Nuvoton 3,723, MPI, VisEra, Innoscience
  and others). MOSPEC's figure covers one plant and was left out.
- **Careers** (`careers/careers.jsonl`, notes `notes/round6-careers3.md`): counts for Nova 115, Tata Electronics 102,
  Lynred 48, PDF Solutions 19, Everspin 4 and Paragraf 3, and 3 offices from their boards (`review/s6-careers3.jsonl`).
  Smart Photonics' students link, which pointed to a map, was cleared.

## Round 7 (2026-12-17)

- **Coverage** (`raw/s7_cov.jsonl`, notes `notes/round7-cov.md`): six listed firms from exchanges not swept before:
  Sequans, SEALSQ, poLight, Canatu, BluGlass and Obducat. RIR Power Electronics was left out (its site bars us).
- **Street-level pins** (`review/s7-hqaddr.jsonl`, `review/s7-pins-*.jsonl`): HQ street addresses for 108 firms outside
  Korea, China and Taiwan, 63 pinned to the building, and 140 more offices whose address we held, all through
  official geocoders (US Census, Japan GSI, postcodes.io, NRCan, IGN, CartoCiudad, geo.admin.ch, ALS), each a street-and-number match within 30 km of the old pin.
- **Offices** (`review/s7-offices5.jsonl`, notes `notes/round7-offices5.md`): 46 sites for Qualcomm (15 from its
  offices page), PANJIT, Wafer Works, Nepes, YoungTek, VisEra and Episil.
- **Headcount** (`review/s7-figures4.jsonl`): Ibiden 11,105, Elmos 1,337, ViTrox 959 and Smart Photonics 200.
- **Careers** (`careers/careers.jsonl`, notes `notes/round7-careers4.md`): counts for Retym 31, EnCharge AI 23,
  proteanTecs 19, Wiliot 16, Elmos 11, Arbe 7 and Micro-Mechanics 5. Micron's Workday board (3,069 postings) stays
  out, because its own careers search bars us.
- **Profiles** (`review/s7-profiles.jsonl`): products for TSMC, Tokyo Electron, Synopsys, Amkor, Infineon and onsemi
  from their own product pages, and Yuanjie's founder.

## Gaps

- **Offices:** 267 companies hold only their HQ, most of them round 3's listed Korean, Chinese and Taiwanese firms.
  Qualcomm, Naura, Hitachi High-Tech and Ferrotec still have no sites beyond their HQ that we could source, and ASML's
  investor site answers 403.
- **Careers:** 209 companies have no careers line, and 284 with a link have no count. Taiwan's 104 job
  site serves a bot challenge, Chinese boards (Moka, Feishu) are script-rendered or encrypted, and robots.txt bars us
  from Eightfold (Micron, Infineon, Qualcomm), greetinghr and several iCIMS and UltiPro boards.
- **Headcount:** missing for 277 companies. Korea's DART filings site and the Taiwan exchange's document server bar us
  in robots.txt, so Korean firms have none; US mid-caps' investor sites are script-rendered or refuse us.
- **Not reached:** small TPEx and KOSDAQ firms, the Japan Exchange list (an xls file), and Euronext, Xetra and SIX
  listings.

## Open questions

- **Largest-line calls:** Sanan Optoelectronics is `idm`, but Wikipedia calls it an LED company: LED chips are
  semiconductors, and the exclusion is meant for LED lighting. Resonac's and Wingtech's largest lines are
  low-confidence calls.
- **Tickers from general knowledge:** Ichor (ICHR), Navitas (NVTS) and GSI Technology (GSIT) carry tickers no
  fetched page showed. indie's, Allegro's and Cohu's are confirmed.
- **Product lists:** for 12 Taiwanese and Korean companies they are English renderings of generic product rows, not
  brand names.
- **Names:** a few English names were written from general knowledge (ESMT, Global Mixed-mode Technology, Phoenix
  Silicon International).
- **Wiliot:** Wikipedia gives Caesarea, Israel as its HQ (San Diego is kept as an office).
- **Round 3 names and calls:** some English names of Taiwanese firms were written from general knowledge (Grand
  Plastic Technology, Gallant Micro Machining, Chunghwa Precision Test Tech). Korea's FST is "Fine Semitech" because
  "FST" is Formosa SUMCO's alias, and Korea's scrubber maker is "UNISEM Co., Ltd." to keep it apart from Malaysia's
  Unisem. Category calls for APACT, Taiwan Semiconductor, Excelliance MOS, AEMC, AblePrint and Hermes Testing are low
  confidence.
- **Headcount conventions:** Taiwanese annual reports count the listed company only. Wingtech's 3,548 is far below
  Nexperia's size, so Nexperia may no longer be consolidated. Taiwan Mask's own table falls from 1,241 (2024) to 817
  (2025).
- **Boards found by name:** Altera, Nexperia, SambaNova, FuriosaAI and Fractile's boards were found by trying their
  names (each board's postings name the firm). DB HiTek's careers link is the DB Group recruiting site.
