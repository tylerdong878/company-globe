# bio_cov_services2, wave 55 (round 3 of the bio dataset)

Slice: CDMO/CRO, life-science tools and diagnostics firms named in TASK.md, then companiesmarketcap's diagnostics,
genomics, scientific-instruments, pharma and biotech listings. Run 2026-12-29, 10:09-11:00 UTC. All requests through
tools/t.py (get, pdf_text, census, wiki). Scripts in scripts/ (f.py fetch-and-save, g.py grep, w.py Wikipedia, cmc.py
market-cap chart, lst.py listing parser, geo.py geocoders, build*.py records); every path points at this folder (grep
checked: no wv53/wv54 path). No prior-tools script was run.

## Slice names
- Held already (known_bio.tsv): Bachem, Siegfried, Pharmaron, Medpace, Syneos Health, Fortrea, Sartorius (Sartorius Stedim
  Biotech is an alias of the merged Sartorius record, so not written). Horiba is in known_semi.tsv.
- Written: PolyPeptide (chart passes USD 2bn once: USD 2.03bn on 4 Jul 2026), Asymchem (10,617 staff), Tigermed (11,130 staff).
- Not re-checked (rejected_before rows that were not market-cap-only): SK pharmteco, Lotte Biologics, Rentschler, Element
  Biosciences, Ultima Genomics, Promega, Seegene, SD Biosensor, Stratec, Miltenyi, Cytiva, Beckman Coulter, Cepheid, Leica.
  Asymchem and Tigermed were in rejected_before as "no source reached"; they are named in this slice, so I retried them with
  HKEX filings. Miltenyi's about page again returned no readable text.

## Output
- raw.jsonl: 15 records; ../check_raw_bio.py reports 0 issues.
  cdmo_cro (6): PolyPeptide, Asymchem, Tigermed, Neuland Laboratories, Joinn Laboratories, Bora Pharmaceuticals.
  tools_dx (8): NeoGenomics, GeneDx, Dr Lal PathLabs, Sonic Healthcare, Twist Bioscience, Maravai LifeSciences, H.U. Group, BML.
  biotech (1): Lantheus (radiopharma; came from the diagnostics listing).
- rejected.tsv: 37 rows.

## Notability evidence
- companiesmarketcap chart data (weekly points, units USD 0.1m), max 2025-26: Sonic Healthcare 9.11bn (26 Jul 2025), Lantheus
  7.46bn (3 May 2025), Twist 12.51bn (3 Oct 2026), GeneDx 4.83bn (29 Nov 2025), Dr Lal PathLabs 3.62bn (12 Dec 2026), Neuland
  3.27bn (26 Dec 2026), Maravai 3.20bn (22 Aug 2026), Bora 3.00bn (6 Sep 2025), NeoGenomics 2.56bn (19 Sep 2026), PolyPeptide
  2.03bn (4 Jul 2026, just over the bar; other points below it). Full data in scripts/cmc.jsonl.
- Headcount (firm-stated, dated): Asymchem 10,617 (31 Dec 2025, HKEX annual results announcement, 30 Mar 2026); Tigermed 11,130
  (31 Dec 2025, HKEX annual results announcement); Joinn 2,649 (31 Dec 2025, HKEX 2025 ESG report); H.U. Group 5,157 permanent
  consolidated (31 Mar 2026, own corporate profile); BML 4,612 consolidated (31 Mar 2026, own Japanese company data page).
- Other headcounts written: PolyPeptide 1,469 (own company page, undated); NeoGenomics 2,200 (Wikipedia infobox, "(2025)").
  Left null: Sonic (Wikipedia 37,000 undated), Dr Lal (Wikipedia 3,941 from 2019, stale), Twist (Wikipedia 400 undated),
  Neuland ("2300+" floor on own page), Bora (counter is script-rendered).

## Sources and how reliable
- Own pages (good): PolyPeptide company/contacts/manufacturing-sites; NeoGenomics contact (lab list); GeneDx contact; Lantheus
  about (timeline: founded 1956 as New England Nuclear) and contact (office list); Dr Lal about (founded 1949 by Dr. Major S. K. Lal)
  and company-information (registered office Rohini); Maravai IR company-information (HQ San Diego); Neuland about/contact (JSON-LD
  site list); H.U. Group profile; BML company data and lab list; Bora about/contact (site list).
- HKEXnews PDFs via t.pdf_text (good): Asymchem 2026033002714.pdf, Tigermed 2026033000476.pdf, Joinn 2026042903477.pdf. The three
  allowed web searches were used to find these PDF URLs (Asymchem, Tigermed, Joinn), restricted to hkexnews.hk.
- Wikipedia infoboxes (3.2 s spacing, no 429s): Sonic, NeoGenomics, GeneDx (founders Sherri Bale, John Compton), Twist (founders
  Emily Leproust, Bill Banyai, Bill Peck), Neuland (founder Davuluri Rama Mohan Rao), Dr Lal; city pins for Strasbourg, Patancheru,
  Gummadidala, Jinnaram, Shamirpet, Dunhua, Taixing, Zhongli District.
- Geocoders: US Census (street-number matches), geo.admin.ch (Baar, Basel), Japan GSI (H.U. Group HQ block match "1-8", BML HQ
  exact, BML Kawagoe lab "1361"). UK postcodes.io gave postcode centroids only, so Cambridge and Fareham are city pins.
  Census near-misses kept at address precision: "5 TRIANGE DR" Durham (typo in Census data for Triangle Drive), "6701 EVANSTAD DR N"
  Maple Grove (Evenstad). Census matches on a different street type were made city pins: Cranbury (Eastpark Blvd vs Avenue),
  Houston (Sam Houston Pkwy without "South ... West").

## Borderline calls for a human
- Sonic Healthcare and Twist Bioscience: own sites refused us (403); HQ-only records from Wikipedia plus companiesmarketcap
  (confidence medium). Sonic's founder "Michael Boyd" is the Wikipedia infobox's; not checked elsewhere.
- Tigermed: tigermedgrp.com again gave no answer (status 0), so the website field is not verified by a fetch; all facts from its
  HKEX filing (confidence medium). Offices: Hangzhou HQ (registered office), Hong Kong (international HQ, per the filing) and Tokyo
  (Micron Inc., acquired 2025). Frontage Laboratories (held) is a Tigermed subsidiary; not cross-linked.
- Joinn: written HQ city only, address null, no other offices, per the coordinator's wave 55 rule for preclinical/in vivo CROs.
  joinnlaboratories.com robots.txt gave no answer (ROBOTS_DENY(0)); website taken from the email domain in its ESG report.
- Asymchem: own English site (asymchem.com/en) is its US unit's (Morrisville NC); HQ and sites from the HKEX announcement (Tianjin
  registered office, Dunhua, Shanghai, Taixing). Founder Dr. Hao Hong ("the founder of the Group"). Listing note says H shares and
  A shares; the Shenzhen code was not confirmed in the text.
- Bora Pharmaceuticals as cdmo_cro: "dual-engine" CDMO plus specialty/generic drugs (Upsher-Smith, acquired 2024); I did not read a
  segment table. If product sales are larger it is generics_specialty.
- Lantheus as biotech (radiopharma) rather than tools_dx: its products are approved imaging drugs (PYLARIFY, DEFINITY, Neuraceq,
  TechneLite). It came from companiesmarketcap's diagnostics list; another slice might also hold it.
- Clinical-lab chains (Sonic, Dr Lal, NeoGenomics, GeneDx, H.U. Group, BML) written as tools_dx diagnostics, following Quest and
  Australian Clinical Labs in known_bio.tsv.
- Twist Bioscience and Maravai were "other slice: bio_tools_dx" rows in rejected_before (deferrals, never evaluated); I treated
  them as unchecked, not as rejections.
- PolyPeptide passes the market-cap bar on one weekly point only (USD 2.03bn, 4 Jul 2026).
- Sotera Health rejected as medtech services (market cap passes); a human may decide otherwise.

## Blocked / refused (refused_hosts.txt)
- sonichealthcare.com (403), twistbioscience.com (403), chemometec.com (202), alamarbio.com (202). tigermedgrp.com and
  joinnlaboratories.com gave no answer (not marked refused by t.py; not contacted again).

## Not reached
- Anthem Biosciences and Cohance Lifesciences (Indian CDMOs, likely above USD 2bn), Fareva and Delpharm (private French CDMOs,
  2,000+ staff likely), KingMed Diagnostics, Vazyme, Dian Diagnostics, Adicon, WuXi XDC (no answer in wave 53): a market-cap
  check and two homepages for Anthem/Fareva were fetched at wrap-up time but not read or written.
- Healius: staff floors pass but no HQ found. ChemoMetec and Alamar: market cap passes but own sites refused and no Wikipedia page.
- More offices: Dr Lal's satellite labs, Sonic and Twist sites (refused), H.U. Group's SRL and Fujirebio sites (no cities on the
  group page), BML regional labs, Maravai brand sites (TriLink, Cygnus, Glen Research), GeneDx other offices.
- Founded year for Maravai, Asymchem, Tigermed, Bora founders.
