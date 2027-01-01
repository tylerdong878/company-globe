# wave 59, bio_offices_j: notes

Every request went through tools/t.py (get, workday, pdf_text). No web searches, no sub-agents. scripts/w.py, pg.py, lk.py,
pdf.py, geo.py, cen.py copied from prior-tools wv58 bio_offices_i and repointed (grep shows only wv59\bio_offices_j);
r1.py, r2.py, r3.py, rj.py, jb.py are new. Stopped on the coordinator's wrap-up call (about 15:23 UTC). One background
job-board probe I started (task bnhp46508, scripts/jb.py: Greenhouse/Ashby slug checks for US biotechs) was stopped by its
task id before it finished; its partial output was not used.

## Written (review.jsonl: 4 records, 31 offices; `python ../check.py review.jsonl bio`: 0 issues)
- Opella (17): own Our locations page (EN/FR/DE versions, (c) 2026) for the Megrine plant and 15 country offices; own
  17 April 2026 release for the Compiègne plant. Reading pinned from postcodes.io (RG6 1PT, precision "address"); others
  at the city centre. Total reaches the 25 cap (10,568 staff held).
- Menarini (8): Workday board linked from menarini.com careers (menarini.wd103, Menarini_Global_Careers), cities with 2+
  on-site postings: Pisa, Dresden, Badalona, Machelen (Diegem), Mexico City, New York, Manila, Pondok Indah (Jakarta).
- Grand Pharmaceutical Group (5): own 全球研发中心 page: Chengdu radiopharma R&D/production base, Nanjing mRNA R&D,
  Boston R&D, Shanghai and Changzhou device R&D centres.
- Alivus Life Sciences (1): Mohol API plant / registered office (own manufacturing and contact pages).

## For a human to check
- Menarini New York: 12 postings under "New York, New York, USA" plus 3 under "Stemline Therapeutics Inc | New York";
  Menarini's US business is largely Stemline (a subsidiary brand). Added because the parent's own board lists New York,
  but it may be Stemline's office. Mexico City, Manila and Jakarta are commercial affiliates (city pins only).
- Menarini has no headcount held, so the 15-site cap was used; Florence HQ already held.
- Opella: European plants other than Compiègne (Italy, Germany, Poland, Hungary, a second French site such as Lisieux)
  are not named on its own pages read; not added. Country offices left out for the cap: Bratislava, Athens (Kallithea),
  Porto Salvo, Kyiv, Quito, Panama City. Dubai office is in Dubai Healthcare City (commercial and scientific office).
- Grand Pharma: the Boston, Shanghai and Changzhou centres include medical-device R&D (the group has a device line);
  the Australian R&D centre has no city named (works with ANU and Griffith University); not added.
- Alivus: Ankleshwar and Kurkumbh plants are on its own page but were not pinned (English Wikipedia's Ankleshwar page
  has no coordinates; Kurkumbh has no page). A human could add them from known_pins or another allowed source.
- QuidelOrtho's linked Workday board (orthoclinical.wd1) had only 18 postings (12 Rochester, 2 San Diego) and looks
  partial (legacy Ortho board), so no count was used.

## Sources and reliability
- Firms' own pages read 2026-12-31: reliable. Workday facets via t.workday: reliable for the boards read.
- City pins from known_pins.tsv or English Wikipedia (Mégrine, Compiègne, Diegem, Badalona, Mohol; Ankleshwar and
  Kurkumbh gave none). About 9 Wikipedia requests at 3 s spacing, no 429s. dl/geo.jsonl keeps the titles.
- Robots-denied: pahc.com (Phibro). No answer: www.zhifeishengwu.com (status 0; not retried). Script-rendered with no
  text: granulesindia.com, quidelortho our-offices, menarini site-list pages, samsungbioepis global offices.
- H.U. Group's Japanese integrated report PDF extracts as garbled glyphs (custom font encoding).

## Not reached
- Luye (HKEX annual report), Consun, Frontage, Virbac (financial-reports page found; URD PDF not read; sites would need
  a type check as animal health), Vimian, Théa (thea.com redirect loop to a {_locale} placeholder), Eurofins (location
  directory too large; preclinical site types would need checking), Apotex (home page tiny/script-rendered), Avantor
  (avantorsciences.com redirects to vwr.com), Aspen's FY2026 integrated report, Innovent, Zhifei, Eris, Samsung Bioepis'
  board, Labcorp (early-development/animal sites make city choice risky), and the HQ-only US biotechs (the Greenhouse/
  Ashby probe was stopped before results).
Raw downloads (dl/pages2, dl/pdf, dl/wd.json, dl/jb.jsonl) deleted after parsing; dl/geo.jsonl and robots files kept.
