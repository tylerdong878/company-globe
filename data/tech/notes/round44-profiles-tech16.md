# profiles_tech16, wave 51: notes

## Method
- Started from wave 50's "Not reached" list and targets.tsv. Two firms in targets.tsv had no prior rows at all:
  WEX and Teradata; did those first.
- Fetcher: tools/t.py (barred_hosts.txt check, no redirects, RFC 9309 robots). work/tx.py = wave-50 tx.py rewritten on
  t.py with a per-base-domain refusal set (403/429/430/202 or near-empty HTML) and 3.2 s between Wikipedia requests.
  work/nav.py (Teradata platform page titles), work/cato.py (Cato sitemap page titles), work/sm.py (sitemap or
  llms.txt listing).
- Wikipedia: 9 /wiki/ requests (en 7, zh 2), 3.2 s apart, no 429.
- Web searches: 2 of 2. (1) Fiserv founders, limited to fiserv.com hosts: pointed to a 25th-anniversary release on
  investors.fiserv.com, which answered 403 (see refusals); nothing was used from the snippet. (2) NICE founders,
  limited to nice.com: only the 1986 founding date, no founder names.

## Outcome
- review.jsonl: 2 records (checker: 0 issues).
  - Teradata: products ["Teradata Database", "Teradata Cloud", "AI Studio", "Teradata Enterprise Vector Store",
    "Teradata Fabric"] from teradata.com/platform (FAQ "What capabilities are included?"), /platform/cloud and
    /platform/ai-studio; founders (7 names) from en.wikipedia Teradata History section.
  - WEX: products ["WEX Fleet Card", "WEX Cross Roads Card", "Fleet One EDGE Card", "EFS Fuel Card"] from its own
    fuel-card selection pages (business gas card and trucking card lists).
- rejected.tsv: 14 rows plus header.

## Sources and reliability
- Good: wexinc.com fuel-card selection pages (server-rendered card lists); teradata.com/platform and its /platform/* subpages (server-rendered, titles and H1s readable);
  highradius.com/llms.txt (full product index, 44 KB); en.wikipedia Teradata, WEX_Inc., Fiserv, NICE_Ltd.
- Empty or 404: teradata.com/llms.txt, /about-us/who-we-are (404), /about-us/our-story (no figures); wexinc.com/llms.txt and /about-us/ (404); checkr.com/sitemap.xml (404 Next.js page); en.wikipedia Manhattan_Associates, Duck_Creek_Technologies,
  "M3,_Inc." (404); zh.wikipedia 恒生电子 and 浙江世纪华通集团 (404 even percent-encoded, so the wave-50 404s were not
  an encoding problem).

## Refusals this wave (for the barred list)
- investors.fiserv.com: HTTP 403 on a /static-files/ release (fiserv.com treated as refused for the rest of the wave).
- www.catonetworks.com: sitemap_index.xml and page-sitemap answered normally, then every /platform/* HTML page answered
  HTTP 200 with an empty body. That is a refusal under the wave-46 rule. My script did not check body length, so it
  sent 12 such page requests before stopping. Don't contact catonetworks.com again.

## For a human
- Teradata founders come from the History section, not the infobox or lead: "In 1979, the company was incorporated in
  Brentwood, California, by Jack E. Shemer, Philip M. Neches, Walter E. Muir, Jerold R. Modes, William P. Worth,
  Carroll Reed and David Hartke." The source says "incorporated ... by", not "founded by". Check this is acceptable.
- Teradata products: the site now sells one umbrella, the "Teradata Autonomous Knowledge Platform"; the nav lists
  Teradata Cloud, Factory, Fabric, AI Studio, Tera, AI Services. Left out to stay within 5: the umbrella platform name,
  AgentStack (part of AI Studio), Connected Data Foundation, Factory, Tera. Older names (Vantage/VantageCloud,
  ClearScape Analytics) no longer appear on the platform page and were not used.
- HighRadius products held: llms.txt names RadiusOne AR Suite, LiveCube, FreedaGPT and Credit Cloud, but the main lines
  are category-named (Order to Cash, Accounts Payable, Treasury Risk, Record-to-Report). Write the named ones if a
  short list of named tools is wanted.
- WEX products are all fuel cards (its Mobility line, under the WEX, Fleet One and EFS brands); the benefits and
  corporate-payments lines name no products (HSA, FSA, COBRA, virtual cards). Left out: WEX EDGE (a savings network),
  SecureFuel (a card feature), EFS Mastercard Fleet/Pay Card and CrossRoads Freight Card (to keep one card per line).
  Founders: Wikipedia names none (origin: the A.R. Wright fuel business, Wright Express Corporation created 1983).
- Fiserv: George Dalton and Leslie Muma are probably the co-founders (both 1984, the merger of Sunshine State Systems and
  First Data Processing). The only own-site source found is on investors.fiserv.com, which refuses us.

## Not reached / still open
- Founders: Fiserv (own IR host refuses), NICE, Manhattan Associates, M3 (only kanji sources), DATEV (cooperative of 65,
  held earlier), Corpay, Allegro, PagBank, Hundsun, Duck Creek, WEX (Wikipedia names none); formations and spin-offs as
  in wave 50.
- Products: Cato Networks (refused), HighRadius (held), Checkr, Qonto, Pleo, Procore,
  Back Market, Nuvei, Mambu, Creditas, Veepee, DriveWealth, Kavak, Lufax, GMO Internet Group, contract manufacturers,
  holding companies; Quanta Computer (refusing us since wave 37, not contacted); Contentful and Personio (429 in earlier waves).
- Founded: Hundsun, Duck Creek, Century Huatong, Clio.
