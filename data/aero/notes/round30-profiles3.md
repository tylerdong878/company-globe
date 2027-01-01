# profiles_aero3, wave 30: notes

Started 08:06 UTC 2026-12-20. No web searches used so far; all fetches via tools/t.py (robots-aware).

## What ran (scripts in work/)
- `team.py team`: start-ups (founded 1995+) missing founders: /team, /our-team, /leadership, /about/team, /about/leadership, /company/leadership, /about-us/team, looking for founder/co-founder sentences.
- `team.py prod`: firms missing products: sitemap.xml variants, collecting /products/<slug>-style URLs.

## Sources and reliability
- Firms' own sites only for every record (product pages' titles/headings, leadership/about pages). Each product name was read from the page's <title> or <h1>, not only from a URL slug.
- Sitemap pass: 108 firms missing products; only 12 sitemaps listed /products/-style URLs. Homepage-link pass (95 firms) and /products, /solutions page-link pass (89 firms) found named products for none: links were generic categories (Curtiss-Wright, Sonaca, Albany, Liebherr, Geespace) or the pages are script-rendered.
- Team pass: 89 start-ups; founder names found for DCX Systems, Forterra, SkyDrive, Robin Radar Systems. Draganfly and HII team pages mention founders of other firms (rejected).

## Borderline calls for a human
- **Mercury Systems products** are board model numbers (HDS6605, HDS6603B, GSC6204, AVIO-2353, CCM3012) taken from its OpenVPX board pages; a human may prefer family names.
- **Forterra founders:** its about page names only Alberto Lacaze ("President And founder"); other sources may name co-founders of its predecessor Robotic Research, not checked.
- **Robin Radar Systems founders:** the about page calls CEO Siete Hamminga "the visionary entrepreneur and founder"; no other founders named there.
- **Loar Group products** are brand pages of its subsidiaries (Enduro, DAC Brake, Familee Optifan, Familee Centrifugal, Airbag Lap Belt).
- Checker caps products at 5: SRC 9000 Series (SRC) and IOM-400 (Mercury) were dropped.

## Blocked / dead ends
- No robots bans newly met beyond the prior list; script-rendered sites gave no links. Wikipedia not used this round (prior rounds found nothing usable). No web searches used.

## Results
- review.jsonl: 8 records (products 4: SRC Inc., Meteksan Savunma, Loar Group, Mercury Systems; founders 4: DCX Systems, Forterra, SkyDrive, Robin Radar Systems). Checker: 0 issues.

## Not reached
- Founded years: no new pass this round (prior rounds exhausted own-site about pages).
- Products for ~100 firms whose product pages are script-rendered or nested under sitemap indexes (sub-sitemaps not followed).
- Founders for start-ups whose leadership pages use other paths (/people, /about-us/our-team) and non-English Wikipedia pages.
