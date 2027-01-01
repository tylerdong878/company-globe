# profiles_tech2, wave 25: notes

## Method
- No Wikipedia this round (prior round hit 429s); firms' own sites only, via tools/t.py (robots-aware).
- work/own.py (rounds 1-3: own.jsonl, own2.jsonl, own3.jsonl) fetched 1-2 own-site pages per firm (products, about,
  company, history pages) and checked which candidate product / founder names actually appear in the page text, plus
  "founded/since ... YYYY" sentences. Only names found verbatim on the firm's page were written; founders only where
  the page calls the person a founder/co-founder. Raw HTML was not kept.
- Products capped at 5 (check.py limit). Generic phrases (e.g. "Project Management", "Managed investing",
  "Experience Analytics") and country units (Nu Mexico, Nu Colombia) were not used.

## Results
- review.jsonl: 25 records (products 18, founders 6, founded 3). Checker: 0 issues.
- rejected.tsv: firms checked and left out, with the page URL and status.

## Blocked / unreadable
- robots.txt disallows: cgm.com (CompuGroup Medical), strava.com.
- 403: hexagon.com, revolut.com, netapp.com, godaddy.com, clio.com, investors.ke.com, investors.trip.com, getir.com,
  deliveryhero.com/brands/. 429: sentinelone.com, contentful.com. 202 challenge: checkpoint.com.
- JS-rendered (200 but no product text): amadeus.com, broadridge.com, infor.com/products, epic.com/software,
  nexigroup.com, playtech.com, celonis.com, catonetworks.com, cvent.com, mews.com, visma.com, about.allegro.eu,
  motorolasolutions.com history page, faire.com/about, about.doctolib.com, grafana.com/about.
- 404 at the URLs tried: corporate.zalando.com/en/company, wisetechglobal.com/about(-us)/, flix.com/company,
  group.trip.com/about, hp.com history page, softwareag.com history page, odoo.com/page/history, highspot.com/company/.

## For a human
- Pendo: about page lists Todd Olson, Erik Troan, Rahul Jain as "Founder/..."; other sources also name Eric Boduch as
  a co-founder, but he is not on the page, so he was not added.
- Netlify: page names only Mathias Biilmann as "Co-founder, CEO", so founders = ["Mathias Biilmann", "and others"]
  (Christian Bach not on the page).
- Carta: founders are given as founders of eShares (Carta's former name). The timeline also suggests August 2012 for
  founding, but dates and events are laid out in separate columns, so `founded` was not set.
- 1Password: board list calls Sara Teare "Founder"; Dave Teare / Roustem Karimov / Natalia Karimov not on the page; not set.
- Manhattan Associates founded 1990 from "In 1990, five technology experts ..." on manh.com/about-us (the firm's
  origin story); founders are not named there.
- Flix: corporate.flix.com says "Launched in 2013 in Munich"; our record says founded 2011 (FlixBus company formed 2011,
  service launched 2013). Not changed.
- Ericsson products: "Cloud RAN" and "Dual-mode 5G Core" are as written on ericsson.com/en/portfolio.
- Embracer homepage names "Coffee Stain" and "Fellowship Entertainment" (operating groups, not products); not used.

## Not reached
- Most targets below position ~50 in targets.tsv, and products for KE Holdings, Delivery Hero, Hexagon, Infor, Zalando,
  Amadeus, Broadridge, Worldline, Nexi, Epic, Revolut, Nubank, Advantech, Flink, Topicus, Embracer, Playtech, Kingsoft,
  Check Point, Zendesk, Adyen (JS sites / blocks above). Founders for Trip.com, Fiserv, Motorola Solutions, HP Inc.,
  WiseTech Global, Flix, Software AG, Highspot, Checkr, Doctolib, Faire, Strava were not found on readable own pages.
