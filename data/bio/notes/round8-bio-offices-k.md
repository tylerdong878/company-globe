# wave 60, bio_offices_k: notes

Every request went through tools/t.py (get, workday, pdf_text). No web searches, no sub-agents. Scripts in scripts/:
w.py, pg.py, lk.py, pdf.py, geo.py, cen.py copied from prior-tools wv59 and repointed to wv60\bio_offices_k (grep checked);
jb.py (Greenhouse/Ashby/Lever slug probe), cr.py (careers-page board links) and chk.py (barred/refused filter) are new.
One background job I started (task bnfa31124, scripts/jb.py) ran to completion on its own. Stopped on the coordinator's
wrap-up call at about 17:13 UTC.

## Written (review.jsonl: 5 records, 18 offices, 1 employee update; check.py: 0 issues)
- Aspen Pharmacare (11 plants): own Manufacturing Capabilities 2026 PDF on aspen-reports.co.za (linked from its
  manufacturing page). The FY2026 integrated report itself sits behind a jumpshare.com viewer (not read).
- Consun (3 plants): own 企业简介 page names production bases in Tongliao, Yulin and Horgos.
- EPS Holdings (3): own group-company page: Osaka, Kofu (EP Yamanashi), Chicago (EPS Americas).
- Sunshine Lake / HEC Pharm (1): own about page: Yidu base (Hubei).
- Luye Pharma (employees only): 5,270 at 2026-06-30 from its 2026 interim report on luye.cn (8 plants not named).

## For a human to check
- Aspen: Bad Oldesloe (Germany) left out because the listed suites are under construction (the site itself may be
  operating). Nairobi and Dar es Salaam sites belong to Aspen subsidiaries (Beta Healthcare, Shelys) but are listed on
  Aspen's own capabilities sheet. Aspen has no headcount held, so the 15-site cap applies (12 now).
- EPS: Princeton suite (103 Carnegie Center, Suite 300) left out as a possible serviced office; Aichi and Kanagawa
  offices named by prefecture only.
- Xenon: Ashby shows Boston 27 / Vancouver 4; held offices are Needham and Burnaby; may need updating to Boston.
- Wikipedia "Horgos" is the Serbian town; Khorgas (Xinjiang) was used for Consun's Horgos base.

## Sources and reliability
- Own pages and PDFs read 2026-12-31: reliable. Workday facets via t.workday: reliable for boards read.
- Robots no answer or 5xx: simcere.com, chemexpress.com.cn, sansure.com.cn (status 0), eipico.com.eg (500).
- Script-rendered, no text: innoventbio.com, eris.co.in, vimian.com contact, pharmablock sites.
- Greenhouse/Ashby probe over 63 HQ-only or two-site biotechs found boards for ~20; none showed a new city with 2+
  on-site postings. Same-name traps: Ashby "dispatch", "harmony", "solstice" boards belong to other companies.
- Wikipedia: about 16 requests at 3 s spacing, no 429s.

## Not reached
- Dr Lal PathLabs (corporate office address text not checked), PharmaMar (307 redirect not followed), Synlab,
  LigaChem, OliX, Peptron, ABL Bio, D&D Pharmatech, Caliway, Kolon TissueGene, BioArctic, Apotex, Avantor, Théa,
  Granules, Samsung Bioepis, Virbac (animal health type check), Exact Sciences (Workday board returned 0 postings),
  and most US HQ-only biotechs without a findable board.
Raw downloads (dl/pages2, dl/pdf, dl/jb.*, dl/wd_*.json) deleted after parsing; dl/geo.jsonl and robots files kept.
