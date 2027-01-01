# profiles_tech3, wave 30: notes

## Method
- Started from wave 25's "Not reached" list. Firms in targets.tsv that no earlier round had written or rejected (36) were
  read first from their own sites with work/own.py (robots-aware tools/t.py, 1-2 pages per firm, 14 threads): candidate
  product and founder names were kept only when found verbatim in the page text; JSON-LD foundingDate / founder /
  numberOfEmployees blocks were read too. work/r2.py and work/r3.py fetched follow-up pages and printed the text around
  each match, so names could be checked in context before writing.
- Wikipedia /wiki/ pages only, one request per 3.5 s, sequential (about 35 requests in all, no 429s). Infobox rows parsed
  in code (work/r2.py, r3.py, r4.py). Raw HTML was not kept; work/*.jsonl hold only short extracts.
- No web searches used.

## Results
- review.jsonl: 9 records (products 5, founders 2, employees 2, founded 1). Checker: 2 flags (Booking.com founders on a firm with a parent;
  Kraken founded change 2017 -> 2016), both explained below.
- rejected.tsv: firms checked and left out, with the page and reason.

## Sources and reliability
- Own sites (good): adyen.com product pages, corpay.com homepage menu, booking.com about page JSON-LD,
  fulltruckalliance.com homepage, qonto.com about JSON-LD, ztgame.com (Giant Network's game site), rappi.com.mx menu.
- pt.wikipedia QuintoAndar infobox (founders, employees "3,000 (2026)"): secondary source, dated in the infobox.

## For a human
- Booking.com founders ["Geert-Jan Bruinsma"]: check.py flags "founders on a division" because our record has parent
  Booking Holdings. Booking.com was founded on its own in 1996 and acquired later, so under the task rule (acquired firms
  keep their founders) it was kept. The name comes from the founder Person node in the JSON-LD on booking.com's about page.
  Drop the record if the merge treats every firm with a parent as a division.
- Full Truck Alliance products written in pinyin ("Yunmanman", "Huochebang"); the page shows 运满满APP / 货车帮APP.
  Giant Network products kept in Chinese as written on ztgame.com (征途, 征途2, 原始征途, 球球大作战, 超自然行动组). Pick one
  convention for Chinese product names.
- Qonto employees 1700 comes from the numberOfEmployees field in the about page's JSON-LD (no date given in it);
  previous value 1600.
- QuintoAndar employees 3000 is from Wikipedia, not a firm statement.
- Rappi products "Turbo Fresh" and "Rappi Travel" are menu names on rappi.com.mx (the Mexico site).
- Topicus.com: about page says "Since it was founded in 1995", but the sentence appears to describe Constellation
  Software; founded not set.
- Verisign: the about page names its .com and .net registry services; top-level domains were not used as product names.
- Corpay and Software AG / Trip.com / Fiserv / HP Inc. / Motorola Solutions: Wikipedia infoboxes give headcounts
  (Corpay 11,800 undated; Trip.com 43,574 (2025); Fiserv c. 38,000 (2024); HP Inc. c. 55,000 (2025); Motorola Solutions
  23,000 (2025)) but these are not firm statements; not written.

- Kraken Technologies: founded changed 2017 -> 2016 from its own about page ('founded in 2016 as part of Octopus Energy');
  founders not set because our record gives Kraken a parent (Octopus Energy) and it began as a unit of it; the page
  calls James Eddison 'Chief Technology Officer & Co-Founder' if a human wants to revisit.

## Blocked / unreadable this round
- 429: personio.com, ifs.com/about (not retried). 403: ropertech.com/our-businesses.
- 404: island.io/company, quintoandar.com.br/sobre, kavak.com/mx/quienes-somos, drivewealth.com/about.
- JS or no matching text: kraken.tech, mambu.com, glovoapp about, traderepublic.com about, ir.jdhealth.com.
- trendyol.com about redirects to a country selector.
- en.wikipedia 404 for: Island_(company), Island_(browser), DriveWealth, QuintoAndar, ICapital_Network, Topicus.com, Obic,
  PointClickCare, Highspot, Checkr, Doctolib, Faire_(company), Flix_(company).
- WiseTech_Global, Strava, Kavak Wikipedia pages loaded but the infobox parser found no rows.

## Not reached
- Products for Kraken Technologies, Mambu, Personio, Trade Republic, Zilch, Glovo, Trendyol, Nuvei, iCapital, JD Health,
  Back Market, GoStudent, Qonto, Constellation Software (operating groups only), Roper Technologies (403), IFS (429).
- Founders for Trip.com, Fiserv, WiseTech Global, Highspot, Checkr, Doctolib, Faire, Strava, Flix, Corpay, iCapital,
  DriveWealth, OBIC; founded for Topicus.com, PointClickCare, Island, DriveWealth, Kavak, ShareChat,
  Ualá. Guazi (no website) and Xiaohongshu (robots-barred) skipped. Cloud Software Group and Adevinta (formed by merger /
  spin-off) need no founders.
