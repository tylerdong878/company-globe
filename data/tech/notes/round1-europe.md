# Tech companies: Europe, Israel, Middle East, Africa, Latin America (wave 8)

Checked 2026-12-14. Scripts are in `scripts/` (s1 Wikipedia infoboxes, s2 careers-page ATS detection, s3 job-board APIs,
s4/s6 companiesmarketcap, s5/s5b own-page city scan, s7 city coordinates, s8 unicorn list and French Wikipedia;
`build.py` + `records.py` write `raw.jsonl`).

## Sources and reliability

- **Wikipedia infoboxes** (en; fr for Doctolib, Back Market, Contentsquare): founded, founders, HQ, employees with a
  year, listing. Employee figures are the infobox's dated figure; the cited source behind it is mostly the firm's
  annual report (the infobox URL is in `sources`; the underlying citation URL was only recoverable for a few firms:
  N26 → n26.com/en-de/about-n26, Dassault → investor.3ds.com 2025 URD, Bitpanda → faz.net). Year per firm: SAP 2025,
  Zalando 2025, Delivery Hero 2025, Prosus 2024, Dassault 2025, Revolut 2025, Monzo 2026, Check Point 2025, Wix 2024,
  Mercado Libre 2025, Nubank 2025, Rappi 2024, iFood April 2021, Ericsson 2025, Nokia 2025, Amadeus end-2021,
  Worldline June 2026, Nexi 2024, Ubisoft 2026, Visma 2025, Nemetschek end-2024, Temenos 2020, Logitech 2025 (c.),
  Bolt 2025, Trade Republic 2025, Qonto 2023, Cato 2024, Bending Spoons 2025, Nexthink 2026, Moon Active Oct 2021,
  Bitpanda 2023, N26 2026 (c.).
- **Wikipedia "List of unicorn startup companies"** (fetched 2026-12-14): valuation and month for Kavak, Mollie,
  Doctolib, Back Market, Relex, Contentsquare, Pleo, QuintoAndar, Dream Games, Mews, Wolt (acquired at $8.1bn),
  Deliveroo (IPO at $10.5bn), Glovo (acquired, $2.6bn), Revolut ($115bn, Oct 2026), Miro ($1.36bn, Sept 2026).
- **companiesmarketcap.com** (country rankings and year-end history pages, 2026-12-14) for the listed-firm $10bn test:
  Klarna end-2025 $11.16bn, Nemetschek end-2025 $12.82bn, Adyen, Spotify, SAP, Prosus, Check Point, Ericsson, Nokia,
  Dassault, Amadeus, Allegro ($16.9bn), Logitech ($13.1bn), Sage ($13.3bn), Wise ($11.3bn), Delivery Hero ($12.5bn).
- **Job boards** (office evidence, 2+ on-site postings per city; all checked to name the firm): Greenhouse (adyen,
  monzo, n26, traderepublicbank, celonis, catonetworks, sumup, gocardless, wolt, deliveroo, contentful, mirakl,
  bitpanda, relex, quintoandar, realtimeboardglobal), Ashby (checkout.com, qonto, doctolib, backmarket, mollie, nubank,
  pleo, krakentech, thought-machine, prosus, miro), Lever (contentsquare, trendyol, kavak, dreamgames), Personio XML
  (personio), Workday (Logitech, Temenos). The `wise` Greenhouse board belongs to Horace Mann (same-name trap) and was
  not used. SmartRecruiters returned nothing for every guess.
- **Blocked / unusable:** tech.eu WP API (404), SiliconANGLE (403), revolut.com careers (403), ericsson.com careers
  (403), careers.checkpoint.com (403), getir.com (403), noon.com and about.rappi.com (robots.txt unanswered, stayed
  away), sumup.com and idealista.com careers (robots.txt disallow), personio.com and ifs.com (429). The first
  own-page scan stalled on a host with a long Crawl-delay and was stopped by its PID; a capped rerun (`s5b`) also
  stalled and hit its 280 s timeout, so no own-page office lists were used: big firms without a job-board API
  (SAP, Spotify, Zalando, Delivery Hero, Dassault, Booking.com, Nokia, Amadeus, Ubisoft, Visma, Check Point, Klarna,
  Wise, Vinted, Allegro, Bolt, Glovo, Mews, HiBob, Nemetschek, Worldline, Nexi, Prosus) have HQ-only records.

## Borderline calls for a human

- **Region overlaps:** Miro (Wikipedia: Amsterdam and San Francisco; unicorn list: United States) kept here with
  Amsterdam as HQ; Celonis (Munich and New York) kept with Munich; Spotify (Stockholm operational, Luxembourg
  registered) kept with Stockholm; Logitech (Lausanne global HQ, San Jose US HQ) kept with Lausanne. NICE, Payoneer,
  Amdocs, Flutterwave, OutSystems, Papaya Global, Pipedrive and Gong were rejected because Wikipedia puts their HQ in
  the US; NICE (8,400 staff) and Flutterwave are the ones most likely wanted somewhere.
- **monday.com** was rejected: no source stating a 2025-2026 market cap of $10bn or more was reachable, and it has
  3,155 employees. It probably passed $10bn in early 2025; a dated market-cap source would let it in.
- **Wix** qualifies on headcount (5,283 in 2024); its market cap was $11.96bn at end-2024 but $5.87bn at end-2025.
- **Kraken Technologies:** HQ London is inferred from its parent Octopus Energy and its London postings; Wikipedia's
  infobox gives no HQ. **Ualá:** HQ Buenos Aires is not stated in the sources read (unicorn list: Argentina).
  **Kavak:** HQ Mexico City likewise (unicorn list: Mexico). **Rapyd:** unicorn list gives United Kingdom; London
  assumed. **Odoo** was dropped to rejected.tsv because no source read states its HQ city.
- **Bending Spoons:** Wikipedia shows it as Nasdaq-listed (BSP) after an F-1 targeting about $20bn; no market-cap figure
  was found, so it qualifies only on that listing target. **Wolt** qualifies on its $8.1bn acquisition; **Deliveroo** on
  its $10.5bn 2021 IPO valuation, now a DoorDash subsidiary; **Glovo** on its $2.6bn takeover by Delivery Hero;
  **GoCardless** on its $2.1bn 2022 valuation (its postings now say "GoCardless, a Mollie company", so parent Mollie).
- **Personio's** $8.5bn (2022) comes from Wikipedia, whose citation is a barred outlet; the unicorn list's $6.3bn
  (October 2021) would also qualify it.
- **Doctolib:** HQ Levallois-Perret per French Wikipedia ("Le siège social ... Levallois-Perret"); founders left empty
  because the infobox list was truncated in our extract. **Back Market, Contentsquare, Relex, Pleo, Kavak, QuintoAndar,
  Dream Games, Mollie:** founded year left null (not in the sources read).
- **Categories:** Temenos, Mambu and Thought Machine (banking software) are `fintech` as "financial software";
  Doctolib is `enterprise_software` (practitioners pay); Wix is `enterprise_software`; Ericsson, Nokia (network gear)
  and Logitech (devices) are `big_tech`.
- **Products** for SAP, Dassault Systèmes, Ubisoft, Temenos and Thought Machine are their well-known flagship names
  (Temenos's from its infobox); a reviewer may want to confirm them on the firms' sites.
- **Headquarters-only records** (no reachable office list): Revolut, Ericsson, IFS, Getir, Rappi, iFood, Mambu,
  Rapyd, Dream Games and any big firm whose own-page scan found nothing.

## Not reached

Sorare, ManoMano, Zepz, PayFit, Clip, OPay, Bitso, Nord Security (valuations found, HQ city or offices not), Pennylane,
Tabby, Tamara, Talabat (no valuation or market-cap source), SAP Labs locations, Ericsson and Revolut office lists,
Ocado (no headcount source), Sage (listed at $13.3bn on 2026-12-14 but not written up for lack of office data in budget),
Allegro's and Visma's office lists unless the capped scan found them.
