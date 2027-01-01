# Wave 54, bio_profiles: products, founders and founded for biotech and pharma firms

No prior-notes or prior-tools existed in this folder (the bio dataset is new since wave 53).

## Method and sources
- `wiki_scan.py`: English Wikipedia `/wiki/` pages only, through `tools/t.py` get(), one request per 3+ s (one
  process at a time), no 429s seen. A page counted only when the firm's own domain appears in its infobox (`match`);
  the two exceptions used (Polpharma, founder Kurt Boskamp, same 1935 founding as our record) are noted in reasons.
  Restarted once to limit it to firms needing founders or founded (infobox product lists are rarely brand names for
  mid-size firms).
- `site_scan.py`: each target's own homepage plus up to 7 same-domain about/history/product pages (8 threads, one
  host per thread, t.py get() with its robots, barred and refusal checks; redirects followed only on the same domain
  after t.py checks each hop). Saved short founder sentences and names marked with the registered/trademark sign.
- `prod_scan.py`: a second pass on product pages of 16 large firms. Big-pharma product pages (GSK, Takeda, Sanofi,
  Sandoz, Hikma, Gedeon Richter, Zydus) do not mark brands with the registered sign, so that pass yielded little;
  only Thermo Fisher (brand pages linked from its home page) was written.
- Reliability: Wikipedia infobox founders are good; own-site "Founder"/"Co-founder" titles on leadership pages are
  good; trademark-sign scraping finds real brands but also partner brands, so each list was hand-filtered (licensed-in
  or partner brands such as Comirnaty, Zepzelca, Xcopri, Tevimbra, Leqembi left out).
- Sources: own-site records cite the page picked by keyword from the pages scanned plus the homepage; the founder
  sentence or brand was on one of those scanned pages (scan does not record which page held each mark).

## Decisions
- Merger-formed or spun-off groups get no founders: GSK, Daiichi Sankyo, Sumitomo Pharma, Astellas, Sanofi (founded
  as an Elf Aquitaine subsidiary), Galderma (L'Oreal-Nestle JV), Fortrea and AbbVie (spin-offs), Novo Nordisk (lead
  names no founders).
- Firms with a parent (Chugai, Otsuka Pharmaceutical, Taisho, Kyowa Kirin, Sawai, Syngene, SK bioscience, AGC
  Biologics, Tiantan Bio, Samsung Bioepis, Exact Sciences) got no founders (checker rule).
- "and others" only where the cited page calls someone a co-founder or gives a founder count without naming all.
- A single approved product was written where that is all the firm sells (Camurus: Buvidal; Arrowhead: Redemplo;
  Harmony: Wakix; ITM: EndolucinBeta), below the task's 2-product guide.
- Clinical-stage firms keep products [] (no record written for products).

## For a human to check
- Samsung Biologics products are named CDMO service platforms (S-CHOice, S-Cellerate, S-DUAL, DEVELOPICK), not
  medicines.
- Labcorp founder "Matthew Benger" comes only from the Wikipedia infobox.
- Enliven founders: the leadership page lists several co-founders; three are written plus "and others".
- Fosun Pharma products include brands of subsidiaries Henlius (Zercepac) and Neovii (Grafalon).
- Quest Diagnostics products include service brands (Quanum, MyQuest) besides tests.
- Haleon, Exelixis and Mettler Toledo are on the wave-54 never-contact list (their own sites were not contacted);
  their records come from English Wikipedia only. The list does not say whether each one bars AI crawlers in
  robots.txt (the MACOM/Fanatics "write no data" precedent) or only refused with a 403. If it is a robots bar, drop
  these three records. The other 25 never-contact targets (AstraZeneca, Pfizer, Novartis, Lilly, J&J and others)
  gave nothing new on Wikipedia and are in rejected.tsv.
- Rovi, Recordati, Square Pharmaceuticals, PTC, Chiesi and Lundbeck sites mark many partner or distributed brands.
  For Lundbeck only its own brands were kept; for the others nothing was written.

## Blocked or refused this run
- bruker.com: t.py marked it as a bot-check page (HTTP 200) on the first page. No Bruker data.
- tangotx.com: HTTP 403 on the third page (the Tango founder came from a page read before that).
- zhifeishengwu.com: robots.txt denies us. baili-pharm.com: HTTP 500 on two subpages.

## Counts (2026-12-29, 09:49 UTC)
- review.jsonl: 77 records (founders 49, products 32, founded 10). The checker reports 0 issues.
- rejected.tsv: 167 targets checked and left with no change, each with a reason.
- Working extracts kept (parsed text, not raw pages): wiki.jsonl (152), wiki_barred.jsonl (28), site.jsonl (245),
  prod.jsonl (16). Raw robots files in dl/robots deleted at the end.

## Not reached
- Brand lists for big-pharma and generics groups whose product pages don't mark brands with the registered sign:
  GSK, Takeda, Daiichi Sankyo, Roche, Sanofi, Shionogi, Dr. Reddy's, Sandoz, Hikma, Gedeon Richter, Lupin, Zydus,
  Santen, Otsuka, Aurobindo, Torrent, Teva, Bausch Health, Hypera, Krka, Polpharma. A text pass on their product A-Z
  pages (for example gsk.com/en-gb/products/products-a-z, hikma.com/what-we-do/products,
  gedeonrichter.com/en/our-products, sandoz.com/medicines/biosimilars/our-biosimilars) would fill most of them.
- Founders of Japanese firms that have no English Wikipedia page (Towa, Kobayashi, Nippon Shinyaku). Japanese
  Wikipedia was not tried.
