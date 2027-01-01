# profiles_aero4, wave 31: notes

Started 08:28 UTC 2026-12-20. All fetches via tools/t.py (robots-aware), firms' own sites only.

## What ran
- `work/fp.py` (PID recorded in work/fp.pid): for start-ups (founded 1990+, no parent) missing founders and firms missing a founded year, fetched the homepage plus /people, /about-us/our-team, /about-us/leadership, /about-us, /about, /company, /our-story, /who-we-are, /history, /about/history, /our-history, /about/our-team; collected founder sentences, founded/established-year sentences and JSON-LD foundingDate/founder.
- `work/tm.py` (PID 840): for firms missing products, scanned /products, /solutions, /en/products and the homepage for names carrying a trademark sign (TM or (R)). Low yield: only Carpenter Technology led to products (via its sitemap's alloy pages). Hubble (Bluetooth), Kawasaki (JET SKI, consumer), ICEYE (MDA CHORUS, another firm's product) were false leads.
- `work/hd.py`, `work/biz.py`: homepage headings for 20 start-ups, and "our businesses / subsidiaries" pages of group firms.
- `work/sub.py`: followed three product sub-sitemaps the wave-30 notes had left (Mishra Dhatu Nigam, CBC, Spacebel): all generic categories or SKUs.
- 1 web search (tekever.com only) for Tekever founders: none named.

## Sources and reliability
- Firms' own sites only (about, leadership, our-team, company, history pages; JSON-LD Organization blocks; sitemap alloy pages). Each founder name read from the page text around a "founder/co-founder" title.

## Borderline calls for a human
- **Chemring, Cohort plc, Astronics products** are the group's operating businesses/subsidiary brands from their own "Our businesses"/"Subsidiaries" pages (same approach as the wave-30 Loar Group record). A human may prefer product names.
- **Gallatin AI founders:** its company page heads the list "Founding Team" (Woody Glier, Daniel Buchmueller, Brian Ballard) after "We founded Gallatin"; no one is individually titled founder.
- **Zeno Power founders:** about page names three co-founders by first name (Tyler, Jonathan, Jake); team page gives surnames for Tyler Bernstein and Jonathan Segal only, so the list ends "and others".
- **ISISPACE founders:** about page signs Jeroen Rotteveel "CEO / Founder"; other co-founders, if any, are not named there.
- **Zen Technologies founders** come from the site's JSON-LD `founder` field (Ashok Atluri, Kishore Dutt Atluri); the team page calls Kishore Dutt Atluri "Founder, President & Joint Managing Director".
- **Crane Aerospace & Electronics founded 1999:** the year the unit was formed by merging ELDEC, Lear Romec, Hydro-Aire and others (parent Crane founded 1855).
- **Barnes Aerospace** founded not written: its about page gives Barnes Group's 1857 founding (parent).
- **Harmattan AI founded year:** its Series B release (harmattan.ai blog) says "Founded in 2024"; our record has 2023. The checker flags changing an existing year, so not written: a human should decide.
- **Onebrief, Harmattan AI, Zeno Power founders** end with "and others": the pages call the named person a co-founder without naming the rest.
- **Merlin Labs founder** (Matt George) is from the title of its own newsroom shareholder letter (19 Feb 2026).
- `work/fp2.py` (PID 3735): second founder pass for start-ups (founded 1998+) the first pass found nothing for, on /en/about-us, /en/about, /en/company, /company/about, /about/company, /leadership-team, /about/leadership-team, /management, /about-us/management, /about/management, /company/team, /about-us/about. Cut off at 08:39 UTC; no founder sentences found.

## Blocked / dead ends
- robots bans (t.py): CETC, CASIC, China South Industries, ADASpace, PGZ, ARCA Savunma, Ovzon, Skyeton, Divergent Technologies, Diehl Defence (redirect to new.diehl.com), Mahindra Aerospace (robots 5xx), Romarm (robots 503), SAMI. HTTP 403: BAE Systems, Safran, Iridium, Synspective, TransDigm, Melrose, Parker divisions page. HEICO answered 202 (bot challenge).
- Most start-up sites are script-rendered: about/team pages return 200 but carry no founder text in the HTML.
- Wikipedia not used (prior rounds exhausted English pages; non-English pages give names in native script).
- Web searches used: 4 (tekever.com, onebrief.com, merlinlabs.com, harmattan.ai; each confirmed on the firm's own page before writing, Tekever gave nothing).

## Results
- review.jsonl: 17 records, checker 0 issues. Founders 11 (Zen Technologies, Sidus Space, Parry Labs, Zeno Power, Gallatin AI, Skyryse, ISISPACE, Electra.aero, Onebrief, Merlin Labs, Harmattan AI); founded 3 (INVISIO 1999, Crane Aerospace & Electronics 1999, Parry Labs 2015); products 4 (Carpenter Technology, Chemring, Cohort plc, Astronics).

## Not reached
- Products for ~110 firms (script-rendered product pages; group firms behind 403s: TransDigm, Melrose, HEICO, Parker).
- Founded years for ~45 firms still blank (own about/history pages give no year in HTML).
- Founders for state groups/primes (none apply) and start-ups whose sites render team pages in JavaScript: CHAOS Industries, Firestorm Labs, Hubble Network, Uforce, Alta Ares, Tekever, Creotech and others.
