# wave 55, bio_offices_d: notes

Every request went through tools/t.py (get, workday, census, pdf_text). No web searches. Scripts in scripts/
(disc.py and geo.py copied from wave 54 bio_offices_b with paths repointed to this folder; pg.py page extractor,
wd.py/wd2.py Workday facets, cen.py Census, build.py writes review.jsonl). `python ../check.py review.jsonl bio`: 0 issues.
Stopped early at the coordinator's wrap-up call (about 10:32 UTC).

## Written (review.jsonl: 12 records, 63 offices added)
- Myriad Genetics (3): own contact page. South San Francisco and Mason OH are Census street matches; Zurich city pin.
- Kyowa Kirin (2): Ube Plant (Manufacturing & Quality page); La Jolla research site (Integrated Report 2025).
- Lakefront Biotherapeutics (1): South San Francisco (Locations page; Census match).
- Nippon Shinyaku (6): Tsukuba, Odawara, Paramus (NS Pharma), London (Chiswick Park, postcodes.io), Beijing, Tianjin.
- Sysmex (2): Tokyo (Healthcare Science Hub Tokyo) and Wuxi from its Global R&D Structure page.
- Alvotech (2): Stockholm and Bengaluru from Workday location facets (board linked from alvotech.com/careers).
- Servier (8): Saclay, Bolbec, Boston, Ballerup, Budapest (R&D centres) and Toledo, Arklow, Cairo (plants), from the
  2024/2025 annual report (published Feb 2026) and the 'Servier dans le monde' page.
- Lundbeck (6): Valbonne, Padua (plants), Krakow, La Jolla, Deerfield, Seattle from its Annual Report 2025, p. 66.
- MGI Tech (12): own 'How to find us' page (own entities only; distributors skipped).
- Aurobindo Pharma (4): Visakhapatnam, Kakinada, Dayton NJ, Raleigh from its Integrated Annual Report 2025-26.
- Chiesi Farmaceutici (13): 'Chiesi in the world' page: Blois-area plant (La Chaussée-Saint-Victor) and 12 affiliates.
- Zydus Lifesciences (4): Ambernath, Baddi, Surat, Padra from its ESG Report FY2025-26.

## For a human to check
- Lakefront: Chicago (300 North LaSalle St) and Brisbane CA (2000 Sierra Point Pkwy Suite 700) not added; could be
  shared or serviced suites.
- Zydus: Moraiya (main formulations site, also a rabies-vaccine plant) not added because the containment level is
  unknown; Ankleshwar, Dabhasa, Jarod, Ekalbara not added (no usable Wikipedia coordinates).
- Virbac: its R&D-centre list (Carros, Vauvert, Penrith & Milperra, Guadalajara, St. Louis, Ho Chi Minh City, Pingtung,
  Santiago, Montevideo, Jinan, Hyderabad, Tokyo, Kyoto) is on corporate.virbac.com/home/innovating-together/
  a-glocal-approach.html. I held it because animal-health R&D sites may house animal studies and Ceva and Vetoquinol
  were kept to HQ city at the wave 54 merge.
- SK bioscience: Andong vaccine plant not added (containment unconfirmed).
- Aurobindo: Taizhou (China) OSD plant not added, because the report gives no province.
- Kyowa Kirin: Sanford NC plant is under construction (2027), so not added. Tokyo Research Park (probably Machida) and
  the Fuji Site have no town stated.
- Lundbeck: Padova plant is slated for divestment (still Lundbeck's at end-2025); Lumsås not added (no en-wiki page).
- Alvotech: one posting ("Senior Specialist - F&F MSAT") is shared between the Stockholm and Bangalore facets; each
  city still has 2+ other on-site postings.
- Nippon Shinyaku Paramus matched at Census as "140 Ridgewood Ave" (the "East" was dropped).
- Myriad's South San Francisco (Reproductive Health) and Mason (Mental Health) are its business units' sites on
  myriad.com.
- Servier's annual report gives "20 000 collaborateurs" (2024/2025). I did not set it (outside the task).

## Sources and reliability
- The firms' own pages and reports, all read 2026-12-29, are reliable. City pins come from known_pins or English
  Wikipedia (geo.jsonl keeps the URLs).
- Blocked: ir.arrowheadpharma.com answered 403 (arrowheadpharma.com is now in refused_hosts.txt). pahc.com is
  robots-denied. Virbac's /files/ PDFs are robots-denied. ipca.com's investor page gave no answer. Script-drawn
  location maps: Sysmex offices, Menarini, ICON, Frontage, Hisamitsu.

## Not reached
- Teva, Ipca, Hisamitsu, RemeGen, PeptiDream, Intas, ICON, Menarini, Hanmi, Laurus, Eris, Apotex and Hebei Changshan
  have no usable site list. Novartis, Boehringer Ingelheim and the other barred-site firms were not contacted (see
  rejected.tsv). Sai Life's Boston-area lab city is unconfirmed.

Raw downloads (dl/pages, dl/pages2, dl/pdf, dl/robots) were deleted after parsing. dl/disc.jsonl (links only) and
dl/geo.jsonl (pins) are kept.
