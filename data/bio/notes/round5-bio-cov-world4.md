# NOTES: bio_cov_world4, wave 57

## Method
- Every request went through tools/t.py (get, pdf_text). Scripts in scripts/: batch.py and show.py (copied from wave 56, path
  pointed at this folder and checked with grep), raw.py (regex over a fetched page), pdfg.py (pdf_text + grep), hk.py
  (HKEXnews stock-ID lookup, 2026 title search, newest Annual/Interim Report PDF, extracts in hk_extract.txt),
  pdflinks.py (PDF links on report pages), add.py. No prior-tools script was run. Web searches used: 0.
- Notability for every record written this wave is criterion 3 (2,000+ employees) from the firm's own 2025 annual
  report on HKEXnews or its own FY2025-26 annual report / BRSR. No market-cap figure was needed.
- City centres from ../known_pins.tsv, or the town's English Wikipedia page (Jiaozuo and Gutian were read but not used;
  Verna, Mahad, Panoli, Jigani used). All pins are city precision; no geocoder was used.

## Sources and reliability
- HKEXnews (www1.hkexnews.hk): prefix.do and titleSearchServlet.do JSON plus report PDFs. Very good: annual reports
  state headcount at 31 December 2025, head office / principal place of business and segment revenue.
- en.livzon.com.cn: contact page (HQ address). Its ESG PDFs are hosted on thefastfile.com and yun300.cn, both of which
  answered 403 (now in refused_hosts.txt); the HKEXnews copies were used instead.
- Indian firms' own report pages (indoco.com, hikal.com, unichemlabs.com, vbshilpa.com, fdcindia.com, caplinpoint.net,
  akums.in, cohance.com): all answered. BRSR Section A gives registered/corporate address, incorporation year and the
  employees/workers table.

## Output
- raw.jsonl: 16 records. `python ../check_raw_bio.py raw.jsonl`: 0 issues.
  Livzon Pharmaceutical Group, Simcere Pharmaceutical Group, Luye Pharma Group, China Medical System, The United
  Laboratories International, Hepalink, China Shineway Pharmaceutical Group, Consun Pharmaceutical Group, Grand
  Pharmaceutical Group, China Traditional Chinese Medicine Holdings, Sunshine Lake Pharmaceutical (all from HKEXnews
  2025 annual reports, except Livzon whose 2025 annual report and 2025 interim report were both read), Indoco Remedies,
  Hikal, FDC Limited, Alivus Life Sciences (own FY2025-26 annual reports / BRSR) and EIPICO (own 2025 Arabic annual
  report plus its English homepage).
- rejected.tsv: 18 rows plus the header. review.jsonl: none written.

## Headcounts used (all dated)
Livzon 8,878 (31 Dec 2025); Simcere 7,038 full-time (31 Dec 2025); Luye 5,221 (31 Dec 2025); CMS 6,415 (31 Dec 2025);
United Labs about 18,000 (31 Dec 2025, "approximately"); Hepalink 2,163 (31 Dec 2025); Shineway 2,822 (31 Dec 2025);
Consun 3,115 (31 Dec 2025); Grand Pharma about 12,614 (31 Dec 2025, "about"); China TCM 14,846 (31 Dec 2025);
Sunshine Lake 6,353 (31 Dec 2025); Indoco 5,038 employees (D+E, FY2025-26; plus 1,517 workers not counted); Hikal 2,044
employees (FY2025-26, consolidated); FDC 6,883 (D+E, FY2025-26); Alivus 2,284 employees (D+E, FY2025-26; plus 1,666
workers not counted); EIPICO 5,067 (2025, Arabic annual report).

## Items for a human to check
- HQ taken as the report's stated "headquarters / head office / principal office" in Hong Kong for China Medical System,
  The United Laboratories (6 Fuk Wang Street, Yuen Long, which is also a plant), Grand Pharmaceutical ("principal
  office", Queen's Road Central) and China TCM ("registered office and principal place of business", Wan Chai). Their
  operations are in mainland China (CMS likely Shenzhen, China TCM likely Foshan, Grand Pharma Wuhan); a human may
  prefer the mainland operating centre if a source states one.
- Categories: Simcere = biotech (innovative drugs, but also generics); Luye, CMS, Sunshine Lake, Livzon (chemical
  preparations 52% of 1H2025 revenue), Hepalink (heparin supply chain is its largest line), Alivus (generic APIs plus
  CDMO; Neuland was put in cdmo_cro) = generics_specialty; Hikal = cdmo_cro (pharmaceuticals segment larger than crop
  protection in its FY2025-26 segment table). Grand Pharma = generics_specialty (it also has nuclear medicine and
  device lines; segment split not read).
- Parents: Livzon's controlling shareholder is Joincare (set as "Joincare Pharmaceutical Group Industry"); China TCM's
  ultimate controlling party is China National Pharmaceutical Group; Alivus calls Nirma its parent company.
- EIPICO: headcount read from bidi-garbled Arabic text ("number of employees in the company in 2025: 5067"); the homepage's
  undated "5000 employees" was not used. HQ 10th of Ramadan City (homepage: established there in 1980).
- Indian headcounts use the BRSR "employees (D+E)" line only; Unichem was rejected at 1,907 employees although employees
  plus workers is 2,815.
- Products: Simcere (Sanbexin, Endostar, Iremod, COSELA, ENWEIDA), Luye (ERZOFRI, Ruoxinlin), CMS (Hirudoid, Lidoderm,
  Augentropfen Stulln Mono) and FDC (Electral, Zifi, Enerzal, Vitcofol, Zocon) are brands with a registered mark or
  named as marketed in the reports; whether every one is on sale now was not checked product by product.
- Offices beyond HQ come from plant lists in the reports (Indoco plant locations page, Hikal site list, FDC plant
  list, Alivus "manufacturing facilities located at", United Labs production-base mentions, Livzon subsidiary
  descriptions). Plants in towns without a pin source were left out (Livzon's Gutian/Jiaozuo-type sites, FDC Roha and
  Goa, Alivus Ankleshwar, Mohol and Kurkumbh, Indoco Patalganga, United Labs Inner Mongolia).

## Blocked / refused this wave
- thefastfile.com and yun300.cn (Livzon's ESG PDF hosts): 403. www.gan-lee.com: no robots.txt answer (stayed away). alkaloid.com.mk: 403. donga-st.com: 45-character
  bot-check page (added to refused_hosts.txt by hand). aartidrugs.co.in and ir.newamsterdampharma.com: robots deny.
- companiesmarketcap.com guessed slugs for Yunnan Baiyao, Pien Tze Huang, Tasly and Livzon all answered 404; its
  search.do returned an empty list. Not pursued further (headcount was used instead).

## Not reached
- Pien Tze Huang, Huadong, Yunnan Baiyao and Tasly (A-share only: no HKEXnews reports; segment splits still unread),
  Beijing Wantai (no HQ statement), NewAmsterdam (no HQ statement), Cohance (ESG PDF has no text), Akums and Caplin
  (main annual report PDF not linked), Panacea and Boryung (script-driven report pages), Shandong Xinhua (segment split),
  Shilpa (headcount table garbled).
- Offices beyond HQ for Snibe, China Resources Sanjiu and Vimian: Vimian's 2025 annual report names only "a production
  facility in Italy" (no city); Snibe's /en/contact/ page has no addresses in its HTML; Sanjiu not tried. No review
  lines written.
- Other A-share-only firms with large staff (Joincare, Humanwell, Shijiazhuang Yiling, Dong-E E-Jiao, Zhejiang Hisun):
  no accessible annual report route found this wave (cninfo not tried).
