# wave 58, bio_offices_i: notes

Every request went through tools/t.py (get; census via t.census). No web searches, no sub-agents. scripts/pg.py, geo.py,
lk.py, pdf.py copied from prior-tools wv57 bio_offices_h and cen.py from wv57 bio_offices_g, all repointed to this
folder (grep shows only wv58\bio_offices_i). w.py, r1.py, r2.py, rj.py are new. Stopped early on the coordinator's
wrap-up call (about 06:48 UTC). One background link-extraction run I started (task bgknr36it) was stopped by its task id
before it finished; its output was not used.

## Written (review.jsonl: 4 records, 21 offices; `python ../check.py review.jsonl bio`: 0 issues)
- Precision for Medicine (14): own contact page addresses. US street pins from US Census (Winston-Salem, Houston,
  Carlsbad, Gladstone); other cities pinned at the city centre.
- Hepalink (4): own 全球产能 page (Linyi plant, Cytovance campus in Oklahoma City) and contact page (Shanghai and
  Hong Kong offices).
- Livzon Pharmaceutical Group (2): own subsidiary pages (Sichuan Guangda in Pengzhou, Limin factory in Shaoguan).
- EPS Holdings (1): own group-company page (EPS China head office, Suzhou Industrial Park).

## For a human to check
- Precision for Medicine: several non-US addresses are suites or floors in multi-tenant buildings (Edinburgh 80 George
  Street, Geneva Avenue de Sécheron 15, Paris 3-5 rue Saint-Georges, Montréal 800 René-Lévesque 26th floor, Tokyo
  Shiodome Bldg 3F, Seoul 92 Hangang-daero 4F, Beijing Longsheng Building). None was checked for being a serviced or
  coworking office; all have city pins only. Shanghai (Rm 5N153, 138 Middle Huaihai Road) was left out partly because
  its room code looks like a coworking unit; Hong Kong, Singapore, Sydney and Taipei were left out for the 15-site cap.
- Precision's Winston-Salem and Houston sites may be sample-processing labs (the page has a "Sample Processing
  Facilities" filter that the text extract could not map); neither is described as animal work.
- Hepalink: SPL's Wisconsin plant and the Iowa plant are named by state only, so not added. SPL processes animal-derived
  material (heparin, pancreatin), which is not animal research, but was not pinned anyway.
- EPS Holdings: Kofu group company address (川田町アリア 101) looks residential and the US arm's Princeton suite
  (103 Carnegie Center, Suite 300) may be a serviced office; neither added.

## Sources and reliability
- Firms' own pages read 2026-12-30: reliable. City pins from known_pins.tsv or English Wikipedia (Linyi, Winston-Salem,
  Gladstone NJ, Pengzhou; 4 Wikipedia requests at 3 s spacing, no 429s). dl/geo.jsonl keeps the titles.
- New refusals: shineway.com (HTTP 403). Robots-denied: simcere.com (/en/), hecpharm.com.

## Not reached
- Luye (script-rendered home page; HKEX annual report not tried), Consun (Yulin plant not confirmed on a listing page),
  Frontage (locations page script-rendered), Synlab (lab directory too large to choose from), and everything after the
  wave-57 group in targets.tsv: LSI Medience, Intas, Phibro, Egis, Square, Alivus, Anthem, Neurocrine (link scan was
  stopped), Granules, Virbac, Vimian, Théa, the HQ-only US biotechs and the two-office firms. Wave-57 firms not in
  targets.tsv with offices already near the cap (Adicon, Dian, Hovione, Delpharm, CMIC, Opella, WuXi XDC) were not rechecked.

Raw downloads (dl/pages2, dl/pdf, dl/cen1.txt) deleted after parsing; dl/geo.jsonl and robots files kept.
