# sensitive_audit3 (wave 33) notes

Sources (all via tools/t.py, robots checked; Wikipedia at >= 3.2 s spacing, no 429s). Reliable for what each quote states:
- English Wikipedia: Westcott, Buckinghamshire; Bourges; Polska Grupa Zbrojeniowa; Hanwha Aerospace; Nammo; Somerset West;
  Upham, New Mexico; Lampoldshausen; Anduril Industries; Luling, Texas; Perry, Florida; Storkow; Schönebeck; Karlsborg; Avio;
  Atwater, California; RAF Chalgrove; Löddeköpinge. "Rheinmetall Denel Munition" served Rheinmetall group history text with
  no Somerset West mention. Vert-le-Petit (en) named no plant.
- French Wikipedia Vert-le-Petit; German Wikipedia Schönebeck (Elbe), Storkow (Mark), Schwerte; Swedish Karlsborg; Spanish Palencia.
- Firm sources: nammo.com (home, /locations/, Nammo UK RELIANCE engine-test news item), Anduril Greenhouse board
  (andurilindustries, 2,644 postings), karman-sd.com locations, ursamajor.com home, machindustries.com home.
  virgingalactic.com robots.txt is 404 (no rules); anduril.com robots allows us.
- No raw pages saved (scripts print short extracts only; dl/ holds only t.py's robots cache). Scripts in scripts/.

Output: review_aero.jsonl, 5 records, all remove_offices, 7 cities (Nammo Westcott, Schönebeck; ArianeGroup Vert-le-Petit,
Lampoldshausen; Virgin Galactic Upham; Anduril McHenry; Martin-Baker Chalgrove). No set_coords this wave. rejected.tsv: 16 rows.
check.py: 0 issues.

## TASK leads
- KNDS Bourges (7 route de Guerry): row already city precision. Wikipedia: former pyrotechnics school and munitions plant,
  now a Giat/KNDS gun factory, in a prefecture city of ~65k. Nothing to move.
- PGZ Radom (HQ), Stalowa Wola (Huta Stalowa Wola), Tarnów (ZM Tarnów, small arms): city precision, no addresses, cities. Left.
- Hanwha Aerospace and Hanwha Systems: all rows city precision in large cities. Left.

## For a human
- Nammo Schönebeck removed: Nammo makes sport and hunting ammunition there (German Wikipedia); Schönebeck is a town of ~30k
  with other industry. Treated like Lapua (wave 30). Reverse if sporting ammunition should not count.
- ArianeGroup Vert-le-Petit removed: a village built around the Le Bouchet powder works; French Wikipedia says SNPE (whose
  propellant business is now ArianeGroup) has two sites there, beside the DGA Maîtrise NRBC centre. No page states what the
  ArianeGroup Rue Lavoisier site makes today (likely the Centre de Recherches du Bouchet, propellant R&D).
- ArianeGroup Lampoldshausen removed: satellite-propulsion development and production next to the DLR rocket-engine
  hot-fire test site; same call as Vernon in wave 31.
- Martin-Baker Chalgrove removed: a private ejection-seat test airfield (former RAF station) in a village.
- Anduril McHenry removed on job postings (Rocket Motor Systems roles and an Explosive Safety Lead); no Anduril page read
  names the site.
- Rheinmetall Somerset West (Reeb Road 1, Firgrove = Rheinmetall Denel Munition) left as a city row: no page read names the
  plant; Somerset West is a large Cape Town suburb. A human may still prefer removal.

## Not reached / left
- Nammo Perry, Storkow, Karlsborg, Palencia, Schwerte: no source says what each site makes (nammo.com lists towns only).
- Avio Airola and Rivalta di Torino; Karman Cedar City, Mukilteo and other Karman towns; X-Bow Luling; Colt CZ Löddeköpinge;
  BWXT Lynchburg HQ (not retried); Ursa Major Youngstown (city, "manufacturing operations" only).
- Not checked: Saronic Franklin and Brownsville, Mach Industries Victorville, Overland AI Moab, Scout AI Paso Robles,
  Castelion Allen and Midland, Astra Atwater (no site named), Kongsberg Kjeller, Schiebel Shoalhaven (near HMAS Albatross,
  city row), and the long tail of city-precision rows beyond this scan of all firm-town lists.
