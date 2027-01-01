# consulting_cov_3, wave 67 (consulting round 3)

Run from 03:41 UTC. Records appended to raw.jsonl as finished; checker `python ../check_raw_consulting.py raw.jsonl`.

## Records and borderline calls
- Huron (strategy, confidence medium): HQ "Chicago, Illinois Global Headquarters 550 W. Van Buren Street Suite 1700,
  Chicago, IL 60607" and "Headquartered in Chicago, we have 26 locations worldwide" (huronconsultinggroup.com/en/locations,
  read 2026-12-31); the active GLEIF record (HURON CONSULTING GROUP INC., 549300NGVB9H6TKTLE36, ACTIVE/ISSUED) gives the same HQ.
  Census street matches for the six US offices; the rest are city pins from known_pins.tsv, street addresses kept. Bar 4:
  careers page (huronconsultinggroup.com/en/careers, read 2026-12-31): "In 2025, more than 3,300 employees participated in
  140 projects across 90 locations" - a dated 2025 floor of staff, taken at its value (far above 500) for a strategy firm;
  a human may judge it. Employees null (floor). funding_note "Publicly listed company" (its site links investor relations;
  no page read names the exchange; companiesmarketcap's Huron URL was a 404). 15 of 26 offices kept (cap); left out:
  Hillsboro, Pensacola, Jaipur, second Bengaluru site (Global Technology Park), Taguig/Manila, Lodz, Zürich, Belfast, and
  Huron's Innosight unit (a business unit, not a product).
- SCSK (tech_consulting, confidence high): Corporate Outline (scsk.jp/corp_en/outline.html, read 2026-12-31): established
  October 25, 1969; "Employees 21,015 (As of March 31,2026 Consolidated)" (bar 2). HQ "Toyosu Head Office, Toyosu Front,
  3-2-20, Toyosu, Koto-ku, Tokyo" (scsk.jp/corp_en/base.html, as of November 2, 2026); GSI street match (3-2-20). Second
  Tokyo site SCSK LINK SQUARE (Tokyo Midtown Yaesu, 2-2-1 Yaesu), GSI street match, ~3 km away, both labelled with `site`.
  Parent: corporate history (scsk.jp/corp_en/history.html): "2026 Mar. Delisted from the Prime Market of the Tokyo Stock
  Exchange Following the Tender Offer ... by SC Investments Management Inc., a Subsidiary of Sumitomo Corporation" -> parent
  Sumitomo Corporation, funding_note null. Other domestic offices as city pins; Okinawa (Urasoe) dropped (no pin);
  overseas subsidiaries not reached. The raw checker prints "office Tokyo keys ['site']" for the two Tokyo sites: the
  schema allows `site`, so I kept it (a human may check how the raw checker treats it).
- Fuji Soft (tech_consulting, confidence high): Company Overview (fsi.co.jp/e/company/about.html, read 2026-12-31): Head
  Office 1-1 Sakuragi-cho, Naka-ku, Yokohama; founded May 15, 1970; "Consolidated : 20,678 (as of Dec 31,2025)" employees
  (bar 2); revenue "Consolidated: JPY 334,000 million (FY2025)"; "shares were delisted on the Prime Market of the Tokyo Stock
  Exchange on May 16, 2025". The new owner is not named on pages read, so funding_note states the delisting only (a human
  may add the owner). GSI gave no match for the HQ, so a Yokohama city pin. Offices from "Domestic and Overseas Offices"
  (fsi.co.jp/e/company/network.html) as city pins; Hitachi, Ota, Tachikawa, Hachioji and Atsugi dropped (no pin in
  known_pins); the "Taipei Office" is in Hsinchu by its address, so city Hsinchu. Borderline: its business mixes
  software development services with some own products (largest line not read from a segment table).

## review.jsonl (offices for firms we hold; `python ../check.py review.jsonl consulting`: 0 issues)
- Ankura: 15 offices from ankura.com/locations (street addresses; 8 US Census street pins). That page calls Washington, DC
  "Ankura - Main Office" and lists New York at 485 Lexington Avenue, while our record's HQ is New York at 28 Liberty St.
  (GLEIF): HQ left unchanged, flagged for a human.
- AECOM: 9 regional offices from aecom.com/offices/ (LA Census street pin; Riyadh "Saudi Arabia RHQ"; Hong Kong "Asia
  headquarters").

## Held or rejected this round (see rejected.tsv)
- L&T Technology Services: HQ stated on its contact page (Head Office, L&T Knowledge City, Vadodara) but headcount only
  "over 24,035 employees ... as of September 30, 2026" (a floor) and no market-cap page found (companiesmarketcap slugs
  404). A human may accept it if a market cap source is found (it should be near USD 5bn).
- Arcadis: annual report PDF unreadable through t.py (empty 200 body / redirect).
- NERA: locations page has street addresses and "more than 500 professionals", but still no HQ statement and no GLEIF
  record under "NERA Economic Consulting" or "National Economic Research Associates".
- Kearney, Oliver Wyman: GLEIF gives only Belgian/UK/Indian entities (related entities, not HQ). PA Consulting: about page
  "~4000 people" but no HQ statement on its contact page; GLEIF fulltext gave no match.
- SHIFT Inc.: HQ stated (Azabudai Hills Mori JP Tower, 1-3-1 Azabudai, Minato-ku, Tokyo) and offices listed on
  en.shiftinc.jp/company/outline/, but no headcount there and no market-cap source read: rejected for notability not shown.

## Sources and reliability
- Firms' own pages (Huron locations/careers, SCSK corporate outline/access map/history, Fuji Soft overview/offices, Ankura
  and AECOM office pages, LTTS contact and investor presentation): reliable. GLEIF (api.gleif.org fulltext): Huron's record
  is ACTIVE/ISSUED; Kearney, Oliver Wyman, Protiviti, BRG hits were related entities only; SCSK's record is LAPSED (not used
  for HQ; only its Japanese address text helped me form the GSI query, while the HQ statement is SCSK's own page).
- Geocoders: US Census (Huron, Ankura, AECOM US offices: street matches), Japan GSI (SCSK's two Tokyo sites, matched to the
  block number; Fuji Soft's HQ query gave no match). Other offices are city pins from known_pins.tsv.
- companiesmarketcap: Huron, LTTS and SCSK slugs all 404 (no market caps read this run).
- No web searches used. No refusals this run (refused_hosts.txt not created).

## Not reached (leads)
- New firms: Deloitte and EY (still no HQ statement), FTI Consulting and Compass Lexecon (held), Cornerstone Research
  (no HQ statement), AlixPartners (HQ stated, "founded AlixPartners in Detroit in 1981" on alixpartners.com/our-firm/, but no
  staff figure on our-firm or careers pages), Mercer, Korn Ferry, Arup, Mott MacDonald, Ramboll (ramboll.com/about-us
  redirects to an RST sub-page; contact-us page is thin), AFRY (about page "18,000 employees globally" undated; its
  year-end report would give a dated figure), Exponent, ICF, Segal, Protiviti, Heidrick, Russell Reynolds, Spencer Stuart,
  CRA, BRG; IT: Tieto, Nagarro (about/contact URLs 404), Netcompany, KPIT, Tata Elxsi, LG CNS, Cyient, Stefanini, Publicis
  Sapient, Thoughtworks, Atos, DTS (profile URL 404).
- Offices for held firms: Roland Berger (locations page is by country only), Simon-Kucher (locations URL not found),
  Tetra Tech (500-office list is script-rendered), Jacobs (contact page gives only the HQ), WSP, Bain's Asia/Middle East
  offices, Accenture (ISO certificate PDF lists sites), Capgemini, HCLTech, Wipro, NTT DATA, LTM, Hexaware, NS Solutions.
- SCSK overseas subsidiaries (scsk.jp/corp_en/group.html) and Fuji Soft's dropped offices (Hitachi, Ota, Tachikawa,
  Hachioji, Atsugi need pins).
