# Wave 55, bio_profiles2: products (and founders/founded) for biotech and pharma firms

Read prior-notes-wv54-bio_profiles.md first. Its "not reached" list (brand lists for big-pharma and generics
groups whose product pages don't mark brands with the registered sign) was this run's main target.

## Method
- `scripts/pages.py`: fetches each firm's product A-Z / "our medicines" pages through tools/t.py get() only
  (barred list, robots per RFC 9309, refusal memory; redirects followed by hand only on the same site, each hop
  through t.get). Saves visible text to txt/ (no raw HTML kept), optionally lists same-site product links from
  a start page and fetches up to 5 of them.
- `scripts/smap.py`: reads Sitemap lines from robots.txt (via t.get) and lists product-page URLs from up to 6
  sitemaps per site, to find product pages without guessing.
- Products were picked by hand from the page text: the firm's own marketed brands, up to 8, with licensed-in or
  partner brands left out where the page or common knowledge marks them as in-licensed (named in each reason).
- No web searches used. No Wikipedia requests this run (prior wave's Wikipedia extracts were reused for reference).

## Sources and reliability
- GSK Products A-Z, Roche Pharma solutions, Daiichi Sankyo flagship products, Shionogi US products, Recordati
  product lists: plain-text brand tables on the firm's own site; reliable.
- Zoetis: product pages linked from its US home page (US-only product information).
- Diasorin: registered-sign brand names on its international home page.
- Torrent: its "Our Brands" page names only four consumer brands (not its prescription brands).
- Takeda: US products page (takeda.com/en-us/about/products) lists US brands with the registered sign.
- Sanofi: Sanofi US prescription A-Z and vaccine product lists (sanofi.us); global sanofi.com has no list.
- Teva: only its US home page names the innovative brands (Austedo, Ajovy, Uzedy) in a results headline; the
  tevapharm.com and tevausa.com product pages are generic.
- Orion: orion.fi redirects to orionpharma.com (Orion's pharma site; fetched as its own start URL, robots read).
- Serum Institute, Piramal Pharma (consumer brands), JEOL (instrument lines), Eton, Vetoquinol: own product pages.
- Checker limit is 5 products (the TASK's 2-8 guide is above the checker): longer lists were cut to the first five
  named, and each reason says so.

## Borderline calls for a human
- Shionogi: the US 'Our Products' page lists Aqneursa and Radicava ORS beside Xocova and Fetroja; written as the
  page gives them (both look like brands Shionogi gained by acquisition or US licence; check).
- Recordati: brands picked by number of countries on its own lists; Signifor and Isturisa (bought from Novartis),
  Qarziba and Sylvant (from EUSA Pharma) are now Recordati-owned; in-licensed ones left out by hand.
- Daiichi Sankyo: Enhertu and Datroway are co-commercialised with AstraZeneca but are Daiichi Sankyo's own
  discoveries; kept. Efient (prasugrel) is a Daiichi Sankyo discovery co-marketed with Lilly.
- Piramal Pharma (category cdmo_cro): only consumer-health brands are named on its site.
- Eton: most brands are US rights acquired or licensed from others (Increlex, Alkindi Sprinkle, Hemangeol); Eton
  markets them itself.
- Serum Institute: Covishield and Covovax (licensed AstraZeneca/Novavax vaccines) left out.
- Phibro Animal Health: robots.txt denies us; nothing written.
- Founded/founders (12 records): from firms' own about, history and leadership pages (scripts/pages.py with an
  about-page link pattern, then scripts/fgrep.py to pull founding sentences). Each reason quotes the sentence.
  Kardigan (leadership carousel shows 1 of 6 founders), Kymera (only two of possibly more founders titled),
  Crystalys (co-founded with investor firms) and Olon (year unclear) were left out.
- scripts/wiki.py (English Wikipedia, 3.2 s apart, no 429s) found no new usable pages for missing-founded targets
  (most US biotechs have no article; Insmed, Madrigal, BridgeBio, Summit answered 404). Stopped at wrap-up after
  ~55 titles (Ollin Biosciences); wiki.jsonl keeps the parsed extracts.

## Counts (wrap-up, 2026-12-29)
- review.jsonl: 29 records (products 17, founded 10, founders 5); checker 0 issues.
- rejected.tsv: firms checked and left with no change, with reasons.
- Raw downloads deleted (dl/robots, page-text folder). No web searches used.

## Not reached
- Products for Gedeon Richter, Krka, Lupin, Viatris, Elanco, Hikma, Dr. Reddy's, Chugai, Otsuka, Innovent, Werfen,
  Shimadzu, Bausch Health, Mankind, Zentiva, Hanmi, Zydus (table of hundreds of India brands; needs a human pick):
  their product lists are scripted or name no brands in HTML.
- Service firms (IQVIA, Eurofins, WuXi AppTec, CROs/CDMOs, API makers) and clinical-stage biotechs keep products []
  by rule; not attempted.
- Founders for most targets without them (prior wave's merger/parent decisions stand); Japanese firm founders.
