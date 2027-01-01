# sensitive_audit2 (wave 31) notes

Sources (all via tools/t.py, robots checked; Wikipedia at >= 3.2 s spacing, no 429s): English Wikipedia (Halifax Shipyard,
Balatonfűzfő, Šternberk, Ibrahimpatnam (Ranga Reddy district), Løkken Verk, Bharat Dynamics Limited, X-Bow Systems,
Biddeford (Maine), Socorro (New Mexico), Colt CZ Group); French Wikipedia (Saint-Médard-en-Jalles, Vernon (Eure));
German Wikipedia (Aschau am Inn, Trittau); Norwegian Wikipedia Sætre (stub, nothing useful). Firm sites: firehawkdefense.com,
castelion.com, chemring.com (business-unit pages, each with its address), shipsforcanada.ca, kratosdefense.com locations page,
bwxt.com (home, contact, careers locations, nuclear operations), coltczgroup.com (home only; content is images). All reliable
for what each quote states. No raw pages were saved (only t.py's robots cache in dl/robots).

Output: review_aero.jsonl, 8 records (1 set_coords, 7 remove_offices covering 14 cities); rejected.tsv, 11 rows;
check.py: 0 issues. Halifax city-centre coordinates from ../known_pins.tsv (Halifax, Nova Scotia).

## Project decision applied (private warship yards)
- Irving Shipbuilding Halifax HQ: street pin (3099 Barrington Street = Halifax Shipyard) moved to the Halifax city centre.
- GD Groton and Bath, BAE Barrow-in-Furness, Austal Mobile/Henderson, Fincantieri US and Italian yards, Naval Group Lorient/
  Cherbourg, TKMS Kiel, HII Pascagoula: already city precision, nothing to move. HII Newport News was done in wave 30.
  No other street-pinned shipyard rows found in targets.tsv (grep of address rows for yard towns and yard words).

## For a human
- ArianeGroup Vernon removed as a liquid rocket-engine plant with firing test benches (French Wikipedia); prior agent had
  left it as R&D. Reverse if Vernon should count as an engine design centre.
- Castelion Rio Rancho removed: a hypersonic-weapon manufacturing campus (production from early 2027) with energetics roles;
  Rio Rancho is a large city, so a human may prefer to keep a city pin.
- Firehawk Lawton removed: 320-acre propellant/energetics site (Great Plains Arsenal); Lawton is a city of ~90k.
- Bharat Dynamics Ibrahimpatnam removed: Wikipedia calls it a planned unit of a missile maker.
- Chemring Lara removed on "Head office and manufacturing" plus Major Hazard Facility information; the page did not state
  the product in the text I extracted. Chemring Chester Township (pyrophoric decoys) and Toone (IR flares) are
  countermeasure plants, treated like the Salisbury countermeasures site removed in wave 30.
- Colt CZ Balatonfűzfő and Däniken removed by inference: Wikipedia says swissAA's ammunition plants are in Switzerland and
  Hungary without naming towns, and these are the group's only Swiss and Hungarian rows. Pardubice removed as the
  Synthesia Nitrocellulose plant (Pardubice is a city of ~90k).

## Not reached / left
- BWXT Lynchburg HQ (1720 Mt. Athos Road): no page names the site; still likely the Nuclear Operations Group plant.
- X-Bow Luling and Socorro: no source names either town's site.
- Rheinmetall Biddeford, Nammo Løkken Verk, Kratos Birmingham/Tehachapi (ordinary listed locations), CSG Šternberk
  (vehicle and artillery plant, left as a factory), Colt CZ Löddeköpinge (unidentified).
- Possible further checks: KNDS Bourges (7 route de Guerry; Nexter Munitions is nearby at La Chapelle-Saint-Ursin),
  PGZ Tarnów, Hanwha and other PGZ plants, and ~1,200 city-precision rows not scanned beyond place-name greps.
