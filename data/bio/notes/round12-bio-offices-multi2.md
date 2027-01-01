# bio_offices_multi2, wave 66 (run 03:09-03:41 UTC, 2027-01-01)

Output: review.jsonl (7 records, 170 add_offices, 2 set_coords; `python ../check.py review.jsonl bio` gives 0 issues), rejected.tsv (25 rows).

## Firms and sources
- IQVIA (+26, now at its 50-office cap). iqvia.com/locations links to country pages, each with an "Office Locations" block of street addresses. Good source. Used: India (9 cities), Canada (Kirkland, Mississauga), Ireland, Austria, Greece, Israel, Malaysia, Australia (North Sydney), Nordics (Copenhagen, Stockholm, Oslo, Espoo), Philippines (Makati, Pasig), Switzerland (Rotkreuz, Basel), Belgium (Antwerp). Japan, Korea, France, Germany, Italy, Spain, China and Latin American pages redirect to local-language pages; not read (cap reached anyway). City-centre pins.
- Eurofins Scientific (+49, one under the cap). The Eurofins Group Directory (location.eurofins.com/en/, linked from eurofins.com as "Global locations") lists 635 labs and service companies with street addresses and business-line tags. One office per city, choosing national/group service centres (NSC/GSC) where listed. **Sensitive-site rule:** every entry tagged "BioPharma Services" or "Agroscience Services" was skipped (these lines include preclinical, in vivo and field/animal studies); only food, environment, clinical diagnostics, genomics, consumer product, assurance and service-centre entries were used. The listed labs belong to Eurofins subsidiaries, but the parent's own directory lists them. Reliable and recent.
- AbbVie (+19). abbvie.com sitemap led to contact-center/locations/<country>.html pages (14 countries with addresses on abbvie.com itself), the US locations page (Washington, D.C.), "Investing in Manufacturing" (Tempe, Barceloneta) and abbvie.it's contact page (Rome, Campoverde di Aprilia). The R&D sites page lists only sites we already hold. Other affiliate sites (abbvie.ie, .de, .co.uk, .fr, .es, .pr) have no address in the page text.
- Novo Nordisk (+30). "Research & technology centres" page (Beijing, Bangalore, Søborg, London, Cambridge MA, Lexington, Watertown) plus the footer address block of country affiliate sites linked from novonordisk.com/location.html (Mexico City, Mainz, Rome, Madrid, Zurich, Istanbul, Warsaw, Amsterdam, Vienna, Dubai, and the UK office at Gatwick pinned at Crawley's centre; then North Sydney, Dilbeek, Vicente Lopez, Kfar Saba, Taipei, Espoo, Agia Paraskevi, Prague, the Jevany production company, Budapest, Bogota and Santiago). Måløv left out: the page says it does preclinical testing.
- Takeda (+13, including 2 second sites). takeda.com: Austria "Unsere Standorte" (Vienna, Linz, Orth an der Donau), a July 2025 German press release (Konstanz, Berlin, Oranienburg; Singen left out as a vaccine drug-substance plant), the Japanese domestic locations list (Narita plant, Shonan R&D in Fujisawa, Osaka plant) and the US "Main Addresses" page (Lexington, Bannockburn, San Juan, 40 Landsdowne Street Cambridge). Second sites: Osaka (existing office labelled "Doshomachi" via set_coords; new "Osaka Plant, Juso"), both GSI street pins about 4 km apart; Cambridge US (existing office labelled "Kendall Street" at 500 Kendall Street; new "Landsdowne Street"), both Census street pins about 1.5 km apart. Narita, Fujisawa, Lexington and Bannockburn also have street pins (GSI or Census).
- GSK (+20, now at its 50-office cap). GSK's worldwide contact directory (gsk.com/en-gb/contact-us/worldwide/) gives a street address for each country company; 20 large markets added.
- Sanofi (+13). jobs.sanofi.com country pages (Austria, Ireland, Italy, Poland, Spain, UK, India, Belgium).

## Borderline calls for a human
- Takeda Fujisawa (Shonan R&D park): a large general R&D campus; the page does not mention animal facilities, but a research campus of this size may hold some. Pinned as an R&D site. Drop it if the project treats big pharma research parks as sensitive.
- Eurofins: tags were the only screen for sensitive work. An entry tagged e.g. "Clinical Diagnostic Services" or "Food & Feed Testing" in a city that also holds BioPharma labs (Hamburg, Nazareth, Shanghai) is pinned at the city centre, not at the BioPharma lab.
- Sanofi Geel: the Belgium page's Manufacturing & Supply text speaks of "medicines and vaccines" in general; Geel is described as a manufacturing site without saying it makes vaccines. Kept.
- IQVIA India: several addresses are on the page under "India registered offices" (company offices with phone numbers, not agents); used as offices.
- Novo Nordisk UK: the page says "Gatwick, West Sussex"; I pinned Crawley (Gatwick lies in Crawley borough). Novo Zurich: "The Circle, CH-8058 Zürich" is at Zurich Airport (Kloten municipality); labelled Zurich as the page does.
- Japanese street addresses in `address` are my romanisation of the Japanese text (the reason quotes the originals).

## Refusals
None in this run (refused_hosts.txt was never created). Barred and not contacted: boehringer-ingelheim.com, novartis.com, bayer.com, astrazeneca.com.

## Dead ends
- North Chicago second site for AbbVie: 1 N. Waukegan Road got no Census match on Public_AR_Current, ACS2026 or Census2020.
- Eurofins Nantes second site: IGN matched Rue Pierre Adolphe Bobierre at street level only.
- Novo's find-local-information page loads office data by script (AEM data-resource); not guessed.
- Fosun Pharma's member-company list loads by script; the business pages name subsidiaries but no cities.

## Not reached
- Fosun Pharma (needs each member company's own page for its city).
- Boehringer Ingelheim (barred; this task allows no Wikipedia-only offices).
- IQVIA's local-language country pages (Japan, Korea, China, France, Germany, Italy, Spain, LatAm): not needed while IQVIA is at its cap.
- AbbVie affiliate sites other than Italy; Novo's India, Korea, Portugal, Norway and US affiliate addresses (their footers show no street address); Takeda country sites outside Austria, Germany, Japan and the US.
- Bayer, Novartis, AstraZeneca: skipped as the task says.
