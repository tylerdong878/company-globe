# aero_cov9 (wave 23) notes

Started 11:45 UTC, deadline 11:55, so about 10 minutes. Fetched through tools/t.py on 2026-12-19. 0 of 4 web searches used.

## Records (raw.jsonl)
- **AIRO Group** (Albuquerque, NM). en Wikipedia infobox gives: Type Public, Industry Aerospace and defense, founded 2005, founder Chirinjeev Kathuria, website theairogroup.com, divisions Drones, Avionics, Training and Electric Air Mobility. Qualifies under criterion 1 (listed company in aerospace and defense).
  - For a human: the article text I read does not name the exchange or ticker (Nasdaq: AIRO in the lead list), and theairogroup.com renders no text without scripts. So funding_note says only "Publicly traded company."
  - For a human: I chose category `aircraft` (drones). The largest division by revenue is not stated in what I read; `defense_tech` or `propulsion_systems` (avionics) might fit better.
  - Only the HQ is pinned (city precision). Subsidiary sites (Aspen Avionics, Sky-Watch in Denmark, Jaunt in Texas) were not reached.

## Rejected / not reached (rejected.tsv)
- Starfighters Space: flight-test services at Kennedy Space Center (launch site, never pin). Listing status not checked.
- Wikipedia retries (2026-12-19): Regent_(company), Radia_Inc., MARSS, Elistair, Air_Space_Intelligence, XPeng_AeroHT, Flytrex and Nordic_Unmanned all 404 now (no 429s). /wiki/Supernal redirects to Hyundai.
- Own sites read: MARSS is now part of EOS (held). Elistair (Dardilly; founded 2014) has no stated headcount, and only a EUR 5M round. Radia, Origin Robotics (origin-robotics.com), Delian Alliance (delian.ai), Theseus (theseus.us) and Nordic Unmanned state no headcount or USD 50m+ total.
- Domains found for the next round: origin-robotics.com, delian.ai, theseus.us. twenty.tech is an unrelated firm. originrobotics.eu robots.txt denies us.
- For a human: Elistair likely has 50+ staff, but no source I read states it. Theseus's YC profile might give a team size (not read).

## Not reached (leads for the next round)
- REGENT (own site), Air Space Intelligence (site gave 429), Flytrex (flytrex.com renders no text), Twenty Technologies (domain unknown).
- Nordic Unmanned (Euronext Growth Oslo) via its own site; Supernal via Hyundai or supernal.aero; Flytrex via flytrex.com.
- AIRO subsidiaries' offices.
- Everything else in prior-notes-wave22.md's "Not reached" list.

## Added late: Robin Radar Systems (raw.jsonl)
- Source: robinradar.com/about (read 2026-12-19). It gives: "a staff of 150+ people"; spun out of TNO in 2010 by Siete Hamminga (now CEO); IRIS drone radar, MAX bird radar and ELVIRA; HQ Energieweg 1, 2627 AP Delft. The pin is the Delft city centre (en Wikipedia), not geocoded to the street.
- For a human:
  - employees is set to 150 from "150+". Null it if a floor figure doesn't count.
  - founders is left empty because the page says "spun out", not "founded".
  - Category: I chose defense_tech (counter-drone radar). aircraft or propulsion_systems may be arguable.
  - Its US base is not named, so it is not pinned.
