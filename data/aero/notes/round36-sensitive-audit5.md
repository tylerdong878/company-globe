# sensitive_audit5 (wave 36) notes

Sources (all fetched through tools/t.py with robots.txt checked first; two Wikipedia requests 3 s apart, no 429s).
Reliable for what each quote states:
- bwxt.com/who-we-are/locations and two BWXT releases (Markle, Nov. 1, 2024; Bittner): give every Lynchburg address and say
  what the Nuclear Operations Group plant makes.
- coltczgroup.com: "Where we operate" (names the town of every production site and what it makes), the Sellier & Bellot,
  swissAA, Spuhr, Synthesia, Explosia and Hungary releases.
- rheinmetall.com American Rheinmetall subsidiary page (lists 15 Morin St., Biddeford, as American Rheinmetall Systems).
- nammo.com/locations/lokken-verk and /tampere.
- mbda-systems.com/country-it/sito-di-fusaro and the MBDA Italy production-careers page.
- Greenhouse boards machindustries (198 postings) and andurilindustries; Ashby board scout-ai (39 postings, which name
  Scout AI and its Fury model). Astra has no Greenhouse board (astra, astraspace 404), and the Ashby 'astra' board (5 remote
  roles) was not shown to be Astra Space's.
- astra.com (all 65 sitemap pages), destinus.com (about, news, suppliers, subsystems, reporting, Ruta B1), schiebel.net
  (home, contact), karman-sd.com (home, careers, job openings), johncockerill.com (defense page, page sitemap):
  nothing usable on the open leads.
- Wikipedia: Norwegian Kjeller; English Ulverston and Weymouth, Dorset. None mention the firm in question.
- GLEIF api: the fuzzy search did not return BWX Technologies (not needed after bwxt.com answered).
- Refused or blocked: baesystems.com/sitemap.xml answered 403 (not retried); several rheinmetall.com sub-sitemaps answered 403
  (site_4, 5, 17, 20, 23, 26), other rheinmetall.com pages answered 200.
- No raw downloads saved: scripts print short extracts only; dl/ holds only t.py's robots cache. Scripts are in scripts/.

## Important: targets.tsv is older than the merges
targets.tsv still lists offices that waves 30-34 already removed (for example Colt CZ Vlašim, Däniken, Balatonfűzfő and
Pardubice; SpaceX McGregor; Blue Origin Van Horn; Firefly Briggs; HII Newport News street pin). I first wrote a Colt CZ
removal of Vlašim and Däniken, then found both in prior-output-wave30/31 and deleted the line. Check each candidate against
the prior-output files before writing.

More sources read after the draft above (all through t.py, robots checked):
- rheinmetall.com Rheinmetall Denel Munition subsidiary page and RDM careers page; 16 more Rheinmetall subsidiary pages (no Wedel).
- martin-baker.com/our-locations (Denham HQ; pyrotechnic cartridges made and tested at Chalgrove).
- karman-sd.com/job-openings; kaman.com sitemap (983 URLs); leonardo.com sitemap.
- Wikipedia (3 s apart, no 429s; 6 requests in all this wave): Norwegian Kjeller; English Ulverston, Weymouth, Dorset,
  John Cockerill (company), Astra Space; French Distroff; Italian Anagni. Astra Space says only "with facilities in
  Atwater, California".

## Output
- review_aero.jsonl: 3 records, all remove_offices; check.py: 0 issues.
  - Nammo: Løkken Verk (Nammo NAD, ammunition disposal by detonation in old mine shafts, about 20 staff, in a village).
  - Rheinmetall: Somerset West (Rheinmetall Denel Munition head office at Reeb Road 1, Firgrove, the former Somchem
    propellant site, where RDM's Propellants, Explosives and Pyrotechnics team works).
  - Scout AI: Paso Robles (the firm's Ashby board, scout-ai: a Drone Pilot posting says 'our test site in Paso Robles, CA';
    all 7 Paso Robles postings are field-test roles).
- rejected.tsv: 21 rows.

## For a human
- Rheinmetall Somerset West removed. It is RDM's head office as well as the propellant and explosives site, and Somerset
  West is a sizeable Cape Town suburb, so a human may prefer to keep a city row and drop only the address (the row is
  already city precision). Removal follows Unterlüß, Aschau, Trittau, Castelion Midland and Mach Victorville.
- BWXT Lynchburg HQ (1720 Mount Athos Rd.) left. bwxt.com calls it "Corporate Headquarters: BWXT Innovation Campus". The
  Category I naval-reactor plant is a different address, 1570 Mount Athos Rd. ("Lynchburg Facility"), and NOG HQ and the
  Lynchburg Technology Center are at 2016 Mount Athos Rd. A BWXT release says the Innovation Campus is "located near the
  company's existing Mount Athos Road facility". The pin is therefore near, but not on, a highly secure nuclear plant.
  Move it to the city centre if nearness counts.
- BWXT data errors seen on the locations page (not part of this task, nothing written): our Barberton row's address is
  "24703 Euclid Ave., Barberton, OH 44203", but the page gives Barberton as 91 Stirling Ave and 24703 Euclid Ave as the
  Euclid facility (Cleveland, OH 44117). Our Mount Vernon row says 250 Renovare Blvd., while the page lists Mount Vernon
  Facility at 1400 Old Highway 69-S. BWXT NOG Barberton, Euclid and Mount Vernon make naval nuclear components; the rows are
  city precision. As with Zeno Sunol, private nuclear plants are not a category the policy names.
- Colt CZ: the group's "Where we operate" page now confirms the wave-30/31 removals that were partly inferred: Däniken is
  swissAA/saltech, "a production facility ... specializing in small caliber ammunition production"; Balatonfűzfő is
  "haltech, a swissAA subsidiary" (no product stated); Pardubice is Synthesia Nitrocellulose (energetic nitrocellulose);
  Vlašim is Sellier & Bellot (small-calibre ammunition, ~1,600 staff). Löddeköpinge is Spuhr (optical mounts): left.
- Martin-Baker: our-locations page says Chalgrove "manufactures and tests the pyrotechnic cartridges", which supports the
  wave-33 Chalgrove removal. Denham HQ left.
- Mach San Luis Obispo left: all 11 postings are turbojet propulsion engineering and test roles (an engine R&D site, not
  energetics).
- Scout AI Paso Robles removed as a test site. Paso Robles is a city of ~31k, but the board shows only test-operations
  roles there. The postings do not say whose range it is.

## Not reached / left
- Destinus Born and Katwijk aan Zee (destinus.jobs.personio.de is barred by robots.txt); Karman Cedar City, Mukilteo, Ogden, Gulfport; Kongsberg Kjeller;
  Astra Atwater; John Cockerill Defense Aubange, Distroff, Guénange; BAE Ulverston and Weymouth (baesystems.com 403);
  Rheinmetall Wedel; Kaman Fountain; Leonardo Anagni. No source found that names what any of these sites does.
- Schiebel Shoalhaven: city row whose pin (known_pins) is not at HMAS Albatross; left as before.
- I scanned the town lists of all 282 target firms (launch, propulsion, defense prime and defense tech) and the street-pinned
  rows for site words. Apart from the items above, nothing new stood out. Many rows in targets.tsv were already handled by
  earlier waves (see the warning above).
