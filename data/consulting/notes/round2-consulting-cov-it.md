# consulting_cov_it, wave 66 (consulting round 2: tech consulting and IT services)

Run 03:09-03:30 UTC. 15 records in raw.jsonl (checker: 15 records, two notability hints explained below), 14 lines
in rejected.tsv (refusals, scope, notability, holds), 1 web search used (of 3).

## Records (notability, HQ source)
- NTT DATA: profile page gives HQ "Toyosu Center Building, 3-3-3 Toyosu, Koto-ku, Tokyo", established 1988,
  201,140 employees (consolidated, as of March 31, 2026). GSI street match. Parent NTT ("a part of NTT Group"); NTT
  took it private in 2025, so funding_note null. HQ only (no offices page read).
- CGI: "Montréal - Head office, 1350 René-Lévesque Blvd West" (cgi.com/en/about-us/locations); founded 1976; NYSE GIB /
  TSX GIB.A (cgi.com/en/investors); market cap $20.43bn end-2025. NRCan answered a 302 (not followed), so the HQ is a
  city pin; Fairfax, Lafayette (Census), London (postcodes.io), Puteaux (IGN) are street pins. No dated headcount: 11 offices.
- Genpact: "New York (HQ) 521 5th Ave, 14th Floor" (genpact.com/about-us/locations), Census street match; market cap
  $8.37bn end-2025 (companiesmarketcap, ticker G). Exchange not read on any page, so funding_note stays "Publicly listed
  company" (checker hint). Kraków and Lublin had no pin in known_pins and were dropped.
- Tech Mahindra: no techmahindra.com page labels an HQ (web search 1 found only third-party pages). HQ from its active,
  issued GLEIF record 3358005FZUZ1I25XQH69: "Plot No. 1, Rajiv Gandhi Infotech Park, Phase 3, Hinjewadi", Pune (the
  same address is on its contact page). Market cap $15.69bn end-2025. Offices from its contact page.
- LTM (LTIMindtree, renamed LTM Limited in 2026; site ltm.com): HQ from GLEIF 335800DY1I1WFHVV6T22 "L&T House, Ballard
  Estate, Mumbai". Borderline for a human: that is also its legal address (and L&T's building). Market cap $19.91bn
  end-2025. HQ only: ltm.com global-footprint page renders offices in script.
- Coforge: HQ from GLEIF 3358004YL9JGBNP4KF72 "Plot No. 13, Udyog Vihar Phase IV, Sector 18, Gurugram" (companiesmarketcap
  says Noida; GLEIF used). Market cap $6.24bn end-2025, $10.39bn end-2026. Offices from its global-presence page.
- Mphasis: HQ from GLEIF 335800NSYTIQLQKUYP62 (Bagmane World Technology Centre, Bangalore); its own contact page calls
  this address "Bangalore-Registered Office". Borderline for a human. Market cap $6.04bn end-2025. Offices from the contact page.
- Hexaware Technologies: HQ from GLEIF 335800ZHALNQ1Q2JCP43 (Ghansoli, Navi Mumbai; also on its investor page). Market
  cap $5.09bn end-2025 (just over the bar). "33,000+"/"35K+" employees are floors: null. HQ only (locations page is script-rendered).
- Reply: HQ from GLEIF 815600DAEFB0388F3521 (Corso Francia 110, Turin; also listed on reply.com/en/offices). Market cap
  $5.06bn end-2025, $5.57bn end-2026; ticker REY.MI. 13 offices from reply.com/en/offices.
- Booz Allen Hamilton: not in any known list. HQ from GLEIF 529900JPV47PIUWMA015 (8283 Greensboro Drive, McLean),
  Census street match. Market cap $10.52bn end-2025 (ticker BAH, exchange not read: checker hint). HQ only; no other
  sites pinned (mainly government work).
- Nomura Research Institute: "Headquarters Otemachi Financial City Grand Cube, 1-9-2 Otemachi" (nri.com/en/company/info.html),
  established 1965, NRI Group 16,894 employees as of March 31, 2026 (NRI alone 7,982). GSI street match. 24 offices
  from its group companies and offices map (city pins; address field holds the office or entity name, no street given).
- TISI (TIS Inc. merged with INTEC and became TISI Inc. in 2026): corporate data page gives Main Office 8-17-1
  Nishi-Shinjuku, founded April 28, 1971, 21,598 consolidated employees as of March 31, 2026, TSE Prime (3626). The
  offices page lists four "Head Offices" (Tokyo, Toyama, Nagoya, Osaka); Tokyo is the corporate data "Main Office". Market
  cap (as TIS) $7.59bn end-2025.
- BIPROGY: profile page gives Headquarters 1-1-1 Toyosu, established 1958, 8,801 employees (as of March 31, 2026,
  consolidated); regional HQs and offices as city pins. Market cap $3.37bn (below bar 1; bar 2 met).
- NS Solutions: company profile gives Head office Toranomon Hills Business Tower, established 1980, 10,276 consolidated
  employees (FY ended Mar. 2026). funding_note left null: Nippon Steel ownership and listing status not read on a page;
  a human may set parent Nippon Steel.
- ITOCHU Techno-Solutions (CTC): profile gives Head Office Kamiyacho Trust Tower, 4-1-1 Toranomon, founded 1972, CTC Group
  12,862 employees (as of April 1, 2026), ITOCHU 66.67% (parent ITOCHU). Borderline: its business lines start with system
  sales; segment table not read.

## Held for a human
- Kyndryl: full record in held_kyndryl.jsonl (HQ "Global Headquarters 1 Vanderbilt Avenue, 15th Floor, New York", Census
  match, 15 offices from its locations page, market cap $6.29bn end-2025). After the www pages were read,
  investors.kyndryl.com answered 403, so t.py marked kyndryl.com refused. By the rule "a firm whose own site refused us
  stays out", it was moved out of raw.jsonl. A human may restore it, since every fact came from allowed pages read
  before the refusal.
- Sopra Steria: market cap below bar; "51,000 employees" next to 2025 revenue is a round figure; GLEIF HQ is Annecy.
- Samsung SDS: HQ stated, market cap $9.22bn end-2025, but IT services vs logistics as the largest segment not checked.

## Refusals this run (in refused_hosts.txt)
globant.com (403), persistent.com (Radware bot-manager redirect, added by hand), kyndryl.com (403 on investors.),
alten.com (403), virtusa.com (403).

## Sources and reliability
- Firms' own profile, contact and location pages: reliable. GLEIF (api.gleif.org) active, issued records for HQ addresses
  where sites give none. Watch same-name traps: GLEIF's "Nomura Research Institute, Ltd." and "SAMSUNG SDS" hits were
  Indian branches or foreign entities; "Atos SE" resolved to a Hamburg entity (not used).
- companiesmarketcap.com: end-of-year market caps and tickers (exchange names are not printed on the page).
- Geocoders: US Census, GSI, IGN, postcodes.io. NRCan's locate endpoint answered a 302 (not followed).

## Not reached (leads)
- Atos (atos.net redirects to atos.ai; about page 404; market cap small, needs a dated headcount).
- Thoughtworks (private since 2024; no HQ statement or dated headcount found on about/contact pages).
- SCSK (Japanese site; English profile URL not found), Tieto (tieto.com about page had no HQ/headcount lines), Nagarro,
  Netcompany, L&T Technology Services, KPIT, Tata Elxsi, LG CNS, Stefanini, Publicis Sapient, Samsung SDS segment check.
- Offices for LTM, Hexaware, Booz Allen, NS Solutions, NTT DATA (HQ only now); Genpact's Kraków and Lublin need pins.
- Genpact and Booz Allen need a page naming their exchange (NYSE) to replace "Publicly listed company".
