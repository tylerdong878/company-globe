# wave 57, bio_offices_g: notes

Every request went through tools/t.py (get, pdf_text, postcodes.io via get, census). No web searches, no sub-agents.
Scripts in scripts/: pg.py, geo.py, cen.py, pdf.py (copied from prior-tools wv56 bio_offices_e), lk.py and wd.py
(from wv56 bio_offices_f), all repointed to this folder (grep shows no other wave's folder); links.py and build.py are new.
Targets shared with bio_offices_h (Ipca, STADA, H.U. Group, RemeGen, Vimian, Snibe, Sino Biopharm, Neuland) were left to it.

## Written (review.jsonl: 7 records, 43 offices; `python ../check.py review.jsonl bio`: 0 issues)
- Orion (14): own 'Orion Pharma sites and offices' page: Finnish plants (Turku, Salo, Kuopio, Hanko and Oulu for Fermion), R&D in Cambridge MA, Nottingham, Cambridge UK (Babraham), six sales subsidiaries.
- Krka (7): Annual Report 2025 PDF: Krško, Ljutomer, Šentjernej, Jastrebarsko, Ningbo; plus TAD Pharma (Cuxhaven) and Krka-Polska (Warsaw), which the report names as production subsidiaries, with towns from their own sites linked on krka.biz/krka-websites.
- Fosun Pharma (6): 2025 ESG report PDF: plants of Guilin Pharma, Wanbang (Xuzhou), Suzhou Erye, Shenyang Hongqi, Chongqing Jisirui / Yao Pharma; Hyderabad (Gland Pharma HQ, R&D and plants) from the HKEX Annual Report 2025.
- Tecnoquímicas (8): own 'Encuéntranos' page: plants at Villa Rica, Jamundí, Yumbo, Ilopango (El Salvador); regional offices in Antiguo Cuscatlán, Guatemala City, San José, Quito.
- Hypera Pharma (2): IR 'Perfil Corporativo' (updated 2026-06-18): Anápolis complex, Itapecerica da Serra plant.
- China Resources Sanjiu (5): 2025 annual report on 999.com.cn, environmental-disclosure table of key plants: Tangshan, Zaozhuang, Ya'an, Youyang, Shenyang.
- Innovent Biologics (1): HKEX 2025 Annual Report: Hangzhou antibody site (80,000L).

## For a human to check
- Fosun Pharma: the ESG report names plants by subsidiary (Suzhou Erye, Shenyang Hongqi, Chongqing Jisirui, Wanbang (Xuzhou)); the city is taken from the subsidiary's name except Guilin, which the report states. No street addresses.
- Krka Ningbo: city from the subsidiary's name (Ningbo Krka Menovo, 60% owned, leased production).
- Orion: Turku is a large manufacturing and R&D site; not checked for in-vivo work (none stated). Cambridge MA got no US Census street match (city pin).
- Tecnoquímicas: some Colombian plants are group companies (Arpack packaging, Indugráficas printing, Coldesivos adhesives) listed as TQ plants on its own page; only Villa Rica (Tecnofar/Tecnosur/Arpack), Jamundí and Yumbo added in Colombia.
- Fosun Hyderabad is Gland Pharma's HQ; Gland is separately listed (NSE/BSE) and has no record of its own in known_bio.tsv. If it gets one, drop Hyderabad from Fosun.
- China Resources Sanjiu: cities come from subsidiary names in the environmental table (华润三九(唐山) etc.); KPC (Kunming) and Tasly (Tianjin) plants, both separately listed subsidiaries, were left out. The report's subsidiary table was not usable (pdftotext shifted its columns).
- Krka: TAD Pharma's and Krka-Polska's towns come from those subsidiaries' own sites (the parent's report names them as production subsidiaries, and krka.biz links the sites). Krka-Rus (Russia) was left out.
- Orion Reading office (Abbey Square) was not checked for being a serviced office.
- Exact Sciences: held. Its sites say it is now part of Abbott (scope question: absorbed, or still its own brand?). Its careers locations page lists 7 more US and 10 international cities (see rejected.tsv) if a human keeps it.

## Sources and reliability
- Firms' own pages (Orion, Tecnoquímicas, Hypera IR, TAD Pharma, Krka-Polska) and annual/ESG reports on their own sites or HKEXnews, read 2026-12-30: reliable.
- City pins from known_pins.tsv or English Wikipedia (dl/geo.jsonl keeps titles and URLs; 20 Wikipedia requests at 3 s spacing, no 429s). UK pins from postcodes.io. The US Census geocoder did not match Orion's 1 Broadway, Cambridge MA (city pin used).
- No new refusals. cdn.jumpshare.com/download is robots-denied (Aspen's reports sit there).

## Not reached / not written
- Eurofins Scientific (group directory of hundreds of labs; no own-page basis for picking 25; some biopharma units do preclinical work), Aspen (reports on jumpshare, robots-denied), Virbac (report PDF has no text layer), Apotex and Samsung Bioepis (script-rendered), PharmaMar (redirect loop), Laboratoires Théa (countries only).
- Barred-site targets (27) not contacted.
- Targets already handled in wave 56 (Intellia, Agios, Arcutis, Harmony, Eton, Axsome, Kolon, Mineralys, Vera, Viridian, Novavax, BioCryst, Aurinia, GeneDx, Dispatch, Cardurion, Immunovant, Lakefront, Maravai, Mirum, QuidelOrtho, Hebei Changshan, Airfield, Arsenal, Mirador, TORL) were not rechecked.
- Ipca, STADA, H.U. Group, RemeGen, Vimian, Snibe, Sino Biopharm and Neuland are in bio_offices_h's targets; Kiniksa and Delpharm are in neither list and were not reached.

Raw downloads (dl/pages2, dl/pdf) deleted after parsing; dl/geo.jsonl and robots files kept.
