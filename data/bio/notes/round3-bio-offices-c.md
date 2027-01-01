# wave 55, bio_offices_c: notes

Every request went through tools/t.py (get, workday/post_json, pdf_text, census). No web searches. Scripts in scripts/
(copied from wv54 bio_offices_b and pointed at this folder; grep shows no other wave's folder): disc.py (home page plus
up to five location/contact/careers pages per target, run once in the background, PID 11073, finished), show.py and
fetch.py (page extracts), wd.py (Workday facets), geo.py (city pins: known_pins.tsv, else English Wikipedia at 3 s
spacing), build.py (writes review.jsonl).

## Written (review.jsonl: 10 records, 68 offices added; check.py: 0 issues)
- Olon (13): olonspa.com/facilities/ lists 19 site names; 13 added to stay at 15 (Segrate, Mumbai, Shanghai left out).
- JEOL (13): jeol.com Local Offices page with addresses; Peabody is a Census street match, Welwyn Garden City a
  postcodes.io pin (AL7 1LT), the rest city pins with the page's address kept. Moscow skipped.
- Eppendorf (14): eppendorf.com Locations page (site roles given). Production/R&D first, then commercial hubs.
- Novo Nordisk (10): Annual Report 2025 on annualreport.novonordisk.com (the firm's report site), read with pdf_text.
- Recordati (8): Annual Report 2025 on annualreport.recordati.com (PDF dated 2026-04-29), Production Sites section.
- Sawai (6): branch cities from its Corporate Profile page.
- Egis (Körmend), Celltrion (Cheongju, Celltrion Pharm plant listed on Celltrion's own page), Tecan (Grödig, 2 on-site
  postings on careers.tecan.com), Voronoi (Waltham BD office, Census street match).

## For a human to check
- Novo Nordisk: Anagni comes from the subsidiary list ("Catalent Anagni S.R.L") plus the report's "three former Catalent
  manufacturing sites"; Odense stands for "Tietgenbyen (DK)" in the sustainability statement. Bloomington is Indiana
  (known_pins' Bloomington row is Minnesota and was not used).
- Olon Concord OH is pinned at Concord Township, Lake County (English Wikipedia's "Concord, Ohio" coordinates point to a
  different Concord in Clermont County). Olon Toulouse: the page lists it as a facility; its activity was not checked.
- Recordati: Campoverde pinned as Aprilia (Lazio; Wikipedia's "Aprilia" title is the motorcycle maker); the Tunisian
  plant pinned at Ariana, which the report names as the site (its map label says Tunis).
- Celltrion Cheongju is Celltrion Pharm's plant (a listed subsidiary), added because Celltrion's own page lists it.
- Sawai: factories (Kashima, Kanto, Kyushu, Daini Kyushu, Sanda Nishi) are named without towns ("Kashima" fits two
  Japanese cities); a human with the Japanese site could add them. Only sales branches were added.
- Eppendorf: "Ibaraki, Japan" (Himac) and "Penang, Malaysia" (production) left out because the page names a
  prefecture/state.
- Precision for Medicine: its site says Precision Medicine Group joined McKesson's Oncology & Multispecialty segment.

## Blocked / refused
- New refusals (t.py, refused_hosts.txt): alk.net (403), kardigan.bio (403).
- Barred, not contacted: see rejected.tsv (24 targets on the never-contact list).
- Wikipedia: about 45 page requests at 3 s spacing, no 429s.

## Not reached
Bayer, Eurofins, Fosun Pharma, Dr. Reddy's, Krka, STADA, Innovent, Genmab, ALK, Precision for Medicine, Aspen, Avantor,
Orion, SK Biopharmaceuticals, Natco, Hypera, Tecnoquímicas, Samsung Bioepis, Labcorp, and the barred firms. Annual
report PDFs are the likely route for Krka, Dr. Reddy's, Fosun (HKEXnews), Innovent and Orion.

Raw downloads (dl/pages, page extracts, PDF text) were deleted after parsing; dl/ keeps disc.jsonl (URLs and statuses),
geo.jsonl (pins with Wikipedia URLs), wd.jsonl and robots files.
