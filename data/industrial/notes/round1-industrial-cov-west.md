# industrial_cov_west: notes (wave 71, Europe)

Region: changed mid-task to Europe only. No American records were written here, so there are none to list.

## Sources
companiesmarketcap.com yearly market-cap tables (end-2025 and end-2026), the GLEIF API, each firm's own site, English
Wikipedia (city pins, some founding years and founders), and official geocoders (postcodes.io, geo.admin.ch, IGN geopf,
CartoCiudad, US Census) for street pins. Web searches used: 0. Every fetch went through tools/t.py get().

## City pins with no address (head office at or beside a plant, smelter, steelworks or airport)
BASF (Ludwigshafen), Covestro (Leverkusen), Givaudan (Vernier), Symrise (Holzminden), Voestalpine (Linz), Aurubis
(Hamburg), EMS-Chemie (Domat/Ems), easyJet (Luton), Zurich Airport. Freudenberg (Weinheim) has no street read.

## Borderline calls
- Kone: GLEIF head office in Espoo used; its own page says "Headquartered in Helsinki".
- DSM-Firmenich: Kaiseraugst is the HQ, Maastricht an office (the firm names both).
- Amcor: own page's Zurich head office used; GLEIF gives Bristol.
- CRH: own page's corporate office (Stonemason's Way, Dublin) used, not the registered office.
- Beijer Ref: own Malmo page used; GLEIF shows a care-of address of a Paris fund.
- Indutrade: own page's "Swedish head office" in Kista; no matching GLEIF record.
- DSV: Hedehusene (own page); GLEIF says Hoje-Taastrup.
- IAG: pinned at Harmondsworth (Waterside).
- AutoStore: Nedre Vats is a village; the pin is the Vats Church coordinate.
- KION: its list of sites with R&D includes working factories (Aschaffenburg, Jinan, Pune, Summerville, Grand Rapids,
  Indaiatuba). Drop these if the R&D label is not enough.
- Linde: employees left empty (only about 65,000 or 66,000 is given).
- KSB: 16,838 staff stands beside the 2025 sales figure; the staff line itself carries no date.
- Wilo: 8,910 is the 2025 annual average; its page also lists a plant at Noginsk, Russia (not pinned).
- Velux: HQ page says "north of Copenhagen"; GLEIF and the contact page give Horsholm. Employees left empty ("around").
- Acciona: also owns Acciona Energia, which may sit in the energy dataset.
- ACS owns Hochtief, which has its own record. Both are listed.
- Thyssenkrupp carries the defence_line tag for TKMS; Balfour Beatty may need it too. Offices only for both.
- Arkema, Jungheinrich, Wacker Chemie, Bucher, Acerinox, Sacyr and NCC are in by a dated exact headcount, not market cap.
- Syngenta, Heraeus, Dachser, Koerber, Hager, Hellmann, Kaercher, Wilo, Velux and Freudenberg are in by stated 2025
  revenue; Hilti by 34,195 staff at 31 Aug 2026.
- Overlap: industrial_cov_logi covers logistics worldwide. DSV, Kuehne+Nagel, Maersk, Ryanair, easyJet, IAG, Wallenius
  Wilhelmsen, Zurich Airport, Aena, Getlink, Dachser and Hellmann are here; its records may repeat them. Vienna Airport
  and Logista were dropped here because it already had them.
- data/industrial already holds Jungheinrich and Kion Group: merge, do not add twice.

## Refused, robots and barred
See refused_hosts.txt and rejected.tsv. American sites that refused before the region change: Rockwell, 3M, AMETEK, Dover,
Ingersoll Rand, Air Products, Ecolab, Dow, IFF, Ball, Southern Copper, Cemex, UPS, C.H. Robinson, CN, Fastenal, Nordson,
Lincoln Electric, Celanese.

## Held
See the HELD lines in rejected.tsv: Buzzi, Deutsche Bahn, Tetra Pak, Titan, Renishaw, Metlen, InPost.

## Not reached
DKSH, LOT. Regional offices for most firms: only about 20 firms have any office besides the head office.
