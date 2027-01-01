# bio_cov_asia, wave 54 (round 2 of the biotech and pharma dataset)

All requests went through tools/t.py (get, pdf_text, census). Scripts are in scripts/ (cmc.py: companiesmarketcap
chart points; sa.py: stockanalysis.com market-cap history; f1/f2.py: page fetches; build*.py: records). Extracts kept:
cmc_extract.jsonl, sa_extract.jsonl. Raw pages deleted. Web searches used: 3 of 3 (Hebei Changshan's domain; Kalbe's
segment split; Serum Institute headcount, which led to Fortune's company page).

## Output
- raw.jsonl: 10 records, checker `../check_raw_bio.py`: 0 issues.
  Hebei Changshan Biochemical Pharmaceutical, Henlius, DualityBio, Natco Pharma, PeptiDream, Kolon TissueGene,
  Eris Lifesciences, Tecnoquímicas, MSN Laboratories, Serum Institute of India.
- rejected.tsv: 27 candidates.

## Sources and reliability
- companiesmarketcap.com /marketcap/ pages: the `data = [...]` chart array holds weekly points {"d": unix time,
  "m": value}; m / 10,000 = USD bn (checked against each page's own year-end table, e.g. Natco last point 18120 =
  "$1.81 B"). Points used: Natco USD 2.88bn on 2025-01-04; PeptiDream USD 2.18bn on 2025-01-04; Hebei Changshan
  USD 8.16bn on 2025-12-31 (year-end table 8.15 B). Rechecks below the bar: Kissei 1.33, Kaken 1.21, Mochida 0.90,
  JCR 0.61, SPIMACO 1.08, Nxera 1.24, Julphar 0.46, Genomma 1.38 (USD bn, 2025-2026 peaks).
- stockanalysis.com market-cap pages (S&P Global Market Intelligence data; not one of the schema's named sources;
  used before in wave 53 for Jamjoom): figures are in local currency and the USD conversion is mine:
  Henlius HKD 31.01bn (2025-12-31), DualityBio HKD 26.66bn (2025-12-31), Keymed HKD 22.55bn (2026-12-29),
  Eris INR 205.09bn (2025-12-31). At the HKD peg (7.75-7.85) the HK figures are USD 3.4-4.0bn; Eris is about
  USD 2.3bn at roughly 88-90 INR per USD. Eris's HQ address, founding year (2007) also come from stockanalysis's
  profile page (its own site is a JavaScript app with no readable text).
- stockdigging.com (dated 2026-12-29): Kolon TissueGene market cap KRW 6.8tn at end-2025 (about USD 4.5bn at any
  rate under 1,500). It also lists 58 employees (probably the Korean entity only), not used.
- Firms' own sites: hbcsbio.com (founded 2000, HQ Zhengding County, Shijiazhuang), henlius.com (HQ address, Songjiang
  and Xuhui manufacturing sites, product brands), dualitybiologics.com (Chinese contact page: Pudong HQ, Lin-gang R&D,
  Suzhou R&D, Beijing office), peptidream.com (founded July 2006, 751 consolidated employees at 2025-12-31,
  Kawasaki address), tissuegene.com (founded June 1999, Rockville HQ), msnlabs.com (founded 2003 by Dr. Manne
  Satyanarayana Reddy, HQ Hyderabad, "20,000+ People", 19 API and 8 formulation plants, plant addresses).
- Wikipedia: Natco (founded 1981, founder VC Nannapaneni, HQ Hyderabad), Tecnoquímicas (founded 1934, founder
  Francisco Barberi Zamorano, HQ Cali, 8,600 employees (2022) citing the firm's page), plus infoboxes read for
  rejects. City centres: known_pins.tsv, or the English Wikipedia page (Cali, Patancheru).
- US Census geocoder: street matches for Kolon TissueGene (9713 Key West Ave, Rockville) and MSN's US office
  (20 Duke Road, Piscataway). Every other pin is city precision with the address kept.

## Blocked / refused
- www.keymedbio.com: no robots.txt answer (status 0); stayed away, Keymed not written.
- www.kalbe.co.id loaded (HQ address read), but Kalbe was held (see below).
- samuel.co.id's Kalbe PDF: pdf_text returned nothing (not fetched or not a PDF); not retried.
- No new 403/429 refusals in this run.

## Items for a human to check
- Serum Institute of India: notability and employees 4,100 from Fortune's Change the World company page (updated
  2020-09-21, an old figure); founded 1966 by Cyrus Poonawalla and HQ address from its own about page. Only the Pune HQ
  is pinned: the Bilthoven Biologicals plant (Netherlands, IPV polio vaccine) was left out as a possible polio
  containment site, and SII also makes antisera (animal-derived), so no plant pins were taken.
- Notability for Henlius, DualityBio, Eris (and the Keymed reject) rests on stockanalysis.com plus my own currency
  conversion; Kolon TissueGene on stockdigging (KRW). Confidence set to medium (low for Eris).
- Natco and PeptiDream qualify only on early-January 2025 chart points (2.88bn, 2.18bn); both are well below USD 2bn
  now. Natco's record rests on Wikipedia (website natcopharma.co.in, HQ Hyderabad) because its own site renders by
  JavaScript; employees null (Wikipedia 5,200 undated).
- Hebei Changshan: category generics_specialty (heparin APIs and formulations). Its end-2025 market cap
  (USD 8.16bn) is far above its 2024 and 2026 levels (2.5bn, 2.2bn). Only the HQ is pinned (the site says four
  production bases but names no cities).
- Henlius: category biotech (biosimilars plus new antibodies such as serplulimab). It is part of the Fosun group, but
  no page read states the parent, so parent is null. Founding year not found on the pages read. Employees not found in
  the 2024 annual report text (searched for headcount phrases).
- DualityBio: founders and founding year left empty (the about page did not render as text); clinical-stage, so no
  products.
- Kolon TissueGene: US-based (Rockville) KOSDAQ-listed firm; parent left null (no page read states one).
- Tecnoquímicas: notability rests on Wikipedia's 8,600 employees (2022); employees left null because the cited page
  was not opened. It also sells hygiene and home-care products; categorised generics_specialty with consumer_health.
- MSN Laboratories: private; notability on its own "20,000+ People" (a floor, so employees null). Pashamylaram plants
  and R&D centre pinned at Patancheru (the mandal town) with addresses kept.
- Kalbe Farma (held): market cap IDR 54.61tn end-2025 and 16,235 staff (2021), but its largest division by sales may be
  Distribution, and Wikipedia says it makes misoprostol (HQ city only, own site states HQ Jakarta: Gedung KALBE, Jl.
  Let. Jend Suprapto Kav 4). Needs a segment check from its annual report.
- HanAll (held): KRW 3.16tn on 2026-12-29 is about USD 2bn depending on the rate.
- Beximco (held): conflicting headcounts (4,523 in 2019 vs 1,240).

## Not reached
- Offices beyond HQ for Natco, Eris, Tecnoquímicas, PeptiDream (only HQ on pages read), Henlius's US/overseas offices.
- Product brands for Natco, PeptiDream (PDRadiopharma brands), Eris, MSN, Tecnoquímicas, Hebei Changshan.
- Headcounts for Biological E., Cadila (JS counter), Micro Labs, Macleods, Incepta, Bagó, Tabuk,
  Daewoong and Chong Kun Dang (own summary page has founding date and HQ: 서울시 서대문구 충정로 8, but no headcount).
- DualityBio's and Keymed's annual-report headcounts.
