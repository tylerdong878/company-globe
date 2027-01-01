# profiles_tech6, wave 33: notes

## Method
- Started from wave 32's "Not reached" list and the targets that earlier rounds had tried only on a homepage or
  Wikipedia. Own sites read with tools/t.py (robots-aware) in threaded scripts (work/own.py, ctx.py, own3.py ... own6.py):
  each counts "<Brand> <Capitalised Name>" phrases and prints the text around each candidate name, so every product
  or founder written was seen in context on the firm's page. Only short extracts are kept in work/*.jsonl; no raw
  pages saved.
- Wikipedia /wiki/ pages only, sequential, 3.5 s apart (work/wiki.py; 12 requests, no 429s): little usable (see below).
- No web searches used. The run was paused at 09:27 by the usage limit and resumed 13:12 (new deadline 13:36).
- Raw downloads: none kept; the robots.txt copies t.py saved in dl/robots/ were deleted at the end.

## Results
- review.jsonl: 28 records (products 22, founders 4: Netlify, ClickHouse, Pleo, Pendo; founded 4: Squarespace,
  Pleo, Kraken Technologies, ShareChat). Checker: 0 issues.
- rejected.tsv: 47 rows (firms checked this round and left out, with page and reason).

## Sources and reliability
- Own sites (good: menus, product lists, about/timeline pages): wix.com/about/us, zendesk.com/pricing,
  mews.com/en/products, algolia.com/products, tylertech.com/products, jackhenry.com, mirakl.com, bitpanda.com/en,
  cegid.com/global, squarespace.com/about/company, netlify.com/about, clickhouse.com/company/our-story, rapyd.net,
  pleo.io/en/about, sage.com/en-gb/products and /en-us/products, veeam.com/products/veeam-data-platform, jfrog.com,
  tradeshift.com, n26.com/en-eu, everpuredata.com, tradingview.com/about, comarch.com, kraken.tech/about, zilch.com/uk,
  corpay.com, goodleap.com, sharechat.com/about (timeline), pendo.io/about (leadership).
- Wikipedia: Checkr, Faire_(company), Highspot, Island_(company) are 404; Strava, Kavak and Odoo infoboxes gave no
  Founded/Founders rows to our parser; Booking.com Founded 1996 (same as ours).

## For a human
- Netlify founders written as ['Mathias Biilmann', 'and others']: the about page calls him 'Co-founder, CEO' and names
  no other co-founder (Christian Bach is not on the page).
- Tyler Technologies products are names from its product list without the Tyler prefix (Enterprise ERP, ERP Pro,
  New World ERP, Tyler Drive, Versatrans).
- Algolia: 'Agent Studio' and 'Merchandising Studio' are product-menu names without the Algolia prefix.
- Zendesk: 'Zendesk Resolution Platform' (the platform the products are built on) left out.
- Jack Henry: 'Banno Digital Toolkit' and 'jXchange' come from a developer-event blurb on the homepage; 'Jack Henry
  Marketing Center' (free marketing materials) left out.
- Squarespace products: Acuity Scheduling, Bio Sites, Unfold from the 'From Squarespace' menu; Squarespace Domains and
  Squarespace Commerce from the timeline.
- Qonto: about page timeline says '2017 Founded in France - Qonto launches'; our founded is 2016. Not changed.
- Kraken Technologies founded changed 2017 -> 2016: kraken.tech/about says 'We were founded in 2016 as part of
  Octopus Energy'. No founders written (a unit of Octopus Energy in our data; the page calls James Eddison 'CTO &
  Co-Founder').
- ShareChat founded 2015: the timeline has '2014 November: The three co-founders identified...' and '2015 January:
  Incorporated Mohalla Tech Pvt Ltd'; 2015 (incorporation) written.
- Pendo founders: the leadership list calls Todd Olson, Erik Troan and Rahul Jain each 'Founder'; no 'and others'
  added (the page gives no founder count). Other sources may name a fourth founder; a human may check.
- Zilch products are its three plans from the footer menu (Zilch Classic, Zilch Up, Zilch X).
- GoodLeap products only two (Origin, GoodLeap Pros apps); TradingView only two (Supercharts, Pine Script).
- Everpure products are Pure Storage's product lines as Everpure's menu names them (FlashArray, FlashBlade,
  Portworx, Evergreen//One).
- Cegid: '5,000 employees in 20 countries' on cegid.com/global matches our 5000.

## Blocked / unreadable this round
- robots: strava.com/about. 403: ericsson.com/en/portfolio. 404: adyen.com/our-solution, veeam.com/products.html,
  evolution.com/our-brands, tipalti.com/products/ and /platform/, jfrog.com/about-us/, mews.com/en/platform,
  comarch.com/products/, wisetechglobal.com/about-us/, manh.com/our-company, quintoandar.com.br/sobre.
- JS or no text: faire.com/about, group.bitpanda.com/about-us.
- robots (batches 3-6): about.rappi.com, cgm.com/corp_en/ (CompuGroup Medical). 403: coolblue.nl/en/about-us.
  404: evolution.com/about-us, jfrog.com/leadership, checkr.com/company/about, fiserv.com .../our-history.html,
  icapital.com/about/ and /company/, kavak.com/mx/quienes-somos, highspot.com/company/, island.io/company,
  topicus.com/about, about.doctolib.com/en/, group.trip.com/about-us/. No text: about.doctolib.com, evolutionab.com.

## Not reached / still open
- Products: Revolut, Delivery Hero, NetApp, GoDaddy, Roper, Hexagon, Ericsson (403); Check Point (202); IFS,
  Contentful, SentinelOne, Personio (429, not retried); Mambu, Trade Republic, Trendyol, Advantech, Amadeus (JS);
  KE Holdings, JD Health, Alibaba Health, Century Huatong, Giant Network, Full Truck Alliance (Chinese sites);
  Adyen, Tipalti, Evolution AB, Playtech, Procore, Cvent, Nexthink, Contentsquare, Nuvei, Mollie, Glovo, Rappi,
  Blockchain.com, Wealthsimple, Qonto, Pleo, Kraken Technologies, DriveWealth, Back Market, Embracer, Prosus,
  Constellation Software, Broadridge, Worldline, Nexi, DATEV, Epic Systems, Nubank, Cato Networks, Checkout.com.
- Founders: Fiserv, Corpay, Trip.com Group, Highspot, Checkr, Faire, Flix, iCapital, 1Password, Software AG, JFrog,
  Manhattan Associates, WiseTech Global, QuintoAndar, Strava, Doctolib, DriveWealth and the corporate formations.
- Founded: Topicus.com, PointClickCare, Island, DriveWealth, Kavak, Upstox, Carta, Grafana Labs, Odoo, Checkr, Clio,
  Faire, Highspot, Guazi, Doctolib, Pendo.
