# profiles_tech10, wave 40: notes

## Method
- Started from wave 37's "Not reached" list, then untried targets in targets.tsv (biggest first).
- tools/t.py got a per-host refusal memory (dl/refused.json, checked before every request; a 403, 429, 430, empty 202 or
  bot-check title marks the host for the rest of the wave). It was pre-seeded with every host the brief and the prior
  notes list as refusing (sentinelone.com, globalpayments.com, company.globalpayments.com, contentful.com, personio.com,
  clio.com, getir.com, coolblue.nl, deliveryhero.com, ifs.com, amadeus.com, netapp.com, kingsoft.com, cgm.com and others).
- Scripts in work/: ir.py (Q4 IR press-release JSON feed and listing pages), pdf.py (one IR PDF, converted with
  pdftotext and deleted at once), pr.py (own pages: title, trademarks, "<Firm> <Name>" phrases, about paragraph,
  founder/year hits, menu links; one thread per host), wk.py (Wikipedia /wiki/ infoboxes, sequential, 3.5 s apart;
  16 requests, no 429). No web searches used.
- Stopped early on the coordinator's wrap-up message (about 08:05 UTC).

## Outcome
- review.jsonl: 8 records, checker 0 issues.
  - products (6): SentinelOne, Procore, Rokt, Pine Labs, Bitso, Chargebee.
  - founded (1): Collibra 2008. founders (2): Collibra, HighRadius.
- rejected.tsv: 34 rows.

## Sources and reliability
- Good: Q4 IR hosts' press-release JSON feed (investors.sentinelone.com, investors.procore.com) and their HTML release
  pages; investors.globalpayments.com release pages; own-site menus (rokt.com, pinelabs.com, bitso.com,
  chargebee.com/company); collibra.com/company pages; highradius.com/about pages.
- Wikipedia: 16 titles, 9 of them 404 (Hundsun_Technologies, Fireblocks, Razorpay, Collibra, HighRadius, Bitso, Groww,
  StoneCo, Gong.io, Tabby_(company)); the rest had no founder rows.

## For a human
- SentinelOne products come from its own press releases on investors.sentinelone.com, not from www.sentinelone.com
  (429 in earlier waves). The Q3 FY2027 earnings PDF on the IR host is labelled "Exhibit 99.1" (it is the 8-K exhibit
  copy of the release); no product was taken from it.
- Procore: only two names ('Procore AI', 2024 release on procore.com/press; 'Procore AI Go', Oct 2026 IR release).
  'Procore Maps' and 'Procore Copilot AI' were announced as upcoming in June 2024 and were left out.
- Global Payments not written: 'Genius' and 'Genius Handheld' (same family) are the only names on its IR host.
- Collibra founders: the leadership page names two founders (Van de Maele, Christiaens) and also says "our
  co-founders"; other sources may list more co-founders. Written without "and others".
- HighRadius founders: overview says "founded in 2006 by Sashi Narahari", leadership says he "co-founded" it, hence
  "and others".
- Pine Labs products are menu names (Pine Labs One, GrowthHub, VoicePod); its about page also mentions Plutus (launched
  2005).
- Bitso has only two names (Bitso Business, Bitso Alpha); Chargebee only two (Chargebee Pay, Chargebee RevRec).
- Rokt: five of the eight products in its menu (also Rokt Brain and Network, Rokt Upcart, Rokt Aftersell).

## Refusals met this wave
- coindcx.com: HTTP 403 (new). www.zepto.com: empty HTTP 202 (new). Neither contacted again.
- Pre-seeded and not contacted: every host listed in the brief and the prior notes as refusing (see Method).

## Not reached
- Global Payments products (only Genius found); Foxconn, Luxshare, Flex, Jabil, Compal, Inventec, Wistron, Quanta
  products (contract manufacturers: own sites list services or categories, not products); Lufax, Hundsun, Century
  Huatong, Coolblue (refuses), Veepee, Nuvei, Check Point, GMO Internet, Creditas, Traveloka, Blockchain.com, CRED,
  Zepto (refuses), CoinDCX (refuses), OYO, Physics Wallah, Kavak, Getir (refuses), IFS (refuses), TOTVS, Constellation
  Software, Roper Technologies.
- European own product pages not reached this wave: Amadeus (bot check), Flink, Trendyol, Qonto, Mambu, Contentsquare,
  Back Market, Doctolib, Pleo, GoStudent, Personio and Contentful (both refuse), Cato Networks.
- Founded: Odoo, PointClickCare, Grafana Labs, Island, Pendo, Faire, Clio, Highspot, Upstox, DriveWealth, Fireblocks,
  Gong, Razorpay, Tabby, Alchemy, Pennylane, Hundsun, Topicus.com.
- Founders: Fiserv, NICE, Corpay, 1Password, Manhattan Associates, Infor, DATEV, Bitso, Groww, StoneCo, Hundsun,
  Inventec, Wistron, Advance Intelligence Group, Lufax; formations and spin-offs probably have none.
