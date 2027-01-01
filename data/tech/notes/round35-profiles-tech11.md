# profiles_tech11, wave 41: notes

## Method
- Started from wave 40's "Not reached" list, then targets.tsv firms no earlier wave had tried (Retool, M3, PagBank,
  Ellucian, Advance Intelligence Group, OYO, Luxshare).
- tools/t.py now has a per-host refusal memory (dl/refused.json, checked before every request and before a robots.txt
  fetch; a 403, 429, 430, empty 202 or bot-check title marks the host for the rest of the wave). It was pre-seeded with
  the hosts the brief and prior notes list as refusing or barred.
- Scripts in work/: pr.py (wave 40's own-page reader: title, trademarks, "<Firm> <Name>" phrases, founder/year hits, menu
  links), wk.py (Wikipedia /wiki/ infoboxes, 3.5 s apart; 10 requests, no 429), win.py (one page, text window around a
  pattern), show.py, w.py (appends review/rejected rows). No raw downloads are kept: pages are parsed in memory.
- Web searches: 2 of 2 used (gong.io only; faire.com only). Only the Gong result was confirmed on a readable own page.
- Stopped on the coordinator's wrap-up message at about 16:08 UTC.

## Outcome
- review.jsonl: 5 records.
  - founded (2): Alchemy 2017 (alchemy.com/company CEO bio), Gong 2015 (gong.io press release quote + /about).
  - products (3): OYO, Traveloka, TOTVS.
- rejected.tsv: rows for every firm checked and left out.

## Sources and reliability
- Good: alchemy.com/company, gong.io/press and /about, oyorooms.com/about/ (timeline), traveloka.com/en-id/about-us,
  totvs.com home menu, /sistema-de-gestao/ and /corten/, corporate.m3.com/en/corporate/, advancegroup.com/about-us,
  stoneco.com.br/en/about-us, investors.stone.co.
- Render no text (JS): luxshare-ict.com/en/, hundsun.com/en, faire.com news and about pages, catonetworks.com/news/.
- Wikipedia: Razorpay, M3,_Inc., Advance_Intelligence_Group, Gong_(company), Ellucian, fr Pennylane_(entreprise) are 404;
  Retool has no company infobox; PagSeguro and Sega_Sammy_Holdings have no founder rows; OYO_Rooms has Founded 2012 and
  Founder Ritesh Agarwal (already set).

## For a human
- OYO products come from the about page's history timeline (App 2015, Townhouse 2017, OYO OS and OYO Wizard 2018); the
  same timeline also names OYO Life (2018), OYO Lite and OYO Workspaces (2019), left out as possibly discontinued.
- Traveloka products are weak: TPayLater (Products menu), Traveloka Priority (membership described on the page) and
  Traveloka for Corporates (footer). The main menu otherwise lists generic categories (Hotels, Flights, Trains).
- TOTVS: the ERP names on /sistema-de-gestao/ appear in lower case in links ("erp rm", "erp logix") and as "ERP Protheus";
  written as Protheus, RM, Logix. Datasul and RD Station (a business unit) were not written; 5-product cap.
- Gong 2015 is a co-founder's quote in a 2024 press release ("Since Gong was founded in 2015"); /about says "seed
  funding in 2015".
- Faire: a web search summary claimed faire.com pages say 2017, but the pages render no text for us; not written.
- Alchemy: the year is in the CEO's bio ("Prior to founding Alchemy in 2017").
- Retool's careers page says "Founded in 2017" (founded already set); no founders named on its own pages.

## Refusals met this wave
- www.goflink.com: HTTP 403 (new). Not contacted again.
- pro.doctolib.fr: robots.txt disallows us (not fetched).
- Pre-seeded and not contacted: every host the brief and prior notes list as refusing (amadeus.com, personio.com,
  contentful.com, clio.com, coindcx.com, zepto.com, quantatw.com, wistron.com and others; see dl/refused.json).

## Not reached
- Not fetched after the wrap-up: Lufax IR products, Bitso /about founders, DriveWealth news/press founding year,
  Pennylane /fr/presse founding year.
- Founded still open: Odoo, PointClickCare, Grafana Labs (Wikipedia body text says 2014 as Raintank; not infobox),
  Island, Pendo, Faire, Clio (refuses), Upstox, DriveWealth, Fireblocks, Razorpay, Tabby, Pennylane, Hundsun.
- Products still open: Amadeus (refuses), Flink (403), Qonto, Mambu, Contentsquare, Back Market, Doctolib, Pleo,
  GoStudent, Personio and Contentful (refuse), Cato Networks (JS), Procore (generic menu names), Global Payments,
  contract manufacturers (Foxconn, Luxshare, Flex, Jabil, Quanta, Wistron, Compal, Inventec), Lufax, Hundsun,
  Century Huatong, GMO, Check Point, Coolblue, Veepee, Nuvei, Creditas, CRED, Physics Wallah, Kavak, Blockchain.com,
  Checkr, Constellation Software, Roper, HighRadius, CoinDCX, Zepto, Getir.
- Founders still open: Retool, M3, Groww, StoneCo, Advance Intelligence Group, PagBank, Bitso, 1Password and the
  formations/spin-offs (Fiserv, LY Corporation, Flutter, Experian, Edenred, Dayforce, NICE, DATEV, Sega Sammy, Ellucian,
  Hexagon, Visma, Broadridge, Worldline, Nexi, Allegro, Flix, Manhattan Associates, HP Inc., Mastercard, Inspur, Guazi,
  Cloud Software Group, Adevinta, Corpay, Lufax, Wistron, Inventec), which probably have none.
