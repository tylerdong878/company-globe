# semi_cov37 wave 57: remaining semiconductor leads (continuation of wv56/semi_cov36)

Started 05:36 UTC on 30 December; deadline 06:45 UTC. Every request goes through tools/t.py (get(), pdf_text()),
called from small scripts in scripts/ (copied from wave 56 and repointed at this folder; checked with grep). Page-text
extracts go to work/pg.jsonl; PDF text to work/*.txt (deleted at the end).

## Records written (raw.jsonl)
- Frontken (equipment; Bursa Malaysia Main Market 0128; Petaling Jaya). Its Annual Report 2025 (on its IR host
  insage.com.my, linked from frontken.com/investor-relations/) gives "Segmental revenue by industry" (RM'000, 2025):
  Semiconductor 500,534, Oil & Gas 83,960, General 23,266, total 607,760, so semiconductor is about 82% (criterion 1).
  The same report: "facilities in Singapore, Malaysia, Taiwan, and the Philippines, with 1430 employees" (used as the
  FY2025 headcount). Offices from the contact page (read by wave 56, 2026-12-29). Left out: PT Frontken Indonesia
  (address in Cikupa, Tangerang Regency; no pin, and Indonesia shows no external revenue in the 2025 segment note).
  Alor Gajah and Gelang Patah pins from en Wikipedia. HUMAN CHECK: category equipment (a service supplier that
  cleans and refurbishes chip-equipment parts, as KoMiCo was classed in wave 56).
- UWC Berhad (equipment; Bursa Main Market 5292, stock name UWC; Batu Kawan, Penang). Annual Report 2026 (own site,
  FYE 31 July 2026): "the semiconductor segment contributed 81.4% of total revenue" (criterion 1); head office PMT
  744-745 Jalan Cassia Selatan 5/1, Batu Kawan; operations in Batu Kawan, Kamunting, Johor Bahru and Phetchaburi
  (Thailand). Founded 1990 by Ng Chai Eng and Lau Chee Kheong (own home page). No group headcount total found in the
  report, so employees null. Kamunting, Johor Bahru and Phetchaburi pins from en Wikipedia. HUMAN CHECK: category
  equipment for a contract precision-engineering maker of front-end equipment parts and modules.
- Mi Technovation (equipment; Bursa Main Market, stock code 5286 per its own Corporate Governance Report 2025 PDF;
  HQ Kuala Lumpur corporate office per its contact page). Three of its four business units are semiconductor
  (equipment, materials, chips; the fourth is vehicle technologies, Ohima), so semiconductors are its main business.
  Sites: Mi Equipment's "Where We Are" page (Bayan Lepas HQ of the equipment unit; Suzhou plant) and Mi Material's home
  page (Singapore corporate HQ and R&D; Tainan main plant; Ningbo plant; Senai "ready Q4 2026" left out as not yet
  open). Service-only points (San Diego, Hsinchu, Kaohsiung, Korea) left out. HUMAN CHECKS: (1) category equipment
  vs materials: no segment split read (solder spheres may now be the larger line); (2) founded left null (the holding
  company's registration number suggests 2017; Mi Equipment Malaysia was incorporated June 2012, from DPE Integration
  founded 2007); (3) the Tainan and Ningbo plants have no street address, city pins.
- Polar Semiconductor (foundry_osat; Bloomington MN). Criterion 3: own news release (13 May 2024) "Niobrara Capital
  and Prysm Capital Will Lead $175 Million Equity Investment in Polar to Become Majority Investors"; CHIPS award
  release (24 Sep 2024). funding_usd_bn null (no stated total). Founded 1962 per its own timeline ("Polar
  Semiconductor is founded under the name Control Data"). HQ/fab 2800 E Old Shakopee Rd, US Census street match.
  Products are the process technologies its boilerplate names. HUMAN CHECK: founded 1962 is the Control Data
  origin, not the Polar name.
- MangoBoost (fabless; Bellevue WA HQ). Criterion 3 from its own about page (read 2026-12-30): "$100M+ Total funding
  raised from 20+ global investors"; timeline: founded and seed 2022, Series A closed 2023. funding_usd_bn null (floor
  wording). Offices from the same page (Bellevue HQ and San Jose: US Census street matches; Seoul Gwanak-gu and Tokyo
  Tsukiji: city pins; Toronto and Indonesia "address coming soon": left out). HUMAN CHECKS: (1) the funding figure is
  the firm's own floor statement, not news coverage; (2) it also sells software and systems (LLMBoost, Mango
  Inference): I classed it fabless for its BoostX DPUs; (3) not in known_ai.tsv; the AI dataset may want it too.
- Heraeus Electronics (materials; criterion 4, a named unit of the Heraeus group with its own company, Heraeus
  Electronics GmbH & Co. KG, per its imprint). Own locations page (read 2026-12-30): HQ in Hanau; manufacturing in
  Hanau, Conshohocken, Timisoara, Changshu, Zhaoyuan, Singapore and Johor Bahru; R&D in Shanghai, Suwon, Taipei and
  Singapore; sales offices incl. Chandler, Tokyo and Milan. All city pins (Hanau, Conshohocken, Changshu, Zhaoyuan from
  en Wikipedia; others known_pins or Wikipedia). Left out: Milan (its listed address is in Cavenago di Brianza),
  Hsinchu and Shenzhen (sales listings only), Johor Bahru kept as stated. HUMAN CHECKS: (1) scope: electronics
  packaging materials serving semiconductor packaging, power electronics and automotive, so it may be judged
  electronics rather than semiconductor materials; (2) the Hanau HQ address is also the Heraeus group's, so it has a
  city pin only.
- Longsys (fabless; Shenzhen Stock Exchange 301308, listed 5 Aug 2022; Shenzhen). Own English about page (read
  2026-12-30): established 1999; "engaged in the R&D, design, and sales of Flash memory and dynamic random access
  memory (DRAM)", with memory chip design, testing, packaging design and manufacturing (criterion 1). Sites from the
  same page: Qianhai HQ (footer), Zhongshan Storage Industrial Park, Shanghai HQ and R&D centre (Lin-gang), Longforce
  Suzhou (70% stake). Left out: Zilia Technologies, Brazil (no city given) and Lexar's own offices. HUMAN CHECKS:
  (1) category fabless vs idm (it buys NAND/DRAM wafers and packages/tests them itself); (2) the Zhongshan, Shanghai and
  Suzhou sites have no street address, city pins.
- RFHIC (fabless; KOSDAQ 218410, listed 2017 per its own history; HQ Gwacheon). Own about page (read 2026-12-30):
  founded 1999 by Dr. Samuel Cho (Co-Founder & CTO) and David Cho (Co-Founder & CEO); GaN-on-SiC transistors, GaAs
  MMICs and hybrid amplifiers. Sites from its contact page: Gwacheon HQ, Anyang manufacturing facility, RFHIC US in
  Morrisville NC (US Census gave no match for 920 Morrisville Parkway: city pin). HUMAN CHECKS: (1) category fabless
  (it uses GaN-on-SiC foundry partners and assembles in Anyang); (2) it also supplies defense radar, so the aerospace
  dataset may want it; (3) employees not stated on pages read.
- QD Laser (idm; TSE Growth 6613; HQ Yokohama since April 2026, formerly Kawasaki). Own company page (read
  2026-12-30): established April 2006 on Fujitsu Laboratories quantum-dot laser research; "Mitsuru Sugawara (Founder
  and Superintendent)"; "We develop, manufacture and sell state-of-the-art lasers including quantum dot lasers"; HQ
  houses the Laser Device Div. HUMAN CHECKS: (1) scope: semiconductor laser chips and epitaxial wafers (photonics);
  its second line is retinal-projection eyewear, and no segment split was read; (2) category idm; (3) city pin only
  (Japan GSI geocoder not run for lack of time).
- UP Chemical (materials; Pyeongtaek). Criterion 2: own personnel page (인원현황, read 2026-12-30) gives total staff
  159/187/215/247/263/284 for 2019-2024, so employees 284 (2024). Products from its product menu (high-k dielectric
  materials, dielectric, barrier and metal precursors, process chemicals, display encapsulation); history page (from
  2000) and location page (plants 1-3 in Pyeongtaek). HUMAN CHECKS: (1) parent left null: I believe it is owned by
  Jiangsu Yoke Technology (rejected in wave 51 for a robots no-answer), but no page I read says so; (2) founded null
  (the history page starts in 2000 with the move into the Pyeongtaek site); (3) HQ is taken as plant 1, the address
  its footer gives with the company name.

## Sources and reliability
- Firms' own sites and report PDFs (frontken.com and its IR host insage.com.my; uwcberhad.com.my; mi-technovation.com,
  mi-eq.com, mi-material.com; polarsemi.com; mangoboost.io; heraeus-electronics.com; longsys.com; rfhic.com;
  qdlaser.com; upchem.co.kr; alliedsupreme.com): reliable for addresses, segment shares, listings and founding years.
- job.mynavi.jp (Techno Quartz's recruiting profile): used only for the rejected row (no own website found).
- US Census geocoder: street matches for Polar (2800 E Old Shakopee Rd), MangoBoost (3120 139th Ave SE, Bellevue;
  333 W San Carlos St, San Jose) and Achronix (rejected). RFHIC's Morrisville address did not match (city pin).
- City pins: ../known_pins.tsv, else en Wikipedia /wiki/ pages (Alor Gajah, Gelang Patah, Kamunting, Johor Bahru,
  Phetchaburi, Hanau, Conshohocken, Changshu, Zhaoyuan), at least 3 s apart; no 429s.
- Web searches: 2 of 2 used (one combined search for Techno Quartz/Hanyang Digitech/DIT found nothing useful; one
  Japanese search for Techno Quartz found its history and listing details but no website).

## Refusals and no-answers met
- pentamaster.listedcompany.com: HTTP 202 on the first request (now in refused_hosts.txt as listedcompany.com).
- robots.txt gave no answer (status 0): www.yikcorp.com, www.techno-q.co.jp, www.technoquartz.co.jp,
  www.hanyangdigitech.com, www.hanyangdigitech.co.kr, www.allied-supreme.com (the real site, www.alliedsupreme.com,
  answered), www.ditcorp.co.kr, www.goke.com, www.spel.com, www.rirpower.com, www.lakematerials.com, www.hyeng.co.kr;
  no answer at all: www.sanechips.com.cn, www.cixtech.com. Most Korean ones are domain guesses and may not exist.
- moschip.com: robots.txt bars us.
- www.ampoc.com.tw answered with a 4-character page and www.kornic.co.kr with an empty page: treated as refusals
  (t.py did not flag them, apparently because the HTML body itself was longer); not contacted again.

## Not reached
- Pentamaster's segment split (its PIL subsidiary's reports at pentamaster.com/pil/financial-reports/ were not read).
- StarFive (script-loaded pages), Zhuzhou CRRC Times Semiconductor (criterion 4 unit), SiEn (Qingdao), Xpeedic and
  UniVista (Chinese EDA), Innox Advanced Materials, Will Technology, Kingston/ADATA/Transcend/Innodisk (memory-module
  makers; scope question for a human), Tessolve (test services; scope), Quintauris, Efinix.
- Mi Technovation's segment split and headcount; UWC's total headcount; Heraeus Electronics' headcount.

## Process
- Wrapped up at 06:16 UTC on 30 December (deadline 06:45). No background processes were started. Raw downloads: none
  saved except page-text extracts in work/pg.jsonl; the PDF text dumps were deleted. dl/ holds only t.py's robots cache.
- Screens of about 300 candidate names against ../known_*.tsv and prior rejections (scripts/screen.py) found most
  listed Japanese, Korean, Taiwanese, US, European and Chinese chip firms already held; Comet looked new under
  "Comet Group" but is held as "Comet" (caught before writing).
- Scope questions for a human beyond the per-record checks: memory-module makers (Kingston, ADATA, Transcend,
  Innodisk) were not written; Longsys was, because its own page claims memory-chip design, testing and packaging.
