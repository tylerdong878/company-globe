# europe_rest, aerospace round 1: notes

101 records in `raw.jsonl` (35 defense_prime, 19 spacecraft, 14 propulsion_systems, 13 defense_tech, 12 aircraft, 8 launch),
194 offices (16 at address precision), 89 rows in `rejected.tsv`. Web searches used: 0.

## Sources and how reliable they were

- **English Wikipedia `/wiki/` pages** (about 200 fetched, one per 1.3 s): HQ, founded, founders, type, listing (`Traded as`) and
  owners came from infoboxes, and descriptions from lead sentences. Employee counts were taken **only** when the infobox cell
  carried a citation; that citation URL is in `sources`. Wikipedia now serves Parsoid HTML (`<p id=...>`, `<li about=... id=...>`),
  so `wiki_fetch.py` was fixed and re-run. German and French infobox templates did not parse (Stark, Unseenlabs, Aerospacelab).
- **FinSMEs** (local `finsmes_posts.jsonl` only, no article pages fetched): one funding round per startup in `funding_note`,
  citing the post URL. None of the excerpts states a total, so `funding_usd_bn` is null for every record.
- **Firm sites** (`site_crawl.py`, robots-aware): HQ street addresses from JSON-LD and footers or imprints, locations pages for
  Saab, QinetiQ, Babcock, Hensoldt, MTU, Patria, MBDA, Dassault, CAE, Elbit, Nammo and Fincantieri, and firm-stated headcounts
  (MTU over 14,000; Nammo more than 4,100; Unseenlabs 150+; Reflex 130+; Space Forge more than 70). For startups the crawler
  read the home, about, contact and legal pages; `sources` lists the pages read, not always the single page each fact came from.
- **Job boards** (offices with two or more on-site postings; slugs confirmed by on-domain job URLs or the firm's name in the postings):
  Helsing (Greenhouse, helsing.ai URLs), Isar Aerospace (Greenhouse), ICEYE, Harmattan AI, Alta Ares, Cambridge Aerospace,
  Uforce, Agon and Vertical (Ashby), and Kepler and Telesat (Lever).
- **Geocoders**: postcodes.io for 12 UK postcodes (WA3 6YD returned 404, so Warrington is a city pin); IGN Géoplateforme
  house-number matches for Blagnac (Airbus), Cesson-Sévigné (Unseenlabs) and two Toulouse addresses. IGN matched only the
  street for the Orly (Daher) and Mérignac (TEC) addresses, CartoCiudad returned 204 for Calle Maracaibo 1 in Barcelona, and
  NRCan returned a lake for CAE's address. All of these are city pins with the address kept. Everything else is a city pin from
  the repo's existing dataset pins or the city's English Wikipedia page. No Photon or Nominatim. No military bases are pinned:
  QinetiQ's MOD ranges, Babcock's Bovington and Devonport sites and Naval Group's naval-base yards were left out on purpose.

## Blocked or refused (left alone, not retried)

- HTTP 403: baesystems.com, safran-group.com, gknaerospace.com/locations/. Helsing.ai returned 429; vertical-aerospace.com returned 202.
- robots.txt denial or unreachable robots.txt: isaraerospace.com, dorbit.space (timeout), orbex.space (502), cambridgeaerospace.com,
  cambridgeaerospace.co.uk, krakentechnologygroup.com, dominiondynamics.com (dominiondynamics.ca redirected to defendthedominion.com, which was used).
- Embraer's and Vertical Aerospace's infobox headcounts cite www.sec.gov 20-F filings, so their `employees` is null.

## Borderline calls for a human

- **Uncited notability**: these are included on Wikipedia's uncited headcount or text, with `employees` null and `confidence`
  medium: Pilatus (about 3,000, Aug 2025), Daher (14,500), Diamond Aircraft (1,300+), ITP Aero (6,500), Beyond Gravity (1,265,
  2019), Latitude (140), Wingcopter (100-150), Destinus (no figure; a TASK seed). Drop any that fail your bar.
- **Websites null** (no verified domain found): Stark (starkdefence.com is a parked page), Cambridge Aerospace (robots-denied),
  Kraken Technology (robots-denied, and kraken.tech is another firm), H55 (not checked).
- **HQ conflicts**: The Exploration Company has dual HQs (Gauting and Le Haillan per Wikipedia; FinSMEs says Paris), so Gauting is HQ and
  Le Haillan an office. For Quantum Systems, the imprint gives Gilching but FinSMEs 2026 says Munich. For Hypersonica, GCAT gives
  Munich but FinSMEs gives Feldkirchen (no pin found). Open Cosmos is held under Harwell, while its address is Didcot OX11 0GD on the
  Harwell campus. Dassault is held under Paris per Wikipedia, and its Saint-Cloud site was left out to avoid a duplicate. Airbus uses its
  operational HQ (Blagnac); its legal HQ is Leiden. Rafael's HQ follows Wikipedia (Kiryat Bialik).
- **Categories**: Baykar and Turkish Aerospace are defense_prime, not aircraft; CAE (simulators), Renk and Beyond Gravity are
  propulsion_systems; GMV is spacecraft (ground segment and navigation). Fincantieri is a defense_prime even though cruise ships are large.
  Tekever (founded 2001) is defense_tech. Melrose Industries is listed with the alias GKN Aerospace (its only business).
- **Product names** are only those seen in sources: Airbus A220/A320neo/A330neo/A350, Ariane 6, Spectrum, Miura 1/5,
  Zephyr/Navier, Valo, HummingSat, and Tekever AR3/AR4 (named in the Wikipedia operators list). Other records have `products` empty.
- **Kept as distinct brands**: Arianespace (under ArianeGroup), Eve (Embraer), Hispasat (Indra), Diamond (Wanfeng),
  TKMS (thyssenkrupp 51%, listed), Diehl Defence (division of Diehl Stiftung).
- **Low-confidence websites from memory**, not fetched: edgegroup.ae, fnss.com.tr, latecoere.aero, figeac-aero.com.

## Not reached (next round)

- Firms with no en Wikipedia page found and no other source read: Space42, Exail, Theon, Cohort, Elettronica, Calidus, Akaer,
  Sener, Leaf Space, Sitael, Kineis, NorthStar, Wyvern, EarthDaily, Skyeton, Aura Aero, Elixir, Pangea, Draganfly, Volatus,
  Calian, Fire Point, Hemeria, ImageSat, Spacecom, Hisdesat, Plan-S, Fergani.
- The GCAT seeds beyond the names above were not screened one by one (about 300 small or subsidiary entries).
- Prime site lists beyond the HQ for Thales, Leonardo, Rheinmetall, Kongsberg, Airbus, Rolls-Royce, Indra, IAI, Embraer, Bombardier
  and MDA: their sites returned no usable locations page (JS-rendered, or contact forms only).
- Re-checks worth doing: RFA, Exotrail, Look Up, H55, SAMI, Havelsan, Terma, FN Herstal, Plasan, Milkor, AAC Clyde Space, Onodrim.

## Files

Scripts: `wiki_fetch.py`, `site_crawl.py`, `boards_probe.py`, `misc.py`, `pins.py`, `build.py` (record specs). Parsed extracts are
`wiki_b.json`, `crawl*.txt`, `boards.json`, `geo.json` and `pins.json`. Raw robots.txt downloads were deleted after parsing.
