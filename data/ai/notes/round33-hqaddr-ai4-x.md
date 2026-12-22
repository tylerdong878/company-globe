# hqaddr_ai4, wave 30 (started 08:06 UTC, deadline 08:22)

Scripts in `scripts/` (all through the robots-aware `tools/t.py`): `cr.py` crawled the 8 untouched targets in
HK/CH/GB/BE/ES; `cr2.py` crawled 59 untouched targets in DE, NL, SE, FI, KR, IL, IN, SG, MY, TW, AE, BR
(home, impressum/imprint, legal-notice, contact, privacy, legal, about, terms; JSON-LD PostalAddress plus
city-plus-postcode windows); `cr3.py` / `cr3b.py` re-tried 109 US targets that earlier rounds left as "no
address on served pages", this time through each site's sitemap.xml (up to 14 legal/contact/privacy/terms/
subprocessor pages per firm). `w1.py`, `w2.py` write the records. Extracts in `dl/crawl*.jsonl`; no raw pages kept.
Geocoders: Spain CartoCiudad (`/geocoder/api/geocoder/find`, portal match) and US Census one-line
(Public_AR_Current). No Photon/Nominatim/OneMap/PDOK/DAWA. No web searches used.

## Results (review_ai.jsonl, 8 records, checker: 0 issues)
- Street-level (precision address): iPronics (CartoCiudad portal match, C. del Convent dels Carmelites 2, 46010
  Valencia; 1.5 km from pin), Lila Sciences (Census exact, 124 First St, Cambridge MA; 2.8 km), Gambit Security
  (Census exact, 135 Madison Ave, New York; 4.1 km).
- City precision, address recorded from the firm's page (no approved geocoder or no street number): Spott
  (Leuven), Robovision (Ghent; UrbIS covers Brussels only), Neural Concept (EPFL Innovation Park, Building A, no
  street number), Appier (page says 6F, stored said 8F), Sereact (adds postcode 70565).

## A human should check
- Lila Sciences: the address is the notice address in the firm's alpha-release terms ("Attention: Legal"), a
  suite in Cambridge MA, the HQ city; used as the HQ address.
- Gambit Security: address comes from the firm's subprocessors page (its own entity listing), not a contact page.
- Robovision: the privacy page calls Foreestelaan 88 the "registered offices".
- DEEPX: home page says 3F, contact page 5F at the same building; left unchanged.
- Legora: JSON-LD postcode 111 20 vs our stored 111 22 for Vasagatan 16; left unchanged.

## HQ city differs on the firm's own page (not moved)
- SenseTime: site JSON-LD gives SenseTime Building, No. 1900 Hongmei Road, Xuhui District, Shanghai (we have Hong Kong).
- Granola: only address is Granola Labs Ltd (UK), 4-6 Spicer Street, St Albans AL3 4PQ (we have London).
- Coco Robotics: merchant terms give 1746B Berkeley St, Santa Monica, CA 90404 (we have Los Angeles).

## Confirmed, nothing to change
About 45 DE/NL/SE/FI/KR/IL/IN/SG/MY/TW/AE targets: the firm's page shows the same address we already store, and
there is no approved geocoder for those countries, so the city pins stay (listed in rejected.tsv).

## Blocked / dropped
- robots.txt: Boltz (disallow), 42dot (503). insilico.com barred by the brief.
- Third-party or mail-drop only: Pearl, Firecrawl, Arcee AI (California state agency address), Tensordyne (vendors),
  Sesame (Woodbury NY notice), Anakin (Dover DE agent), Agility Robotics (SPAC partner's address).

## Not reached
- About 100 US targets still have no own street address on served pages, including through their sitemaps
  (JS-rendered sites). `jb.py` also scanned Ashby and Greenhouse postings (slug = domain stem) of the 99 still
  missing for a street address in text naming the firm: none found (dead end). Next idea: firms' own trust/DPA PDFs, or state business registers that allow robots.
- All CN targets (no approved geocoder; city precision would add only the address text).
- KR targets whose pages gave no hit: LG AI Research, Saltlux, Superb AI, Konan Technology; also Noxtua (DE), Enter (BR).
