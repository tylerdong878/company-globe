# aero_cov6 (wave 19) notes

I started at 07:48 UTC. The coordinator moved the deadline to 07:57, so this was a short run. Everything was fetched through tools/t.py on 2026-12-19. I used 1 of 4 web searches.

## Records (raw.jsonl, 3; check_raw_aero.py reports 0 issues)
- **EagleNXT** (formerly AgEagle Aerial Systems; ageagle.com now redirects to eaglenxt.com).
  - The site footer gives the listing (NYSE: UAVS), the HQ at 505 Century Pkwy #250, Allen TX 75013, and regional offices in Raleigh (10137 Division Dr.) and Cheseaux-sur-Lausanne (Rte de Genève 38; this is the senseFly SA subsidiary).
  - The Census geocoder matched Allen and Raleigh on street and number. Cheseaux-sur-Lausanne is a city-precision pin from en Wikipedia.
  - Category is aircraft (eBee drones). No founding year or headcount was found.
  - A human should check two things. (1) I named the record EagleNXT, the firm's current name, with AgEagle as an alias. (2) The site shows "NYSE : UAVS", and I wrote NYSE American, where AgEagle traded. This should be confirmed.
- **Unusual Machines**: unusualmachines.com/about says it is headquartered in Orlando FL, has 100,000 sq ft of production space there and "350+ people", and trades as NYSE American: UMAC.
  - I left `employees` null because "350+" is a floor, not a headcount.
  - Category is propulsion_systems (it sells drone components) and it qualifies by criterion 1 (listed).
  - The Orlando pin is the city centre from en Wikipedia.
- **Skyryse**: en Wikipedia gives founded 2016, HQ El Segundo CA, products SkyOS and Skyryse One, and a $300M Series C in February 2026 that brought equity raised since inception to $605M.
  - I put it in propulsion_systems with an avionics tag. A human may prefer aircraft.
  - The infobox names no founder, so `founders` is empty.

## Sources
- Firm sites (eaglenxt.com, unusualmachines.com) and en Wikipedia were readable. tectonicdefense.com is robots-allowed.
- The web search found Heven AeroTech, PDW, Allen Control Systems and Firestorm, all already held.

## Not reached
- STM Turkey headcount (en and tr Wikipedia pages 404), XTEND funding total, Easy Aerial, Darkhive, Daedalean, Dronamics.
- These names are new to every list but unchecked: Cummings Aerospace, Frontier Aerospace, Alpine Eagle, Delian Alliance, Nordic Air Defence, Origin Robotics, Swarmbotics, Theseus, Twenty Technologies.
- Most of the USD 50m+ space and defense-tech rounds since 2024. The newmarketpitch.com trackers are a candidate list to check against known_aero.tsv next; their robots.txt is not yet checked.
