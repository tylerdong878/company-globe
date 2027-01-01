# offices_big2 (wave 13, final pass) notes

## Records
- review_semi.jsonl: onsemi (15 sites: 3 manufacturing facilities + 12 design centers, from onsemi "Worldwide Locations" page, no street addresses on that page) and Synopsys (16 offices with street addresses from "Office Locations" page).
- review_semi.jsonl also: UTAC (Kyoto and Seoul offices with addresses from utacgroup.com/global-presence-excellence/).
- review_aero.jsonl: Howmet Aerospace, 21 manufacturing operations (with street addresses) chosen from its segment location pages (engine-products, engineered-structures, fastening-systems, forged-wheels; about 70 entries), linked from howmet.com/locations/. Not added (cap 25 with the 4 held): Erwitte, Glossop, Sheffield (Ickles), Fontana, Rancho Cucamonga, Branford, Winsted, Rochester NY, Del Rio, Tamworth, Big Lake, New Brighton, Washington MO, Canton OH, Houston, Cergy, Saint-Cosme, Us, Hildesheim, Kelkheim, Nemesvámos, Ennis, Tokyo, San Miguel de Allende, Leicester, Telford, Redditch, Tucson, Brea, Carson, City of Industry, Simi Valley, Kingston NY, Waco, Monterrey, Barberton, Denton.
- Counts: semi 3 records / 33 offices (onsemi 15, Synopsys 16, UTAC 2); aero 1 record / 21 offices (Howmet). Both checkers: 0 issues.
- All pins are city centres from each city's English Wikipedia page (read 2026-12-17/18), precision "city". No street address was run through an official geocoder (time); US addresses for Synopsys could be Census-geocoded later.

## Sources and reliability
- onsemi.com/company/about-onsemi/locations (high; the page labels each site Manufacturing Facility / Design Center / Sales Office; sales and support offices were left out). Only the North America and first part of the Europe list were read; the Asia list (and Piešťany's label) was not reached.
- synopsys.com/company/contact-synopsys/office-locations.html (high; addresses copied as listed). Only Americas and Europe were used; Asia Pacific and Japan sections not used. Reading is "Ansys UK Ltd (Part of Synopsys)".
- howmet.com segment location pages (high; each entry names an "Operations" site with a street address).

## Blocked / dead ends
- NXP worldwide-locations:LOCATIONS URL 404; skhynix.com/eng/about/globalNetwork.jsp 404 (JS site). Leonardo /en/contacts lists only the registered head office (Rome, held).
- www.st.com (robots no answer, per earlier agent) not tried.

## Decisions for a human
- onsemi Munich and Synopsys Munich are separate firms' sites in the same city (fine). Synopsys Ottawa: page lists two Ottawa addresses (84 Hines Road and 450 March Road) plus Nepean; one Ottawa site recorded with the Hines Road address.
- Synopsys Dublin address is in Blanchardstown (Dublin 15); pinned at Dublin city centre.
- Raleigh (onsemi) pin is 35.854, -78.762, as the first geo tag on the Raleigh English Wikipedia page read; that is about 12 km NW of downtown: check.
- Howmet Melbourne site is in Clayton (Victoria), Casablanca site in Nouaceur (Midparc free zone), Toulouse site in Roques-sur-Garonne; each pinned at the named city's centre.
- UTAC Seoul entry has no entity name on the page, only the Gangnam-gu address.

## Not reached
- SK hynix, NXP, L3Harris, Honeywell Aerospace, Textron, Babcock, ST Engineering, Embraer, Teledyne, Rolls-Royce, Leonardo and the Chinese state groups.
- Synopsys Asia Pacific/Japan offices and onsemi Asia sites (both on the pages already read).
- Leads: Skyworks www.skyworksinc.com/About/Locations, ASMPT /en/company/contacts/ (both fetched, need a better parser); Naval Group sites other than Brest/Toulon (Nantes-Indret, Ruelle, Cherbourg held) could be checked by a human.
