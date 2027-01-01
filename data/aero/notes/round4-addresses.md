# Aero round 4, addresses: street-address pins for city-level offices (2026-12-08)

Output: `review.jsonl`, 66 update records with 69 `set_coords` at `precision: "address"`. `python ../check.py review.jsonl aero`
reports 0 issues. No web searches; about 40 tool calls.

## Counts

| | Pins | HQ | Other |
|---|---|---|---|
| US | 28 | 25 | 3 (Babcock Arlington, Tekever Fayetteville, Digantara Colorado Springs) |
| GB | 11 | 10 | 1 (EOS London) |
| FR | 10 | 9 | 1 (EOS Mougins) |
| CA | 8 | 4 | 4 (BWXT Cambridge, Fleet Space Ottawa, Dominion Dynamics Montreal and Toronto) |
| ES | 5 | 4 | 1 (Open Cosmos Barcelona) |
| CH | 3 | 3 | 0 |
| BE | 2 | 1 | 1 (Saab Brussels) |
| HK | 2 | 1 | 1 (Kaman) |
| **All** | **69** | **57** | **12** |

The 12 non-HQ pins: Saab Brussels, Open Cosmos Barcelona, EOS Mougins, EOS London, Kaman Hong Kong, BWXT Cambridge ON,
Fleet Space Ottawa, Dominion Dynamics Montreal and Toronto, Babcock Arlington, Tekever Fayetteville, Digantara Colorado Springs.
Of the 189 target rows, 120 were left as they are (reasons below). JP: 0 of 16 (GSI blocked).

## Method

- `tools/t.py` (the brief's fetcher, unchanged) for every request: robots.txt read and obeyed for ClaudeBot, anthropic-ai,
  Claude-Web and `*`, 1.1 s per host, User-Agent `company-globe-research/0.1`.
- `tools/crawl.py`: each target firm's own site, up to 13 pages (home, then linked contact, location, legal, mentions
  légales, aviso legal, imprint, privacy and terms pages, then guessed paths). Round-6 parsers (`parsers.py`, `textutil.py`)
  pulled address candidates per country plus JSON-LD `address` blocks. `tools/dump.py` re-read the 200 pages of firms with
  no candidate and printed postcode-bearing lines, which I read by hand. Only short extracts were kept (`work/cands.jsonl`,
  `work/snips.jsonl`); no page was saved.
- `tools/ch.py`: Companies House web search for GB HQs without a postcode.
- `tools/geocode.py` + `tools/geo.py`: official geocoders only. Census (Current, then ACS2026, then Census2020),
  postcodes.io, IGN Géoplateforme, CartoCiudad, geo.admin.ch, NRCan, HK ALS, Brussels UrbIS. Acceptance: Census street,
  number and suffix equal to the query; full UK unit postcode; IGN `housenumber` hit with the same number on the same street;
  CartoCiudad `portal` with the same number; NRCan `INTERPOLATED_POSITION` starting with the number; ALS building name and
  number; UrbIS same street and number; all within 30 km of the old pin. `tools/build.py` writes `review.jsonl` from a
  hand-checked decision list. No Photon, Nominatim, OneMap, PDOK, DAWA or api-adresse.
- Each `reason` names the address source, geocoder, query, matched label, benchmark (US), distance moved and date.

## Decisions for a human

1. **Companies House registered offices used for HQ pins (8):** BAE Systems (6 Carlton Gardens SW1Y 5AD), Rolls-Royce
   (Kings Place, 90 York Way N1 9FX, matching our "Kings Place" text), Melrose (Colmore Building B4 6AT), QinetiQ (Cody
   Technology Park GU14 0LX), Chemring (Roke Manor SO51 0ZN), Martin-Baker (Higher Denham UB9 5AJ), Space Forge (Unit 10
   Eastgate Business Park CF3 2EY), Vertical Aerospace Group Ltd (Unit 1 Camwal Court BS2 0UW). None is a known agent address.
2. **Accepted by hand:** PDW (Census "400 DIAMOND DR NW" for "400 Diamond Drive", ZIP 35806); Dominion Dynamics Ottawa (site
   says 103A Schneider Rd, Kanata; NRCan matched 103 Schneider Road, City of Ottawa); Indra (page says Avenida de Bruselas
   33-35; CartoCiudad matched portal 35); Pilatus (imprint postcode 6371; geo.admin.ch gives the building at 6370 Stans).
3. **Not pinned, possibly fine:** Axiom Space, 600 Gemini St, Houston TX 77058 (privacy policy). Census matched it exactly,
   but it lies 33 km from our Houston pin, over the 30 km rule. BETA Technologies lists four South Burlington sites (1150
   Airport Drive "Research & Development Facility", 154 DaVinci Drive "Charging System Manufacturing", 430 DaVinci Drive,
   120 Kimball Ave "Business Services & BETA Health"); none is labelled HQ. Terran Orbital's labelled HQ, 15330 Barranca Pkwy,
   Irvine, has no Census match; 50 Technology Dr matched but isn't the HQ.
4. **Uforce:** its terms page names UFORCE GLOBAL Ltd's registered address as 5 New Street Square, London EC4A 3TW (also at
   Companies House for three Uforce companies). The building looks like a law firm's office, so it wasn't pinned.
5. **CAE Oxford:** the only Oxfordshire address on CAE's page is the Medium Support Helicopter Aircrew Training Facility,
   Wallingford OX10 6AA, which sits at a military air station. Not pinned (sensitive-facility rule). Our "London Oxford
   Airport" text has no postcode.

## HQ conflicts noticed (nothing moved)

- **Eutelsat** (ours: Paris): the site's JSON-LD gives 32 boulevard Gallieni, 92130; IGN puts it in Issy-les-Moulineaux.
- **Exotrail** (Palaiseau): the legal notice says the site is published by Exotrail, 3 Rue Galvani, 91300 Massy.
- **Hispasat** (Madrid): the aviso legal gives Avenida de Bruselas 35, 28108 Alcobendas.
- **ArianeGroup** (Issy-les-Moulineaux): the mentions légales give 61 Route de Verneuil, 78130 Les Mureaux; the sites page
  lists Les Mureaux (66 Route de Verneuil) and Toulouse. No Issy address found.
- **Arianespace** (Évry-Courcouronnes): the legals page lists 61 Route de Verneuil, Les Mureaux and 53 rue de Châteaudun,
  75009 Paris (role not checked; may be publisher or host details). No Évry address found.
- **Wing** (Mountain View): the global terms give Wing Aviation LLC, 3400 Hillview Avenue, Palo Alto, CA 94304.
- **Amazon Leo** (Redmond): the privacy notice's mailing address is 410 Terry Avenue North, Seattle (Amazon's), also given for
  Amazon Kuiper Commercial Services LLC in the terms.
- **CHAOS Industries** (Los Angeles): privacy policy 12831 Weber Way, Hawthorne, CA 90250.
- **Northwood Space** (Torrance): privacy policy Northwood Space Corp., 130 Arena St, El Segundo, CA 90245.
- **Havoc AI** (Providence): privacy policy 56 Broad St STE 14130, Boston, MA 02109; the five-digit suite looks like a mailbox.
- **Kraken Technology** (Fareham; no website in our data): Companies House KRAKEN TECHNOLOGY GROUP LIMITED (13099283) is
  registered at Zeeta House, 200 Upper Richmond Road, Putney, London SW15 2SH. Not checked that it is our firm.
- **Cambridge Aerospace** (Cambridge): CAMBRIDGE AEROSPACE LIMITED (15935962) is registered c/o Founders Law, 1 Temple
  Avenue, London EC4Y 0HA; not used.
- **Beyond Gravity:** pinned Zurich from the locations page; the imprint also lists Bahnhofplatz 10b, 3011 Bern.
- Agon: Companies House has only same-name companies (Ballymena, Surbiton and others), none ours.

## Not pinned: geocoder found no acceptable match (address text already held or found)

- Census, no match in any benchmark: Boeing (929 Long Bridge Dr), L3Harris (1025 W NASA Blvd), Firefly (2203 Scottsdale Dr),
  Stratolaunch (555 Riccomini Ave), Astra (1900 Skyhawk St), SpinLaunch (3816 Stineman Ct), Forterra (22521 Gateway Center
  Dr), HII Pascagoula (1000 Jerry St. Pé Hwy) and McLean (8350 Broad St), Nammo Perry (10625 Puckett Rd), Kaman Colorado
  Springs (1350 Bellprat View) and Bennington (25 Performance Dr), EOS Huntsville (2865 Wall Triana Hwy SW), DroneShield
  (7140-B Farm Station Rd), Unseenlabs (120 Mosaic Blvd), AST SpaceMobile (2901 Enterprise Lane), Virgin Galactic (1700
  Flight Way), Fortem (1855 W 500 N, Lindon), Terran Orbital HQ.
- Census wrong street: Stoke Space (59th Ave S for 59th Pl S), Cirrus (4515 Taylor Circle, from the privacy page; Census
  gave Taylor St), Fleet Space Houston (Sam Houston Pkwy without N/E, 21 km off), Hexcel ("Two Stamford Plaza" has no number;
  Census gave 2 Stamford Ave).
- postcodes.io 404: Rheinmetall Telford (TF1 6QW), Babcock Warrington (WA3 6YD).
- NRCan: CAE Montreal (8585 Côte-de-Liesse, no match in three forms), Magellan (3160 Derry Rd E, street only).
- IGN street-level only: Daher Orly (7 avenue de l'Union), The Exploration Company Mérignac (14 rue Marcel Issartier).
- No allowed geocoder: John Cockerill Defense (Ans) and FN Herstal (Herstal) are in Wallonia; UrbIS covers Brussels only.
- No street number: ITP Aero (Parque Tecnológico Edificio 300, 48170 Zamudio, privacy policy).

## Japan: GSI blocked

msearch.gsi.go.jp's robots.txt answered **504** twice (once in the first test, again after clearing the cache), so under the
rules GSI was not used and all 16 JP rows stay at city level. Addresses seen on the firms' own pages, for a later round:
SkyDrive 愛知県豊田市挙母町2-1-1 (company page, matches our text); Interstellar 北海道広尾郡大樹町字芽武690番地4 (about page);
B-SAT 東京都府中市若松町1-3-5 (company profile); ACSL 東京都江戸川区臨海町3-6-4 (company page); SKY Perfect JSAT
東京都港区赤坂1-8-1 (company profile); IHI Aerospace 群馬県富岡市藤木900番地 (ours). Also seen, role not checked: Astroscale
東京都墨田区錦糸4-17-1 (terms page) and ispace 東京都中央区日本橋本町1-9-3 (company page).

## Blocked or skipped

- robots.txt disallows us: rocketlabcorp.com, triumphgroup.com, hexcel.com, ramon.space, active.boeing.com.
- robots.txt with no usable answer, so stayed away: blueorigin.com (429), divergent3d.com (no answer), msearch.gsi.go.jp (504).
- Pages refused (not retried): sierraspace.com (202), iridium.com and hondajet.com (403), thalesgroup.com/contact-us (403),
  herouxdevtek.com/terms (403), intuitivemachines.com (302s), investors.virgingalactic.com (no answer).
- No website in our data, so not crawled: Escribano, Cambridge Aerospace, Heaviside Industries, Singularity, H55, Kraken Technology.
- Pages crawled but no street address in the HTML (script-rendered or not shown): SpaceX, Anduril, Shield AI, Saronic,
  Thales, Dassault Aviation, Honeywell Aerospace (its JSON-LD holds the placeholder "[INSERT: Honeywell Aerospace street
  address], Phoenix"), Bombardier, MDA Space, Kepler, Héroux-Devtek, Saildrone, Vantor, Globalstar, Apex, Relativity, Mach,
  Castelion, Onebrief, Vannevar, Vatn, Gallatin, Neros, Reliable Robotics, Inversion, Zeno Power, Albedo, Firehawk, Lanteris,
  Overland AI, Smack, Aura Aero, Blue Water Autonomy, BRINC, Firestorm, HawkEye 360, PLD Space, Portal, Venus, Boom, Epirus
  (privacy page gives only P.O. Box 3927, Redondo Beach) and others.
- www.sec.gov, efts.sec.gov and data.sec.gov were not touched, nor any barred or blocking host.

## Sources and reliability

| Source | Reliability |
|---|---|
| Firm contact, legal-notice, imprint, privacy and terms pages | High for the address; privacy/terms addresses can be registered or notice addresses |
| Companies House registered offices | Medium; used only for listed or well-known UK firms whose office matches what we hold or is plainly the firm's site |
| Address text already in our record (6 pins) | As good as the earlier round's source; cited by the record's firm-site source |
| Census, NRCan | Interpolated along the street, not rooftop |
| postcodes.io | Unit-postcode centroid |
| IGN, CartoCiudad, geo.admin.ch, UrbIS, ALS | Address-point or building level |

## Files

- `review.jsonl`: the output.
- `tools/`: `t.py` (copied from the brief), `geo.py`, `crawl.py`, `dump.py`, `ch.py`, `geocode.py`, `build.py`, plus the
  round-6 `parsers.py` and `textutil.py`. Run with `python -I`.
- `work/`: `cands.jsonl` and `snips.jsonl` (short extracts), `ch.jsonl`, `manual*.json`, `geo.json`, `geocache.json`,
  `crawl.log` and the `*.out` logs.
- `dl/` (robots cache) was deleted.
