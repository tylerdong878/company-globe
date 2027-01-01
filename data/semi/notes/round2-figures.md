# figures: semiconductors round 2 notes

`review.jsonl` has 74 `update` records (`python ../check.py review.jsonl semi`: 0 issues). The fields set are
products 57, employees 9, founders 6, parent 4, funding_note 4, founded 1, category 1 and description 1. There are no drops.
I used 2 web searches. All pages were read on 2026-12-13.

## Round 1's open calls

- **Parents (all set):**
  - Richtek -> MediaTek. zh Wikipedia 立錡科技 gives 母公司 聯發科技 and the 2015 tender offer by a MediaTek subsidiary.
  - SPIL -> ASE Technology Holding. zh Wikipedia 矽品精密工業 gives 母公司 日月光投控 and the 2018 merger and delisting.
  - NuFlare -> Toshiba. ja Wikipedia gives 主要株主 株式会社東芝 100% (Oct 2024).
  - SPIL keeps its founders (林文伯, 蔡祺文) although it now has a parent. Please decide whether to clear them.
  - zh Wikipedia gives SPIL's website as www.spilglobal.com. Our record has spil.com.tw, whose robots.txt returned a 500 error.
- **u-blox:** en Wikipedia says Advent International completed its 2025 takeover by public tender offer. I set the
  parent to Advent International and the funding_note to the acquisition. The infobox still shows SIX: UBXN, and I saw no
  delisting date. The record already had no `public` tag. The same infobox gives 850 employees (2025), which I did not
  write because employees was not on this record's missing list.
- **SUSS MicroTec:** the suss.com share page gives Prime Standard, the regulated market, XETRA/Frankfurt/Munich/Stuttgart and
  ISIN DE000A1K0235, so the note is "Listed on the Frankfurt Stock Exchange (Prime Standard)". The suss.com IR page gives
  1,497 employees at 31 Dec 2025.
- **Sivers:** Nasdaq Stockholm notice 117/21 (published 2021-06-08) lists Sivers on Nasdaq Stockholm. The ticker SIVE
  appeared only in search results, not in fetched text, so I left it out.
- **Elmos:** it is now `fabless`. Its own release of 30 Dec 2024 says the sale of the Dortmund wafer fab to Littelfuse
  "completed the fabless transformation of Elmos Semiconductor SE (FSE: ELG)". I updated the description and set the
  listing to ELG.
- **HQ checks:**
  - X-FAB stays at Tessenderlo-Ham. The xfab.com contact and investor pages give X-FAB Silicon Foundries SE, Transportstraat 1,
    B-3980 Tessenderlo, and its releases are datelined Tessenderlo-Ham. Erfurt is the main German fab and office.
  - Lynred stays at Veurey-Voroize. lynred.com says "HEADQUARTERS, DEVELOPMENT & PRODUCTION, 364 Avenue de Valence ... 38113
    Veurey-Voroize". en Wikipedia gives Palaiseau, which is out of date or a registered office.
  - Kulicke & Soffa (not in our dataset) is **unresolved**. en Wikipedia `Kulicke_%26_Soffa` and `Kulicke_and_Soffa` both
    returned 404 to us, and kns.com/company had no HQ statement in the text I matched.
- **Tickers:**
  - Cohu (NASDAQ: COHU) is confirmed on cohu.com/company-about-us.
  - indie INDI, Allegro ALGM, Ichor ICHR, Navitas NVTS and GSI GSIT are **still not confirmed**. The indie, Ichor and Navitas
    IR pages are rendered by script, so no ticker appeared in their text. investors.allegromicro.com and ir.gsitechnology.com
    returned 403.
  - As in round 1, the en Wikipedia titles QuickLogic, Allegro Microsystems, Navitas Semiconductor, GSI Technology, Cohu,
    Indie Semiconductor, Ichor Holdings, Alpha & Omega Semiconductor, Ultra Clean Holdings and Aehr Test Systems all
    returned 404.
  - indie.inc/company confirms founded 2007 and the Aliso Viejo HQ.
- **Largest-line calls (none settled from an annual report):**
  - Wingtech: the en Wikipedia lead now calls it "a Chinese partially state-owned publicly-traded semiconductor"
    company, with Nexperia as a subsidiary and Luxshare as a part-owner. That supports `idm`. Confidence stays low because I
    did not read the annual report and did not check Nexperia's control dispute.
  - Sanan: en Wikipedia calls it a "Chinese LED company" that "engages in full-color high-brightness LED wafer and chip
    manufacturing". So its largest line is LED chips. A human should decide whether LED chips fall under the LED-lighting
    exclusion.
  - Resonac: resonac.com's corporate outline lists its businesses without segment figures. The en Wikipedia text dates from
    the Showa Denko era. Not settled.

## Sources and reliability

- **Wikipedia `/wiki/` infoboxes and text** (en, ja, ko, zh, de; about 360 pages through `tools/t.py`). This is mostly the
  same ground round 1 covered, so it added little. Where round 1 left a field empty, the infobox usually had no dated value.
  I kept only dated figures. Founders come from article sentences ("founded ... by"), quoted in each `reason`.
- **Products:** for big firms I proposed brand names and kept only those found in the fetched article text. Pages were cut at
  25,000 characters, so lines such as TSMC CoWoS, Arm Cortex/Neoverse, Applied Endura and Lam Kiyo were not confirmed and
  were left empty. Arm's confirmed names (Mali, Ethos, Immortalis) were not written without Cortex.
  - Applied Materials, Teradyne, Nexperia, IQE, Aixtron, Inficon, Lynred, Unimicron, Weebit, Telechips and Faraday use the
    infobox's product rows.
  - For Kinsus, Novatek, ASPEED, ITE, PixArt, Ardentec, Formosa SUMCO, Powertech, LB Semicon, Nextin, TES and Doosan Tesna,
    the infobox rows are in zh or ko and I translated them. These are generic lines, not brand names.
  - Teradyne's list includes Universal Robots, its robot unit. A human may prefer ATE only.
- **Firms' own sites:** suss.com, gsitechnology.com, technoprobe.com, himax.com.tw, cohu.com, elmos.com, xfab.com, lynred.com,
  indie.inc and entegris.com were all good. The employee figures come from undated about pages and are taken as read on 2026-12-13.
- **Searches:** I used two. The Elmos fab sale led to the elmos.com release, which I fetched and cite. The Sivers listing led
  to the Nasdaq notice, which I fetched and cite. I did not use any search snippet as a source.

## Figures not used (for a human)

- **Conflicting or bounded:**
  - Entegris: its own pages say "~9,000 Employees" (corporate overview) and "approximately 7,700 employees" (investor overview).
  - Soitec: "+2,100 Employees".
  - X-FAB: "4000 Employees" (about-us, next to its 2025 revenue). X-FAB wasn't missing a headcount.
  - Richtek: 1300+ (2026).
  - ViTrox: 1,039+.
  - Global Unichip: 800+ (2021).
  - Telechips: 500+ (Feb 2024).
  - Rockchip: 700+ (2017).
  - Loongson: >400.
  - LB Semicon: 약 1,000여.
  - Episil: 約1,500.
  - ASPEED: 約123 (Nov 2024, tagged "needs a better source").
  - SPIL: about 23,000 (undated, in a 2021 context).
  - MKS: 10,000 (2024), marked citation needed.
- **Old:**
  - Ibiden: 14,290 (2016).
  - Stella Chemifa: 761 (2018).
  - TESEC: 219 (2019).
  - Tera Probe: 202, non-consolidated (2020).
  - DB HiTek: 2,004 (2015).
  - Altera: 3,091 (2014).
  - Veeco: 1,091 (2021).
  - Impinj: 241 (2024), which looks low.
- **Undated infobox cells:**
  - Tokyo Ohka: 1,950.
  - Tazmo: 1,163.
  - Micronics Japan: 1,556.
  - Techwing: 534.
  - Haesung DS: 1,113.
  - Gaonchips: 205.
  - EO Technics: 617.
  - FADU: 221.
  - Nextchip: 168.
  - M31: 300.
  - Macronix: 3,503 / 約4,000.
  - Phison: 4,000.
  - Nuvoton: 1,678.
  - Powerchip: 7,000.
  - Powertech: 13,600.
  - SiS: 1,000.
  - Unimicron: 32,644.
  - VIS: 6,943.
  - Nova: 1,612.
  - FormFactor: 2,300.
  - Chipbond: 6,000.
  - Faraday: 950.
- **Founders left empty:**
  - KLA: KLA Instruments was founded in 1975 by Ken Levy and Bob Anderson, and Tencor in 1976 by Karel Urbanek with John
    Schwabacher. Our record's founding year is 1997, the merger.
  - Maxscend ("several Silicon Valley employees"), Allwinner ("senior engineers who left Actions") and Piotech (returnees
    with CAS): the sources name no one.
  - ST's infobox names Elihu Thomson and Camillo Olivetti, who founded its predecessors. ASML's names two companies.

## Blocked or unusable

- spil.com.tw: robots.txt returned a 500 error, so I stayed away.
- richtek.com: its about and contact pages redirect to aem.richtek.com, whose robots.txt disallows us.
- These returned 403: investors.allegromicro.com, ir.gsitechnology.com, vis.com.tw, ase.aseglobal.com and melexis.com.
- investors.cohu.com: no robots.txt answer, so I didn't fetch it.
- These IR pages are rendered by script, with no facts in their HTML: u-blox, indie, Ichor and Navitas.
- **Process slip:** I believed my first site-check script (PID 5466) had died and started a second one (PID 5928) for the
  rest. Both ran at once for a while, so a few hosts (u-blox, suss.com, sivers-semiconductors.com, elmos.com, indie,
  Allegro, Ichor, Cohu, Navitas, GSI) may have had two requests about 1.1 s apart, one from each process. robots.txt was
  obeyed throughout. I stopped PID 5381 (my first Wikipedia run, restarted to skip city pages). PIDs 5466, 5500, 5928,
  6087, 6104 and 6142 exited on their own.

## Not reached

- About 190 targets still lack `employees`. The next source is annual or sustainability reports on the firms' IR sites
  (PDFs): TSMC-size firms, Hua Hong, Tower, VIS, ASE, JCET, Camtek, Axcelis, Melexis and the US mid-caps.
- Brand-name products for TSMC, Infineon, Lam, TEL, KLA, Synopsys, onsemi, Arm, Advantest, Amkor, Wolfspeed and MPS.
- Founders for most Japanese, Korean and Taiwanese firms. Their pages name none, and most are spin-offs.
- The AI-chip startup targets (d-Matrix, Etched, MatX and others) have no Wikipedia pages. Their own sites were not tried.

## Files

- `review.jsonl`: the update records.
- `work/`: scripts (prep, wikifetch, wiki2, parse, mine, prod, sites, build) and parsed extracts (infobox rows and leads,
  with page text stripped). I saved no raw HTML.
