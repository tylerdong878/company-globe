# NOTES: bio_cov_private2, wave 55

## Output
- raw.jsonl: 4 records (Zambon, Cadila Pharmaceuticals, TORL BioTherapeutics, Laboratoires Théa). `python ../check_raw_bio.py raw.jsonl` gives 0 issues.
- rejected.tsv: 27 candidates (plus the header line).
- I stopped early when the coordinator said to wrap up (10:30 UTC). I used no web searches.

## Conflict in TASK (for a human)
TASK names Zambon, Théa, Mundipharma, Helsinn, Advanz, Dr. Falk, Biological E., Cadila, Micro Labs, Macleods, Incepta, Bagó
and Tabuk as this slice's leads. It also says not to re-check wave 53/54 rejects, and every one of them is in
rejected_before.tsv as "notability not shown". The named list is the more specific instruction, so I re-checked them, using
pages and PDFs the earlier rounds had not read. Two passed on new sources: Zambon's homepage figure and Théa's key-figures page.
Cadila passed on its FY2025-26 sustainability report. Drop them if the do-not-re-check rule should win.

## Sources and reliability
- Zambon: zambon.com/en homepage gives "2,776 People around the world" beside EUR 843m revenue and the 2025 Value Report
  notice. The figure carries no date on the page (fetched 2026-12-29), so it is used as current. Founders Gaetano Zambon and
  Silvio Farina come from the history page (1906, Vicenza). The head office (Via Lillo del Duca 10, Bresso) comes from the
  company-info page. Plants are Vicenza, Cadempino, Haikou and Barueri, from the plants page. Zach System's Avrillé API plant
  was left out because the Wikipedia page for Avrillé gave no coordinates. Italy has no allowed geocoder, so all pins are
  city pins.
- Cadila Pharmaceuticals: its Sustainability Report FY2025-26 PDF (media.cadilapharma.com) says it was founded in 1952, is
  headquartered in Ahmedabad and has a "workforce of over 8,000+ employees" (a floor). Its permanent-employee table for
  FY2025-26 shows 6,626 male and 391 female employees. I did not add these up, so employees is null; notability rests on the
  table. Founders are left empty: the report names only I.A. Modi as founder, but Cadila's 1952 founding is commonly
  credited to more than one person. Sites come from the contact page: Bhat corporate office, Dholka plant with the CRO R&D
  unit at the same address, Samba (Jammu) plant, and CPL Pharmaceuticals plants at Udaipur and Dahej. The Ankleshwar API
  site and the Kadi plant were left out because no city coordinates were available from known_pins or Wikipedia.
  Abortion-medication check: the gynaecology therapy page and the report do not mention mifepristone, misoprostol or MTP.
  A human may still want to check the product list.
- TORL BioTherapeutics: its Oct 2025 PR Newswire release (linked from torlbio.com) says "Total Raised Since 2019 Founding
  Exceeds $450M". That is a floor, so funding_usd_bn is null and the wording is in funding_note. Its Apr 2023 launch
  release names the co-founders Dennis Slamon and David Licata. The HQ is 6100 Bristol Parkway, Culver City, from the
  privacy notice on its own site; the releases are datelined Los Angeles. The pin is a US Census street match.
- Laboratoires Théa: thea.com key-figures page (en and fr): "2,202 employees in 2024", more than 600 at the Clermont-Ferrand
  HQ. The HQ address (12 Rue Louis Blériot) is in the site footer and was geocoded with IGN Géoplateforme (housenumber match,
  score 0.97). Founded 1993 and founder Henri Chibret come from French Wikipedia's infobox. Category is generics_specialty
  (ophthalmology specialty pharma).
- FinSMEs WordPress REST (titles and excerpts, after 2024-01-01): 17 queries. Few new private biotech rounds of $200m+ turned
  up that we do not already hold or have rejected. Most $100-199m rounds come with no stated total.

## Rejected on dated figures (for a human)
- Tabuk Pharmaceuticals: its about page says "over 2,400 professionals", but the employee table in its Sustainability Report
  2025 gives 1,969 employees worldwide in 2025 (KSA 1,416 = 71.9%). Rejected as below the bar; borderline.
- Advanz Pharma: 727 employees at 31 Dec 2025 (ESG Report 2025).

## Blocked this wave (t.py refusal memory)
warpsciences.com (near-empty page), syremis.com, vivacetherapeutics.com, alamarbio.com and nouscom.com (HTTP 202),
raytherapeutics.com (403). Robots gave no answer: warp.science, vaderis.com, full-lifetech.com, sidewindertx.com,
soufflettx.com, protegobiopharma.com. Robots deny: citytherapeutics.com.

## Not reached
- I stopped mid-check: these firms may have a stated total of $200m+ in their own releases: FogPharma ($145M Series E,
  2024), eGenesis ($191M Series B, 2024; xenotransplant organs, so HQ only if written), Bluejay Therapeutics ($182M Series C),
  Grin Therapeutics ($140M Series D), Tune Therapeutics ($175M Series B), Noema Pharma, Alpha-9 Oncology, AAVantgarde Bio,
  NorthStar Medical Technologies ($185M, Ac-225 isotopes), Timberlyne ($180M).
- Théa's plants (Farmila, Europhta) and Zambon's Avrillé site were not added. Products are empty for all four records:
  no brand list was read from the firms' own pages.
