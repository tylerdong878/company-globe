# hqaddr_semi (wave 11): semiconductor HQ street addresses

## Method
- `work/scan.py`: for every target outside KR/CN/TW (203 firms, biggest first), fetched the homepage through `tools/t.py`
  (robots-aware), followed up to 4 same-site links named contact/imprint/legal/locations/privacy/about, and extracted
  JSON-LD `streetAddress` and country-specific address patterns near the HQ city. `work/scan2.py`: second pass over the
  unresolved firms with fixed paths (/contact, /contact-us, /legal, /imprint, /impressum, /privacy, /locations ...).
- `work/geo.py`: geocoded with official geocoders only: US Census (Current, then ACS2026, then Census2020 benchmark),
  postcodes.io (full-postcode centroid), NRCan Geolocation (civic number must match), geo.admin.ch SearchServer
  (origins=address), IGN Géoplateforme (type must be housenumber), Japan GSI address search. Any match more than 30 km
  from the current pin would keep the city pin (none did). No Photon/Nominatim/OneMap/PDOK/DAWA/api-adresse.
- Countries without a listed official geocoder (NL, DE, IL, MY, SG, SE, AT, IT, BE, PL, FI, TH, ES not wired up):
  address recorded, current city pin kept, `precision: "city"`.

## Reliability
- Every address is copied from the firm's own site (contact, imprint, locations, privacy-policy or IR page, or the
  homepage footer/JSON-LD); the page URL is in each record's `sources`.
- Census matches were all exact house-number matches on the firm's street. Firms with no Census match (Amtech Systems,
  d-Matrix, Efficient Computer, ChipAgents) keep the city pin with the address recorded.

## Borderline calls for a human
- Kandou AI: geo.admin.ch matched "Rue des Jordils 1" for the firm's "Rue des Jordils 1B" (same building number, no
  1B entry); kept as precision address.
- Lynred: the firm writes "364 Avenue de Valence"; IGN matched "364 Route de Valence, 38113 Veurey-Voroize" (same
  number and commune); kept as precision address.
- onsemi: its JSON-LD gives postal code 82250 (sic); the Census geocoder matched 5701 N Pima Rd, Scottsdale, AZ 85250.
  The recorded address omits the faulty postcode.
- FormFactor: the contact page text runs "4000 7005 Southfront Road" (a phone fragment before the number); recorded
  7005 Southfront Road.
- Graphcore: postcodes.io had no result for BS1 6BP, so the Bristol city pin is kept with the address.

## Different HQ city on the firm's page (not moved; human to decide)
- GlobalFoundries (ours: Malta, NY): gf.com/about-gf/contact-us lists Austin, TX addresses (98 San Jacinto Blvd;
  7500 Rialto Blvd #150).
- Ceva (ours: Rockville, MD): ceva-ip.com/company-overview gives 1735 Technology Drive Suite 800, San Jose, CA 95110.
- Tensordyne (ours: San Jose): its privacy policy gives 120 Hawthorne St, San Francisco and 1000 W. Maude Ave, Sunnyvale.
- Tata Electronics (ours: Mumbai): tataelectronics.com JSON-LD gives No. 10, Jigani Industrial Area, Jigani, Bangalore 560105.
- Salience Labs (ours: Oxford): saliencelabs.ai/contact gives 100 Park Drive, Milton Park, Oxfordshire OX14 4RY
  (Milton Park is by Abingdon); no record written.
- Ceva: resolved in pass 2; ceva-ip.com/world-wide-offices names "USA- Rockville Headquarters 15245 Shady Grove Road",
  Census-matched (the company-overview page's San Jose address is a different office).

## More borderline calls (pass 2 and IR pass)
- Texas Instruments: ti.com/contact gives 12500 TI Blvd., Dallas, TX 75243; the Census geocoder (all three benchmarks)
  found no match, so the record keeps the city pin with the address.
- Marvell Technology: investor.marvell.com gives 5488 Marvell Lane, Santa Clara, CA 95054; no Census match, city pin kept.
- Intel: address from intc.com (Intel's investor site), Census-matched.
- Power Integrations: 5245 Hellyer Avenue is the first (US) entry on its sales-offices page, which lists it as the
  company address; Census-matched.
- Silanna: homepage text "Brisbane Head Office 759 MacArthur Avenue Central" was cut off after "Central"; recorded as
  shown, city pin kept.
- KLA: ir.kla.com shows 150 Royall Street, Canton, MA, which is the transfer agent's address; not used.
- AXELL, MIRISE Technologies, Gigaphoton: the firm gives the address in English; the Japanese form of the same address
  was sent to GSI, which matched the block/lot number (AXELL 外神田四丁目14番1号, MIRISE 米野木町南山500番地, Gigaphoton
  横倉新田400番地).

## Blocked / not reached
- robots.txt bars our agents on sony-semicon.com, st.com (robots unreachable), ir.macom.com, ir.pixelworks.com and
  ir.aehr.com; 403 from nexperia.com, nordicsemi.com, melexis.com and several IR hosts (Applied Materials, Broadcom,
  ADI, Lam, Sandisk, Diodes, Silicon Labs, TI). nxp.com returned 404 for homepage and contact paths.
- Not reached: every KR, CN and TW target (the task put them last), and the 96 firms in rejected.tsv
  (big ones: Qualcomm, Applied Materials, Broadcom, Analog Devices, Lam Research, Microchip, Cadence, Infineon, NXP,
  STMicroelectronics). Their sites render addresses with JavaScript or refuse us; a later round could try their
  annual reports on IR hosts.
- ES (CartoCiudad) and Brussels UrbIS were not wired up: iPronics (Valencia) keeps the city pin with its address.
