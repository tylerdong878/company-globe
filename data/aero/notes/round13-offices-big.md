# Wave 13, offices_big_semi_aero (2026-12-17 UTC)

Stopped on the coordinator's wrap-up message (usage cap) at about 14:10 UTC. No web searches. Every request went through
`tools/t.py` (robots.txt first, 1.1 s per host). Scripts in `work/`; derived page texts (`work/txt/`) deleted.
**At wrap-up no new fetches were allowed, so offices whose city pin was not already in a prior wave's Wikipedia
coordinate cache were dropped** (list under "Missing pins" below); no US Census geocoding was done, so all pins are
`precision: "city"` with the firm's street address in `address` where the page gave one.

## Sources and reliability
- TSMC "TSMC Fabs" and "Business Contacts" pages (high): fabs and regional offices with street addresses.
- ASML "Locations" page (high): 60+ offices with addresses; 23 chosen (US R&D/manufacturing sites, regional HQs, factories).
- KIOXIA en-jp "Locations" page (high); X-FAB contact page (high).
- English Wikipedia "List of semiconductor fabrication plants", open-plants table only (medium): Infineon Austin Fab 25.
  Earlier parse matched "(formerly X)" owners and substrings; fixed to current owner only. onsemi hits were false (Lite-On, Micron).
- Workday location facets (high for existence of postings; city = facet label): Moog, Woodward, CAE, Sierra Nevada Corporation;
  boards linked from each firm's careers page. Cities with 2+ postings only.

## Decisions for a human
1. Workday facets do not mark remote vs on-site; counts are postings, not staff. Moog "Buffalo, NY" (222) left out as likely the held Elma HQ.
2. Left out as military bases or base-support: SNC Hurlburt Field, Eglin AFB, Whiteman AFB, Ft. Campbell, Shalimar FL, Clovis NM,
   Lexington Park MD; CAE Altus OK (Altus AFB) and Charleston SC. SNC Southern Pines NC (near Fort Liberty) was kept as a town pin: drop if too close.
3. CAE "Gatwick, United Kingdom" left out (no town named). Woodward Rockford (Rock Cut Campus) added beside the held Loves Park.
4. TSMC Taoyuan = Advanced Backend Fab 3 in Longtan District; ASML Taoyuan = Linkou Factory in Guishan District (both pinned at Taoyuan city centre).

## Blocked
- robots bars us: careers.lamresearch.com, diodes.com, jobs.vishay.com, jobs.infineon.com, some careers.l3harris.com paths, icims (EchoStar).
- robots no answer: www.st.com. 403: lamresearch.com, umc.com, toshiba.semicon-storage.com, hitachi-hightech.com, gknaerospace.com.

## Not reached
- Chinese state groups (AVIC, CETC, CSSC, CASIC), Leonardo, L3Harris, Honeywell Aerospace, Textron, Babcock, Embraer, Howmet,
  Teledyne, General Atomics (BrassRing board), BWXT, EchoStar, SK hynix, NXP, Synopsys country pages, UMC Mie (Kuwana),
  ASMPT contacts page (fetched, not reviewed), Leonardo contacts page (fetched, not reviewed), and all lower-ranked targets.
- Re-run `work/build.py` with fetching re-enabled (remove the wrap-up `MISS` early return in `pin()` and the `if False:` Census
  guard) to add the dropped offices with pins and Census street matches.

## Build output (records written, missing pins)
WROTE semi TSMC 1 ['Zhunan']
WROTE semi ASML 3 ['San Diego', 'Dresden', 'New Taipei']
NOTHING Kioxia
NOTHING X-FAB
NOTHING Infineon Technologies
NOTHING Moog
NOTHING Woodward
WROTE aero CAE 1 ['Dallas']
NOTHING Sierra Nevada Corporation
MISSING PINS (not fetched): ['Abu Dhabi', 'Aken (Elbe)', 'Albany, New York', 'Amsterdam', 'Arlington County, Virginia', 'Arlington, Texas', 'Arvada, Colorado', 'Austin, Texas', 'Avezzano', 'Baguio', 'Bangalore', 'Beavercreek, Ohio', 'Beijing', 'Bergamo', 'Binghamton, New York', 'Burgess Hill', 'Böblingen', 'Camas, Washington', 'Carrigaline', 'Centennial, Colorado', 'Chandler, Arizona', 'Chatsworth, Los Angeles', 'Cleveland', 'Crolles', 'Deerfield Beach, Florida', 'Delft', 'Denver', 'Dublin', 'Folsom, California', 'Glatten', 'Greenville, Texas', 'Hagerstown, Maryland', 'Halifax, Nova Scotia', 'Hillsboro, Oregon', 'Hiratsuka', 'Homebush, New South Wales', 'Hsinchu', 'Hwaseong', 'Kaohsiung', 'Kawasaki, Kanagawa', 'Kikuyō, Kumamoto', 'Kiryat Gat', 'Kuching', 'Leuven', 'Lone Tree, Colorado', 'Lubbock, Texas', 'Murphy, North Carolina', 'Nanjing', 'Niagara Falls, New York', 'Niepołomice', 'Niles, Illinois', 'Orlando, Florida', 'Orrville, Ohio', 'Ottawa', 'Peterborough, Ontario', 'Phoenix, Arizona', 'Plano, Texas', 'Rockford, Illinois', 'San Jose, California', 'Santa Barbara, California', 'Santa Clarita, California', 'Seoul', 'Shanghai', 'Shenzhen', 'Singapore', 'Sofia', 'Southern Pines, North Carolina', 'Spartanburg, South Carolina', 'Stuttgart', 'Tainan', 'Tampa, Florida', 'Taoyuan, Taiwan', 'Tewkesbury', 'Tokyo', 'Vandalia, Ohio', 'Varese', 'Vienna', 'Wichita, Kansas', 'Wilton, Connecticut', 'Wolverhampton', 'Yokohama']
## Checker
