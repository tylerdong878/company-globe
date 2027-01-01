# Wave 63: tech_cov_ac (continuation of wv61/tech_cov_ab)

I started at 19:55 UTC and stopped at 20:23 UTC when the coordinator said to wrap up (usage budget). Every web request
went through tools/t.py's get(), census() and wiki(). scripts/pg.py is a copy of wave 61's pg.py: I pointed its tools
path at this folder, checked it with grep, and changed it to buffer each page's output so that threads no longer
interleave. txt.py, sec.py and geo.py are new, and wr1.py to wr4.py write the records. The extracts are in
scripts/s1-s10.out and scripts/a_*.out. I kept no raw pages, and dl/robots is cleared. I used 2 of 4 web searches, one
for the date of Outreach's Series G and one for Workato's Series E source. I started no background processes.

## Outcome
- raw.jsonl: 10 records (OneTrust, Sysdig, Outreach, Sapiens, Aiven, AvidXchange, PrizePicks, Workato,
  Accton Technology, Wiwynn). `python ../check_raw_tech.py raw.jsonl` reports 0 issues.
- rejected.tsv: 16 lines plus the header.
- review.jsonl: none.
- Most of the wave 15 "Not reached" list was already known or rejected. The names still open there (UKG, Freshworks,
  Klook, StockX, McAfee and others) are blocked as the earlier notes describe. This wave therefore went to new
  candidates of the same kind: private firms valued at $2bn or more since 2021, take-private deals, and listed firms
  with a market cap of $10bn or more.

## Sources and how reliable they were
- OneTrust: its own pages. /about-us/all-locations/ says 'US headquarters Atlanta, 505 North Angier Avenue' and gives
  the global hubs and satellite offices. /about-us/ says 'headquartered in Atlanta', names Kabir Barday as 'Founder',
  and its JSON-LD gives foundingDate 2016. A release of 2023-05-18 says 'raised $920 million in total funding at a
  $5.3 billion valuation'. The Census geocoder matched the Atlanta, New York, Chicago and San Francisco addresses.
- Sysdig: its own pages, served from webflow.sysdig.com. /contact-us says 'United States Headquarters 4000 Center at
  North Hills St Ste. 420, Raleigh'. The Series G release of 2021-12-15 says '$350M ... at $2.5B Valuation'. /about says
  'In 2013, Loris Degioanni founded Sysdig'. The Census geocoder found no match for the Raleigh address, so Raleigh has a
  city pin.
- Outreach: its own /company/contact page says 'headquartered in Seattle' and lists offices. /company/about says
  '$489M in funding', '$4.4B valuation after Series G financing' and 'started in early 2014 by four founders', but does
  not name them. The month of the round comes from techstartups.com, posted June 3, 2021.
- Sapiens: its own /contact-us/ page gives 'Headquarters Space House, 1 Kemble Street, London WC2B 4AN', and /about/
  says 'headquartered in London'. Its own release of 2025-08-13 says Advent's deal 'values Sapiens at an equity value of
  approximately $2.5 billion'. The completion on December 17, 2025, the founding in 1982 and the founders (Tsvi Misinai,
  Tuvi Orbach, Shai Sole) come from en Wikipedia. I did not open its cited source.
- Aiven: /about says 'Helsinki (HQ) Aiven Oy Antinkatu 1' and lists 11 offices. Its own release of May 11, 2022 says
  '$210M in its Series D at a pre-money valuation of $3B'. I found no founding year or founders, and en Wikipedia has no
  page for it.
- AvidXchange: its own careers page says 'our headquarters in Charlotte, NC', and its contact page gives 'AvidXchange
  HQ 1210 AvidXchange Lane'. Its releases of 2025-05-06 and 2025-10-15 say TPG and Corpay completed the deal, 'valued at
  approximately $2.2 billion'. /about says it was 'founded in 2000'.
- PrizePicks: its /about page says 'Headquartered in Atlanta, Georgia' and 'Founded by Adam Wexler and Jay Deuskar'.
  Its newsroom release of 2025-09-22 says Allwyn's 62.3% stake implies 'an upfront enterprise value of USD 2.5 billion'.
  A release of 2026-01-16 confirms the deal closed.
- Workato: /about_us gives 'Palo Alto (HQ) 1530 Page Mill Road' and 17 locations. CMSWire (Nov 18, 2021) reports a
  $200m Series E on Nov 10 'bringing the company's current valuation to $5.7 billion'. The Business Wire copy of the
  release is barred.
- Accton Technology: /contactus_address/ gives 'Headquarters ... No. 1, Zhihui 1st Rd., Zhubei City' plus R&D centres
  and offices, and its footer says 'since 1988'. companiesmarketcap.com gives a 2025 year-end market cap of $21.62bn
  (read 2026-12-31).
- Wiwynn: its global-operations page says 'Corporate Headquarters – Taipei, Taiwan' and lists offices in San Francisco,
  Seattle and Amsterdam. companiesmarketcap.com gives a 2025 year-end market cap of $25.44bn (read 2026-12-31).
- City pins come from ../known_pins.tsv. Holon, Katowice, Szczecin and Hod HaSharon come from their en Wikipedia pages.

## Borderline calls for a human
- PrizePicks: its founding year is left null because the sources conflict. /about says 2017, and the Allwyn release
  says 'Since it was founded in 2015'. Its valuation is an implied enterprise value of $2.5bn, not an equity value.
  Parent is set to Allwyn, which is not in our data. It is a daily-fantasy-sports firm, filed as consumer_internet
  (DraftKings, Flutter and Entain are already in the tech set).
- Sapiens, AvidXchange: both clear bar 2 through take-private deals ($2.5bn and $2.2bn), as KnowBe4 did. AvidXchange is
  filed as fintech, because payments are a large part of its business. Its only office is the HQ, since its careers
  page says the rest of its staff work remotely. Michael Praeger is called 'CEO & Co-Founder', but the other founders
  are not named, so founders is empty.
- Wiwynn: Wistron is probably its parent, but I read no source for that and Wistron is barred, so parent is null.
  Accton and Wiwynn are filed as big_tech: they are hardware makers of network gear and servers, like the EMS and ODM
  firms already in the set. Their plants are left out because they are factories, not offices.
- Workato: only Vijay Tella is named as co-founder, so founders is empty. Its total of 'more than $420 million' is a
  floor, so funding_usd_bn is null.
- OneTrust: employees is null. /about-us gives '2,000 Employees' undated, and the 2023 release says '1,500 employees'.
  The 2023 release also called Atlanta and London co-headquarters, but the current pages say Atlanta.
- Outreach and Workato now market themselves heavily as AI products. Both were founded as SaaS (2014 and 2013), so I
  kept them in tech.
- Sysdig's Rome office and the coworking or WeWork addresses at Aiven, Workato and Outreach (Hyderabad) are city pins.
- Exactly-$2bn cases were rejected as Olo was: Verint (enterprise value of $2bn) and Cloudinary ($2b secondary).
- Rejected only because no page calls a city the headquarters: Flock Safety ($7.5bn), project44 ($2.7bn), o9 Solutions
  ($3.7bn) and 6sense ($5.2bn). Each has an own-source valuation. A human may accept a release dateline or structured
  data instead.

## Blocked or refused
- These answered HTTP 403 and are recorded in refused_hosts.txt: whoop.com, vultr.com, 6sense.com (after two pages),
  fenwick.com, masterclass.com, network.ae.
- These were left alone because of robots.txt: cms.bottomline.com (robots denies the /about pages and the releases)
  and www.eruditus.com (no robots answer, status 522). businesswire.com is on the standing bar list.

## Not reached
- Listed firms where a companiesmarketcap check may settle bar 1, or headcount bar 3, and which I had not checked
  against the known lists or prior rejections when I stopped: Celestica, Sanmina, Plexus, Fabrinet, Benchmark
  Electronics, Venture Corp, BYD Electronic, Dixon Technologies, Foxconn Industrial Internet, Equifax, TransUnion,
  Verisk, Lumine Group, Kingsoft Office (WPS; the companiesmarketcap slug 'kingsoft-office' is 404) and Goertek (slug
  'goertek' is 404).
- Take-privates and acquisitions since 2021 worth $2bn or more: RealPage (Thoma Bravo, $10.2bn in 2021;
  realpage.com/sitemap.xml and /about-us/ are 404), SimCorp (Deutsche Börse, 2023), Fortnox (EQT, 2025), SUSE (EQT
  buyout) and Inovalon.
- Private firms valued at $2bn or more since 2021, all unread: Docker ($2.1bn; /company/ gave nothing), GOAT, Ironclad,
  Greenlight, Current, Dialpad (its about page gives founders Craig Walker and Brian Peterson, founded 2011,
  '1 k+' employees and '12 Global Offices', but I read no valuation and it brands itself 'AI-powered'), Lendable
  ('founded Lendable in 2014', valuation unread), Rapido, Sourcegraph (robots ban), Iterable ($2bn, exactly the bar).
- upGrad: its own page gives only 'a valuation of $1.2B' in 2021, and I did not look further.
- Earlier carry-overs still open: UKG, Discord, Framer, Clip, Aptos Labs, Ola, Freshworks, Klook, StockX, McAfee.
