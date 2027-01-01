# Consulting and professional services dataset: schema

Firms that sell expert advice and delivery to other organisations: management and strategy consultancies, the Big
Four and other audit and advisory networks, technology consulting and IT services firms, economic and litigation
consultancies, engineering and design consultancies, and HR, actuarial and benefits consultancies. A firm already in
another dataset stays there (`known_*.tsv`): IBM is in the tech dataset, Leidos and Palantir in the aerospace one,
IQVIA and the other CROs in the biotech one. The record format follows the AI dataset's (`SCHEMA_ai.md`).

## Inclusion criteria

| `category` | What it covers |
|---|---|
| `strategy` | Management and strategy consulting, including operations, restructuring and turnaround advisers (McKinsey & Company, Boston Consulting Group, Bain & Company, Oliver Wyman, Kearney, Roland Berger, L.E.K. Consulting, Simon-Kucher, AlixPartners, Alvarez & Marsal, Guidehouse, Huron). |
| `audit_advisory` | The Big Four and other audit, tax and advisory networks, one record per network (Deloitte, PwC, EY, KPMG, BDO, Grant Thornton, RSM, Forvis Mazars, Baker Tilly, Crowe). |
| `tech_consulting` | Technology consulting and IT services: systems integration, software engineering services, IT outsourcing and digital agencies run as consultancies (Accenture, Capgemini, TCS, Infosys, Cognizant, Wipro, HCLTech, EPAM, Tech Mahindra, LTIMindtree, NTT Data, CGI, DXC Technology, Kyndryl, Globant, Endava, Thoughtworks, Booz Allen Hamilton, Sopra Steria). |
| `economic_litigation` | Economic, financial and litigation consulting, forensic accounting, investigations and expert-witness work (Analysis Group, Cornerstone Research, Compass Lexecon, CRA International, FTI Consulting, NERA, The Brattle Group, Berkeley Research Group, Ankura, Kroll). |
| `engineering_design` | Engineering, design, architecture and environmental consultancies paid mainly in professional fees (Jacobs, AECOM, WSP, Arcadis, Stantec, Tetra Tech, AtkinsRéalis, Ramboll, Arup, Mott MacDonald, Sweco, Worley, Gensler). |
| `hr_actuarial` | HR, actuarial, pensions and benefits consulting, and executive search (Mercer, WTW, Korn Ferry, Milliman, Segal, Heidrick & Struggles, Spencer Stuart, Egon Zehnder, Russell Reynolds Associates). |

A firm with several lines takes its largest by revenue, from its latest annual report's segment table (WTW is in
only if Health, Wealth & Career is its largest segment; a group whose largest line is insurance broking is out).
Record borderline calls in NOTES.md.

**It must also be notable.** Include an active firm that meets at least one of these:
1. It is listed on a stock exchange with a market capitalisation of USD 5bn or more at some date in 2025 or 2026,
   from a source that states it (the exchange, the firm's investor pages, an annual report, a dated news report,
   companiesmarketcap.com).
2. It has 2,000 or more employees, as a dated figure stated by the firm, its annual report or a company register.
   Floors ("2,000+", "over 5,000") and undated "about N" lines do not count.
3. It is a private firm or partnership with revenue of USD 1bn or more in its latest fiscal year, as the firm or its
   network states it (network-wide for an `audit_advisory` network), with the year.
4. It is a `strategy` or `economic_litigation` firm, which are small by headcount, with 500 or more employees as a
   dated figure (a floor the firm states counts at its value here, so "more than 1,000 professionals" clears it, but
   `employees` still takes only an exact figure), or it is on the latest Vault Consulting 50 or Vault's ranking of
   its practice area (strategy, operations, economic consulting).

**Exclude:**
- A firm already in `known_tech.tsv`, `known_ai.tsv`, `known_aero.tsv`, `known_bio.tsv`, `known_semi.tsv`,
  `known_quantum.tsv`, `known_finance.tsv` or `known_quant.tsv` stays there: IBM (IBM Consulting stays inside IBM),
  Leidos and Palantir (aerospace), IQVIA, ICON and Parexel (biotech). AI-native companies that sell models or AI
  apps belong to the AI dataset; an IT services firm that sells "AI services" belongs here.
- Software and SaaS companies, payroll and HR software (ADP and Workday are in the tech dataset), freelancer
  marketplaces, and market-research, data and ratings firms (Gartner, Ipsos, Nielsen, Kantar; credit-rating agencies
  are in the finance dataset). Note candidates in NOTES.md instead.
- Insurance brokers and insurers (Marsh, Aon, Arthur J. Gallagher, Lockton): a consulting subsidiary that recruits
  under its own brand from its own headquarters is in with `parent` set (Mercer and Oliver Wyman under Marsh
  McLennan); the broker is not.
- Staffing and temp agencies (Randstad, Adecco, ManpowerGroup, Robert Half); executive-search firms are in, as
  `hr_actuarial`.
- Contact-centre and back-office outsourcers whose largest line is customer service (Teleperformance, Concentrix,
  TaskUs), law firms, and advertising and marketing groups (WPP, Omnicom; a consultancy they own that recruits under
  its own brand, such as Publicis Sapient, is in with `parent` set).
- Construction and EPC contractors whose largest revenue is building rather than fees (Bechtel, Fluor, Kiewit, Vinci),
  and testing, inspection and certification firms (SGS, Bureau Veritas, Intertek).
- Government agencies, think tanks, non-profits and universities; Russian, Belarusian and Iranian firms, any firm on
  a US (OFAC), UK or EU sanctions list, and firms that are defunct or were absorbed into another company.

**One record per company,** under its best-known name, with the group name in `aliases`. An audit or consulting
network is one record (Deloitte, not Deloitte LLP and Deloitte UK): its headquarters is the network's coordinating
entity as the network's own site names it, and its member firms' offices are its offices. A subsidiary gets its own
record, with `parent` set, only if it recruits under its own brand from its own headquarters (Mercer and Oliver
Wyman under Marsh McLennan, Compass Lexecon under FTI Consulting); a firm's practice or service line stays inside it
(Accenture Song, BCG X, Deloitte Digital). An acquired firm that no longer operates as its own brand is left out.

## Sensitive sites (binding)

- Pin offices only: the firm's own offices and delivery, development and innovation centres. Never client sites
  (consultants placed at a client's offices), government or military facilities a firm works in, secure or
  classified facilities, or data centres.
- Never pin a person's home, a partner's private address, a registered-agent address or a virtual office.

## Line format

As `SCHEMA_ai.md`'s (the keys `name, aliases, native_name, website, category, tags, founded, hq_city, hq_country,
description, parent, funding_usd_bn, funding_note, employees, founders, products, notable_models, offices, sources,
confidence`), with:
- `description`: one or two plain sentences on what the firm does and for whom, at most 300 characters, no
  promotional wording.
- `products`: up to five named platforms, tools or branded units the firm sells under its own names (QuantumBlack,
  BCG X, Deloitte Digital, Infosys Finacle, TCS BaNCS). Practice areas, service lines and client projects are not
  products; `[]` when there are none. `notable_models` stays `[]`.
- `funding_usd_bn` stays null (partnership capital and fee revenue are not funding), except for a venture- or
  private-equity-backed firm whose total equity raised a source states. `funding_note`: listed firms put the listing
  ("Listed on NYSE (ACN)"); a partnership says so ("Private partnership"); a PE-owned firm names its owner ("Owned by
  Blackstone since 2023"); a subsidiary leaves it null and sets `parent`.
- `employees`: the latest headcount a dated source states (annual report, the firm's site, a register), never a
  range, a floor ("over 1,000") or a job-posting count. For a network, the network-wide figure it states.
- `offices`: HQ plus the firm's regional headquarters, largest city offices and delivery or development centres, as
  its own office or locations pages list them: up to 15, or 25 for firms with 10,000 or more employees, 50 with 50,000 or more and 100 with 150,000 or more.
- `tags`, for example: `strategy`, `operations`, `restructuring`, `due_diligence`, `audit`, `tax`, `deals`,
  `risk_advisory`, `it_services`, `systems_integration`, `outsourcing`, `digital`, `cloud`, `cybersecurity`,
  `erp`, `government`, `economics`, `antitrust`, `litigation`, `forensic`, `investigations`, `engineering`,
  `architecture`, `environmental`, `infrastructure`, `project_management`, `actuarial`, `benefits`, `pensions`,
  `hr_consulting`, `executive_search`, `partnership`, `public`, `division`.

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
