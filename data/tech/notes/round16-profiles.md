# profiles_tech, wave 22: notes

Deadline was moved to 11:35 UTC mid-run, so this is a partial pass.

## Method
- One script (work/wikifetch.py) read the English Wikipedia /wiki/ page for each firm in targets.tsv, biggest first,
  through tools/t.py (robots-aware, 1.2 s per request). It parsed the infobox Founded, Founder(s), Products and Brands
  rows and the lead paragraph. Parsed fields are kept in work/wiki.json; no raw HTML was kept.
- work/mk.py wrote a record only where the infobox names founders (firm missing founders, no parent), a founding year
  (firm missing founded), or a Brands row with 2+ names (firm missing products).
- Products: most infobox Products rows list generic categories ("Business software", "Financial services",
  "Network security"), which the task rules out, so no products were taken from them. The firms' own product pages
  were not reached.

## Results
- review.jsonl: 1 record (Coupang: founders Bom Kim, founded 2010, from its infobox). Checker: 0 issues.
- rejected.tsv: firms whose infobox gave nothing usable for the missing field(s) (generic products, no founder row,
  or a division where founders are not set).

## Blocked / not reached
- Wikipedia began returning HTTP 429 after about 40 requests; the fetch was stopped (back off on 429).
  Got a 429, not reached: Playtech,Kingsoft,WiseTech Global,JD Health,Adyen,Rappi,Celonis,OBIC,Nuvei,REA Group,Carta,Glovo,Giant Network,Kraken Technologies,Contentsquare,PointClickCare,Qonto,JFrog.
- Of 135 targets, 88 were attempted; the rest (from position 88+1 in targets.tsv) were not reached.
- Manhattan Associates and Relex Solutions returned 404 at the titles tried; other titles may exist.

## For a human
- Edenred's page says "founded by John Hack in 1955" (about Ticket Restaurant, not Edenred, founded 2010); not used.
- Prosus's infobox gives Naspers as founder (a company; Prosus also has a parent) -- not used.
- Products for big targets (Ericsson, KE Holdings, Delivery Hero, Zalando, Sage, Check Point, Wix, Revolut, Nubank,
  HP Inc., etc.) need the firms' own product pages; the Wikipedia infobox rows are generic.
