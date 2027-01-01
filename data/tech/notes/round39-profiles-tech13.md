# profiles_tech13, wave 45: notes

## Method
- Started from wave 44's "Not reached" list. tools/g.py wraps t.py: per-base-domain refusal memory (dl/refused.json,
  checked before every request and every redirect hop), redirects followed manually (curl without -L; each hop
  checked against the memory, the brief's barred list and robots.txt), 403/429/430/202/bot-check title = refusal.
- work/pr.py (own-page reader, parallel by domain, saves each page as it finishes), work/wk.py (Wikipedia /wiki/
  infobox reader, 3.5 s apart), work/show.py. One Upstox press-release PDF was downloaded to dl/pdf1/, read with
  pdftotext and deleted.
- Wikipedia: about 32 /wiki/ requests (en, fr, nl, pl, zh), no 429. Web searches: 1 of 2 (Retool founders; only
  used to find the YC page, which was then read).
- Stopped on the coordinator's wrap-up message at about 09:10 UTC.

## Outcome
- review.jsonl: 5 records (checker 0 issues).
  - founded: Odoo 2002 (fr.wikipedia Odoo_SA infobox, 'Création 6 mai 2002'), Upstox 2009 (own press-release PDF
    boilerplate 'Founded in 2009').
  - products: Contentsquare (Hotjar, Heap, Sense), GoStudent (GoClass, GoStudent Learning).
  - founders: Flix (Daniel Krauss, Jochen Engert, André Schwämmlein; en.wikipedia FlixBus opening text).
- rejected.tsv: one row per firm/field checked and left out (about 40).

## Sources and reliability
- Good: fr.wikipedia.org/wiki/Odoo_SA (company article; the fr/nl 'Odoo' articles are about the software),
  contentsquare.com/company (timeline), gostudent.org, upstox.com/press-releases PDFs on assets.upstox.com,
  en.wikipedia FlixBus, inventec.com/en/about, manh.com/about-us, retool.com, ycombinator.com/companies/retool.
- Many en.wikipedia titles answer 404 (no article): Razorpay, Upstox, Fireblocks, PointClickCare, Grafana_Labs,
  Pendo.io, Faire_(company), Tabby_(company), Hundsun_Technologies, DriveWealth, Doctolib, Island_(company),
  Retool_(company), Manhattan_Associates; zh 恒生电子 also 404. Don't retry these titles.
- Script-built pages with no text: faire.com (/about, /news, /careers), tabby.ai, hundsun.com/en, catonetworks.com,
  grafana.com/press/, group.gmo service lists, pendo.io/news/.

## For a human
- Contentsquare products: Hotjar and Heap are acquired brands the company says are 'brought together in one
  platform'; Sense is the AI feature named in the home-page nav. Check they are wanted as products.
- GoStudent products: GoClass (virtual classroom) and GoStudent Learning from the site nav; 'Magic Quizzes' left out.
- Flix founders come from the FlixBus article's opening text; the infobox has no founders row.
- Retool founders held: YC and retool.com name only David Hsu (Founder/CEO); Anthony Guo is called co-founder by
  third parties not read. Inventec founders held: its site names only 'Kou-I Yeh Group Chairman & Founder'.
- Check Point products still open: its pages no longer use the Quantum/CloudGuard/Harmony/Infinity names in text
  (only in URL paths /quantum/, /cloudguard/, /harmony/, /infinity/); Wikipedia's infobox lists only categories.
- Upstox: about-page timeline starts with a 2010 licence; the press-release boilerplate says founded 2009 (written).

## Refusals met this wave
- None new. Not contacted (pre-seeded in g.py/refused memory): doctolib.fr, procore.com, amadeus.com, personio.com,
  contentful.com, clio.com, coindcx.com, zepto.com, quantatw.com, wistron.com, goflink.com, ifs.com,
  globalpayments.com, getir.com, coolblue.nl, lycorp.co.jp and the brief's barred list.

## Not reached
- Founded still open: PointClickCare, Grafana Labs, Island, Pendo, Faire, Fireblocks, Razorpay, Tabby, Hundsun,
  DriveWealth (press boilerplate has no year), Clio (refused), Century Huatong, Guazi.
- Products still open: Check Point (held), Qonto, Mambu, Back Market, Doctolib (refused), Pleo, Nuvei, Creditas,
  Kavak, Checkr, HighRadius, GMO, Veepee, Lufax, Cato, contract manufacturers (Foxconn, Luxshare, Flex, Jabil,
  Compal, Inventec), Constellation Software, Roper, Procore/Personio/Contentful/CoinDCX/Getir/Zepto/Flink/Coolblue
  (refused).
- Founders still open: Retool and Inventec (held), M3, Groww, PagBank, Advance Intelligence Group, Manhattan
  Associates, DATEV (held in wave 44), and formations/spin-offs (Fiserv, NICE, Corpay, HP Inc., Allegro, Experian,
  Visma, Hexagon, Broadridge, Worldline, Nexi, Edenred, Dayforce, Sega Sammy, Ellucian, Adevinta, Cloud Software
  Group, Mastercard, Inspur), which probably have none.
