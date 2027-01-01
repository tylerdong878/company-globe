# Wave 25: tech_recheck10 (continuing wave 23's tech_recheck9)

## Result
- raw.jsonl: 4 records (Cockroach Labs, Fireblocks, Chainguard, Consensys); check_raw_tech.py: 0 issues.
- rejected.tsv: 8 lines, none a firm rejection (Collibra half-done; the rest not reached).
- 4 of 4 web searches used (to find own-site release URLs for Cockroach Labs, Fireblocks, Collibra/Chainguard, Consensys). Started 03:07 UTC, deadline 03:23 UTC.

## Sources and reliability
- cockroachlabs.com (robots allows): /about/ gives founders (Kimball, Mattis, Darnell), 2015, $633M total raised, HQ New York and offices Austin, Bangalore, London, Toronto, San Mateo; /news/press-release-series-f-funding/ (16 Dec 2021) gives $278M Series F at $5bn and total $633M. Own site, reliable.
- fireblocks.com (allows): Series E press page (27 Jan 2022, $8bn valuation), CEO blog ('raised $1 billion in total'), /about/ (three co-founders); careers page embeds the Greenhouse board 'fireblocks' (38 postings). Fortune (4 Sep 2025) repeats the $8bn figure.
- chainguard.dev (allows): homepage JSON-LD (foundingDate 2021, Seattle mailing address), /about-us (co-founders), Series D post (23 Apr 2025, $3.5bn).
- SiliconANGLE's REST search answered 403 this round (do not rely on it). en/he.wikipedia have no Fireblocks article (404).
- collibra.com answered 404 to every page path tried (/company/newsroom/..., /us/en/company/...): may be JS routing or a block; not retried.

## Borderline calls for a human
- Fireblocks: no page read states an HQ or founding year. HQ set to New York because it has the most postings on the firm's own board (9+) and is where the firm is usually described as based; Tel Aviv is the other main hub. founded left null (about page says the founders met investigating a 2017 hack). funding_usd_bn 1.0 from the CEO's 'We've now raised $1 billion in total' (Jan 2022). Offices are from Greenhouse postings (2+ each): New York, Tel Aviv, London, Singapore, Berlin, Tokyo, Copenhagen.
- Fireblocks products copied from its site menu (Wallets, Qualified custody, Network for Payments); tags include non-standard 'crypto' and 'custody'.
- Chainguard: remote-first (Greenhouse board almost all remote), so only the HQ is listed; the Seattle address is 'STE 56555' (looks like a mailbox), pinned at city centre. Founders are the three the about page calls co-founders; other early co-founders may exist but the page doesn't name them. funding_usd_bn null (no stated total read). Category security (supply-chain security), tags cloud_security, devtools.
- Cockroach Labs: Bangalore recorded as Bengaluru (our pin name).
- Consensys: HQ Fort Worth from the en.wikipedia infobox only (own pages read state no HQ; the Series D release is datelined New York, NY). Founded 2014 (own site says November 2014, Wikipedia October 2014). employees null: 'nearly 700' (Mar 2022) and the undated 'global team of over 700' on consensys.com/company are not exact counts. Only the HQ is listed (no office list read). Category fintech (MetaMask wallet) though Infura is dev tooling. Alias 'ConsenSys' is the older capitalisation.

## Not reached
- Collibra (needs a reachable copy of its pages), MoonPay, Alchemy, Tongcheng Travel, SolarWinds, McAfee, Medallia, UKG. Picnic, PayFit and Ellucian still await human calls (wave 23).
- Scripts here: w1.py-w16.py (fetch + grep via tools/t.py), wr1.py-wr4.py (write the four records with known_pins.tsv pins).
