# profiles_tech12, wave 44: notes

## Method
- Started from wave 41's "Not reached" list (Lufax IR, Bitso, DriveWealth, Pennylane), then founded/products/founders gaps.
- tools/t.py: added a per-domain refusal memory (dl/refused.json; checked before every request and before robots.txt;
  403/429/430/202/bot-check title marks the base domain). Pre-seeded with hosts the brief and prior notes list.
- Scripts in work/: pr.py (own-page reader), wk.py (Wikipedia /wiki/ infobox reader, 3.5 s apart; paragraph regex
  fixed to `<p[^>]*>`), win.py, show.py. Pages parsed in memory; no raw downloads kept.
- Wikipedia: about 39 /wiki/ requests (en, de, es, pt, pl, fr, zh, he, hi), no 429. Web searches: 0 of 2 used.
- Stopped on the coordinator's wrap-up message at about 12:40 UTC.

## Outcome
- review.jsonl: 9 records (checker: 0 issues).
  - founded: Seismic 2010, Pennylane 2020 (+ employees 1000).
  - founders: Seismic (5, own founding-story page), 1Password (Sara Teare), StoneCo (pt.wikipedia Stone_Pagamentos),
    Bitso (es.wikipedia).
  - products: CRED, Physics Wallah, Blockchain.com, Check Point.
- rejected.tsv: one row per firm/field checked and left out.

## Sources and reliability
- Good: seismic.com/company/founding-story/, pennylane.com/fr/carrieres, 1password.com/company, cred.club, pw.live,
  blockchain.com, checkpoint.com/quantum/, pt.wikipedia Stone_Pagamentos, es.wikipedia Bitso.
- JS / no text: grafana.com (about, careers), hundsun.com, about.doctolib.fr, inventec.com/zh-TW (short).

## For a human
- 1Password founders: the company page names only "Sara Teare, Founder of 1Password" ("When we founded 1Password in
  2005"). Other references credit Roustem Karimov as co-founder; not on the page, so not written. Check before merge.
- Pennylane employees 1000 is from the careers page figures block ("1 000 Pennylaners"), a round figure.
- Blockchain.com products: the page lists "Wallet, Exchange, Explorer" under Products; written with the brand prefix.
- Check Point: the site has dropped the Quantum/CloudGuard/Harmony/Infinity names from page text ("Cyber Security
  Platform (Formerly Infinity)"); written only Maestro, Spark, Smart-1 named on /quantum/.
- StoneCo founders come from the Stone Pagamentos (operating company) article.
- DATEV founders held: de.wikipedia body says 65 tax agents founded it in 1966, initiators Heinz Sebiger and Joachim
  Mattheus (body, not infobox/lead). Not written.
- Groww founders exist only in Devanagari on hi.wikipedia; not romanised.
- PagBank: pt.wikipedia founder row is "Universo Online" (a company); not written.

## Refusals met this wave
- www.globalpayments.com: HTTP 403 bot check (new). Not contacted again.
- getir.com: HTTP 403 CloudFront (new). Not contacted again.
- www.coolblue.nl: HTTP 403 (new). Not contacted again.
- Pre-seeded and not contacted: amadeus.com, personio.com, contentful.com, clio.com, coindcx.com, zepto.com,
  quantatw.com, wistron.com, goflink.com, pro.doctolib.fr, ifs.com and the brief's barred list (dl/refused.json).

## Not reached
- Founded still open: Odoo (nl.wikipedia not fetched), PointClickCare, Grafana Labs, Island, Pendo, Faire, Clio,
  Upstox, DriveWealth (a press-release boilerplate not tried), Fireblocks, Razorpay, Tabby, Hundsun.
- Products still open: Qonto, Mambu, Contentsquare, Back Market, Doctolib, Pleo, GoStudent, Nuvei, Creditas, Kavak,
  Checkr, HighRadius, Lufax, GMO, Veepee, Procore, Cato, contract manufacturers, Constellation Software, Roper.
- Founders still open: Retool, M3, Groww, PagBank, Advance Intelligence Group, DATEV (held), and formations/spin-offs
  (Fiserv, Flix, NICE, Corpay, Manhattan Associates, Allegro and others), which probably have none.
