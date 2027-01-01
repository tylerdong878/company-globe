# profiles_tech7, wave 34: notes

## Method
- Started from wave 33's "Not reached" list, skipping firms already in prior-output-* files.
- Own sites read with tools/t.py (robots-aware) in threaded scripts in work/: own.py (brand-phrase counts and candidate
  context), ctx.py / ctx3.py / ctx4.py / ctx7.py / ctx8.py (wider text context around named candidates), links.py /
  links2.py / r6.py (link texts of menu links whose href contains /products/, /platform/, /solutions/, /brands/: this
  found product menus that earlier rounds' brand-phrase counting missed, e.g. Playtech, Nexthink, Highspot,
  PointClickCare), press.py (press-release boilerplate). Only short extracts are kept in work/*.jsonl; no pages saved.
- Wikipedia /wiki/ pages only, one sequential thread, 3.5 s apart (about 21 requests, no 429s).
- Web searches: 3 of 3 used, each restricted to the firm's own domain (checkr.com, highspot.com, faire.com) only to
  find the page; every fact written was then read on that page with t.py.
- Raw downloads: none kept; robots.txt copies in dl/robots/ deleted at the end.

## Results
- review.jsonl: 16 records (products 13, founders 4, founded 2). Checker: 0 issues.
  - products: Upstox, Clio, Revolut, Nubank, Worldline, Checkout.com, Verisign, Nexthink, Playtech, Nexi, Highspot,
    PointClickCare, Faire.
  - founders: Software AG, Highspot, Checkr, Faire. founded: Checkr 2014, Guazi 2015.
- rejected.tsv: 39 rows.

## Sources and reliability
- Good (own-site menus and about pages): upstox.com (+/about/), clio.com/about, revolut.com, nu.com/en/about and
  /us/en, worldline.com, checkout.com, verisign.com, nexthink.com/platform, playtech.com/products/pam/ and /live/,
  nexigroup.com/en/group/brands/, highspot.com, pointclickcare.com, faire.com and faire.com/news/about,
  checkr.com/blog/introducing-checkr-trust, highspot.com/blog/how-we-built-highspot-stories-from-our-founders/.
- Wikipedia: Software_AG (lead text names Peter Schnell, six founders), Guazi.com (infobox Founded September 2015).
  Motorola_Solutions, HP_Inc., Fiserv, NICE_Ltd., Mastercard, Dayforce, FlixBus infoboxes have no Founders row.
  404: Grafana_Labs, Clio_(company), Upstox, PointClickCare, Allegro_(platform).

## For a human
- Highspot pages now say "Highspot by Seismic" / "Highspot is part of Seismic", and highspot.com/en-gb/leadership/
  redirects to seismic.com: a parent change may be due (not written).
- Software AG founders written as ['Peter Schnell', 'and others'] (Wikipedia: founded by six employees of AIV, one named).
- Checkr founders written as ['Daniel Yanisse', 'and others']: the firm's page calls him "Co-founder and CEO" and names
  no other co-founder (Jonathan Perichon is not on the pages read).
- Faire founders: four people the newsroom leadership page calls co-founder; no "and others" (no count given). Founded
  2017 is not on any Faire page read, so not written.
- Revolut products include the plan names "Metal" and "Ultra" as the UK homepage names them (no "Revolut" prefix).
- Nubank: "Nu Account" and "Nu Credit Card" are from the US site (nu.com/us/en); "Nu Global" from the about page.
- Worldline: only two named items (Tap on Mobile, Scan & Pay); everything else in the menu is a generic service name.
- Checkout.com: Flow, Intelligent Acceptance, Remember Me kept; Vault and Network Tokens left out as generic.
- Verisign products are the TLDs in its "DOMAIN NAMES" menu: .com, .net, .web.
- Playtech: "Fire Blaze" is a game series named on the Live product page; menu product lines Casino/Poker/Bingo left out.
- Nexi products are the group brands its brands page lists (Nets, Ratepay, Paytrail, P24) plus "Nexi Ready".
- PointClickCare: "Vox Advantage" appears in the menu as "Vox Advantage for Skilled Nursing".
- 1Password: own page names only "Sara Teare, Founder of 1Password" ("When we founded 1Password in 2005"); Wikipedia
  text names no founders. Not written; a human may decide.
- Delivery Hero homepage says "With over 40,000 employees" (ours 31,400); approximate, not written.
- Clio founded: only "(c) 2008-2026 Themis Solutions Inc." on the about page (copyright line), not written.
- Upstox founded: timeline starts "2010 ... We receive our licence" and "2012 Start-UP"; no founding year stated.

## Blocked / unreadable this round
- 403: deliveryhero.com/brands/, netapp.com, godaddy.com, ropertech.com, hexagon.com, getir.com,
  globalpayments.com, allegro.pl, clio.com/about/press/, revolut.com/en-GB/.
- 429 (not retried): ifs.com, contentful.com, sentinelone.com, personio.com.
- JS / no text: catonetworks.com, epic.com/software (1k chars).
- 404: checkout.com/products, prosus.com/our-companies, upstox.com/about-us/, flix.com/company,
  pointclickcare.com/company/, softwareag.com about page, checkr.com/company/leadership,
  highspot.com/company/leadership/ and /company/about-us/.

## Not reached / still open
- Products: KE Holdings, Ericsson, Delivery Hero, Hexagon, NetApp, GoDaddy, Roper, Getir, Global Payments (all 403);
  IFS, Contentful, SentinelOne, Personio (429); Epic Systems, Cato Networks, Mambu, Trade Republic, Trendyol,
  Advantech, Amadeus, Veepee (JS); Cvent (names only in URL slugs: Passkey, Attendee Hub, OnArrival, iCapture,
  Jifflenow, CventIQ: a human could accept these), Procore, Contentsquare, Mollie, Nuvei, Checkr, Back Market,
  Glovo, Blockchain.com, Broadridge, Allegro, Embracer, Prosus, Constellation Software, Chinese-site firms
  (Unisplendour, JD Health, Alibaba Health, Century Huatong).
- Founders: 1Password (see above), Flix, Fiserv, Motorola Solutions, NICE, iCapital; corporate formations and
  spin-offs (Worldline, Nexi, Broadridge, Edenred, LY Corporation, Flutter, Experian, HP Inc., Mastercard, Dayforce,
  Hexagon, Prosus, Cloud Software Group, Adevinta) probably have none.
- Founded: Grafana Labs, Clio, Upstox, Odoo, Island, Kavak, Topicus.com, Highspot, Faire, PointClickCare.
