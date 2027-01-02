# wave 74, consumer_cov_3: notes

Deadline used: 16:25 UTC on 2027-01-02 (earlier ones were 22:25 on 01-01 and 03:18 on 01-02). Web searches used: 3 of 3.

## How firms were found
- First pass: Japanese Wikipedia infobox, then the firm's own company-profile page. Wikipedia returned an empty reply at 02:44 UTC on 01-02, just as the network dropped. It is in refused_hosts.txt and was not contacted again, so about 200 of the last 203 titles (scripts/c6.txt) were never looked up.
- Second pass: links printed on the member lists of the National Supermarket Association of Japan (super.or.jp) and on group-company pages of parent firms (Aeon, Tsuruha, York Holdings, Valor, Takashimaya, Odakyu, JR West, Kose and others). No URL was guessed.
- Headcounts come from the firms' own pages. Addresses are geocoded with GSI (Japan), Census (US) and postcodes.io (UK).

## Size evidence for the seven flagged records
- Ito-Yokado: revenue JPY 1,176bn (FY Feb 2025). Its 23,890 staff figure includes full-time equivalents, so employees is null.
- Paloma: revenue JPY 1,178bn (2025). Maspex: revenue PLN 15.5bn (2025); the checker does not read PLN and still prints a line for it.
- Aeon Fantasy (7,974), Kakiyasu Honten (2,727), Can Do (559 + 3,620) and Gourmet Kineya (3,833): only full-time-equivalent figures exist. They are dated and above 2,000, and are quoted in funding_note with employees null. Earlier waves treated such cases both ways. **Coordinator's call: keep or drop these four.** No further firm was added on full-time equivalents alone; those leads are in rejected.tsv and could come back if the four stay (Universe, Uoroku, Halloday, Chubu Foods, Drug Yutaka and others).

## Borderline records
- Regular and part-time staff added together by me: Bookoff, Halows, Genky, Compass Group Japan, Hard Off, Fujio Food, Prime Delica, Co-op Mirai, Qol, Village Vanguard (2,011, just over the bar), Ichiran (802 + 10,846), Marukyo (491 + 4,589), G-Foot (726 + 2,650), Kyorindo (1,653 + 29 + 3,999).
- Part-timers averaged or temporary staff included by the firm: VT Holdings, Dynam, DD Group, Kenko Mayonnaise, Giraud, Tomato & Associates, RNT Hotels.
- Headcount dates before 2026: Nishimuta (Dec 2024), Compass Group Japan (Sept 2024), DD Group (Feb 2025), MI Food Style (Apr 2025), Takara MC (Nov 2025), RNT Hotels and Wismettac (Dec 2025).
- Subsidiaries with their own site, head office and staff figure are added as divisions, for example My Basket, MEFOS, Denny's Japan, Loft, Drug Eleven, Kyorindo, Albion and ANZCO Foods.
- ANZCO Foods: "$1.85b turnover in 2025" is read as NZD, about US$1.1bn, only just over the bar. Its 3,100+ staff is a floor and was not used.
- Mizkan: revenue JPY 313.1bn (FY Feb 2026). Group staff is "about 3,470", so employees is null.
- Nihon Shokken, Genky, Tenmaya, Paloma, Fuji Oil, Prime Delica, Marukyo, Entetsu Store, Takara MC and Aeon Food Supply have head offices at plants, shops or depots: city pins, address null.
- Category doubts: Fuji Oil (ingredients), Duskin (cleaning and doughnuts), Arata and Nishimoto Wismettac (wholesale, filed under retail), Maruhan and Dynam (pachinko, filed under leisure_home).
- Nishimoto Wismettac: only offices that look like offices were added. Most of its other US and overseas sites look like warehouses. The Santa Fe Springs one is its US headquarters and may share a depot.
- Loft is named "Loft (Japanese retailer)" because known_tech.tsv has The Loft; Paloma is "Paloma (appliances)" because of Paloma Partners.
- Yen converted at about 155 per USD. GSI sometimes matches only the block, not the building number.
- City pins for places missing from known_pins.tsv use GSI's municipality point.

## Own slips
- The crawlers followed a few links off the firm's own domain (cookiedatabase.org, dailymotion.com, verwandt.de, my.ebook5.net, prtimes.jp, job.mynavi.jp, finance.logmi.jp). Nothing from those pages was used.
- Two crawls kept running until about 22:36 UTC on 01-01, past the first deadline.
- meiji.co.jp was opened from a link although meiji.com had refused us in an earlier wave; nothing was used.
- tsuruha.co.jp and a few other group sites were opened although the parent is already known; nothing was added twice.

- Four crawls left an idle process behind; I stopped my own four by process id at about 16:12 UTC on 01-02.

## rejected.tsv
The first 366 rows are leads judged one by one. The rows below them, with a domain in square brackets, were written by script from the association and group-company lists: one automated read of up to four pages each, so "no staff figure on the pages read" there is a weak rejection.

## Not reached
- About 200 Japanese titles in the last Wikipedia list (restaurants, hotels, sports clubs, apparel, drugstores, furniture).
- Armani, Dolce & Gabbana, Ravensburger, Zwilling, Nando's, David Lloyd Leisure.
