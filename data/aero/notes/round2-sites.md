# Sites agent, aero round 2: notes

## Output
- `review.jsonl`: 50 update records with 327 `add_offices` (at most 15 per firm, none duplicating a held city).
  `python ../check.py review.jsonl aero` reports 0 issues.
- `rejected.tsv`: sites and firms checked and left out, with reasons (sensitive or government-owned, closed, sold, unpinnable).
- `work/`: scripts plus `sel.txt` (the chosen sites with their search terms and addresses), `geo.json` (pin cache with
  each pin's source) and `confirm_*.json` (the sentence each site was matched to). The raw pages in `dl/` are deleted.

## Method
1. Fetched each target's English Wikipedia page, plus sitemaps from robots.txt to find location pages. Every
   fetch went through t.py, which checks robots.txt first; Wikipedia ran at 1.3 s per request.
2. Read the firms' location pages and some Wikipedia division pages (Boeing BCA/BDS, Airbus Helicopters, Airbus
   Defence and Space, Thales Alenia Space, Thales Australia, Safran Aircraft Engines, Safran Helicopter Engines,
   Safran Landing Systems, GKN Aerospace, Gulfstream, GDLS, Raytheon, Pratt & Whitney, Honeywell, BAE Systems Inc., MTU).
3. Proposed candidate sites, then kept only the ones a fetched page names in a site context (`work/confirm.py`
   prints the sentence it matched). Every record's `sources` lists the pages it relies on.
4. Pins: a city-level pin already in the aero, AI or quant datasets where one exists, otherwise the city's English
   Wikipedia page. US street addresses went through the Census geocoder (Public_AR_Current); 9 matched and
   are `precision: "address"` (RTX's 4 business HQs, Nammo Salt Lake City and Scranton, and 3 American
   Rheinmetall sites). Nammo Perry's address got no match, so it stays at city precision with its address kept.

## Sources and how reliable they were
- Firm pages, good and current: RTX /locations (business HQs with addresses); Lockheed careers location pages
  (one per site); Nammo /locations/* (address on each page); Renk /locations; ArianeGroup "Unsere Standorte";
  Colt CZ "Where we operate"; SES "Our offices"; Rheinmetall "Standorte weltweit" (addresses); GE Aerospace
  regional facilities pages; Relativity /locations; EchoStar careers/locations; Sidus /about/facilities;
  AM General operations-facilities; Indra offices page.
- Wikipedia: good for firms with a site list (Fincantieri, Navantia, Naval Group, MDA, Thales Alenia Space, Embraer,
  Safran Landing Systems). Weaker where the evidence is a single sentence, such as Leonardo, L3Harris,
  Honeywell, Northrop, MTU (MTU's site list carries a "citation needed" tag) and Textron (a Textron Systems unit list).
- Thin or script-built firm pages: Boeing global-presence/United States lists states only, not cities. GD's
  business pages name no cities. Viasat, Elbit, Chemring, FACC, Eutelsat, Fincantieri and Latécoère location
  pages are maps or script-built. Leonardo, Textron, L3Harris and GE Aerospace /company/locations returned 404.
  Thales returned a 212-byte page.

## Borderline calls for a human
- Government-owned, contractor-operated plants, pinned only at the city centre because the firm names the city
  publicly: Lockheed Fort Worth (AF Plant 4), Marietta (AF Plant 6), Palmdale (Lockheed and Northrop, AF Plant 42),
  RTX Tucson (AF Plant 44). Remove them if the policy is stricter.
- Launch site: ULA Cape Canaveral is pinned at the town of Cape Canaveral, not at the Space Force station.
- Firefly: Wikipedia's infobox gives the HQ as Cedar Park, but we hold Leander as HQ. Cedar Park is added as an
  office; someone should check which city is the HQ.
- Lockheed Titusville and Kennedy Space Center: pinned at the city of Titusville, as the firm's Florida page names it.
- Nammo Karlsborg is "next to the historical Karlsborg fortress", and the Palencia plant was "originally a cavalry
  barracks". Both are pinned at the town as the firm's own plants.
- Kongsberg Kjeller: a city pin at Kjeller, where Wikipedia says Kongsberg has a site. FFI (state research) is
  also at Kjeller.
- The SES list includes sales offices (Dubai, São Paulo). Indra's list mixes Indra defence sites with Minsait IT offices.
- Some site lists come from slightly dated Wikipedia sentences: Raytheon's Tewksbury and McKinney (the older
  segment structure), Boeing BDS locations, GE Aerospace's supplier-plant list (Bromont, Hooksett, Wilmington,
  Asheville, Madisonville, Rutland).
- Places named by their town: Safran Villaroche is listed as Montereau-sur-le-Jard (the town of the aerodrome,
  per Wikipedia). Leonardo Cascina Costa is Samarate. Fincantieri Marghera, Sestri Ponente, Riva Trigoso and
  Muggiano are listed as Venice, Genoa, Sestri Levante and La Spezia. OHB Kista is Stockholm.

## Not reached or left out (41 of 91 targets get no new sites)
Saab, Leidos, Turkish Aerospace, KNDS, Baykar, Diehl Defence, Viasat, Roketsan, Chemring, Oshkosh Defense,
Denel, Senior plc, FACC, Cirrus, AeroVironment, Elbit, GMV, Avibras, FNSS, EDGE, IAI, Rafael, De Havilland,
Globalstar, Amazon Leo, Telesat, Virgin Galactic, Bombardier, Eutelsat, Figeac Aéro (its "Nos implantations"
page lists subsidiaries but not cities), Gilat, HawkEye 360, HEICO, Howmet, Intuitive Machines, Latécoère,
Momentus, TransDigm, Voyager, York, Ukrainian Defense Industry (left out on purpose: wartime plants).
Good next sources: Saab and Chemring annual-report PDFs, Howmet's /contact/ location pages (in its sitemap),
Latécoère's /implantations/* subpages, FACC's "Global network" map data, Leonardo's annual report.
Coverage is thinner than wanted for Leonardo (4 sites), L3Harris (2), Northrop (6; northropgrumman.com is barred
by robots) and Thales (10; no Thales France sites beyond Thales Alenia Space).

## Blocked
- northropgrumman.com (robots.txt), BAE Systems and Safran (round-1 403s): not fetched; Wikipedia used instead.
- No FinSMEs, LinkedIn or other barred sites used. No web searches used.
