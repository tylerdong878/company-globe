# Telecom, media and entertainment dataset: schema

Companies that carry, make and sell communication and entertainment: mobile, fixed and cable operators, tower and
satellite-service firms, broadcasters, film and television studios, music companies, news, book and information
publishers, advertising groups, and sports and live-event companies. A firm already in another dataset stays there
(`known_*.tsv`): internet platforms, streaming services and games are in the tech dataset (Netflix, Spotify, Roku,
Ubisoft, Tencent), network-equipment makers too (Ericsson, Nokia, Huawei, Ciena), and satellite builders and launchers
in the aerospace one. The record format follows the AI dataset's (`SCHEMA_ai.md`).

## Inclusion criteria

| `category` | What it covers |
|---|---|
| `telecom_operator` | Mobile, fixed-line, cable and broadband operators and their groups (AT&T, Verizon, Comcast if connectivity is its largest segment, T-Mobile, Vodafone, Deutsche Telekom, Orange, Telefonica, NTT, KDDI, SoftBank Corp., China Mobile, Bharti Airtel, e&, stc, MTN, America Movil, Telstra). |
| `telecom_infra` | Tower, fibre, subsea-cable and wholesale network owners, satellite communications services, and network installers (American Tower, Crown Castle, Cellnex, Indus Towers, SES, Viasat if aerospace doesn't hold it, Zayo, Lumen if wholesale is its largest line). |
| `broadcast_studios` | Television and radio broadcasters, film and television studios, animation and production groups, cinemas (Walt Disney, Warner Bros. Discovery, Paramount, Fox, ITV, RTL Group, ProSiebenSat.1, TF1, BBC, NHK, Nippon TV, CJ ENM, Banijay, Toei, AMC Entertainment). |
| `publishing_information` | News, magazine, book, education and professional-information publishers (News Corp, New York Times, Axel Springer, Bertelsmann, Penguin Random House under the subsidiary rule, RELX, Wolters Kluwer, Thomson Reuters, Pearson, Informa, Kadokawa, Schibsted Media). |
| `music_live_sports` | Record labels and music publishers, concert and ticketing firms, talent agencies, sports leagues, clubs and event owners run as companies (Universal Music Group, Warner Music, Live Nation, CTS Eventim, HYBE, SM Entertainment, TKO, Liberty Media, Manchester United). |
| `advertising_marketing` | Advertising, media-buying and public-relations groups, outdoor advertising, market research and audience measurement (WPP, Publicis, Omnicom, Dentsu, Havas, JCDecaux, Lamar, Clear Channel Outdoor, Nielsen, Ipsos, Kantar, Edelman). |

A firm with several lines takes its largest by revenue, from its latest annual report's segment table, and that segment
also decides whether it belongs here at all. Advertising-technology and marketing-software firms (The Trade Desk,
AppLovin, HubSpot) are software and belong to the tech dataset; management and IT consultancies to the consulting one.
Record borderline calls in NOTES.md.

**It must also be notable.** Include an active firm that meets at least one of these:
1. It is listed on a stock exchange with a market capitalisation of USD 5bn or more at some date in 2025 or 2026,
   from a source that states it (the exchange, the firm's investor pages, an annual report, a dated news report,
   companiesmarketcap.com).
2. It has 2,000 or more employees, as a dated exact figure stated by the firm, its annual report or a company register.
   Floors ("2,000+", "over 5,000") and undated "about N" lines do not count.
3. It is private and was valued at USD 1bn or more at a funding round or share sale since 2021, or raised USD 300m or
   more in total with at least one round since 2023, from solid news or the firm's own announcement that states the
   figure; or it is private, family-owned, a cooperative or state-owned and states revenue of USD 1bn or more for its
   latest fiscal year, with the year (how Bertelsmann, Hearst, Cox Enterprises or a state-owned operator qualifies).
   Put that revenue in `funding_note`.

**The headquarters needs a source:** the firm's own page (contact, about, legal notice, annual report) that calls the
address or city its headquarters, head office or principal office, or an ISSUED GLEIF record's headquarters address. A
legal seat or registered office alone does not count. Without one, hold the firm in NOTES.md.

**Exclude:**
- A firm already in any other `known_*.tsv` stays there. In particular:
  - `known_tech.tsv`: internet platforms, social networks, subscription streaming that isn't a broadcaster's, games,
    ad-tech, telecom equipment and software, data-centre operators (Equinix) and cloud firms. A firm of these kinds
    belongs to the tech dataset even before it is held there;
  - `known_aero.tsv`: makers and launchers of satellites and satellite operators it already holds;
  - `known_consumer.tsv`: theme parks without a media parent, toys, cruise lines, casinos;
  - `known_finance.tsv`: financial-data and ratings firms (S&P Global, Moody's, FactSet), private-equity owners;
  - `known_industrial.tsv`: conglomerates whose largest segment isn't telecom or media, commercial printers, paper;
  - `known_consulting.tsv`: consultancies and IT services firms.
- Individual TV or radio stations, newspapers and agencies inside a group, unless they meet the subsidiary rule below.
- Political parties, government ministries and news outlets run by a ministry as its press office; non-commercial
  public broadcasters are in when they meet the staff bar (BBC, ARD members, NHK). Adult entertainment is out.
- Schools, universities, museums, event venues with no operator of their own.
- Firms with no product or customer yet, unless they meet bar 3.
- Russian, Belarusian and Iranian companies (MTS, VK, Rostelecom, RT), any firm on a US
  (OFAC), UK or EU sanctions list, and firms that are defunct or were absorbed into another company. For Chinese state
  operators, which a US investment list names, include them: that list isn't a blocking sanction. Say so in NOTES.md.

**One record per company,** under its best-known name, with the group name in `aliases`. A subsidiary or brand gets its
own record, with `parent` set, only if it recruits under its own brand from its own headquarters and meets a bar
itself (T-Mobile US under Deutsche Telekom, Sky under Comcast, Ogilvy under WPP, Penguin Random House under
Bertelsmann). A country operator without its own careers pages stays inside its group as an office. An acquired firm
that no longer operates as its own brand is left out.

## Sensitive sites (binding)

Pin headquarters, regional and country head offices, other corporate offices, newsrooms and production offices listed
as offices, creative studios of advertising, film and animation companies, and R&D centres. Never pin:
- a telephone exchange, switching centre, data centre, network operations or security operations centre, cable landing
  station, mast, tower, teleport, ground station, satellite control centre or other network site;
- a transmitter, outside-broadcast base or unmanned relay;
- a shop, kiosk, call centre run by a contractor, warehouse, depot or engineers' yard, printing plant or distribution
  centre;
- a cinema, theatre, arena, stadium, training ground, club house or other venue;
- a home, a correspondent's home office or one-person bureau, a talent's or founder's private address, a mailbox, a
  serviced office or a registered-agent address. A news bureau in a country where the press is persecuted is never
  pinned more exactly than its city.

When a firm's headquarters is at such a site (a stadium, a broadcast centre that is also a transmitter site, a network
centre), pin its city centre (`"precision": "city"`, `address` null) and say so in NOTES.md. An ordinary broadcasting
house or studio lot with its own street address that the firm calls its headquarters is fine.

## Line format

As `SCHEMA_ai.md`'s (the keys `name, aliases, native_name, website, category, tags, founded, hq_city, hq_country,
description, parent, funding_usd_bn, funding_note, employees, founders, products, notable_models, offices, sources,
confidence`), with:
- `description`: one or two plain sentences on what the firm makes, sells or runs and for whom, at most 300
  characters, no promotional wording and no political labels.
- `products`: up to five current brands, channels, titles, networks or services by the firm's own names (Xfinity, Sky
  News, Vogue). Single shows, films, songs and artists are not products; `[]` when there are none. `notable_models`
  stays `[]`.
- `funding_usd_bn` / `funding_note`: total equity raised for private firms, from a source that states a total; the
  latest valuation, with its month, goes in `funding_note` ("Valued at $2.5bn in June 2025"). A private firm in by
  revenue says so ("Private; revenue of $55bn in fiscal 2025"). Listed firms keep `funding_usd_bn` null and put the
  listing in `funding_note` ("Listed on New York Stock Exchange (PG)"); a division leaves both null and sets `parent`.
- `employees`: the latest headcount a dated source states (annual report, the firm's site, a register), never a
  range, a floor ("over 1,000") or a job-posting count. Freelancers and contractors do not count.
- `offices`: HQ plus the firm's regional and country head offices, other corporate offices, studios and R&D centres, as
  its own pages list them: up to 15, or 25 for firms with 10,000 or more employees, 50 with 50,000 or more and 100 with
  150,000 or more. Never one of the sites above.
- `tags`, for example: `mobile_operator`, `fixed_broadband`, `cable_operator`, `fibre`, `towers`, `satellite_services`,
  `subsea_cables`, `wholesale`, `tv_broadcaster`, `radio`, `public_broadcaster`, `pay_tv`, `film_studio`, `animation`,
  `tv_production`, `cinemas`, `newspapers`, `magazines`, `news_agency`, `books`, `education_publishing`,
  `professional_information`, `trade_shows`, `record_label`, `music_publishing`, `live_events`, `ticketing`,
  `talent_agency`, `sports_league`, `football_club`, `advertising_agency`, `media_buying`, `public_relations`,
  `outdoor_advertising`, `market_research`, `family_owned`, `public`, `state_owned`, `division`.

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
