# Wave 23: tech_recheck9 (continuing wave 22's tech_recheck8)

## Result
- raw.jsonl: 2 records (Adevinta, GoStudent); check_raw_tech.py: 0 issues.
- rejected.tsv: 12 lines, none a firm rejection (Alchemy unsettled; the rest not reached).
- No web searches used. Started 11:45 UTC (deadline 11:55 UTC), so only about 10 minutes of work.

## Sources and reliability
- adevinta.com (robots allows us): /legal-notice/ names the operating entity Aurelia Netherlands TargetCo B.V., domiciled at Wibautstraat 224, 1097DN Amsterdam; /careers/locations/ (dateModified 2025-12-02) still lists hubs in Amsterdam, Barcelona, Berlin and Paris; the press-room offer releases (21 Nov and 22 Dec 2023) give NOK 115 per share = equity value about NOK 141bn. Own site, reliable.
- no.wikipedia Adevinta infobox: Etablert 9 Nov 2018, Opphørt 19 Dec 2024 (the Norwegian ASA ended after the take-private), Hovedkontor Oslo, owners Blackstone and Permira, subsidiaries leboncoin, Kleinanzeigen, mobile.de, Marktplaats, Subito.
- en.wikipedia has no Adevinta article (404).
- gostudent.org (allowed): /de-de/pressemitteilungen/rekordinvestment-gostudent-300-millionen/ (11 Jan 2022) states the EUR 300m round and a 'Firmenbewertung von 3 Mrd' (EUR 3bn), founding in Vienna in 2016 by Felix Ohswald and Gregor Müller, customers in 22 countries. Own release, reliable. HQ street address from the site JSON-LD that wave 22 read (not re-read this round).
- alchemy.com blog posts: founding story and rounds, but no valuation figure.

## Borderline calls for a human
- Adevinta HQ set to Amsterdam from the legal notice (the domicile of the post-take-private entity); no.wikipedia still says Oslo, but that ASA ceased in Dec 2024. The firm states no HQ in so many words.
- Adevinta qualifies on bar 2 through the 2023 take-private share sale (NOK 141bn equity value, more than USD 2bn); the USD figure isn't stated, so funding_note keeps NOK. funding_usd_bn null.
- Adevinta founded 2018 = date the Norwegian ASA was set up (Schibsted spin-off); founders empty (corporate spin-off). employees null (no dated headcount read). Barcelona kept as a hub because the locations page, edited Dec 2025 after the July 2025 sale of the Spanish marketplaces to EQT, still lists it; the Spanish brands (Milanuncios, Fotocasa, InfoJobs) were left out of products.
- Alias "Aurelia Netherlands TargetCo B.V." is the legal entity name: drop it if aliases should be brand names only.

- GoStudent: category consumer_internet (tutoring marketplace; edtech, borderline). employees null: the Jan 2022 release's headcount text was garbled in extraction (looked like '1.300 Mitarbeiter_innen') and is old anyway. Only the HQ is listed (the release mentions 22 international locations but none named). funding_usd_bn null (no stated total).

## Not reached
- Alchemy: valuation needs a news source (Feb 2022 Series C-1) from an allowed outlet (Axios, Fortune, VentureBeat).
- Tongcheng Travel (HKEXnews annual report), MoonPay, ConsenSys, SolarWinds, McAfee, Medallia, UKG, Fireblocks, Cockroach Labs, Collibra, Chainguard. Picnic, PayFit and Ellucian are awaiting human calls.
- Scripts in this folder: w1.py-w9.py (single-page fetch + grep via tools/t.py), wr.py and wr2.py (write the Adevinta and GoStudent records using known_pins.tsv pins).
