# sensitive_audit6 (wave 37) notes

Sources (all fetched through tools/t.py with robots.txt checked first; Wikipedia requests 3.2 s apart, no 429s; no raw
downloads saved, scripts print short extracts only; scripts in scripts/):
- karman-sd.com: /company/locations (town list only) and 15 news releases (ISP Cedar City, Seemann Gulfport, Systima
  Mukilteo, MTI Albany, Five Axis Arlington, Utah factory). Reliable: the firm's own releases.
- defense.johncockerill.com/en/our-production-facilities and /en/contact: name Aubange, Distroff, Guénange and what each does.
- French SIRENE register (recherche-entreprises.api.gouv.fr): John Cockerill Defense France establishments with NAF codes.
- Norwegian Brønnøysund register (data.brreg.no): KDA's Kjeller branch (NACE code is the company-wide one, not informative).
- Wikipedia: Italian Leonardo Helicopters (Anagni = rotor blades and composites); English Karman Space & Defense, Castle
  Airport, Atwater California, BAE Systems Submarines; German Wedel; French Aubange.
- GLEIF fulltext answered status 0 (no answer) for all four queries; not retried. destinus.com has no sitemap (404) and
  no WP API. kaman.com careers links an ADP board (not read: wrap-up came first). KBO robots.txt is a soft 404.

## Outcome
- review_aero.jsonl: 1 record. Karman Space & Defense: remove Cedar City (Industrial Solid Propulsion, a propellant and
  tactical-rocket-motor plant, per Karman's 2025-05-29 release).
- rejected.tsv: 13 rows (Karman Gulfport, Mukilteo, Ogden; Leonardo Anagni; John Cockerill Distroff/Guénange, Aubange;
  Kongsberg Kjeller; BAE Weymouth/Ulverston; Astra Atwater; Rheinmetall Wedel; Destinus Born/Katwijk; DND Burbach;
  Etienne Lacroix Muret).
- New firms this wave (IMBEL, Dynamit Nobel Defence, Etienne Lacroix, FFG, Weibel, Pearson, Tiberius, Vector, Strata,
  Summa, etc.): every defense/propulsion/launch row is an HQ or office already at a city pin; nothing to write. Rows added
  since targets.tsv for older firms (BAE US electronics sites, Carpenter alloy mills, SRC, Kencoa Eastman, Dcubed Berthoud)
  are ordinary offices or factories.

## For a human
- Karman Cedar City removed although Cedar City is a ~35k city; follows Castelion Midland and Mach Victorville.
- Karman Mukilteo left: Systima's 330,000 sq ft campus makes CAD/PAD energetic devices, separation systems and SRM
  nozzles as well as aerostructures and engineering. Like Kaman Middletown (fuze plant, pin moved to city), the row is
  already a city pin with no address. Remove it if energetic-device plants should count like Chemring Downers Grove.
- John Cockerill Defense France also has a firing-range establishment at Camp de Suippes (SIRENE); not in our data, keep out.
- JOUAV Mianyang (aircraft category, outside this task) carries the address 'Beichuan Yongchang Airport (flight base)'
  on a city-precision row; a human may want the address dropped.

## Not reached
- Kaman Fountain (ADP board https://workforcenow.adp.com/... cid=6362b6c7-... found on kaman.com careers, not read).
- Karman Ogden; Destinus Born and Katwijk aan Zee; BAE Ulverston; Rheinmetall Wedel; Astra Atwater: no source names the site.
- Nammo Palencia and Schwerte (try nammo.com/locations/palencia and /schwerte, which follow the Løkken Verk page pattern);
  Avio Airola and Rivalta di Torino (avio.com); Ursa Major Youngstown; Castelion Allen.
