# East Asia (Taiwan, Japan, Korea): semiconductors round 1 notes

137 records in raw.jsonl (HQ: Taiwan 38, Japan 43, South Korea 56; fabless 35, equipment 34, materials 26, foundry_osat 20, idm 16, eda_ip 6). 169 offices, 39 pinned to a street address.
`python ../check_raw.py raw.jsonl` reports 0 issues.

## Sources and reliability
- **Wikipedia infoboxes and leads** (en, ja, ko, zh `/wiki/` pages, fetched with tools/t.py, about 1.4 s per request).
  Founded years, founders, HQ addresses, employees (with their dated cell), listings and products come from these.
  ja infoboxes were the best: they give the full HQ address, consolidated headcount with a date and the TSE code.
  ko infoboxes give street addresses, KRX codes and often founders. zh pages exist only for the larger Taiwanese firms.
- **List of semiconductor fabrication plants** (en Wikipedia) for fab cities of TSMC, UMC, VIS, PSMC, Winbond,
  Nanya, Macronix, Samsung, SK hynix, DB HiTek, Kioxia, Renesas, Sony and Nuvoton.
- **Japan GSI address search** (msearch.gsi.go.jp) pinned 39 Japanese HQs and sites. Most matched to the block (番), a few to
  the full 番地/号. Japan Material (no number match) and Tera Probe (address with odd hyphens) were left city-level.
- **City centres** from each city's English Wikipedia page (geo span), stored in dl/cities.json with the page URL.
- **Firms' own sites:** pskinc.com (PSK HQ and product lines), xcena.com (founded 2022, HQ Pangyo, USD 185M raised:
  JSON-LD gives the street address), edgecortix.com/en/ (founded July 2019, product names).
- **Web searches (2 used):** Shin-Etsu's largest line: envalith.com (aggregator, via search snippet) gives FY to March
  2026 Electronics Materials sales of JPY 1,015.8bn vs Living Environment Base Materials JPY 981.4bn, so included as
  `materials`. Resonac: the search snippets (Quartr, Indian Chemical News) give Semiconductor and Electronic
  Materials sales of JPY 506.3bn of JPY 1,347.1bn total in 2025, but no figure for Chemicals, so its largest line is
  not settled: included with confidence low.

## Blocked / traps
- sony-semicon.com: robots.txt bars us (company pages). Sony SSS facts come from ja Wikipedia instead.
- Same-name traps on Wikipedia: en "Nanya Technology" redirects to Formosa Plastics Group, en "Tokyo Ohka Kogyo"
  redirects to IBM (!), en "Novatek" is the Russian gas producer, ja "ローツェ" is the mountain Lhotse, ko "코미코" is a
  comics app. None of their data was used; the right pages were zh 南亞科技, ja 東京応化工業, zh 聯詠科技, ja
  ローツェ (企業).
- edgecortix.com/en/company and /en/about return 404.

## Borderline calls for a human
- **Inferred cities:** the fab list gives some sites only by prefecture. Sony's were pinned at Kikuyo (Kumamoto),
  Isahaya (Nagasaki), Kirishima (Kagoshima), Oita, Shiroishi (Miyagi) and Tsuruoka (Yamagata); Kioxia's Iwate fab at
  Kitakami. These are the usual sites but the cities aren't in the source.
- **Samsung Electronics Device Solutions:** pinned at Samsung Electronics' Suwon HQ (the source's HQ); the DS
  division itself sits at Giheung/Hwaseong. Founded left null.
- **EdgeCortix:** HQ Tokyo is taken from our AI dataset (known_ai.tsv); the pages fetched don't state it.
- **Lapis Semiconductor:** HQ Yokohama rests on a ja infobox image caption (Rohm Yokohama Business Center).
- **Parents not stated in fetched sources, so left null:** Richtek (MediaTek subsidiary), SPIL (ASE Technology
  Holding subsidiary; may need listing under ASE), NuFlare Technology (Toshiba group).
- **Largest-line calls kept with confidence low:** Resonac, Ferrotec, Sanken Electric, Shindengen, Fujimi, Nisshinbo
  Micro Devices, Stella Chemifa, Zeus, Wonik QnC, UniTest, Nepes, Jeju Semiconductor.
- **Unimicron** is in as `materials`/substrates because the task names it, though Wikipedia calls it a PCB maker;
  Simmtech (similar mix) is out. Pick one rule for both.
- **Old or approximate headcounts:** Wikipedia cells with 約/about (Nanya 4,300, Winbond 3,625, Sony SSS 9,000,
  Rapidus 1,000, OPENEDGES 117, Formosa SUMCO 1,600, Ardentec 1,600) and old dated ones (Novatek 2,000 in 2017, Disco
  4,091 in 2021, Ulvac 6,370 in 2020, Shindengen 5,101 in 2021, LX Semicon 1,026 in 2020, SEMES 2,030 in 2018).
  Undated cells were left null.
- **Founded year conflicts:** Macronix (en 1988, zh 1989-12-09: used 1989); Tokyo Electron (en 1963, ja 1951 shell:
  used 1963); Kokusai Electric (2017 as HKE Holdings, per en); ALi (infobox 1987, lead 1993: left null); MegaChips and
  JSR (ja 設立 dates are shell companies: left null).
- **Websites:** where the infobox gave none, the homepage was filled from memory and not fetched; a few uncertain ones
  were left null. Run the homepage-title check before merging.
- **Founders** for Taiwanese and Korean firms are given in Chinese/Korean script as the source writes them, except
  where the English name is well established (Morris Chang, Robert Tsao, Jason Chang, Miin Wu, Pua Khein-Seng, June
  Paik, Lokwon Kim, Hwang Chul-joo, Kwak Noh-kwon, Sang-il Park, Chung Ju-yung).

## Not reached
- **Taiwan** (no en/zh Wikipedia page under the titles tried): Elan Microelectronics, Parade Technologies, eMemory,
  Sino-American Silicon Products, ChipMOS, WIN Semiconductors, Sitronix, FocalTech, Airoha, Genesys Logic, Etron,
  Holtek, Wafer Works, MPI, Egis, Gudeng, ESMT, AP Memory, Fitipower, AWSC, VisEra, XinTec, Raydium, Sunplus,
  Weltrend, GMT, Anpec, Amazing Microelectronic, Sigurd, Greatek, Lingsen, Formosa Advanced Technologies, GPTC,
  Scientech, Foxsemicon, Kinik, Phoenix Silicon, Episil-Precision, VPEC. Their own sites or TWSE/MOPS are the next
  source.
- **Japan:** Ablic, Asahi Kasei Microdevices, Tekscend Photomask, Gigaphoton, Axell, Phenitec, Sansha Electric.
- **Korea:** KCTech and Hansol IONES (need Anseong coordinates), TCK, Fidelix, Silicon Mitus, TSE, STI, KoMiCo,
  BOS Semiconductors, Mobilint, HyperAccel.
- **Offices:** most firms have only their HQ. Big firms' own location pages (TEL, Advantest, MediaTek, ASE) weren't
  read; ASE, Amkor-style OSAT sites and TSMC's Nanjing, Camas, Kumamoto (JASM) and Dresden fabs aren't in the parsed
  fab-list rows.
- Funding totals for private startups other than XCENA (Rebellions, FuriosaAI, DEEPX) weren't found within budget.
