# careers_tech5, wave 31 (08:27-08:38 UTC)

Method: work/probe.py and work/probe2.py (copies of wave 30's robots-aware probe; Greenhouse embed `job_board/js?for=` and
Workable markers added) read the careers pages of "no line" firms that earlier waves only failed on at the homepage step,
plus wave-25 lines that had a careers URL but no count. work/p2.py read boards; work/p4.py, p5.py, p6.py tried Greenhouse,
Lever and Ashby under each firm's obvious slug and kept a board only when 60%+ of its postings name the firm in their text.
City pins from ../known_pins.tsv; Karachi, San José (Costa Rica), Osasco and Cuiabá from English Wikipedia (4 requests,
3.2 s apart, no 429s). One web search budget unused (0 searches).

## Results
- careers.jsonl: 16 lines, all with counts read 2026-12-20.
  - Board linked from the firm's site: Veeam (Greenhouse veeamsoftware, 215), iFood (Greenhouse ifoodcarreiras, 80),
    Netskope (Greenhouse embed for=netskope, 132), Nuvei (Workable widget account nuvei, 57), Island (Greenhouse island,
    linked from island.io/open-positions pages, 23), Uber (Oracle Recruiting Cloud UberCareers behind jobs.uber.com, 915).
  - Board by slug + 60% naming rule: Toast 306, Coupang 647, ClickHouse 227 (Ashby), Anaplan 124, Smartsheet 80,
    Wellhub 73 (slug gympass), Harness 58 (harnessinc), Take-Two Interactive 41 (taketwo, 38/41 named), Paxos 26 (Ashby),
    GoStudent 22.
  - Lines for firms that had a line repeat its fields (careers_url, students_url); none had `programs`.
- review.jsonl: 12 records, 62 offices from boards (cities with 2+ on-site postings not in data/tech/tech_offices.csv):
  Veeam 20, Wellhub 8, Anaplan 8, Harness 7, Uber 4, Coupang 4, iFood 3, GoStudent 2, Smartsheet 2, Take-Two 2,
  Nuvei 1, Toast 1. Checker: 0 issues.
- rejected.tsv: firms checked and left out, with reasons.

## For a human
- Veeam's 20 new cities include sales-only locations (Riyadh, Karachi, Islamabad, Auckland, Jakarta: 2-5 postings each);
  check they are offices and not home-based reps.
- Coupang: jobs_total 647 = 660 board postings minus 13 under 'z-Test & Templates Only'. Taoyuan's 24 postings may be
  logistics-centre roles (Coupang Taiwan); Hyderabad/Taichung/Fukuoka have 2-4 postings each.
- Wellhub's location names are 'Country (City - Hybrid)'; hybrid roles were counted as on-site.
- Harness: 'Mountain View' had 2 postings alone and 3 shared with San Francisco.
- ClickHouse: no offices added (location names are mostly countries; Ashby remote flags not read). Paxos: nothing new.
- Take-Two's taketwo board is the corporate board only (Rockstar, 2K, Zynga labels have their own boards); Novato is 2K's
  home city.
- Uber's Oracle location facet lists only its top 10 entries (all US); jobs_by_city has the 5 city-level ones.
- jobs_early regex: whole words intern/internship/graduate/apprentice/trainee/campus/placement (first draft matched
  'International'; fixed before writing).

## Blocked / dead ends (new)
- Experian: SmartRecruiters API (api.smartrecruiters.com) robots.txt bars us. Allegro: SAP SuccessFactors only.
- 403s: revolut.com/careers, hexagon.com careers, careersatcoolblue.com, goflink.com, supermicro.com. Entain careers 404.
- Script shells with no board marker: jobs.amadeus.com, careers.swiggy.com, careers.deliveryhero.com, jobs.zalando.com,
  metacareers.com. Flipkart uses TurboHire; Wayfair a Paradox chatbot; Procore a Clinch site; ServiceNow Avature;
  Booking.com an internal iCIMS host; NetApp's Eightfold API answered non-JSON.
- No Greenhouse/Lever/Ashby board under obvious slugs: Grab, Wix, Check Point, Evolution, Sage, Fanatics, Flutter,
  WiseTech, Booking Holdings, Nemetschek, Embracer, Interactive Brokers, Mews, Moon Active, Whatnot, Nexthink, Rapyd,
  HiBob, BharatPe, Deel, Bending Spoons, Ualá, REA, Acronis, Highspot, Dream Sports, Dynatrace, Nutanix, Zepz, Bolt,
  Bilt, Glovo, Shopify, Arista, Software AG, CARS24, TradingView, Tradeshift, Upstox, Flutterwave, Nykaa, Unity, Paycom,
  ShareChat, Zerodha, Tipalti, Wayfair, Procore.

## Not reached
- Workday tenant guesses (t.workday) for Sage, Fanatics, Booking Holdings, Flutter, Dassault, Anaplan's own careers
  page, and SmartRecruiters-based firms (Ubisoft, Playtech, Experian: the SmartRecruiters API is robots-barred).
- "no line" firms without a careers URL (Webflow, Exabeam, Illumio, Adevinta, Guidewire, Clio, Personio, IFS, Getir,
  Nuvemshop, Futu, Pro Medicus, MPL) were not slug-checked; Chinese firms (JD, ZTE, Xiaomi, Baidu, Kuaishou, Dahua,
  Hikvision, OBIC) still need their own recruiting APIs.
