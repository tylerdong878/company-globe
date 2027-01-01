# sensitive_audit4 (wave 34) notes

Sources (all fetched through tools/t.py with robots.txt checked first; no Wikipedia 429s; one Wikipedia request).
Reliable for what each quote states:
- nammo.com location pages (found through location-sitemap.xml): /locations/perry, storkow, karlsborg, palencia, schwerte.
  Each page says what the site makes. This closes the wave-33 dead end ("nammo.com lists towns only").
- overland.ai/facilities (lists five sites; Moab is only the location of a video clip).
- avio.com/who-we-are (site list with what each site does).
- castelion.com About Us and home page (footer lists the offices, plus the job list).
- machindustries.com press release on the Exquadrum acquisition (5/19/26) and /company.
- saronic.com/portalpha (Franklin shipyard; Port Alpha in Brownsville).
- kaman.com Kaman Fuzing pages (bomb-fuzing page and patents-page footer with the Middletown address). The bomb-fuzing
  page's footer reads "(c) 2026 Precision Fuzing & Sensors ... www.precisionfuzing.com". The fuzing business may have been
  renamed or sold, but kaman.com still lists "Kaman Fuzing - Middletown".
- xbowsystems.com Contact Us (every site, with its role), We Build and Newsroom.
- karman-sd.com/company/locations and the Q3 2026 earnings presentation (s205.q4cdn.com, the firm's IR host). Both list towns only.
- Anduril Greenhouse board (andurilindustries, 2,642 postings); zenopower.com/about; destinus.com home, contact and Ruta B1 post;
  scoutco.ai home and sitemap; kongsberg.com sitemap; English Wikipedia Kjeller.
- Raw files: one PDF was saved to dl/pdf, parsed with pdftotext and deleted. dl/ holds only t.py's robots cache.
  Scripts are in scripts/.

Output: review_aero.jsonl has 6 records and passes check.py with 0 issues.
- remove_offices: Nammo (Perry, Storkow, Karlsborg), Overland AI (Moab), Castelion (Midland), Mach Industries (Victorville).
- set_coords: Kaman (Middletown, CT: the fuze plant's street pin moves to the city centre from known_pins and the address is
  dropped); X-Bow Systems (Luling: the address of the rocket-motor test and manufacturing site is dropped, and the row stays
  at Luling's pin from known_pins).

rejected.tsv: 14 rows.

## For a human
- Nammo Perry removed. It makes 40mm ammunition, pyrotechnics, demolition charges and grenade fuzes. Perry, FL is a small
  county seat.
- Nammo Storkow removed. It is a demilitarisation site and is now "mainly ... a storage and support facility" for ammunition.
- Nammo Karlsborg removed. It is a small-calibre ammunition plant with about 250 staff. Karlsborg is also a fortress and
  garrison town.
- Overland AI Moab removed. The firm's facilities page names five sites and Moab is not one of them; it shows up only as
  the place a video clip was filmed. A human may prefer to treat this as a data error rather than a sensitive-site removal.
  Overland's real test site is the "Proving Grounds" in Central Washington (200 sq mi). We have no row for it.
- Castelion Midland removed. It is a "production and test facility" for solid rocket motors and weapons. Midland is a
  city of about 130k. This follows the precedent of removing Castelion Rio Rancho.
- Mach Industries Victorville removed. It is the Exquadrum, now Mach Energetics, plant for solid rocket motors, munitions
  and warheads, with the FORGE energetics test site nearby. Victorville is a city of about 135k. This follows the
  Castelion Rio Rancho and Firehawk Lawton precedents.
- Kaman Middletown: I treated a bomb-fuze and safe-and-arm plant as a munitions plant. Middletown has other reasons to be
  on the map, so I moved the pin rather than removing the row. Reverse this if fuze plants should not count.
- X-Bow Luling: I dropped the plant address and kept the row, because X-Bow also lists a separate "Pecan Office" in
  Luling. Removing the row instead would match the small-town rule. The other option is to put the Pecan Office address
  (110 N Pecan Ave) on the row.
- Anduril Ashville (Arsenal-1): left. The site is a large weapons-system factory with Roadrunner production roles, but I
  found no energetics roles. Ashville is a village. Decide whether weapons-system factories count.
- Saronic Franklin and Brownsville: left as city rows. Both are private shipyards building U.S. Navy vessels, and HII
  Newport News and Irving Halifax were treated the same way. Franklin, LA is a small town whose row exists because of the
  shipyard. Remove it if private naval shipbuilders count as "naval yards".
- Zeno Power Sunol: left. The row is the Vallecitos Nuclear Center hot cells used to make nuclear batteries. A private
  nuclear site is not a category the policy names.

## Not reached / left
- Scout AI Paso Robles: no source names the site.
- Kongsberg Kjeller: no source says what Kongsberg does there. Kjeller hosts FFI, Kjeller Airport and the Norwegian
  Defence Logistics Organisation.
- Karman Cedar City and Mukilteo: no source names either site's product. Both are city rows in towns of 20k or more.
- Destinus Born and Katwijk aan Zee; Mach San Luis Obispo.
- Still open from earlier waves: BWXT Lynchburg HQ (1720 Mt. Athos Road, probably the Nuclear Operations Group plant);
  Rheinmetall Biddeford; Schiebel Shoalhaven; Astra Atwater; Colt CZ Löddeköpinge.
- Not checked this wave: the long tail of city-precision rows. I scanned the firm-town lists of about 100 defense and
  launch firms; nothing new stood out beyond the items above.
