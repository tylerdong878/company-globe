# sensitive_audit (wave 30) notes

Sources: English Wikipedia /wiki/ pages via tools/t.py (robots checked, 3 s spacing, no 429s): Guiana Space Centre,
Saint-Médard-en-Jalles, ROF Glascoed, Nammo, Nammo Lapua, Vihtavuori, Løkken Verk, Karlskoga, Unterlüß, Aschau am Inn,
SpaceX Rocket Development and Test Facility, John C. Stennis Space Center, Cape Canaveral (city and Space Force Station),
Blue Origin, Gilmour Space Technologies (Bowen Orbital Spaceport redirect), Firefly Aerospace, Lynchburg, BWX Technologies,
Newport News Shipbuilding, Newport News, Satory, Versailles, Vlašim, Luling. Reliable for what each quote states.
xbowsystems.com: home page only (other paths 404), no site names.

Output: review_aero.jsonl, 15 records (13 remove_offices covering 20 cities, 2 set_coords); check.py: 0 issues.
City-centre coordinates are the geo values on the city's English Wikipedia page.

## For a human
- Cape Canaveral removals (SpaceX, Blue Origin, Relativity, ULA, Stoke): treated as launch-site rows. The Space Force
  Station page lists these firms only in a navbox; Blue Origin's Cape presence also includes a rocket factory at
  Exploration Park (Merritt Island), so a human may prefer to keep a Merritt Island office for it.
- HII Newport News: assumed 4101 Washington Ave is the Newport News Shipbuilding yard address (not confirmed on a page).
- Private warship yards in towns (GD Groton and Bath, BAE Barrow, Irving Halifax street pin) left in place: decide
  whether "naval yards" covers private shipyards.
- Firefly Briggs is "engine test and manufacturing"; removed as a test site.

## Not reached
X-Bow Luling/Socorro, ArianeGroup Saint-Médard/Vernon, Chemring Sætre/Chester/Salem, Rheinmetall Aschau/Trittau/Biddeford,
Nammo Løkken Verk, BWXT Lynchburg, Kratos Birmingham/Tehachapi, and the ~1,200 city-precision rows of other firms not
scanned beyond a place-name grep (e.g. Colt CZ Balatonfűzfő, CSG Šternberk, Bharat Dynamics Ibrahimpatnam, Firehawk
Lawton, Castelion Rio Rancho, Hanwha and PGZ plants).
