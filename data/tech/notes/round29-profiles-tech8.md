# profiles_tech8, wave 35: notes (written as I go)

## Method
- Started from wave 34's "Not reached" list. Own sites read with tools/t.py (robots-aware) in threaded scripts in work/:
  a.py (title, h1, meta description, menu links, founding/employee phrases), ctx.py (text context around named
  terms), sm.py / sm2.py (robots-listed sitemaps, to find product-page URLs on JS-heavy sites; then each product page
  was fetched and the name taken from its title, heading or description).
- Only short extracts are kept in work/*.jsonl; no pages saved.
- Wikipedia /wiki/ pages only (en, de, nl, fr, pl), one sequential thread, 3.5 s apart, about 17 requests, no 429s.
- Web searches: none used. Raw downloads: none kept.

## Results (final)
- review.jsonl: 13 records (products 12, founders 2). Checker: 0 issues.
  - products: Cvent, Cloud Software Group, GoDaddy, Advantech, Broadridge Financial Solutions, Trade Republic,
    iCapital, Allegro, Epic Systems, Embracer Group, Glovo, Mollie.
  - founders: iCapital, Motorola Solutions.
- rejected.tsv: 61 rows (44 firms).
- robots.txt copies in dl/robots/ deleted at the end; work/*.jsonl hold only short extracts.

## Sources and reliability
- Good: Cvent product pages (cvent.com/en/event-marketing-management/*, /en/cventiq); cloud.com/about-us and
  /our-businesses; aboutus.godaddy.net (GoDaddy's corporate site; www.godaddy.com is 403); Advantech product-category
  pages (from its robots-listed sitemap); broadridge.com product pages (from its sitemap); traderepublic.com/en-de/card;
  icapital.com (team page, bios, product pages); about.allegro.eu (2020 IPO intention-to-float release); Epic's own
  domains (epic.com, mychart.org, cosmos.epic.com, fhir.epic.com).
- Sitemaps listed in robots.txt were the useful new route this round: they give product-page URLs on sites whose
  menus are JavaScript-only (Advantech, Broadridge, iCapital, Contentsquare, Island, PointClickCare).
- Wikipedia: Motorola_Solutions (legal successor of Motorola, Inc.) and Motorola (founders row) used for founders.

## For a human
- Motorola Solutions founders written as Paul Galvin and Joseph Galvin: they founded Motorola, Inc. (1928) and
  Wikipedia calls Motorola Solutions its legal successor; our founded year is 1928, so this matches. Undo if
  founders should be limited to the 2011 entity.
- iCapital founders: the four people icapital.com/about-us/team/ calls co-founder (Phil Pool, John Robertshaw,
  Dan Vene, Nick Veronis). No "and others": no count is given. Lawrence Calcano is Chairman and CEO "since 2013".
- iCapital products include "AltsEdge" (a certificate programme for advisers) and "m+ funds" (page title).
- Trade Republic: only two names (Trade Republic Card, Saveback); Saveback is the card's named reward programme.
- GoDaddy: only two names (Airo, GoDaddy Pro). Its corporate site also says "Nearly 6 thousand employees" (approximate,
  not written).
- Broadridge: three names (ProxyEdge, OpsGPT, Distributed Ledger Repo).
- Advantech: product series as its pages title them (ARK-1000 Series, AIR Series, AIW 100 Series, MI/O-Ultra) plus
  DeviceOn software; a human may prefer the family names (ARK, AIR, AIW).
- Allegro: products from a 2020 release (Allegro.pl, Ceneo.pl, Allegro Pay); allegro.pl itself is 403.
- Grafana Labs founded: en.wikipedia Grafana body text says "Grafana Labs was founded in 2014 as Raintank" (not an
  infobox year, so not written).
- Contentsquare: Hotjar and Heap are now folded into Contentsquare ("Hotjar is now Contentsquare"); only AI capability
  names (Sense AI, Sense Analyst, Agent Intelligence) remain, not written.
- HP Inc.: Wikipedia treats it as the renamed Hewlett-Packard, but our founded year is 2015, so founders not written.

## Blocked / unreadable this round
- 429 Vercel Security Checkpoint again: ifs.com, contentful.com, sentinelone.com, personio.com (not retried).
- Bot checks: company.globalpayments.com, hexagon.com ("Just a moment..."), amadeus.com (Incapsula). Not retried.
- 403: investors.ke.com, investors.ropertech.com, www.netapp.com, deliveryhero.com/sitemap.xml, clio.com sitemaps.
- robots.txt deny: cgm.com (whole site), www.alihealth.cn, xiaohongshu.com (barred by brief).
- JS / no text: catonetworks.com platform pages, blockchain.com/exchange, ir.deliveryhero.com.

- More for a human: Embracer products are its game IP as its Fellowship Entertainment page lists them (The Lord of the
  Rings, Tomb Raider, Metro, Kingdom Come: Deliverance, Dead Island). Glovo: two names only (Glovo Ads, Glovo
  Business). Mollie: page titles use branded names (Mollie Tap, Mollie Capital, Mollie Checkout); wave 34 had
  rejected Mollie's menu items as generic. Blockchain.com's menu lists bare words (Wallet, Exchange, Explorer):
  a human could accept "Blockchain.com Wallet / Exchange / Explorer" (not written).

## Not reached / still open
- Products: KE Holdings, Delivery Hero, Hexagon, NetApp, Roper, Getir, Global Payments, Amadeus (403 or bot checks);
  IFS, Contentful, SentinelOne, Personio (429); CompuGroup Medical, Unisplendour, Alibaba Health, Kingsoft
  (robots); Cato Networks, Mambu, Veepee, Trendyol (JS); Check Point, Procore, Nuvei, Contentsquare, Blockchain.com,
  Back Market (generic names only); Prosus, Constellation Software, Topicus.com (holding companies: businesses, not
  products); Flink, Coolblue, Kavak, GoStudent, JD Health, Century Huatong.
- Founders: 1Password, Flix, Fiserv, NICE; formations and spin-offs (Worldline, Nexi, Broadridge, Edenred, LY,
  Flutter, Experian, HP Inc., Mastercard, Dayforce, Hexagon, Prosus, Cloud Software Group, Adevinta, Allegro, IFS,
  CompuGroup Medical) probably have none.
- Founded: Grafana Labs (see above), Clio, Upstox, Odoo, Island, Kavak, Topicus.com, Highspot, Faire,
  PointClickCare, Xiaohongshu, Century Huatong.
