# consumer_cov_2 notes (wave 72)

Scope: new consumer firms in retail, food, personal care and fashion. Written to raw.jsonl by scripts/build.py from scripts/data.py.

## Bars used
- Cap bar: companiesmarketcap.com yearly tables (KDP, AB InBev, Constellation Brands, e.l.f., Cencosud).
- Revenue bar: the firm's own stated revenue with its year, in funding_note.
- Staff bar: exact figure with a date on the firm's own page or report.

## Records to look at (medium confidence or a judgement call)
- Constellation Brands: city pin only (the Census geocoder matched W Broad St for 50 E Broad St). Cap table read: USD 24.26bn end-2025.
- CHS, Lantmännen: farm-supply cooperatives. Lantmännen's largest division is Agriculture (MSEK 26,537, about 42% of 2025 sales), kept under food_drink with the agribusiness tag. CHS segment revenues were not read.
- fenaco: retail was its largest segment in 2025 (CHF 2.30bn of 7.21bn), so it is filed under retail.
- Hilton Foods: its 2025 annual report shows 5,315 production plus 1,587 administration average monthly employees; the total was not read, so employees is null. It passes the staff bar on those figures. GLEIF headquarters is Huntingdon.
- Itoham Yonekyu: its page lists staff per legal entity at 31 March 2026 (1,018 + 1,064 + 810 + 608 + 1,229 + ...), above 2,000 in sum; no group total read, so employees is null.
- Life Corporation: two head offices, Osaka and Tokyo; Osaka is listed first and is used as HQ.
- Goldwin: Tokyo head office used as HQ; its registered head office is in Oyabe.
- Regular-staff figures only, part-timers left out because they are converted to full-time equivalents: Valor Holdings (10,537 at 31 March 2025; part-timers 21,041), Kusuri no Aoki (5,627, year to May 2025), Xebio (2,506 at 30 September 2026), Fuji supermarkets (6,681 at end February 2026), Tokyu Store (2,152 at end February 2026).
- Figures that include part-timers: Kosé, Life Corporation (not stated), Aoyama Trading (31 March 2025), Aeon Hokkaido, Seijo Ishii, Satudora, Akachan Honpo, Fuji Yakuhin.
- Sazaby League also runs cafes and restaurants; its segment split was not read, so its category is medium confidence.
- UCC Ueshima Coffee: staff and revenue are for the whole UCC group (group companies page); the HQ is that of the Kobe operating company.
- Savencia: 26,413 is from its 2024 report. Maxima Grupė: 2025 revenue of EUR 6.35bn includes Stokrotka and T Market, sold at the end of 2025.
- Lidl: EUR 140.2bn is store revenue; parent Schwarz Group is not in the dataset (its HQ page was not found in an earlier wave).
- Robinsons Retail: staff from its 17-A filing with the Philippine SEC, on its own site (not US SEC).
- Full-time equivalents are not headcounts, so employees is null for Dr. Oetker (16,784), Bell (12,644), Südzucker (18,188). Bell and Südzucker are listed and have no cap or revenue bar; they pass on a dated FTE figure above 2,000, as decided in wave 60.
- Tereos: GLEIF gives Rue de Senlis without a number, so the pin is the town centre.
- Founders, years and tickers left empty unless a page or Wikipedia article read gave them.

## Checker
The remaining "no bar shown" lines are caused by the checker not reading DKK, CHF, CAD and SEK amounts (Bestseller, fenaco, Agropur, Lantmännen), or by the null headcount (Itoham Yonekyu).

## Held
Howdens (trade kitchens: scope), Federated Co-operatives (energy may be the largest line), Dairy Farmers of America (revenue without a year), Albertsons, Macy's, Walmex, BBB Foods, Pop Mart, Smoore, Yanjing (cap passes, no usable HQ source), Umios (staff undated), Salling, Reitan Retail, Auchan, Kaufland, Mercator, Morrisons (HQ sourced, no dated figure).

## HQ sourced in GLEIF, bar not checked or not shown
Südzucker peers and others: Coop Norge, Coop Danmark, Coop Sverige, Tirlán, McCain, Land O'Lakes, Southern Glazer's, Hy-Vee, C&S Wholesale, QuikTrip, Perdue, Amway, Simplot, Storck, OTB, Oniverse, Eurospin, Mahou, Globus, Douglas, Hornbach, Ceconomy, Spar Austria, Cooperl, Terrena, Agrial, CCU, Minerva, Sigma, Coamo, Liverpool, Alpargatas, Monde Nissin, FairPrice, Foodstuffs North Island, AWL Agri, BUA Foods, Patanjali, United Breweries, Aditya Birla Fashion, Skims, Alo, Cosun, Conad, Les Mousquetaires, Armani, Dolce & Gabbana, Benetton, Bata, Jollibee.

## Useful lead
Japanese company-profile pages usually give a head office and a dated consolidated headcount on one page. Japanese Wikipedia infoboxes give the official site. Many mid-size Japanese retailers and food makers are still unread.

## Refusals
See refused_hosts.txt. Web searches used: 2 of 3.
