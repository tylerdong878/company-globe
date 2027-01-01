# aero_cov28 (wave 44) notes

Run 12:30-12:40 UTC. The coordinator called wrap-up at about 12:40, so I stopped fetching. Every request went through work/lib.py, a copy of
wave 42's wrapper around tools/t.py (robots-aware, UA company-globe-research/0.1). Its refusal memory (work/refused.json) now blocks the
whole domain, it treats any HTTP 202 and status 0 as refusals, and its barred list adds the wave 43-44 names plus SpaceNews. Web searches
used: 0. Wikipedia requests: 5 en pages (VMZ_Sopot, Avantel_Limited, Wingtra, Sagar_Defence_Engineering, Latina,_Lazio), each at least
3.3 s apart, with no 429s. Background jobs: brf6ulgs1 ran to its own timeout. I stopped bl143wrtt by its ID at wrap-up. dl/ holds only the
robots cache. No raw pages were saved, only keyword extracts in work/o*.txt.

## Records
- raw.jsonl: 1. Aviointeriors (Latina, IT). aviointeriors.it/about/ states "250 employees" and a "67.000 sqm" plant at Via Appia Km. 66,400,
  Latina. The seat lines are ALLEGRA, ALLEGRA HD, ARMONIA, SYNTHESYS EVO (business) and MYA (economy). founded 1972 comes from en Wikipedia
  (read by wave 42 on 2026-12-25). The Latina pin is the city centre from en Wikipedia (41.46722, 12.90361), and the address is kept. Category
  propulsion_systems (cabin seats sold to airlines and OEMs). Confidence medium because the about page is undated. check_raw_aero: 0 issues.
- review.jsonl: 1. Wingtra: employees 125 and founders Maximilian Boosfeld and Elias Kleimann, from wingtra.com/company/. The page gives
  no founding year, so founded is not set. check.py: 0 issues.
- rejected.tsv: 9 (Ocius Technology, Yonca-Onuk, Sagar Defence Engineering, Avantel, Asisguard, Ayesas, Uconsystem, Intermarine, Silentium
  Defence). The reasons and sources are in that file.

## For a human to check
- Aviointeriors: the 250 figure is undated (wave 42 saw an undated "±400" on Wikipedia). Its category could also be read as aircraft
  interiors outside the schema's six classes. I used propulsion_systems as an aerospace supplier.
- Wingtra: the stats strip says "125+ employees" (a floor), but the body says "The Wingtra team is 125 Wingtranauts strong", and I used
  the second. The page lists two people titled Founder. I did not check whether there were other co-founders.
- Uconsystem: an organisation chart total of 96 staff (admin/sales 20, R&D 69, production 7) appears only inside an HTML comment on
  organization.asp. I did not use it. If a human accepts it, the firm qualifies (Daejeon, incorporated 2001-06).
- Asisguard also lists an assault rifle and grenade launchers among its products. Its main lines are drones and electro-optics. It was
  rejected for lack of a headcount, not on the firearms hold.
- VMZ Sopot: en /wiki/VMZ_Sopot loaded (200), but my extract found no infobox headcount. It is a munitions maker, so an HQ city only if
  it qualifies.

## Refusals and blocks met
- avantel.in: 403 on /sitemap.xml (domain now in work/refused.json).
- sagardefence.in: robots.txt gave no answer (status 0). www.sagardefence.com's sitemap points there.
- www.yoncaonuk.com: robots.txt gave no answer (status 0).
- ocius.com.au: robots.txt sets a 600-second crawl delay for ClaudeBot and anthropic-ai, so I read no pages.

## Screening done
I screened about 230 names against ../known_*.tsv and prior-rejected*.tsv with work/scr.py (grep -i -F aborts in this shell, so I used
Python). These were in neither list: Galadyne, Dragoon, Ares Industries, Sentient Vision Systems, Zeromark, Skycutter, TrustPoint, Ubotica,
Pallas Aerospace, Ghost Robotics, Liteye, Ascent AeroSystems, Robotican, Duke Robotics, Maris-Tech, Third Eye Systems, Axon Vision,
Sightec, Jetoptera, Otto Aviation, Vertaxi.

## Not reached
- Ghost Robotics (ghostrobotics.io home, about-us and careers loaded with 200, not parsed before wrap-up; it is a LIG Nex1 unit, so check
  scope) and Maris-Tech (Nasdaq MTEK; home loaded, not parsed).
- Third Eye Systems (TASE-listed), Otto Aviation, Sentient Vision Systems, Liteye, Robotican, Duke Robotics, Axon Vision and the rest of
  the unscreened list above.
- VMZ Sopot and STM headcounts. Urovesa and TL-Ultralight headcounts. Wingtra founding year. The USD 50m+ funding-round sweep (Breaking
  Defense). The Norwegian legal-name screen (Eidsvoll Electronics, Vinghøg, Nordic Air Defence).
