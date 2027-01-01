# NOTES: bio_cov_world9, wave 63

## Ranking walk (scripts/rank3.py, new this wave)
- Walked companiesmarketcap.com /pharmaceuticals/largest-pharmaceutical-companies-by-market-cap/ pages 1-5 and
  /biotech/largest-companies-by-market-cap/ pages 1-6 (both stop below USD 0.25bn / 0.1bn); all rows saved to dl/pages/rows.tsv
  with a SEEN/NEW flag against every known_*.tsv, prior rejected file and prior output (normalised names).
- Category pages link only country-wide lists (/china/, /india/, /japan/ largest-companies), not pharma country views.
- Outside the US, Canada and Russia, the only NEW rows at USD 0.25bn+ today were Huadong (stay away, as before), Genomma Lab and
  FDC India (held under other spellings), and Protalix, Medios, Gulf Pharmaceutical (Julphar), Autolus, Alpha Tau, Kuros, MedCap,
  Advanced Medical Solutions, Anteris, PolyNovo, COLTENE, Eurobio. All chart-checked or out of scope (medtech, investment company):
  none reached USD 2bn on any 2025-26 date (rejected.tsv). Below USD 0.25bn the only firm with an obvious 2,000+ headcount was
  Guerbet (written).
- rejected_before rows rejected only on market cap were all rechecked in earlier waves except Celltrion Pharm (no
  companiesmarketcap page).

## For a human: notable, unheld, but skipped under the TASK's rejected_before rule
- rejected_before rows marked "other slice: bio_pharma_east" are still not in known_bio.tsv although they pass the market-cap bar
  today on companiesmarketcap: Haisco Pharmaceutical Group (USD 9.67bn), CSPC Innovation Pharmaceutical (7.34bn), Tong Ren Tang
  (4.98bn), Guangzhou Baiyunshan (4.75bn), Shenzhen Salubris (4.37bn), Changchun High-Tech Industry (4.07bn), China Resources
  Pharmaceutical Group (3.90bn; possibly mostly distribution). The TASK says to skip non-market-cap rejected_before rows, so
  they were not researched. A later wave could take them.

## Guerbet (written)
- Source: its 2025 Universal Registration Document (guerbet.com/sites/default/files/2026-04/guerbet_deu-uk_2025_mel.pdf, filed 20
  March 2026): head office 15, rue des Vanesses, 93420 Villepinte; created 16 July 1926; year-end workforce table "TOTAL
  EMPLOYEES 2,905 (2024) 2,746 (2025)"; 8 production plants; property table (Rio de Janeiro, Cincinnati, Raleigh, Aulnay-sous-Bois,
  Marans, Lanester, Villepinte, Dublin); plant roles in 1.4.1 (Lyon plant = Medex, devices). Euronext Paris.
- Notability on headcount: companiesmarketcap peak only USD 0.36bn (2025-01-31).
- Category generics_specialty: H1 2026 revenue EUR 377.6m, of which Diagnostic Imaging (contrast media and injectors) 325.2m and
  Interventional Imaging (Lipiodol) 52.4m; contrast agents are medicines, but injectors are devices and no split of the two was
  read. A human may weigh medtech vs pharma.
- Geocoding: IGN Géoplateforme house-number matches for Villepinte (0.96), Aulnay (0.97), Lanester (0.96); Marans matched
  "16 Avenue des Fours à Chaux 17230 Marans" (0.63: the URD gives "rue" and postcode 17320, a likely typo for 17230). Census
  matches for Raleigh and Cincinnati. Dublin, Rio and Lyon are city pins. Founders left empty (the URD does not name them).

## Strides Pharma Science (written; prior chart rejection, now on headcount)
- Annual Report 2025-26 (strides.com/Upload/PDF/strides-annual-reports-2025-26.pdf): "As of March 31, 2026 ... approximately
  4,050 permanent employees (3,535 in India and 517 overseas), supported by nearly 2,300 contract professionals"; BRSR (India
  entity plus Arcolab) 2,810 employees. "Established in 1990 and headquartered in Bengaluru"; corporate office Strides House,
  Bilekahalli; plants listed with addresses (KRS Gardens and Chandapura in Anekal taluk, Puducherry, Alathur, Chestnut Ridge NY,
  Beltapharm at Cusano Milanino). The Kenya plant belongs to an associate (Universal Corporation) and was left out; the Navi
  Mumbai registered office was left out. "Mr. Arun Kumar, Founder and Promoter Director". Market-cap peak USD 1.17bn (below bar).
- For a human: employees 4,050 is "approximately"; the exact BRSR figure (2,810) covers only the Indian entities.

## Faes Farma (written; prior chart rejection at USD 1.97bn, now on headcount)
- Informe Anual Consolidado 2025 (faesfarma.com/wp-content/uploads/2026/05/Informe-Anual-Consolidado-2025.pdf): "El Grupo ha
  cerrado el ejercicio con una plantilla media de 2.213 personas" (2025 average headcount; no year-end figure found in the text);
  constituted in Bilbao on 29 July 1933 as Fábrica Española de Productos Químicos y Farmacéuticos; registered seat, offices and
  plant at Avenida Autonomía 10, Leioa; the homepage says "Nuestra sede, centro de fabricación y centro de I+D+i están en Leioa";
  new pharma plant at Derio (Parque Tecnológico de Bizkaia); subsidiary table gives the Madrid, Amadora, Parma, Bogotá, Santiago,
  Quito, Guatemala City, Lagos and Mexico addresses (sales companies). Animal-nutrition sites (Lanciego, Alforja, Huesca) left out
  (feed is out of scope); the Lima-looking row and the Portuguese Edol plants were left out (city not stated in the text read).
- For a human: employees is a 2025 AVERAGE (2,213); human pharma is the largest line but no segment table was read; products left
  empty because no brand names (Bilaxten, Hidroferol) appear in the report text. CartoCiudad gave a Zaragoza match for the Leioa
  address (wrong town), so Leioa is a city pin; Madrid matched portal 3, Vía de los Poblados, 28033.

## The Searle Company (written; Pakistan, notable on headcount)
- Annual Report 2026 (searlecompany.com/wp-content/uploads/2026/10/Annual-Report-2026-30-06-2026.pdf), unconsolidated note 49:
  "Number of employees including contractual employees at year end 3,285 (2026) 3,308 (2025)". The consolidated note reads
  3,715 / 3,799 / 3,780 / 3,727 in a garbled layout, so the clear company figure (3,285 at 30 June 2026) was used.
- Incorporated October 1965; registered office One IBL Centre, Karachi (the homepage calls it "HEAD OFFICE"); plants at F-319
  S.I.T.E. Area and E-44/45 North Western Industrial Zone, Port Qasim (both Karachi; folded into the HQ pin) and 32 km Multan
  Road, Lahore. Parent International Brands (Private) Limited holds 50.03%. Products from the report's brand pages (Nuberol,
  Tramal-D, Synpep, Rotec). Pakistan has no allowed geocoder: city pins from English Wikipedia.
- For a human: Searle shares its head-office building with its parent IBL; it recruits and reports under its own name.

## DHG Pharma (written; Vietnam, notable on headcount)
- Báo cáo thường niên 2024 (dhgpharma.com.vn/sites/default/files/2025-04/1.%20Bao-cao-thuong-nien-2024.pdf): "Tính đến ngày
  31/12/2024, tổng số lượng nhân viên của DHG là 2.806 người (năm 2023: 2.789 người)"; Trụ sở chính 288 Bis Nguyễn Văn Cừ,
  Cần Thơ; timeline "1974 ... Thành lập"; Taisho holds 51.01%; HOSE code DHG; operations at the head office, a plant in Cần Thơ,
  plants at Tân Phú Thạnh industrial park (Châu Thành A, Hậu Giang), 34 sales branches, 2 representative offices in HCMC.
  Products named in the report: Hapacol, Klamentin, Apitim (NattoEnzym and Naturenz look like supplements: left out).
- The 2025 annual report PDF (VN-Annual-Report-2025.pdf) came back empty (likely over the 40 MB cap), so the 2024 figure is the
  latest read. Market cap well under USD 2bn (not checked on a chart; no companiesmarketcap page found for slug dhg-pharmaceutical).
- For a human: DHG is a listed subsidiary of Taisho (51.01%) but trades and recruits under its own brand from its own Cần Thơ HQ,
  so it was written with parent set (unlike the Abbott India precedent). Hậu Giang merged into Cần Thơ city in 2025; the plant pin
  uses the Châu Thành A district centre from Wikipedia.

## Rejected this wave (see rejected.tsv)
- Chart checks below USD 2bn: Protalix, Autolus, Alpha Tau (also likely medtech), Eurobio, Medios, Kuros (medtech), Julphar
  (recheck), Eckert & Ziegler (USD 1.65bn). Celltrion Pharm has no companiesmarketcap page.
- Headcount route failed (floors only): ACME Laboratories ("7000+"), IBN SINA ("more than 5,500"), Marksans ("2,000+"; 1,685
  standalone). Deva Holding: robots.txt bars us. Zhejiang Huahai: province-level HQ only, "8000+" floor, aboutus gave no answer.

## Method and sources
- Every request went through tools/t.py (get, pdf_text). Scripts in scripts/: rank3.py and seen_src.py (new), geo.py (IGN and
  Census), wcoord.py (Wikipedia city centres, 3.5 s apart), w_*.py record writers; pg.py, pdfg.py and cmcmax.py copied from
  wave 61 prior-tools with paths pointed here (checked with grep). No prior-tools script was run. Web searches used: 0.
- No new refusals. Large PDFs (ACME annual report 2025-26, DHG 2025 annual report) came back with empty bodies (over the
  40 MB fetch cap); ACME's 2025-26 directors' report has no text layer. CartoCiudad mis-matched the Leioa address (Zaragoza).
- Kelun Pharmaceutical's site runs on the faststatics/thefastimg CMS; its report list loads by script (no links in HTML) and
  its report files would likely sit on thefastfile.com (refused): not pursued.
- A last background fetch (SSY Group profile/reports, Dishman IR, Highnoon and AGP report pages) was stopped at the wrap-up
  order; nothing from it was used.

## Not reached
- SSY Group (ssygroup.com.hk answers; IR reports page and profile not read; annual reports appear on doc.irasia.com; HQ
  statement needed, wave 57 rule on HK principal-office suites applies).
- Dishman Carbogen Amcis (dishmangroup.com now redirects to imdcal.com; investor-relations page not read; group headcount
  needed, CDMO so cdmo_cro).
- Highnoon Laboratories and AGP Limited (Pakistan; both sites answer and link annual reports; Pakistani reports carry a
  "number of employees" note).
- Searle's consolidated headcount (garbled table); Searle's subsidiaries (IBL HealthCare etc.) not reviewed.
- Faes Farma brand names and Portuguese Edol plant locations; Guerbet's 4 R&D centres (not located).
- China A-shares with likely 2,000+ staff whose reports sit on exchange hosts (Jiangsu Nhwa, Hubei Jumpcan, Chengdu Kanghong,
  Zhejiang Hisun, Kelun Pharmaceutical): no allowed report source tried.
- Fresenius Kabi (unlisted Fresenius division with its own brand; rejected_before says "division, not checked"): private or
  subsidiary slice, for a human.
- The bio_pharma_east "other slice" rows listed above (Haisco, CSPC Innovation, Tong Ren Tang, Baiyunshan, Salubris,
  Changchun High-Tech, CR Pharma).
