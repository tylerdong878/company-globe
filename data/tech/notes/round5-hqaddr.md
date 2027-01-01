# Wave 11, hqaddr_tech: street addresses for tech HQs pinned at city centre (2026-12-17)

## Output
- `review_tech.jsonl`: 120 update records, one `set_coords` each (city and country_code as in targets.tsv).
  - 84 pinned at the street address: US 67 (US Census geocoder), GB 8 (postcodes.io full-postcode centroid), CA 4 (NRCan
    geolocation, street-and-number match), FR 4 (IGN Geoplateforme, housenumber match), HK 1 (Hong Kong ALS, Animoca Brands).
  - 36 keep the city pin with the address text added (`precision: "city"`): no allowed geocoder for FI, NO, AU, IT, DE, IL,
    PL, SG, NL, BR, IN; JP (Casio, Sega Sammy) not run through GSI for lack of time; CH (Logitech) has no street number;
    12 US/CA addresses got no street-and-number match (Fiserv, Cvent, Interactive Brokers, Apple, Dell Technologies,
    Workday, Expedia Group, Oracle, Microsoft, Jack Henry, Corpay, Toast; Shopify's NRCan call errored).
    Corpay and Toast: Census matched a different street (3280 Peachtree Dr NE; 333 Sumner St), so those were not used.
- `python ../check.py review_tech.jsonl tech`: 0 issues.
- `rejected.tsv`: 170 firms checked and left out (23 with a specific reason, 10 robots-barred, the rest with no address found).
- Web searches: 0. Scripts: `scripts/crawl.py` and `scripts/crawl2.py` (site crawls), `scripts/build.py` + `scripts/picks.tsv`
  (geocode and records). Candidate extracts: `cand.jsonl`, `cand2.jsonl`.

## Method and sources
- Second pass (`crawl2.py`): /privacy, /privacy-policy, /legal, /terms, /company, /about-us for no-address firms in
  US/GB/CA/FR/JP/HK/CH/ES. Many of these picks are legal-notice or privacy-contact addresses of the parent entity
  (Snap, DoorDash, Toast, Docusign, Twilio, Verisign, Vanta, Coinbase, Zebra, Pendo, Palo Alto Networks); Oracle, The Trade
  Desk, Procore and Dassault label theirs as HQ. Revolut, Kraken Technologies and Zilch are registered offices.
- Crawled the 290 non-CN, non-barred targets with tools/t.py (robots.txt checked per host): home, /contact, /contact-us,
  /about, /imprint, /legal/imprint, /company/contact. Extracted JSON-LD `address` and text matches near the HQ city
  (`cand.jsonl`). Each address was picked by hand only where the page labels it the HQ/corporate address, or it is the
  site's sole JSON-LD/footer address in our HQ city. All sources are the firms' own pages, read 2026-12-17.
- Reliability: footer/contact "Headquarters" labels are strong. JSON-LD-only picks (Salesforce, Intuit, Datadog, PTC, Ciena,
  Nutanix, SS&C, Roku, SailPoint, Gen Digital, Zoom, Corpay, Unity, Plaid, Druva, DATEV, Check Point, Comarch, Grab, Mews,
  QuintoAndar, Animoca, CARS24, Upstox, Zerodha, Constellation, Nuvei, Wealthsimple) are the site's organisation address.
- Registered-office picks (a human may want to confirm they are the working HQ): Deliveroo (1 Cousin Lane), Qonto
  (6 impasse Bonne Nouvelle), N26 (Voltairestr. 8, bank seat), Trade Republic (Brunnenstraße 19-21, footer), Software AG
  ("Postal address" on imprint).
- Bentley Systems: page labels 685 Stockton Drive, Exton as "North American headquarters" (it is also the corporate seat).
- Cyera: 1375 Broadway is its only New York office on the contact page, not labelled HQ.
- Paytm: address is One 97 Communications Ltd's (the operating company).

## HQ city conflicts (not moved; for a human)
- Broadridge: JSON-LD Lake Success vs contact page "Global Headquarters 605 Third Avenue, 41st Floor, New York, NY 10158".
- Sharp: global.sharp JSON-LD gives Osaka (Chuo-ku), our record says Sakai.
- Zscaler: site gives 4401 Great America Parkway, Santa Clara; our record says San Jose.
- Fanatics: contact page lists two HQ locations, Jacksonville (8100 Nations Way) and New York.
- Entain: contact page names London "UK Main Office"; our HQ is Douglas, IM.
- Celonis (New York JSON-LD vs Munich), Airwallex (SF vs Singapore), Trend Micro (Irving vs Tokyo, US site only),
  Acronis (Burlington MA vs Schaffhausen), Back Market (Brooklyn vs Paris), Stripe (Seattle/Singapore JSON-LD vs South SF):
  probably regional-site addresses, not HQ evidence.
- Highspot: privacy page 2211 Elliott Ave vs terms page 2401 Fourth Avenue, Seattle. Nexthink: JSON-LD gives Prilly, not Lausanne.
- Kraken (Cheyenne WY) and Vercel (Covina mailbox) and Brex (Market St mailbox suite): mail/registered addresses only.

## Blocked / not reached
- robots.txt bars us: Mercado Libre, SAP, Prosus, CompuGroup Medical, Acer, Spotify, Canva, Fortinet, LinkedIn, SAS Institute
  (plus the known list in TASK.md, skipped without fetching).
- 38 CN targets skipped (no allowed Chinese geocoder; time). 166 firms had no street address on the pages crawled; a deeper
  crawl of legal/privacy pages and UK Companies House for GB firms would reach more.
