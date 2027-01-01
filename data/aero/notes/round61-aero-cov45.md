# aero_cov45 (wave 61) notes

Run from 17:27 UTC (31 Dec). Every web request went through tools/t.py. Scripts in scripts/ were copied from prior-tools/wave60-scripts with paths changed to wv61\aero_cov45 (checked with grep); new: pdfg.py (grep a PDF via t.pdf_text), nrcan.py (NRCan geolocator; geogratis.gc.ca now 302s to www.geolocator.api.geo.ca).

## Records written (raw.jsonl)
- Firan Technology Group (FTG): ftgcorp.com/corporate-profile/ ("design, development, prototypes and manufacturing solutions for aerospace and defense electronic products and subsystems"; units FTG Circuits and FTG Aerospace), /locations/ (Toronto 250 Finchdene Square "doubles as the Corporations head office"; Chatsworth, Fredericksburg, Haverhill, Minnetonka, Tianjin addresses), investor presentation PDF Oct 2026 on ftgcorp.com ("TSX: FTG", "Aerospace & Defence Electronic Products & Subsystems"; "750+ Employees" is a floor, so employees null). Toronto street pin from the NRCan geolocator (INTERPOLATED_POSITION on the street-and-number), US sites from the Census geocoder, Tianjin city pin from known_pins.tsv. Founded left null ("Expertise Since 1983" is a slogan, not a founding statement).
  - For a human: the second Toronto site (10 Commander Blvd., FTG Aerospace) and the Chatsworth Aerospace site (20740 Marilla St.) were folded into the same-city pins. Products are FLYHT-line products FTG now sells (listed in its site menu).
- Graham Corporation: grahamcorp.com/about/ ("traded on the New York Stock Exchange (NYSE:GHM) since 1968"), /our-companies/ ("1936 when Harold M. Graham first incorporated Graham Manufacturing Company"; "headquarters have remained in Batavia, New York since 1942"; Barber-Nichols "located in Arvada, Colorado"; FlackTek "Headquartered in Louisville, Colorado"), /contact/ (Headquarters 20 Florence Avenue, Batavia, NY 14020; Census street match). Q2 fiscal 2027 results release on ir.grahamcorp.com (Nov 2026): "Defense represented 66% of net sales for the quarter", so defense is its main business. Employees not stated on pages read: null.
  - For a human: (a) category propulsion_systems (naval turbomachinery, ejectors, condensers, rocket turbopumps sold to primes) vs defense_prime; (b) Hauschild Group (acquired Nov 2026, Germany) not added (no site page read); Arvada and Louisville are city pins from known_pins.tsv.
- Espey Mfg. & Electronics: espey.com/about-espey/ ("power conversion, magnetics, and build-to-print products ... that support the demands of the defense and industrial markets"; "All design, manufacturing, and testing are performed in our 150,000+ square foot facility located at 233 Ballston Ave, Saratoga Springs, New York"; "publicly traded on NYSE Amex (ESP)"; "founded in 1930"), home page press releases ("NYSE American: ESP"; leads with "specialized Military and Rugged Industrial Power Supplies"), history page (military programmes only). Census street match.
  - For a human: (a) the defense share of sales is stated only in its 10-K/10-Q PDFs (SEC-only, not used); the own pages put military first but do not say "majority": is it "listed with defense as its main business"? (b) HQ is its single stated facility (the pages do not use the word headquarters); (c) category propulsion_systems (subsystems sold to primes) vs defense_prime.

## Counts (stopped about 17:41 UTC, told to wrap up)
- raw.jsonl: 3 records (Firan Technology Group, Graham Corporation, Espey Mfg. & Electronics). check_raw_aero.py: 0 issues.
- rejected.tsv: 17 rows. Web searches used: 0.

## Blocked or refused (this run)
- investor.escotechnologies.com answered 403: t.py marked escotechnologies.com refused.
- starpath.space served a 35-char "Coming soon" page: added to refused_hosts.txt by hand.
- www.skybornetech.com and www.animal-dynamics.com: robots.txt denies us.
- www.tesat.de still in maintenance (206-char page); not contacted again.
- geogratis.gc.ca now redirects to www.geolocator.api.geo.ca (NRCan's geolocator); used it for one Toronto address.

## Method
- Screened about 330 brainstormed A&D names against every known_*.tsv, prior-rejected*.tsv and prior output with scripts/chk.py; nearly all are held. No background processes started. Only robots files sit in dl/ (no page downloads saved).

## Not reached (leads for the next wave)
- Kopin (Nasdaq; HQ 125 North Drive, Westborough MA on kopin.com/about/our-locations/; needs a stated defense share of revenue), Filtronic (AIM-listed, "solely traded on the AIM market"; registered office and all department contacts at 1 Rosalind Franklin Way, NETPark, Sedgefield; a homepage news item says "Filtronic HQ"; needs a stated space/defence share of revenue; results PDFs not linked in page HTML), Intellian Technologies (KOSDAQ; intelliantech.com/en/home not read), the French Lauak aerostructures group (lauak.com is a different Spanish firm), MSM Group (Slovak munitions; own site not found; check whether it sits under CSG), Gooch & Housego, IEH Corporation, CPS Technologies, Sogeclair, Hosoya Pyro-Engineering and Nippon Koki (pyrotechnics/munitions: HQ city only), Comat, Anywaves.
