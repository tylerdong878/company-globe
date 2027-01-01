# cov_west, aerospace round 5: notes

`raw.jsonl` has 16 new records with 66 offices: 6 defense_prime (Schiebel, INVISIO, ASMAR, ELT Group, Bittium, Theon
International), 4 propulsion_systems (Sonaca, ThinKom Solutions, Parker Aerospace, Panasonic Avionics), 2 spacecraft
(AAC Clyde Space, Hemeria), 2 aircraft (Elixir Aircraft, Draganfly) and 2 defense_tech (Skyeton, Fire Point). Of the
66 offices, 18 have address pins and 48 have city pins. `careers.jsonl` has one line for each record. `rejected.tsv`
has 58 rows. There is no `review.jsonl`, because no held record was corrected. Every name was checked against
`known_aero.tsv`, `known_ai.tsv` and `rejected_before.tsv`.

All fetching went through `tools/t.py`, which obeys robots.txt, waits at least 1.1 s per host and sends the
User-Agent company-globe-research/0.1. I used all 3 web searches: Merlin's listing, Fire Point and Theon. The one
PDF download per run was deleted after parsing. The work files in `work/` hold scripts and parsed extracts only.

## Sources and how reliable they were

- **Firm sites (good):** headcounts the firms state themselves:
  - Sonaca: 7000+ employees, from its 2025 key figures. fr Wikipedia gives 6,900 for 2025.
  - Schiebel: 300+ employees worldwide.
  - Elixir Aircraft: its page shows both "more than 200" and "more than 180" employees; I used 180.
  - ThinKom: 150+ employees.
  - ELT Group: 1,226 full-time employees; the global-presence page says "+1230 people".
  - Bittium: 528 employees at the end of December 2025.
  - Skyeton: "a team of 500+ people".

  Addresses came from the firms' contact and location pages: Sonaca, Schiebel, INVISIO, Draganfly, ThinKom, AAC,
  Hemeria and ELT. Listings stated on the firms' own pages: INVISIO (Nasdaq Stockholm Large Cap), Draganfly
  (Nasdaq DPRO and CSE DFLY) and Bittium (Nasdaq Helsinki).
- **Wikipedia:**
  - en: ASMAR's 3,000+ staff (2021), cited to an ASMAR transparency PDF; Fire Point's founders, HQ and founding
    year; Panasonic Avionics; Parker Aerospace's Irvine HQ (Parker Hannifin page); Elettronica's founding in 1951 by
    Filippo Fratalocchi (it Wikipedia).
  - sv: AAC Clyde Space had 183 employees at the end of 2022 (cited) and is listed on First North (category).
  - fr: Hemeria's founding (2019), founders and HQ; Sonaca's founding in 1978 (cited).
- **Theon:** the Euronext press release of 2024-02-07 gives the THEON listing, founding in 1997, the HQ in Greece and
  the office and plant cities. Theon's FY2024 annual report (on its q4cdn IR host) gives 618 employees, which
  includes the Harder Digital purchase, and the plants in Athens, Wetzlar, Plymouth, Niš and Riga.
- **AIA member list** (aia-aerospace.org/membership/our-members/, 272 names): screened by script. 197 names matched
  nothing we hold; most of them are consultancies, software firms, suppliers or MRO shops. Panasonic Avionics and
  Parker Aerospace were added. The others checked are in `rejected.tsv`.
- **GCAT seeds:** screened by name only. Most are units of firms we hold, defunct firms or tiny firms. Deimos (now
  Indra), Maritime Launch Services and Türksat were checked and rejected.
- **SiliconANGLE REST search:** weak for these firms. Its only useful hit was Merlin's $105M round (2022).
- **Pins:**
  - US Census geocoder, exact house number: ThinKom, Schiebel Manassas, INVISIO Chicago, Draganfly Tampa, AAC
    SpaceQuest in Fairfax, and Sonaca in St. Charles, Tulsa, Vista and Auburn.
  - IGN Géoplateforme, house-number match: Hemeria (4 sites), Schiebel Toulon and INVISIO Montigny.
  - postcodes.io (postcode centroid): AAC's Glasgow and London offices and INVISIO's Watford office.
  - Everything else is a city centre from the city's English Wikipedia page.
  - NRCan returned HTTP 500 for Draganfly's Saskatoon address, which is kept with a city pin.
  - La Seyne-sur-Mer matched only at street level, so it has a city pin.

## Borderline calls for a human

- **Fire Point:** `employees` is null although en Wikipedia gives 6,000 (2026). I did not check that figure's
  citation, and search snippets disagree (about 2,200 in 2025, 3,500 later). `website` is null because
  firepoint.technology bars our user agent; that follows round 2's Space42 precedent. The production sites are
  covert and are not pinned.
- **Theon:** `website` is null because theon.com bars us. A MarketScreener headline seen only in search results
  (2026-12-03) says Safran agreed to buy Theon for about $4bn. If that closes, fold Theon into Safran. I left out the
  Arlington (USA) office because the state is not given, and the Woltersdorf plant because its Wikipedia title is
  ambiguous. HQ is Athens per Euronext; the registered office is in Cyprus.
- **Bittium:** confidence medium. Its defence share of sales was not confirmed from a fetched page; Bittium also
  has medical and engineering-services lines.
- **Skyeton:** the HQ is set to Kyiv because the site's news mentions "Skyeton's office in Kyiv". Its contact page
  gives only EU and US email addresses.
- **Hemeria:** fr Wikipedia gives 194 staff (2023) without a citation, so `employees` is null and confidence is
  medium.
- **Categories:** INVISIO, Bittium and Schiebel are established, listed or long-running defence suppliers, so they
  are defense_prime, following round 2's precedent (Milkor, WB Group). They are mid-sized, not large.
- **Units under criterion 4:** Parker Aerospace (Parker Hannifin, a motion-control conglomerate that round 1
  rejected) and Panasonic Avionics (Panasonic). ASMAR is a state-owned shipbuilder: its Talcahuano and Punta Arenas
  yards are at naval bases, so only the Valparaíso HQ is pinned at city level.
- **AAC Clyde Space:** `founded` is 2005, the year ÅAC Microtec and Clyde Space were founded; the merged brand dates
  from 2019. Its headcount is from the end of 2022.
- **Merlin:** almost certainly qualifies (Nasdaq MRLN since 2026-03-17 per search results), but every page that
  would confirm it answered 403. Its HQ and test sites are in `rejected.tsv`.

## Careers

All 16 firms have a careers line. Thirteen have a careers URL that loaded (HTTP 200). Hemeria's is its Recruitee
board, which its own site links to. The other three have none: Parker Aerospace (parker.com returned 403), and
Fire Point and Theon (robots.txt bars us). None of the firms links a Greenhouse, Lever, Ashby or Workable board, so
there are no open-role counts. Sonaca links a Workday board (sonaca.wd103 / Sonaca_Careers), left for the boards
agent.

## Blocked or refused (not retried)

- **HTTP 403:** arsenal-bg.com, parker.com, investors.merlinlabs.com, globenewswire.com and govconwire.com.
- **robots.txt bars us:** pangeaaerospace.com, firepoint.technology and theon.com (the last not fetched).
- **robots.txt gave no answer:** plan-s.com and natilus.co.
- **Bot challenge:** sitael.com (202).
- **Redirects:** honeybeerobotics.com goes to blueorigin.com (429) and exoanalytic.com goes to anduril.com.

## Not reached (next round)

- **Leads:** Bollinger Shipyards (needs a headcount), Merlin (needs a readable listing source), Astronautics
  Corporation of America (needs a dated headcount), Comtech (listing and segments), Volatus (its investor page),
  Rocketdyne (whether the AE Industrial deal closed), Amazon Prime Air (HQ) and Echodyne (fold into Shield AI at
  close).
- **Not identified:** Specter, Perennial Autonomy, Warhound and Skyfall.
- **AIA members not reached:** Servotronics (NYSE American-listed), Qarbon Aerospace, Marotta Controls, Albany
  Engineered Composites, Barnes Aerospace, PPG Aerospace and Crane Aerospace & Electronics (needs its unit HQ).
- **GCAT seeds:** only screened by name. Possible candidates are ISISPACE (Delft), Spacebel (Liège), Scanway
  (listed in Warsaw), Dragonfly Aerospace (Stellenbosch), Satlantis, Kuva Space and NanoAvionics (77% Kongsberg).
- **Sonaca:** its Mirabel (Québec), La Rinconada (Seville), Mexico and Romania sites are not pinned because I had no
  city coordinates for them.
