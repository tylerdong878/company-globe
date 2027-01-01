# tech_profiles (wave 11): products and founders for tech companies

## Method
- `work/fetch.py`: for each row of targets.tsv, robots.txt of the firm's own site via t.robots (skip if it bars ClaudeBot / anthropic-ai / Claude-Web / `*`, or is unreachable/5xx), then the English Wikipedia `/wiki/` page via t.get (1.1-1.2 s per request, single process at a time), infobox rows Founders / Products / Brands / Founded parsed from HTML.
- `work/fetch2.py`: second pass over the same pages for "founded by" sentences in the article body and the Products / Brands section lists.
- No web searches used. No barred or blocking sites touched.
- `work/ld.py`: homepage JSON-LD (`founder`, `foundingDate`) for firms still missing founders (47 checked, 5 usable).
- `work/about.py`: `/about` and `/about-us` pages scanned for "founded by / co-founders" (42 firms, no hits; most are JS-rendered or redirect).
- Raw pages were parsed in memory (no page bodies saved); only robots files live in `dl/robots/`.

## Results
- review.jsonl: 26 records (17 founders, 10 products, 2 founded). `python ../check.py review.jsonl tech` -> 0 issues.
- rejected.tsv: 138 rows (3 robots-barred/unreachable own sites, the rest not filled, each with the reason).

## Sources and reliability
- English Wikipedia infobox and History/Products sections: good for founders where the article names them; the Products infobox row is mostly generic categories ("Business software", "Banking"), which I did not copy. Only named products/brands were used.
- Firm homepage JSON-LD (SailPoint, AlphaSense, Back Market, Mollie, Postman): the firm's own structured data; reliable for founder names.

## Blocked / problems
- Own-site robots: CompuGroup Medical (robots.txt bars our agents from /), Century Huatong and Guazi (robots.txt unreachable, status 0) -> left out.
- en.wikipedia.org returned 429 for 15 pages in the first pass; retried once later and they answered 200.
- en.wikipedia.org returned 404 for 15 real article titles even on retry (Contentsquare, JFrog, Manhattan Associates, SailPoint, Pro Medicus, AlphaSense, Back Market, Fivetran, Full Truck Alliance, Doctolib, QuintoAndar, Checkr, PointClickCare, Highspot, Upstox), plus my guessed titles Flix (company), Nexi (company), Anker (company), Allegro (platform), Relex Solutions, Giant Network. Not worked around; a later round could retry them.

## Borderline calls for a human
- Bending Spoons: the infobox Products row lists Airtable, Miro and Mailchimp next to its known acquisitions; I took only Evernote, Remini, Meetup, Eventbrite and AOL.
- Entain: Wikipedia says four founders led by Steve Barlow -> ["Steve Barlow", "and others"]. Dream Games: "Eren Sengul, Hakan Saglam, and three other partners" -> "and others" (Turkish spellings Şengül / Sağlam not in the source as copied).
- Samsung Electronics founder Lee Byung-chul comes from a sentence calling him "Samsung's founder" (the group founder, who also set up Samsung Electric Industries in 1969).
- Notion: the source lists six founders including Akshay Kothari; copied as given.
- Dynatrace: only Bernd Greifeneder is named as founder (infobox key people "CTO and Founder").
- Wayfair: products = Wikipedia Brands section plus the Wayfair storefront itself.
- DATEV (founded by 65 tax agents) and Software AG (six employees of AIV) name no individual founders -> left without founders.

## Not reached
- Products for most targets: would need each firm's own product pages (many JS-rendered) or other-language Wikipedias.
- Founders for firms formed by merger/spin-off (Visma, Amadeus, Broadridge, Worldline, Nexi, Experian, Hexagon, Fiserv, Trip.com Group, LY Corporation, Flutter, Motorola Solutions): their sources describe predecessors, not founders of the current entity.
