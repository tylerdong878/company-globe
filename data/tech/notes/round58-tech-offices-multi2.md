# wv66 tech_offices_multi2 NOTES (run 03:09-03:37 UTC, 2027-01-01)

## Done (review.jsonl: 12 records, 242 offices, 3 set_coords; check.py: 0 issues)
- Foxconn (+17): foxconn.com factory-tour pages (Taiwan, China, Overseas; Nuxt payload gives names and street addresses). Taipei (Neihu "Global Headquarters"), Taoyuan, Hsinchu, Chongqing, Wuhan, Weihai, Sri City, Sriperumbudur, Bac Ninh, Pardubice, Kutná Hora, Komárom, Nitra, Mount Pleasant WI, Jundiaí, Tijuana, Sydney (Rydalmere). Reliable (the firm's own pages, current).
- Flex (+65, three records): flex.com/company/global-locations (street address for every site). Second sites with US Census street pins: Austin (HQ labelled "Research Blvd" + "Metric Blvd"), Milpitas ("Gibraltar Drive" labelled + "Wrigley Way"), Buffalo Grove ("700 Corporate Grove" labelled + "850 Asbury" + "1011 Asbury"), and Memphis added as two labelled sites (Hickory Hill, East Holmes). Now 89 offices (cap 100).
- Jabil (+27): jabil.com global-locations regional pages (Americas, Asia, Europe and Middle East) with street addresses; Jabil-named plants chosen; US pins are Census matches. Now at 50 (cap).
- Lenovo (+26): lenovo.com/us/en/about/locations/ "Worldwide Locations" city list (no addresses; city pins). Now 50 (cap).
- ZTE (+26): zte.com.cn corporate_information page: five intelligent manufacturing bases (Xi'an, Nanjing, Changsha, Heyuan new) and "Global Sales Outlets" addresses. Now 50 (cap).
- ByteDance (+40): bytedance.com/about Locations map (53 cities as aria-labels of map markers, "select ByteDance office locations"). City pins. Now 51 incl. HQ (cap 50 besides HQ).
- Nokia (+23): nokia.com/contact-us/worldwide-offices/<region>/ pages with addresses. Now 51 incl. HQ (cap 50).
- LG Electronics (+4): lg.com newsroom 2026 articles: Changwon, Pyeongtaek (chiller plants), Clarksville TN (laundry plant), Manaus.
- Samsung Electronics (+14, two records): semiconductor.samsung.com/about-us/global-network/ (embedded site list: DS regional offices, fabs, R&D centres) and research.samsung.com institute pages (Staines, Vancouver, Osaka).

## Sources and reliability
- All offices come from the firms' own pages read on 2027-01-01. City pins from ../known_pins.tsv or English Wikipedia (3 s spacing, no 429s). Street pins only from the US Census geocoder (several matched only on the Census2020 benchmark) and postcodes.io (Kendal LA9 7DE, Slough SL1 4DX: postcode centroids, marked precision address as wave 64 did).
- Salt Lake City (Flex): Census matched "5420 John Cannon Dr" only after I changed the page's "John Canyon Dr"; I did not use that match and gave a city pin instead.

## Borderline calls for a human
- Foxconn HQ: the Taiwan factory page calls No. 32 Jihu Rd., Neihu, Taipei the "Global Headquarters"; our HQ is New Taipei (Tucheng, the address in the site footer). I added Taipei as an office (is_hq false); the HQ question is yours.
- Flex, Jabil and Samsung: sites of named subsidiaries ("A Flex Company": Anord Mardix, Crown Technical Systems, MCi, JetCool, Farm, Electrical Power Products, Irumold, Flex Power Modules) were added because Flex's own locations page lists them. For Jabil I took only Jabil-named sites.
- Samsung: the DS-division sites (Xi'an, Suzhou, Cheonan, Onyang/Asan fabs; DSA San Jose etc.) follow the wave 64 precedent of putting fabs on the tech record; the semi dataset holds "Samsung Electronics Device Solutions" too. Please check this is still the policy.
- Lenovo and ByteDance lists are mostly sales/country offices given as city names only (no addresses). They are the firms' own current pages, but engineering-vs-sales can't be told apart.
- Lenovo lists Moscow; held back (as Samsung Moscow was in wave 64).
- ByteDance: Ashburn (data-centre hub) left out.
- ZTE manufacturing bases are from a history entry ("by 2020 ... five intelligent manufacturing bases") on the current page.

## Blocked or refused
- www.mercadolibre.com: robots.txt denies our user agents (home page). No data.
- No new HTTP refusals this run (refused_hosts.txt unchanged by me). Salesforce's /company/ again led to a redirect chain (our-story -> ?bc=OTH); not followed further.

## Not reached / nothing found
- Nothing usable found: Constellation Software (no office cities on the parent's page), Xiaomi (only held Beijing/Wuhan), JD.com (only the Beijing HQ), Tencent (only the Shenzhen HQ), Coupang (all listed cities held), Meituan, Meta (metacareers barred), Microsoft (MSR labs all held; /mtc redirects to /hub), IBM (no locations page), Oracle.
- Not reached: KE Holdings (HQ only; investors.ke.com barred), Salesforce locations, IBM Client Innovation Centers, Microsoft country offices, Tencent overseas offices.
- Leads: Jabil, Lenovo, ZTE, Nokia and ByteDance are at their caps, with more listed sites in the reasons. Foxconn's "America Ohio Factory" has no city on the page. LG's Paraná plant has no city; Windsor VA and Sri City are not open yet. Samsung Cambridge Solution Centre (1 Cambridge Square, CB4 0AE) could become a second Cambridge site if the held Cambridge office's address is found. Samsung Austin R&D Center (3900 N Capital of Texas Hwy, Census match) needs a street pin for the held fab (12100 Samsung Blvd got no Census match).
