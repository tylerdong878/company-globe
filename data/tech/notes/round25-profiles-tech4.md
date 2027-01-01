# profiles_tech4, wave 31: notes

## Method
- Started from wave 30's "Not reached" list, then retried big firms earlier rounds rejected for "fewer than 2 named
  products". Own sites read with tools/t.py (robots-aware) in threaded scripts (work/own.py, r2.py, r3.py, r4.py):
  r3.py counted "<Brand> <Capitalised Name>" phrases on each firm's own page and r4.py printed the text around each
  candidate, so every product name written was seen in context on the firm's page.
- Wikipedia /wiki/ pages only, sequential, 3.5 s apart (about 30 requests, no 429s). Infobox rows and the lead (text
  before the first h2) parsed in code (work/own.py, r2.py, r5.py). Only short extracts kept in work/*.jsonl.
- No web searches used.

## Results
- review.jsonl: 13 records (products 8, founders 5, founded 1). Checker: 0 issues.
- rejected.tsv: 52 rows (firms checked this round and left out, with page and reason).

## Sources and reliability
- Own sites (good): zendesk.com, wealthsimple.com/en-ca, everpuredata.com, tipalti.com, tradeshift.com, mews.com/en,
  zilch.com/uk, goodleap.com homepages (menus and headings).
- Wikipedia: Strava (en, lead), Doctolib (fr, infobox), WiseTech Global (en; the title redirects to "Richard White
  (businessman)"), Trip.com Group (zh, infobox), OBIC (ja, infobox).

## For a human
- Trip.com Group founders written in Chinese as zh.wikipedia gives them (梁建章, 范敏, 季琦, 沈南鹏; in English usually
  James Liang, Min Fan, Qi Ji, Neil Shen). OBIC founder written in Japanese (野田順弘; usually Masahiro Noda;
  en.wikipedia "Masahiro_Noda" is 404). Pick one convention for non-Latin founder names, as with wave 30's Chinese
  product names.
- WiseTech Global founders ["Richard White", "Maree Isaacs"]: the WiseTech_Global title redirects to Richard White's
  biography; its lead calls him co-founder and its WiseTech section (not the lead) names Maree Isaacs as the
  co-founder in 1994. WiseTech's own about page renders no text for our fetcher.
- Strava founders: six names from the Wikipedia lead ("founded in 2009 by Mark Gainey and Michael Horvath, along with
  co-founders Davis Kitchel, Chris Donahue, Mark Shaw, and Pelle Sommansson"). Drop the last four if only the two
  principal founders are wanted.
- Zilch products are the three plans in the site's Product menu (Zilch X, Zilch Up, Zilch Classic).
- Wealthsimple "Wealthsimple Credit card" is written as the page heading reads.
- 1Password: own company page lists only "Sara Teare, Founder" on its board; not written (would be an incomplete list).
- ShareChat founded: en.wikipedia lead says "incorporated on 8 January 2015"; no infobox year, so not written.
- CompuGroup Medical: de.wikipedia infobox says Gründung 1979; our record says 1984. Not changed.
- Doctolib employees "1 722 (2024)" and Wikipedia headcounts for HP Inc., Motorola Solutions, NICE, Infor, Dayforce,
  Software AG, CompuGroup Medical were not written (not firm statements).

## Blocked / unreadable this round
- robots: strava.com/about. 429: ifs.com. 403: deliveryhero.com.
- 404: checkr.com/company/about, highspot.com/about-us and /company, icapital.com/about and /company, flix.com/company,
  wisetechglobal.com/about-us and /about, drivewealth.com/about-us, nuvei.com/about-us; Wikipedia: Checkr_(company),
  es Kavak, Pro_Medicus, de Flix_SE, Allegro_(platform), Masahiro_Noda.
- JS or no usable text: faire.com/about, about.doctolib.com, mambu.com/en, traderepublic.com/en-de,
  wisetechglobal.com/who-we-are/about-us, obic.co.jp/english, checkr.com/company.

## Not reached
- Products for Mambu, Trade Republic, Glovo, Trendyol, iCapital, JD Health, Back Market, GoStudent, Constellation
  Software, Roper (403), IFS (429), KE Holdings, Delivery Hero (403), Zalando, Revolut (403), Nubank, Epic Systems,
  Check Point (202), NetApp (403), SentinelOne (429), GoDaddy (403), Kingsoft, Advantech, Celonis (generic names only), Upstox, Nubank, Veepee, Contentful (429).
- Founders for Fiserv, Corpay, Highspot, Checkr, Faire, Flix, iCapital, DriveWealth, 1Password, HP Inc., Motorola
  Solutions, NICE, Infor, Dayforce; founded for Topicus.com, PointClickCare, Island, DriveWealth, Kavak, ShareChat, Ualá.
- Fiserv founders: de.wikipedia infobox gives Gründung 1984 only; Flix: de.wikipedia FlixBus lead says founded 2011 as MFB MeinFernbus GmbH, no founder names in infobox or lead.
- kingsoft.com is barred by its robots.txt (add to the barred list).
