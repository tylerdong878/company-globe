# bio_us_large, wave 53: notes

Slice: US-listed biotechs with a market cap of USD 10bn or more. Round 1 of the bio dataset (known_bio.tsv is empty).
No prior-notes or prior-tools in this folder. Every request went through tools/t.py get() (plus t.census / t.wiki,
which call get()). No web searches were used (0 of 4).

## Output
- raw.jsonl: 20 records, `python ../check_raw_bio.py raw.jsonl` gives 0 issues. Order:
  the 14 TASK-named firms that are in this slice (Amgen, Gilead, Vertex, Regeneron, Biogen, Moderna, Alnylam,
  BioMarin, Incyte, Neurocrine, United Therapeutics, Insmed, Exelixis, Sarepta), then Roivant, Summit, BridgeBio,
  Madrigal, Krystal Biotech and Kymera from companiesmarketcap checks (all USD 10bn+ in Dec 2026).
- rejected.tsv: 26 candidates.
- Working files: scr/ (scripts, scr/build.py builds raw.jsonl, geocoder answers, Wikipedia coordinates). Page
  extracts in dl/ were deleted after parsing.
- Kymera Therapeutics: its address (500 North Beacon Street, Watertown) is from the site footer, not labelled
  headquarters; the Census geocoder missed it, so a Watertown city pin is used. Products [] (clinical stage).

## Sources and how reliable they were
- Firms' own contact/locations pages (the main source for HQ and offices): Amgen /contact-us/locations (full world
  list), Gilead /company/us-locations and /global-operations/europe/ireland, Biogen contact page and manufacturing page,
  BioMarin /contact-us/locations/, Incyte /contact-us/locations, Alnylam /contact-us, Insmed /contact-us/, Sarepta
  /about-us/global-locations, United Therapeutics /about-us/contact-us and /about-us/locations, Neurocrine
  /contact-us/, Moderna /contact-moderna, Exelixis /contact-us/, Roivant /contact, Summit contact page, BridgeBio
  /contact-us, Madrigal /contact-us/, Krystal /contact-us/. Good quality: addresses as printed.
- Products: Wikipedia infobox/lead lists (Amgen, Gilead, Biogen, BioMarin, Moderna, Neurocrine) or the firm's own
  product pages (Alnylam /our-products, Sarepta products page, United Therapeutics nav, Insmed therapies nav, BridgeBio
  homepage, Krystal homepage).
- Founded / founders: Wikipedia infobox or lead (Incyte founded 1991 per the lead; the infobox says 2002, so 1991 used).
- Market caps: companiesmarketcap.com /<slug>/marketcap/ pages, read 2026-12-28 (current cap plus end-of-year history).
  All 19 written firms are at USD 10bn or more now, except Sarepta (see below).
- Coordinates: US street addresses through the Census geocoder (street-and-number matches only); Swiss addresses
  through geo.admin.ch SearchServer (Biogen Baar, Madrigal Baar, Roivant Basel); everything else city centres from
  ../known_pins.tsv or the city's English Wikipedia page (precision "city", street address kept in `address`).
  Census misses (city pins used): Insmed 9330 Scranton Road San Diego, Insmed One Medical Center Drive Lebanon NH,
  Roivant 1 Pennsylvania Plaza New York, Madrigal 1001 Conshohocken State Road West Conshohocken, Amgen 4150 Ganton
  Parkway New Albany OH and 1 Horizon Way Deerfield IL.

## Blocked / refused
- vrtx.com (Vertex), regeneron.com (Regeneron): HTTP 403 on the homepage; now in refused_hosts.txt. Their records
  carry only the HQ city from Wikipedia (Boston; Tarrytown, which Wikipedia gives as Westchester County HQ) and
  confidence "medium"; no offices or products from their own sites.
- exelixis.com: homepage and /contact-us/ answered (HQ 1851 Harbor Bay Parkway, Alameda), then ir.exelixis.com
  answered 403, which marked the whole domain refused.
- revmed.com (Revolution Medicines, USD 39.35bn): its pages render text by JavaScript (contact and about pages hold no
  address), then ir.revmed.com answered 403 and the domain is refused. Not written: no HQ stated in anything we could read.
- halozyme.com: robots.txt denies our crawler. Rejected; no data written.

## Borderline calls for a human
- Sarepta Therapeutics: named in TASK, but its market cap is USD 1.48bn now (companiesmarketcap, Dec 2026); USD 2.31bn
  at end of 2025 and USD 11.60bn at end of 2024. It meets the schema's USD 2bn bar via end-2025. Written here because
  TASK lists it; bio_us_mid may also pick it up.
- Summit Therapeutics: its contact page lists Miami first (601 Brickell Key Drive, Suite 1000) but does not label it
  headquarters; HQ set to Miami, confidence "medium". A human should confirm the HQ.
- BridgeBio Pharma: its contact page gives one address (3160 Porter Drive, Palo Alto) without the word headquarters;
  used as HQ.
- Roivant Sciences: Wikipedia calls it a healthcare company that builds subsidiary life-science companies; category
  `biotech`, tags only `public`. HQ New York (Wikipedia; its own contact page lists New York first, then Basel).
- United Therapeutics: co-headquarters in Silver Spring, MD and Research Triangle Park (Durham), NC; Silver Spring set
  as hq_city, RTP kept as an office. Its xenotransplantation pig facilities are not on its locations page and are not
  pinned (sensitive-site rule). Bromont, Quebec is its subsidiary Unither Bioelectronics.
- Gilead: Kite sites (Santa Monica HQ, El Segundo and Frederick plants) are in Gilead's record because Gilead's own US
  locations page lists them. Kite recruits under its own brand and may deserve its own record with parent "Gilead
  Sciences" later; no "Kite" alias was added so that stays possible.
- Amgen: Juncos is given country "Puerto Rico", country_code "PR".
- Insmed: the Milan office is a Regus serviced office (left out); Shoreham-by-Sea is in a Basepoint business centre
  (kept). Krystal's Berlin office is c/o Mindspace coworking (left out).
- BioMarin: Stockholm office is "c/o IOFFICE" (left out); Crows Nest (Sydney) and Glyfada (Athens) pinned at the
  Sydney and Athens city centres with the street address kept.
- Ionis Pharmaceuticals: companiesmarketcap shows USD 12.94bn at end of 2025 but USD 4.45bn now; left for bio_us_mid,
  not written and not rejected.
- Zoetis and Elanco (animal health), Viatris (generics), Royalty Pharma (royalty buyer) and Jazz Pharmaceuticals (Dublin)
  rejected as outside this slice; Zoetis and Elanco need a
  human to assign a slice.

## Fields left empty on purpose
- employees: null for every record. Wikipedia infobox headcounts for these US filers come from 10-K filings
  (SEC-only, which TASK says not to use), and no firm page read stated a dated exact headcount. Because of this the
  checker's 15-office cap applies even to Amgen and Gilead.
- products: [] for Vertex, Regeneron, Exelixis (sites refused), Madrigal (its medicine page names only resmetirom, not
  the brand), Roivant, Summit (no marketed product stated). Incyte and Neurocrine products come from their own pages.
- founded: null for Insmed, Summit, BridgeBio, Madrigal, Krystal (no Wikipedia page under those titles, no own-site
  statement read).

## Not reached
- Revolution Medicines (USD 39.35bn): refused (see above). A human could add it from another allowed source.
- Moderna sites beyond the Cambridge HQ (e.g. its manufacturing site); Neurocrine sites beyond the San Diego HQ;
  Gilead international sites other than Ireland (the Netherlands page redirects to /nl-be; Canada is gilead.ca).
- Employee counts from non-SEC sources (annual or sustainability reports on the firms' own sites).
- The companiesmarketcap biotech category list (the URL tried, /biotech/largest-biotech-companies-by-market-cap/,
  is 404); candidates were checked one by one instead, so a US biotech at USD 10bn+ not named here may be missing.
