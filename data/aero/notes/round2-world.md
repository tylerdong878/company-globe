# cov_world, aerospace round 2: notes

46 new records in `raw.jsonl` (20 defense_prime, 8 aircraft, 7 propulsion_systems, 7 spacecraft, 3 launch, 1 defense_tech),
60 offices, all city pins. 57 rows in `rejected.tsv`. One web search used (ARCA's HQ and website). No review.jsonl, since no
existing records were corrected.

## Sources and how reliable they were

- **Defense News Top 100, 2026** (people.defensenews.com/top-100/, robots-allowed, readable HTML table). This is the latest list.
  New firms in my region that are not yet held: ARCA Savunma (#53), Makine ve Kimya Endüstrisi (#81), Saudi Arabian Military
  Industries (#87) and John Cockerill Defense (#96). Serco (#65) and Eaton (#43) were left out as non-aerospace.
- **SIPRI Top 100 fact sheet, December 2026** (sipri.org/sites/default/files/2026-12/fs_2612_top_100_2025.pdf, 2025 data). Every
  European, Israeli, Turkish and UAE firm on it is already held apart from Arca (#56, new entrant, formed 2020) and Serco. SAMI is
  not on SIPRI's list but is on Defense News's.
- **Wikipedia** (en, plus fr/es/de for Aura Aero, Kinéis, Aernnova, Aciturri, Hisdesat, Escribano, RFA, Deutsche Aircraft, Volocopter
  and Liebherr-Aerospace): infobox and lead text, about 130 pages. `employees` is set only where the figure is firm-stated or the
  infobox cell is cited: Heckler & Koch 1,156 (2023 group accounts), TEI 4,000 (Anadolu Agency), Grob 275 (2025, NZZ),
  SABCA 993 (2020, sabca.be/about), Pivdenmash 7,000 (2017, RFE/RL), Escribano 600 (2022, La Vanguardia), Deutsche Aircraft 550
  (de Wikipedia citing deutscheaircraft.com/about-us; en Wikipedia says over 600 in 2025, uncited).
- **Firm sites** (robots-aware, t.py): firm-stated headcounts for Exail (more than 2,200), WB Group (over 2,600), Aero Vodochody
  (1600), Paramount (more than 3000), Cohort (around 1,600), MilDef (500+), Volocopter (+120 in its offices). Martin-Baker's
  locations page says over 150 staff at its US plant alone (notability only; `employees` left empty). Addresses come from
  contact pages and JSON-LD (Exail, WB, Aero, MKE, Milkor, Horizon, Cohort, Creotech, MilDef, JCD, HAI's Athens office).
- **ARCA Savunma**: HQ address and website (arcadefense.com.tr) from its SAHA Expo exhibitor page; Estonia plant from
  defence-blog.com (April 2026). The firm's own site was not fetched.
- **Coordinates**: city centres from each city's English Wikipedia page (URL in `sources`). No official geocoder was used this
  round, so street addresses are kept in `address` with `precision: "city"`. No Photon or Nominatim.

## Uncited notability (human check)

These are in on a dated but uncited Wikipedia figure, with `employees` empty and confidence medium: Terma (about 2,200 in
text; 2,700 for 2026 in the infobox), FN Herstal (3,000), Héroux-Devtek (more than 1,960, 2020), Tecnam (more than 500, 2025),
Aernnova (5,206, 2022, es), Aura Aero (250 in 2023, fr; also EUR 55m raised by 2023), Rocket Factory Augsburg (200 in 2023; de says
about 275 in May 2024 citing RocketReach), Exotrail (about 200, 2025), SSC Space (713 / close to 800, 2024), Hellenic Aerospace
Industry (2,000, 2021), Kinéis (60), KB Pivdenne (5,500, 2017), Motor Sich (21,860 in December 2010, cited to a 2011 annual
report, judged too old to display), Plasan (650), Milkor (450+), UVision (300, 2025), Israel Shipyards (378), Horizon Aircraft
(52, 2026; it is also Nasdaq-listed), Havelsan (1,222 in 2008), FAdeA (1,600 in 2014), Zastava Arms (2,507, 2023), Indumil (602),
Liebherr-Aerospace (about 2,500 at Lindenberg and 1,000 at Toulouse, cited, but no combined figure). Spacecom, Ovzon and Creotech
are listed (Wikipedia or the firm's site).

## Borderline calls

- **Space42**: formed on 1 October 2024 from Yahsat and Bayanat (Yahsat's Wikipedia page; GCAT seed SP42, Abu Dhabi). space42.ai
  bars our user agent, so the website is empty and its listing is not confirmed from a source we read. Kept because both
  predecessors were large and Yahsat was ADX-listed.
- **Distinct brands under held parents**: Grob Aircraft (Helsing since 2025), Volocopter (Diamond Aircraft portfolio per its
  site; round 1 rejected it as insolvent), TUSAŞ Engine Industries (Turkish Aerospace 50.5%, GE Aerospace 46.2%), Deutsche Aircraft
  (Sierra Nevada Corporation). Drop them if units should sit under their parents.
- **Criterion 4 unit**: Liebherr-Aerospace (division of the Liebherr group). HQ set to Lindenberg im Allgäu, its larger site, with
  Toulouse as an office. It could equally go the other way.
- **HQ conflicts**: Exail's site JSON-LD gives Saint-Germain-en-Laye, but Wikipedia says La Garde (kept as an office). Paramount's
  site says Midrand, but Wikipedia says Cyprus (with Sandton as the founding HQ). John Cockerill Defense's Belgian entity is at
  Loncin (Ans), while group HQ is Seraing. Deutsche Aircraft: en Wikipedia gives Oberpfaffenhofen (used), de gives Weßling (the same
  municipality), and founding years differ (en 2020, de 2005). Milkor founded 1981 (infobox and site) vs 1980 (Wikipedia lead).
- **Categories**: Exail is defense_prime (listed, established through mergers), not defense_tech. HAI is defense_prime although much
  of its work is maintenance. Pivdenmash and KB Pivdenne are launch because their largest line is launch vehicles and missiles.
- **Ukrainian and Israeli defence plants**: city pins only. Pivdenmash's street address from Wikipedia was left out on purpose. No
  military bases or test ranges are pinned. SSC's Esrange range and Martin-Baker's Langford Lodge test track were left out.
- **Aero Vodochody parent**: copied from Wikipedia's infobox ("N7 Holding National Defence Industry Innovation PLC"). This was not
  checked against the firm.

## Blocked or refused (not retried)

- robots.txt unreachable (status 0, so we stayed away): sami.com.sa, havelsan.com, israel-shipyards.com, aura-aero.com.
- robots.txt bars us: space42.ai, theon.com, plasan.com, ovzon.com. escribano.com redirects to a parking host that bars us.
- HTTP 403: amos-spacecom.com. tecnam.com returned 202 with no body. terma.com/contact/addresses/ returned 404.
- No FinSMEs article pages were fetched, and nothing barred was used.

## Not reached (next round)

- STM (address known, no headcount), Theon International, Look Up (website unconfirmed), Sener's defence unit, Aciturri.
- The 331 GCAT seeds were used only for Space42 and Aerospacelab/Ectro, not screened one by one.
- Not tried: Ukrainian drone makers (Fire Point, Skyfall, Ukrspecsystems), Schiebel, Sonaca, Bittium, Invisio, Kongsberg-style
  units, Baltic and Balkan firms (Arsenal of Bulgaria, DOK-ING) and Latin American state yards (COTECMAR, ASMAR).
- Companies House headcounts for Martin-Baker.
