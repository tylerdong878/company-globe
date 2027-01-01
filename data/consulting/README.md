# Consulting and professional services dataset

**51 companies · 941 offices** (7 research rounds, 2026-12-31 to 2027-01-01)

Management and strategy consultancies, the Big Four and other audit and advisory networks, technology consulting and
IT services firms, economic and litigation consultancies, engineering and design consultancies, and HR, actuarial and
benefits consultancies. `SCHEMA.md` has the inclusion rule. In short, a company must be in one of six categories
(`strategy`, `audit_advisory`, `tech_consulting`, `economic_litigation`, `engineering_design`, `hr_actuarial`) and be
notable, meaning any of these:
- listed, with a market capitalisation of $5bn or more at some date in 2025 or 2026
- 2,000+ staff, as a dated figure
- private, with revenue of $1bn or more in its latest fiscal year (network-wide for audit networks)
- for strategy and economic or litigation consultancies, 500+ staff, or a place on the latest Vault Consulting 50 or
  Vault's ranking of its practice area

A firm already in another dataset stays there: IBM is in the tech dataset, Leidos and Palantir in the aerospace one,
and IQVIA and the other CROs in the biotech one. Software companies, market-research and ratings firms, insurance
brokers, staffing agencies, contact-centre outsourcers, law firms, advertising groups, construction contractors and
testing and certification firms are out. Client sites, government and secure facilities and data centres are never
mapped.

The app leaves this dataset out (no entry in the dataset switcher, no group in "All companies") while
`consulting_count.json` says it has no firms; `python scripts/merge_firms.py --vertical consulting` keeps that file up
to date.

## Round 1 (2026-12-31, wave 65)

One short agent run. Accenture, Capgemini, Wipro, HCLTech, Cognizant, Jacobs and AECOM. McKinsey's robots.txt bars us, and BCG, PwC, Infosys, TCS and EPAM refused us (HTTP 403), so they are not in yet.

## Round 2 (2027-01-01, wave 66)

Two agents. Advisory: BDO, RSM, Bain & Company, Roland Berger, Simon-Kucher, Analysis Group, Ankura, WSP Global, Tetra Tech, AtkinsRéalis, Sweco and Booz Allen Hamilton. Technology consulting and IT services: NTT DATA, CGI, Genpact, Tech Mahindra, LTM, Coforge, Mphasis, Hexaware Technologies, Reply, Nomura Research Institute, TISI, BIPROGY, NS Solutions and ITOCHU Techno-Solutions. Held: Grant Thornton, Brattle and Gensler (only a lapsed GLEIF record names the HQ), KPMG (the GLEIF record is a related entity's), Kroll (undated headcount), Guidehouse ("approximately" headcount), Deloitte and EY (no page names an HQ) and FTI Consulting. Stantec, Alvarez & Marsal, L.E.K., WTW and Milliman refused us, and Egon Zehnder's robots.txt bars us.

## Round 3 (2027-01-01, wave 67)

One agent. Huron (its careers page gives a dated floor of 3,300 employees, which clears the strategy bar), SCSK and Fuji Soft, plus 15 offices for Ankura and 9 regional offices for AECOM. Ankura's own locations page calls Washington, DC its main office, while our HQ (New York) comes from GLEIF; this is left for a person to decide. Held: L&T Technology Services (floor headcount), NERA, Kearney and Oliver Wyman (no HQ source for the firm itself), PA Consulting (approximate headcount).

## Round 4 (2027-01-01, wave 68)

Offices only: WSP Global +15 (its largest cities, from an office list of 538).

## Round 5 (2027-01-01, wave 69)

One agent. 15 more firms: Sopra Steria, Nagarro, GFT Technologies, Tieto, Netcompany, Tata Elxsi, Birlasoft, Wavestone, Inetum, Happiest Minds, Dentsu Soken, BayCurrent, AFRY, Rejlers and Multiconsult. 248 offices for firms we held: Capgemini +100 (its larger cities, from about 250), Wipro +80, HCLTech +27, Jacobs and Simon-Kucher +15 each, Roland Berger +11. Capgemini's headcount is published rounded, so it is left blank. Held: Mott MacDonald, Ramboll and Turner & Townsend (no stated HQ), and COWI, HDR, adesso, KPIT, Zensar and Sonata (rounded headcounts). Arthur D. Little, Crowe, Devoteam, Horváth and Sia Partners refused us.

## Round 6 (2027-01-01, wave 70)

One agent, no new firms. 228 offices for ten firms we held: Tech Mahindra +81, BDO +50 (its larger cities), Hexaware +25, Coforge +19, AtkinsRéalis and Tetra Tech +15 each, Reply +12. Left for a person: Ankura's head office (New York or Washington).

## Round 7 (2027-01-01, wave 73)

One agent shared with medtech, no new firms: careers links and missing facts. 44 firms now have a careers link taken from their own homepage, and 2 an open-role count (a job board's, or the total the firm's own results page prints). Products, founders or founding years for 44 firms. Coforge and Jacobs refused us.
