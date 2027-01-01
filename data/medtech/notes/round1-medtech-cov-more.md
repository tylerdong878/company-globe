# wave 67 medtech_cov_more (medtech round 1: imaging, monitoring, diabetes/sleep, hearing, neuro, supplies, digital health)

## Sources and reliability
- GLEIF (api.gleif.org lei-records, legalName filter): ISSUED headquarters addresses used as the HQ source for GE HealthCare,
  ResMed, Dexcom, Cochlear (and confirming Sonova, Demant). Reliable.
- Firms' own contact pages: Sonova (sonova.com/contact: "Sonova Group Headquarters, Laubisrütistrasse 28, 8712 Stäfa"),
  Demant (demant.com/contact: "Headquarters Demant A/S Kongebakken 9, 2765 Smørum").
- companiesmarketcap.com yearly tables (read 2026-12-31): end-2025 caps Demant $7.18B, Sonova $15.53B, Siemens Healthineers
  $58.76B, GE HealthCare $38.17B, Cochlear $11.49B, FMC $13.97B; ResMed end-2026 $34.20B, Dexcom end-2026 $30.44B.
- Geocoders: US Census (Dexcom, GE HealthCare street matches; ResMed 9001 Spectrum Center Blvd did not match in any benchmark
  -> San Diego city pin from known_pins), geo.admin.ch (Sonova). Smørum city pin from en.wikipedia Smørumnedre (55.733, 12.300);
  Sydney city pin from known_pins.

## Borderline calls
- Headcounts left null where only floors were stated: Demant "End of 2025, the Group employed more than 26,000" (floor).
- Demant founders left empty: its site says "the Demant family ... founded the company in 1904" (Hans Demant named in history,
  but not as sole founder).
- Sonova and Demant products left [] (their pages name brands, Phonak/Unitron/Oticon, not current device models).
- GE HealthCare founded left null (spun off from GE in 2023; no founding year stated on pages read).
- Siemens Healthineers: GLEIF ISSUED HQ says Siemensstr. 3, 91301 Forchheim, while the firm is generally known as Erlangen-based;
  its own pages fetched (home, IR contact, press contact) rendered no address. Not written; needs its own page naming the HQ.
- Philips: GLEIF ISSUED HQ says High Tech Campus 34, Eindhoven (Philips is widely described as Amsterdam-headquartered);
  not written for lack of time to resolve from its own pages.

## Records written (raw.jsonl, 11)
GE HealthCare (HQ Chicago + Florence SC, Salt Lake City sites from its economic-impact page), Sonova (Stäfa), Demant (Smørum),
ResMed (San Diego HQ + 10 sites from careers.resmed.com/what-we-do/locations; Moreno Valley distribution facility and the
Atlanta operations/distribution centre left out as warehouse-type sites; Shenzhen supplier-management facility left out),
Dexcom (San Diego), Cochlear (Sydney, Macquarie University), Convatec (London HQ + 15 sites from its locations page; Amcare,
180 Medical and Livramedom home-delivery/dispensing units, distributors and PO-box offices left out; Osted/Lejre, Haina
(San Cristóbal) and Michalovce plants left out for lack of an allowed pin in time), Insulet (Acton, city pin), Fresenius
Medical Care (Bad Homburg HQ only; no dialysis centres pinned), Nipro (Settsu), iRhythm Technologies (San Francisco HQ + 5
offices from its who-we-are page; Mandaluyong/Manila office left out, no pin fetched).

## More borderline calls
- Nipro: its profile page says "REGISTERED HEAD OFFICE 3-26, Senriokashinmachi, Settsu, Osaka". Written as HQ because the page
  calls it the head office; a human may want to confirm it is the operating HQ. GSI matched the block (千里丘新町３番), not the
  house number; pinned at the block with precision "address". Employees 38,593 consolidated as of March 31, 2026 (profile page).
- Convatec: UK pins are postcodes.io postcode centroids (London W2 6LG, Deeside CH5 2NU, Rhymney NP22 5RL). Its "~10,000
  employees" is approximate, so employees null. Category hospital_supplies (wound, ostomy, continence, infusion).
- Fresenius Medical Care: HQ from GLEIF ISSUED (Else-Kröner-Str. 1, Bad Homburg); "~110,000 employees" on its homepage is
  approximate, left null. funding_note uses its NYSE ticker FMS as companiesmarketcap lists it (primary listing is Frankfurt).
- Insulet: own page "Insulet is headquartered in Acton, Massachusetts"; GLEIF ISSUED still shows a Billerica address (older);
  the Census match for "100 Nagog Park" came back as a different street (Nagog Hill Rd), so a city pin from en.wikipedia
  Acton, Massachusetts was used. Founded 2000 from its homepage ("Our company was founded in 2000 by a father...").
- iRhythm: Houston and Cypress offices are listed by iRhythm as offices; they are ECG-reporting operations, not patient sites.
  Category wearables_neuro (Zio heart monitors); not AI-native (the Zio service uses an algorithm but the product is the device).
- GE HealthCare: HQ from GLEIF ISSUED (500 W Monroe St, Chicago). Products Vscan Air and Voluson from its about page.
- Listing exchange names in funding_note follow the tickers on companiesmarketcap (e.g. SOON.SW -> SIX Swiss Exchange).

## Refusals and blocks this run
- www.fphcare.com: robots.txt answered 503 (stay away). masimo.com: HTTP 403. hartmann.info: HTTP 403. (t.py recorded the 403s
  in refused_hosts.txt.)

## Not reached (leads for the next round)
- Siemens Healthineers, Philips, Mindray, Hinge Health, LivaNova, Hims & Hers, WS Audiology (held; see rejected.tsv for what is missing).
- Offices for Sonova, Demant, Dexcom, Cochlear, Insulet, GE HealthCare (only 2 sites), Fresenius Medical Care: no locations page
  found in time. Sonova's company page says "Around 18,000 employees" (approximate, not used).
- Elekta (cap under $5bn; needs a dated headcount: elekta.com/about-elekta/ is 404), Accuray, Canon Medical Systems (no HQ page
  found on global.medical.canon), United Imaging Healthcare (contact page gives 2258 Chengbei Rd., Jiading, Shanghai but does
  not call it HQ; companiesmarketcap slug not found), Nihon Kohden (English site read; no profile page found), ICU Medical
  (GLEIF ISSUED HQ 951 Calle Amanecer, San Clemente, street-matched by Census at 33.450935,-117.603382; cap end-2025 $3.65B, so
  needs a dated headcount), Mölnlycke (own locations page lists Mölndal HQ area and plants in Belgium/Czechia; private, needs a
  dated headcount), Fresenius Kabi (segment check: pharma may be largest), Synchron, Neuralink, Precision Neuroscience,
  Teladoc (rejected on bar), Fujifilm Healthcare, Esaote, Butterfly Network.
- ICU Medical (extra lead detail): icumed.com/about-us/careers/locations/ names corporate offices in San Clemente (with R&D lab),
  plants in Austin (sterile injectable pharma plant), Salt Lake City, Ensenada, San José (Costa Rica), Tijuana (largest plant,
  "approximately 2,500 employees"), Plymouth MN (commercial/R&D) and an APAC R&D hub in Shanghai. Still needs a notability bar
  (dated exact group headcount, or a 2025/2026 cap of $5bn+).
- Mölnlycke: molnlycke.com/corporate/about/ shows employee and plant counts only through script-rendered counters (not read).
- Dexcom: careers.dexcom.com (Eightfold) embeds no postings in its HTML; no API URL guessed.
