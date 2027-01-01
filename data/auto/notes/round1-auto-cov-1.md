# auto_cov_1, wave 65 (auto dataset, first round)

Short run (21:30-21:50 UTC). 7 records in `raw.jsonl` (checker: 0 issues): Toyota, General Motors, Volvo Group,
Continental, CATL, Samsung SDI, Volkswagen. 11 refusals in `rejected.tsv`.

## Sources and reliability
- Firms' own pages (high): Toyota company profile (head office, Tokyo and Nagoya offices, founding date,
  consolidated headcount 390,927 as of 2026-03-31); gm.com FAQ ("GM is headquartered in Detroit, Michigan");
  volvogroup.com about page ("headquartered in Gothenburg", founded 1927) and homepage ("Around 99,000 employees at the
  end of 2025"); continental.com figures page ("*Headquarters in Hanover", founded 1871); catl.com contact page
  ("Headquarters Address No. 2, Xingang Road ... Ningde").
- companiesmarketcap.com (fetched 2026-12-31): automaker ranking page (Toyota $260.7bn, GM $76.2bn) and company pages
  ("As of December 2026": CATL $149.34bn, Continental $16.64bn, Volvo Group $67.49bn). All clear bar 1.
- English Wikipedia infoboxes: founders and founding years only (Toyota, GM, Volvo Group, CATL), and Ningde's city
  centre (wgCoordinates). Wikipedia headcounts were not used (cited sources not opened).
- Samsung SDI: own about page (founded 1970, 26,090 employees in 2025) and global-network page ("HQ Yongin Giheung
  HQ", Suwon SDI R&D Center, Cheonan and Ulsan plants); market cap $11.57bn (companiesmarketcap, December 2026).
  Overseas sites on that page (Auburn Hills, San Jose, Cambridge MA, Europe, Asia) were not added for lack of time.
- Volkswagen: own investor page ("The Volkswagen Group, headquartered in Wolfsburg"); market cap $36.9bn
  (companiesmarketcap automaker ranking, 2026-12-31); founded 1937 from Wikipedia; founders left empty (Wikipedia
  names the German Labour Front, an organisation); Wolfsburg city centre from its Wikipedia page.
- City pins from `../known_pins.tsv` (Toyota, Tokyo, Nagoya, Detroit, Gothenburg, Hanover); Ningde from its Wikipedia page.
  No geocoder used; all pins are city precision, with street addresses kept where the firm gives them.

## Borderline calls for a human
- Volvo Group `employees` 99,000 is the homepage's dated "Around 99,000 employees at the end of 2025"; null it if
  dated approximate figures are not accepted (notability rests on the $67.49bn market cap anyway).
- General Motors has a military-vehicle line (GM Defense): tagged `military_vehicles`, HQ office only, employees null
  (own page gives only "More than 90,000 employees").
- Continental: employees null (own page: "currently employs around 76,000", undated). Founders left empty (Wikipedia
  names only "Hanover-based industrialists and bankers"). Description reflects the post-2025 tyres and industrial
  (ContiTech) group as its own figures page describes it.
- CATL: employees null (no own-site figure read). Native name left null (not read from a source).

## Held: market cap or headcount found, but no own page calling an address the headquarters
- Mercedes-Benz Group (only the site footer "Mercedes-Benz AG, Mercedesstraße 120, 70372 Stuttgart").
- Daimler Truck (only the provider/legal notice: Fasanenweg 10, 70771 Leinfelden-Echterdingen); market cap $38.55bn
  (companiesmarketcap, December 2026).
- Bosch (own facts page: 412,800 associates worldwide, as in 2025; HQ Gerlingen not stated on pages read).
- LG Energy Solution ($64.57bn), Magna ($15.57bn; "152,000+" is a floor), BorgWarner ($9.83bn), Michelin
  ($23.15bn): caps from companiesmarketcap, December 2026; HQ pages not found in time.
- Valeo: market cap $3.09bn (December 2026) is below the bar; needs a 2025/2026 date at $5bn+ or a dated headcount.
- ZF: own homepage "approximately 153,000 employees ... sales of €38.8 billion in 2025"; HQ statement not found.

## Blocked
- 403 (domain now in refused_hosts.txt): ford.com, stellantis.com, paccar.com, denso.com, xiaopeng.com, nio.com,
  lixiang.com, forvia.com, schaeffler.com.
- No robots.txt answer (stay away): bmwgroup.com, global.nissan.
- Many own pages render client-side and gave no HQ text: global.honda profile, hyundai.com, worldwide.kia.com,
  renaultgroup.com contact, aptiv.com contact, lear.com, borgwarner.com, michelin.com, rivian.com, magna.com.

## Not reached
BYD (CompanyIntro 404; homepage gave no HQ text),
Hyundai, Honda, Mercedes-Benz, BMW, Tesla, Geely, SAIC, Kia, Renault, Bosch, ZF, Magna, Aptiv, LG Energy Solution,
Daimler Truck, Rivian; and every firm after the TASK list (Hyundai Mobis, Aisin, Valeo, Lear, BorgWarner,
Michelin, Bridgestone, Panasonic Energy, SK On, Gotion, EVE Energy, Traton, Iveco, Isuzu, Komatsu, Deere, CNH, Kubota,
Maruti Suzuki, Tata Motors, Mahindra, Suzuki, Subaru, Ferrari, Porsche, Great Wall, Chery, Seres, Changan, Zeekr,
Leapmotor, Polestar, Lucid, VinFast, Hesai, RoboSense, Hertz, Avis Budget, Sixt, ...). Offices beyond the HQ (regional
HQs, R&D centres, plants) were not added for any firm except Toyota (Tokyo and Nagoya offices).
- Ride-hailing note: none met.
