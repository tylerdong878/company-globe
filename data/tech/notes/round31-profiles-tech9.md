# profiles_tech9, wave 37: notes

## Method
- Started from wave 35's "Not reached" list, after removing firms already written in prior-output-* files.
- Own sites read with tools/t.py (robots-aware) in threaded scripts in work/: pg.py (title, headings, meta, menu
  links, image alts, JSON-LD founder/foundingDate, text context around named terms), sm.py (robots-listed sitemaps),
  wk.py (Wikipedia /wiki/ pages, sequential, 3.5 s apart; 8 requests, no 429s), hk.py / hk2.py (HKEXnews stock-id
  lookup and title search for annual reports; www1.hkexnews.hk robots.txt answers 404 = no rules).
- PDFs (HKEXnews annual reports of KE Holdings, JD Health, Alibaba Health; Hexagon's 2025 annual report on its
  Investis IR host; JFrog's Q3 2026 earnings release on q4cdn) were converted with pdftotext and deleted at once;
  text extracts and robots.txt copies deleted at the end. work/*.jsonl keep only short extracts.
- Web searches: none used.

## Outcome
- review.jsonl: 15 records (checker run at the end).
  - products (9 firms): KE Holdings, JD Health, Kraken Technologies, Booking.com, NetApp, QuintoAndar, Alibaba Health,
    Hexagon AB, Delivery Hero. employees: JD Health 5,263; Hexagon AB 24,472.
  - founded (4): Kraken Technologies 2016, Carta 2012, Kavak 2016, Ualá 2017.
  - founders (1): JFrog ['Shlomi Ben Haim', 'and others'].
- rejected.tsv: a row for each lead checked and left out.

## Sources and reliability
- Good: HKEXnews annual reports (firm's own documents); docs.netapp.com (www.netapp.com is 403);
  careers.deliveryhero.com 'Our Brands' menu (www.deliveryhero.com is a bot check); kraken.tech product pages;
  quintoandar.com.br/forbusiness; carta.com/about; uala.com.ar/nosotros; booking.com/genius.html.
- New routes that worked: HKEXnews title-search JSON for HK-listed firms; documentation and careers hosts when the
  main host blocks us.

## For a human
- Kraken Technologies founded: kraken.tech/about says "We were founded in 2016 as part of Octopus Energy"; our 2017
  came from Wikipedia. Written as 2016. Founders not written: the page lists "James Eddison, Chief Technology Officer
  & Co-Founder" without saying of which firm (he co-founded Octopus Energy). The page also says Kraken is "now a fully
  independent business with over 2,000 employees": our parent (Octopus Energy) may be stale.
- Carta founded 2012: the about-page timeline prints its eight dates before its eight entries; the first date
  (August 2012) pairs with the first entry ("eShares is founded"). Wave 34 left it out for that reason.
- Alibaba Health: alihealth.cn bars us in robots.txt; products came only from its HKEXnews annual report. Undo if
  exchange filings of robots-barred firms should not be used. Kingsoft was not looked up on HKEXnews (brief: no data
  from kingsoft.com).
- KE Holdings products are brands from its 2025 annual report ('Beiwoo' as spelled there). The report says "since our
  inception in 2001" (via Lianjia); our founded 2018 not changed.
- JD Health employees 5,263 at 31 Dec 2025 ("excluding part-time staff and interns"); was 6,018.
- Hexagon AB: products from the 2025 annual report, leaving out Octave (proposed spin-off) products such as HxGN EAM.
- Delivery Hero products: five of the twelve brands its careers site lists; Glovo also has its own record.
- Booking.com: only two names (Genius, Booking.com for Business); "Genius Rewards Visa" (co-branded card) left out.
- JFrog: only Shlomi Ben Haim is named as co-founder in the release, hence "and others".
- Ualá founded 2017: Barbieri "creó y lanzó Ualá en octubre de 2017" (created and launched).
- Check Point retired its product-line names (Quantum, CloudGuard, Harmony, Infinity pages now say "formerly").

## Blocked / unreadable this round
- Bot checks or verification: www.deliveryhero.com (new this wave), docs.ifs.com, corporate.amadeus.com (Imperva).
- partner.booking.com robots.txt denies us. en.wikipedia JFrog and Manhattan_Associates 404; de.wikipedia DATEV gave
  no readable text; en.wikipedia Kavak is a disambiguation page (the firm is Kavak_(company)).

## Not reached
- Products: SentinelOne, Procore, Global Payments (planned next: product names from earnings releases on their q4cdn
  IR hosts, the route that worked for JFrog; not run); Amadeus, Getir, Coolblue, Veepee, Flink, Trendyol, Cato
  Networks, Contentful, Personio, IFS, Mambu, Nuvei, Checkr, Contentsquare, Blockchain.com, Back Market, Doctolib,
  Qonto, Pleo, DriveWealth, GoStudent, Guazi, Unisplendour, CompuGroup Medical, Kingsoft, Century Huatong; holding
  companies (Prosus, Constellation Software, Topicus.com, Roper Technologies).
- Founders: Fiserv, NICE, 1Password (left for a human), Manhattan Associates, Infor, Corpay, DATEV; formations and
  spin-offs probably have none.
- Founded: Odoo, PointClickCare, Grafana Labs, Island, Pendo, Faire, Clio, Highspot, Upstox, DriveWealth,
  Topicus.com, Xiaohongshu, Century Huatong.
