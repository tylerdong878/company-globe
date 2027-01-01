# hq_own_site, wave 30: notes

Method: robots-aware tools/t.py only. Pass 1 fetched each site's home, /contact, /contact-us, /about, /about-us,
/company, /imprint, /legal, /impressum, /terms, /privacy (JSON-LD addresses plus "headquarters/HQ/registered office"
grep). Pass 2 re-read the pages that answered with wider patterns. Pass 3 read each remaining site's sitemap.xml and
fetched up to 8 legal/contact/about/location pages. No web searches, no Wikipedia except one page (Rumford, RI pin).
Scripts in scripts/; crawl extracts in crawl_out.jsonl, pass2_out.jsonl, pass3_out.jsonl (short text extracts only;
no raw pages kept).

## Updates written (only where the firm's own page names the HQ / registered office city)
- EdgeCortix (ai + semi): Tokyo -> Kawasaki. Contact page: "EdgeCortix Kanagawa Lab (EdgeCortix HQ) ... Kawasaki-shi".
- ZeroEyes (ai): Philadelphia -> Conshohocken. Contact page "ZeroEyes Headquarters 555 E North Lane Suite 5050
  Conshohocken, PA 19428"; Census geocoder street match. The same page also lists "ZeroEyes ZOC, HI 4819 Kilauea Ave #7
  Honolulu" (not added; out of scope, a human may add it).
- ForSight Robotics (ai): Yokneam Illit -> Caesarea. Contact page "We are located at Tarshish Industrial Park ...
  Caesarea, 3079566". BORDERLINE: the page says "located at", not "headquarters"; it is the only location the site
  gives. Human check suggested.
- Gleamer (ai): Paris -> Saint-Mandé. US terms legal notice "Headquarters: 14 avenue du Général de Gaulle, 94160
  Saint-Mandé"; privacy "registered office". IGN Géoplateforme housenumber match.
- Havoc AI (aero): Providence -> Rumford (RI). Site footer/contact "HEADQUARTERS Rumford, RI"; Wikipedia city pin.
- Zscaler (tech): San Jose -> Santa Clara. Contact page "Santa Clara, CA (Worldwide HQ) 4401 Great America Parkway".
Old HQ cities are kept as offices (no remove_offices written).

## Left as is (rejected.tsv, with quotes) and worth a human look
- Agrees with us: Toloka (Amsterdam), Eutelsat (Paris; street address Issy-les-Moulineaux), Starship (Estonia),
  Tata Advanced Systems (registered office Hyderabad; corporate office New Delhi), Centific ("Headquarters Seattle"
  label but the street address is Redmond, WA).
- Likely different but not called HQ: Suno (Cambridge, MA notice address and JSON-LD), Exotrail (legal-notice publisher
  address Massy), Inception Labs (Redwood City contact address), Wing (Wing Aviation LLC at Palo Alto in terms),
  Runpod (San Francisco JSON-LD vs Delran, NJ notice address), Recursive (San Francisco mailing address), QCraft
  (Beijing contact address), Oura (impressum: Oura Health Oy, Oulu), Wordsmith (London JSON-LD), GC AI (San Mateo
  JSON-LD), Hub Labs (East Palo Alto / Sao Paulo JSON-LD).
- No HQ city found: Regard and CHAOS Industries ("based/headquartered in the United States" only).

## Blocked / not reached
- Meshy: every www.meshy.ai page answered HTTP 403 (not a robots ban); not retried.
- Wordsmith privacy link redirects to app.vanta.com, which robots-denies us (skipped).
- Script-rendered pages (Centific, Exotrail, Regard, Inception) may hold more text than the HTML gives.
