# Consumer goods and retail dataset: schema

Companies that make, sell and serve everyday goods: food, drink and tobacco makers, household and personal-care brands,
apparel, footwear and luxury, retailers and supermarkets, restaurant and hotel groups, and travel, leisure, toys and
home goods. A firm already in another dataset stays there (`known_*.tsv`): online marketplaces, delivery apps, online
travel and online betting are in the tech dataset (Amazon, JD.com, Zalando, DoorDash, Booking Holdings, Flutter),
consumer-health groups in the biotech and pharma one (Haleon, Kenvue, Bayer), and carmakers in the automotive one.
Airlines, parcel and freight companies and makers of industrial goods belong to the industrial dataset. The record
format follows the AI dataset's (`SCHEMA_ai.md`).

## Inclusion criteria

| `category` | What it covers |
|---|---|
| `food_drink` | Food, drink and tobacco makers, brewers and distillers, dairy and meat groups, pet food, and farm-commodity processors (Nestle, PepsiCo, Coca-Cola, Mondelez, Danone, Kraft Heinz, AB InBev, Heineken, Diageo, Mars, Ferrero, JBS, Tyson Foods, Cargill, ADM, Philip Morris International, British American Tobacco, Kweichow Moutai). |
| `personal_care` | Household products, personal care and beauty (Procter & Gamble, Unilever if personal and home care is its largest line, L'Oreal, Estee Lauder, Colgate-Palmolive, Kimberly-Clark, Reckitt, Henkel if its consumer brands outsell its adhesives, Beiersdorf, Kao, Shiseido, Essity, Coty, Natura). |
| `fashion_luxury` | Apparel, footwear, accessories, watches, jewellery and luxury groups, including brands that mostly sell through their own shops (LVMH, Kering, Hermes, Richemont, Inditex, H&M, Fast Retailing, Nike, Adidas, Lululemon, Ralph Lauren, Levi Strauss, Swatch Group, Pandora, Anta). |
| `retail` | Supermarkets, discounters, department stores, convenience and fuel-forecourt chains, pharmacy and beauty chains, home-improvement, electronics and car-parts retailers, car dealers, and food wholesalers (Walmart, Costco, Target, Carrefour, Tesco, Schwarz Group, Aldi, Ahold Delhaize, Seven & i, Couche-Tard, Home Depot, Best Buy, IKEA, AutoZone, CarMax, Sysco, EssilorLuxottica if its own shops are its largest segment). |
| `restaurants_hospitality` | Restaurant, coffee and catering groups, hotel companies, and casino and resort operators (McDonald's, Starbucks, Yum! Brands, Restaurant Brands International, Chipotle, Compass Group, Sodexo, Marriott, Hilton, IHG, Accor, Hyatt, Las Vegas Sands, MGM Resorts). |
| `leisure_home` | Cruise lines, tour operators, theme parks and gyms; toys, sporting goods and recreational vehicles and boats; furniture, household appliances and housewares (Carnival, Royal Caribbean, TUI, Lego, Mattel, Hasbro, Amer Sports, BRP, Brunswick, Whirlpool, Electrolux, Haier, Midea, Dyson, SharkNinja, MillerKnoll). |

A firm with several lines takes its largest by revenue, from its latest annual report's segment table, and that segment
also decides whether it belongs here at all. A brand that sells through its own shops goes by what it makes (Inditex and
Nike: `fashion_luxury`); a shop that sells mostly other firms' goods is `retail`. Tobacco, alcohol and gambling companies
follow the same bars as every other firm. Record borderline calls in NOTES.md.

**It must also be notable.** Include an active firm that meets at least one of these:
1. It is listed on a stock exchange with a market capitalisation of USD 5bn or more at some date in 2025 or 2026,
   from a source that states it (the exchange, the firm's investor pages, an annual report, a dated news report,
   companiesmarketcap.com).
2. It has 2,000 or more employees, as a dated exact figure stated by the firm, its annual report or a company register.
   Floors ("2,000+", "over 5,000") and undated "about N" lines do not count.
3. It is private and was valued at USD 1bn or more at a funding round or share sale since 2021, or raised USD 300m or
   more in total with at least one round since 2023, from solid news or the firm's own announcement that states the
   figure; or it is private, family-owned, a cooperative or state-owned and states revenue of USD 1bn or more for its
   latest fiscal year, with the year (how Mars, Lidl's owner Schwarz Group, Lego or a retail cooperative qualifies).
   Put that revenue in `funding_note`.

**The headquarters needs a source:** the firm's own page (contact, about, legal notice, annual report) that calls the
address or city its headquarters, head office or principal office, or an ISSUED GLEIF record's headquarters address. A
legal seat or registered office alone does not count. Without one, hold the firm in NOTES.md.

**Exclude:**
- A firm already in `known_quant.tsv`, `known_ai.tsv`, `known_aero.tsv`, `known_semi.tsv`, `known_quantum.tsv`,
  `known_tech.tsv`, `known_bio.tsv`, `known_finance.tsv`, `known_consulting.tsv`, `known_auto.tsv`, `known_energy.tsv`,
  `known_medtech.tsv` or `known_industrial.tsv` stays there:
  - `known_tech.tsv`: online marketplaces, online-only shops, delivery and quick-commerce apps, online travel, games and
    online betting (Amazon, Alibaba, JD.com, PDD, Coupang, eBay, Zalando, Shein, Wayfair, Chewy, Nykaa, Flipkart,
    DoorDash, Instacart, HelloFresh, Delivery Hero, Airbnb, Booking Holdings, Expedia, Trip.com, Nintendo, Flutter,
    DraftKings, Evolution), and consumer electronics (Apple, Samsung Electronics, LG Electronics, Sony, Xiaomi, Garmin).
    An online-only firm of these kinds belongs to the tech dataset even before it is held there; a chain with shops or
    a casino operator that also sells online is in here. Whole Foods stays inside Amazon unless it meets the
    subsidiary rule below;
  - `known_bio.tsv`: consumer-health and over-the-counter medicine groups (Haleon, Kenvue, Bayer), vitamins and
    infant formula sold by a drug maker, and animal health (Zoetis). A food group with a health-science arm (Nestle,
    Danone) is in here. Drug wholesalers (McKesson, Cencora, Cardinal Health) are out of every dataset;
  - `known_medtech.tsv`: makers of hearing aids, contact lenses, glucose monitors and medical supplies (Sonova,
    CooperCompanies, Coloplast, Hims & Hers). Spectacle makers and optical chains (EssilorLuxottica, Fielmann) are in
    here;
  - `known_auto.tsv`: makers of cars, motorcycles, tyres and car parts, and car rental (Harley-Davidson, Yamaha Motor,
    Michelin, Hertz). Car dealers, used-car retailers and car-parts shops are in here (`retail`) unless tech holds
    them; makers of snowmobiles, off-road leisure vehicles, caravans and boats are `leisure_home`. Bosch stays in the
    automotive dataset (its appliance company BSH only under the subsidiary rule);
  - `known_energy.tsv`: oil companies with petrol stations (Shell, Repsol, Idemitsu). Convenience chains whose largest
    line is shop and forecourt sales (Couche-Tard, Casey's) are in here;
  - `known_semi.tsv`: the chip or sensor unit of a consumer group stays there;
  - `known_ai.tsv`: AI-native shopping, recipe or styling apps, and home and restaurant robots;
  - `known_aero.tsv` and `known_quantum.tsv`: consumer drones (DJI) and space tourism;
  - `known_finance.tsv` and `known_quant.tsv`: private-equity owners of consumer brands (L Catterton, 3G Capital),
    retailers' banks, and funds trading farm commodities. The brand is in here, its owner there;
  - `known_consulting.tsv`: design, branding and IT services firms that serve retailers;
  - `known_industrial.tsv`: airlines, parcel, freight and container lines, packaging makers (Amcor, Ball, Tetra Pak),
    flavour, fragrance and food-ingredient suppliers (Givaudan, IFF, Symrise, DSM-Firmenich), seeds, fertilisers and
    crop chemicals, heating and cooling makers (Daikin, Carrier), power tools sold mostly to trades, and groups whose
    largest segment is industrial (3M, Jardine Matheson or CK Hutchison if so). Cruise lines are in here. If neither
    dataset holds a firm yet, its largest segment decides: sold to households, here; sold to businesses, there.
- CVS Health and other groups whose largest line is health insurance or drug-benefit management; health insurers;
  hospitals. A drugstore chain (Walgreens, Boots, Watsons) is in, as `retail`.
- Media, film, music, publishing and sports teams, telecoms, property developers, shopping-centre owners and hotel
  property trusts, schools, funeral services, and franchisees that only run another brand's outlets unless they meet a
  bar themselves. Note candidates in NOTES.md.
- Firms with no product or customer yet, unless they meet bar 3.
- Russian, Belarusian and Iranian companies (X5, Magnit, Wildberries), any firm on a US (OFAC), UK or EU sanctions
  list, and firms that are defunct or were absorbed into another company.

**One record per company,** under its best-known name, with the group name in `aliases` (LVMH: aliases `LVMH Moet
Hennessy Louis Vuitton`). A subsidiary or brand gets its own record, with `parent` set, only if it recruits under its
own brand from its own headquarters (Louis Vuitton under LVMH, Sephora under LVMH, Sam's Club under Walmart, Converse
under Nike, BSH under Bosch); a product brand, banner or segment (Dove, KitKat, Hampton) without its own headquarters
stays inside its group. An acquired firm that no longer operates as its own brand is left out.

## Sensitive sites (binding)

Pin headquarters, regional and country head offices, other corporate offices (buying, sourcing, technology), design
studios and R&D, innovation and test-kitchen centres. Never pin:
- an individual shop, supermarket, flagship, showroom, outlet, shopping centre, pharmacy or petrol station;
- a restaurant, cafe, bar, hotel, resort, casino, cruise ship or terminal, theme park or gym;
- a warehouse, distribution, fulfilment, sorting or returns centre, dark store or cold store;
- a factory, brewery, distillery, winery, slaughterhouse, farm, plantation or tannery, or a
  supplier's site;
- a person's home, a founder's or family office's private address, or a registered-agent address.

An office inside one of these (a manager's office over a shop, a brewery's admin building) is not pinned either. When a
firm's headquarters is at such a site, pin its city centre (`"precision": "city"`, `address` null) and say so in
NOTES.md. A headquarters campus with its own street address that merely has a shop, canteen or museum is fine.

## Line format

As `SCHEMA_ai.md`'s (the keys `name, aliases, native_name, website, category, tags, founded, hq_city, hq_country,
description, parent, funding_usd_bn, funding_note, employees, founders, products, notable_models, offices, sources,
confidence`), with:
- `description`: one or two plain sentences on what the firm makes, sells or runs and for whom, at most 300
  characters, no promotional wording, no health or beauty claims.
- `products`: up to five current flagship brands, product lines or services by the
  firm's own names (Ariel, Pampers; Air Jordan; Big Mac). Limited editions, recalled and discontinued lines and single
  shops or hotels are not products; `[]` when there are none. `notable_models` stays `[]`.
- `funding_usd_bn` / `funding_note`: total equity raised for private firms, from a source that states a total; the
  latest valuation, with its month, goes in `funding_note` ("Valued at $2.5bn in June 2025"). A private firm in by
  revenue says so ("Private; revenue of $55bn in fiscal 2025"). Listed firms keep `funding_usd_bn` null and put the
  listing in `funding_note` ("Listed on New York Stock Exchange (PG)"); a division leaves both null and sets `parent`.
- `employees`: the latest headcount a dated source states (annual report, the firm's site, a register), never a
  range, a floor ("over 1,000") or a job-posting count. Staff of franchised outlets do
  not count unless the firm's own figure includes them.
- `offices`: HQ plus the firm's regional and country head offices, other corporate offices, and design and R&D
  centres, as its own pages list them: up to 15, or 25 for firms with 10,000 or more employees, 50 with 50,000 or more
  and 100 with 150,000 or more. Never one of the sites above.
- `tags`, for example: `food`, `snacks`, `confectionery`, `dairy`, `meat`, `soft_drinks`, `beer`, `spirits`, `wine`,
  `tobacco`, `pet_food`, `agribusiness`, `alt_protein`, `household`, `personal_care`, `beauty`, `fragrance`, `apparel`,
  `footwear`, `sportswear`, `luxury`, `watches`, `jewellery`, `eyewear`, `supermarkets`, `discounter`, `convenience`,
  `department_stores`, `drugstores`, `home_improvement`, `electronics_retail`, `car_dealer`, `auto_parts_retail`,
  `food_wholesale`, `restaurants`, `coffee`, `catering`, `hotels`, `casinos`, `cruise`, `tour_operator`, `theme_parks`,
  `fitness`, `toys`, `sporting_goods`, `recreational_vehicles`, `furniture`, `appliances`, `housewares`, `franchise`,
  `cooperative`, `family_owned`, `public`, `state_owned`, `division`.

## Several sites in one city; office caps

An office may carry an optional `"site"`: a short neighbourhood, campus or building name such as `"Kendall Square"`
or `"Building 92"` (not the city's name; at most 60 characters). Offices are one per city, except that a firm may keep
two or more offices in one city when every one of them has a different `site` and a street-level pin
(`"precision": "address"`, the building's coordinates) more than about 150 m from the others. Anything else in one
city (no label, a city-centre pin, pins closer than 150 m) collapses into one office. In a new firm's record, list
each site as its own office. To add a second site in a city a firm already has, use one review record: a
`set_coords` entry that gives the existing office its `site`, street `address`, `lat`, `lng` and
`"precision": "address"`, and the new office in `add_offices` with its own `site` and street pin. A `set_coords`
entry with a `site` targets that site (or labels the city's unlabelled office); without one it targets the city's
first office. `remove_offices` still drops every office in the city. Offices besides the HQ are capped by employees:
15; 25 at 10,000 or more; 50 at 50,000 or more; 100 at 150,000 or more (staging trims extra adds and the checkers
flag them).
