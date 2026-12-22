# ai_cov23, wave 28 (2026-12-20, 07:35-07:41 UTC)

Output: `raw.jsonl` (2 records: Coram AI, Monumental), `rejected.tsv` (20 lines plus header).
`python -I ../check_raw_ai.py raw.jsonl` -> 0 issues. Scripts in `work/` (a.py/f.py page extracts via tools/t.py,
b.py/c.py text and link dumps, d.py portfolio-page external-domain diff against ../known_*.tsv -> work/cands.txt,
g.py Census geocoding). Web searches: 0 of 4. No barred hosts; no raw pages kept (only robots files in dl/robots).

## Sources and reliability
- coram.ai/post/coram-series-b-fundraise (Ashesh Jain, 2026-06-11): "$35 million Series B, co-led by ... Ansa Capital,
  and Battery Ventures, with participation from UP Partners, 8VC, and Mosaic Ventures"; "This brings Coram's total
  funding to $66 million". coram.ai/about-us (read 2026-12-20): "$66M Funding raised"; "Our Offices": Sunnyvale
  (1153 Tasman Dr), Lehi (2701 N Thanksgiving Way, Suite 100), Phoenix (1801 E Camelback Rd, Suite 201), New York
  (368 9th Ave), Atlanta (WeWork Coda, 756 W Peachtree St NW), London (White Collar Factory, Old Street Yard),
  Bengaluru (HSR Layout). US addresses geocoded with the Census geocoder (Public_AR_Current, street-and-number match).
- monumental.co home and llms.txt / llms-full.txt (firm, read 2026-12-20): "Founded in 2021 and headquartered in
  Amsterdam, Monumental has grown to more than 130 people, raised more than $60 million"; investors listed; $32M round
  led by Khosla Ventures (press links; the press pages themselves returned HTTP 500).
- Portfolio pages: airstreet.com/portfolio and khoslaventures.com/category/{enterprise,frontier} gave usable external
  links; indexventures.com/companies and generalcatalyst.com/portfolio gave no company links in static HTML (JS-built).

## Borderline calls for a human
- Coram AI: HQ set to Sunnyvale because it is listed first under "Our Offices"; the site does not say "headquarters".
  Founders left empty: the pages read do not name them (the CEO Ashesh Jain wrote the post but is not called
  founder there). Lehi geocode matched "2701 THANKSGIVING WAY, LEHI, UT, 84048" (site says N Thanksgiving Way, 84043).
  London postcode on the page was truncated in our extract ("EC1Y 8A..."), so London is a city pin. Founded unknown.
- Monumental: founders named on llms-full.txt only as "Salar" and "Sebas" (links to LinkedIn, not followed), so
  founders left empty. funding_usd_bn and employees null because the firm gives only floors ("more than $60 million",
  "more than 130 people"). Category embodied_ai (construction robots with machine vision); check against the bar.
  Amsterdam pin from known_pins (North Holland row); no street address found.

## Not reached
- Index Ventures and General Catalyst portfolios: static pages hold no company links; need their JSON/feeds or another
  route. Khosla categories other than enterprise and frontier (consumer, fintech, health, sustainability) not read.
- Air Street names not probed: delian.ai (aero), fern-labs.ai, kradle.ai, latolabs.io, macrodata.co, polarmist.ai,
  tachyonindustrial.com, perceptic.com, patinasystems.com, delfa.ai, cellvoyant.com, onodrim.com, ndea.com,
  gr.inc (General Reasoning, rejected before), jackandjill.ai (home read only), samaya.ai (home read only).
- EloElo and Handshake AI skipped (human calls), TENEX.AI and Lightfield done earlier, Undermind not re-probed
  (rejected in waves 16, 19, 26).
