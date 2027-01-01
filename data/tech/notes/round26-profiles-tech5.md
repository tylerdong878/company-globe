# profiles_tech5, wave 32: notes

## Method
- Started from wave 31's "Not reached" list, trying pages earlier rounds had not tried (product menus, /platform,
  /management, corporate and institutional subdomains). Own sites read with tools/t.py (robots-aware) in threaded
  scripts (work/own.py, own2.py ... own8.py): each counts "<Brand> <Capitalised Name>" phrases and prints the text
  around each candidate name, so every product name written was seen in context on the firm's page. Short extracts
  only are kept in work/*.jsonl; no raw pages saved.
- Wikipedia /wiki/ pages only, sequential, 3.5 s apart (work/wiki.py, wiki2.py; 16 requests, no 429s).
- No web searches used.

## Results
- review.jsonl: 12 records (products 9: Zalando, iFood, Carta, Infor, Ualá, Celonis, Inspur, Relex, Visma; founders 2:
  Pro Medicus, DriveWealth; founded 1: Fivetran). Checker: 0 issues (it caps products at 5 items).
- rejected.tsv: 78 rows (firms checked this round and left out, with page and reason).

## Sources and reliability
- Own sites (good, menus and headings): corporate.zalando.com/en, institucional.ifood.com.br, carta.com, infor.com,
  uala.com.ar, celonis.com/platform, en.inspur.com, fivetran.com/about (timeline), promed.com.au/management (bios), drivewealth.com/company/leadership,
  relexsolutions.com/platform and /solutions, visma.com/products ('Some of our leading brands').

## For a human
- Celonis: wave 31 rejected the homepage names as generic ('Celonis Platform', 'Process Intelligence'). This round
  /platform names 'Celonis Context Model', 'Celonis Apollo' and 'Celonis Reinvention Toolchain' as components of the
  Celonis Platform; written with 'Celonis Platform' first. Drop it if components should not count as products.
- Inspur products written as the short names in en.inspur.com's menu (inBuilder, inIoT, inGPT); each sits under
  'Inspur Haiyue ... Platform'. The menu's 'Inspur Haiyue Data Middle Platform in DataX' was left out (spacing makes
  the name unclear). en.inspur.com is Inspur's English site; the Haiyue line comes from Inspur's software arm.
- Pro Medicus founders: the management page calls Sam Hupert 'A co-founder ... in 1983' and Anthony Hall
  'Co-founder ... in 1983'; no other co-founder is named there, so written as two names without "and others".
- Zalando products are the four items of the corporate site's 'Explore Zalando' menu (Zalando Shop, Lounge by Zalando,
  Outlets by Zalando, ZEOS).
- iFood products: 'iFood Mercado' appears in a blog-post title on the institutional page; the others in body text.
- Ualá products are only two (Ualá Bis, Ualá Cuotas); the rest of the menu is generic (Tarjeta de crédito, Préstamos).
- Upstox founded: the about-page timeline begins with the stock-broking licence under Upstox Securities Pvt. Ltd.
  (year cut off in our text) and then '2012 Start-UP'; the CIN on the page contains 2009. Not written; a human may read
  upstox.com/about's 'View Full Timeline'.
- Pendo: pendo.io/about 'Quick facts' says '850+ employees' (our record already has 850); not changed.
- GoStudent's about page names acquisitions (Seneca Learning, Tus Media, Studienkreis); not written as products.

- Visma products are the first five brands of visma.com/products' 'Some of our leading brands' list (e-conomic,
  Tripletex, Netvisor, Spiris, PowerOffice); the list goes on (Nmbrs, Conta Azul, Silverfin, Infakt, Holded, Dinero,
  Yuki, Teamleader...). Wave 31 had rejected Visma from its homepage.
- Relex: 'RELEX In-Store production planning', 'RELEX Deal management' and 'RELEX Merchandise Financial Planning' were
  left out as name-plus-generic-phrase; written RELEX Open, RELEX Planner Diagnostics, RELEX True Inventory.
- DriveWealth founders: one name; the page says 'Robert Cortright is the founder and executive chair'.
- Embracer 'nearly 5,000 people' and Odoo '8,000+ employees' (our record 8000) not written (approximate).

## Blocked / unreadable this round
- robots: thunis.com (Unisplendour). 403: investors.ke.com, globalpayments.com, allegro.pl, clio.com. 429:
  ifs.com, contentful.com, sentinelone.com, personio.com (each twice this wave).
- 404 also: broadridge.com/products and /solutions, nexigroup.com/en/products/ and /solutions/, checkout.com/products,
  icapital.com/leadership/, highspot.com/company/leadership/, flix.com/about-flix, island.io/leadership.
- 404: corporate.zalando.com/en/company, veepee.com/en, playtech.com/products, mollie.com/products,
  about.doctolib.com/fr, promed.com.au/company and /board-of-directors, upstox.com/about-us, topicus.com/history,
  pointclickcare.com/company and /company/our-story; Wikipedia: Topicus.com, es Ualá, Pro_Medicus_Limited,
  Fivetran, Pendo_(company), Grafana_Labs, Upstox, Clio_(company), Highspot_(company), Adevinta.
- JS or no usable text: mambu.com/en/platform and /product, trendyolgroup.com/en, advantech.com/en/products,
  catonetworks.com/platform, amadeus.com/en/products and /portfolio, doctolib.fr, grafana.com/about,
  epic.com/epic/page/epic-software.

## Not reached / still open
- Products: Revolut, Delivery Hero, NetApp, GoDaddy, Roper, Hexagon (403); Check Point (202); IFS, Contentful,
  SentinelOne, Personio (429); Mambu, Trade Republic, Trendyol, Advantech, Amadeus (JS); KE Holdings, JD Health,
  Alibaba Health, Century Huatong (Chinese sites); Epic Systems (MyChart only); Nubank (country units only);
  Constellation Software (holding); Glovo, Back Market, Veepee, Kavak, Flink, Coolblue, Embracer, Prosus,
  Broadridge, Worldline, Nexi, DATEV (portals only), Cvent, Mollie, Nexthink, Procore, Checkr, Highspot, Checkout.com,
  Nuvei, Contentsquare, Cato Networks, Unisplendour (robots).
- Founders: Fiserv, Corpay, Highspot, Checkr, Faire, Flix, iCapital, 1Password, Software AG and the
  corporate formations (HP Inc., Motorola Solutions, NICE, Infor, Dayforce, Experian, Edenred, LY Corporation,
  Flutter, Sega Sammy, Mastercard, Adevinta, Cloud Software Group).
- Founded: Topicus.com, PointClickCare, Island, DriveWealth, Kavak, ShareChat, Upstox, Carta (timeline ambiguous),
  Pendo, Grafana Labs, Odoo, Checkr, Clio, Faire, Highspot, Guazi.
