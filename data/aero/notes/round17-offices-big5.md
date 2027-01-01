# Wave 17, offices_big_semi_aero5 (2026-12-19, 05:19 UTC start; deadline 05:45)

No web searches, no geocoders. Every request through `tools/t.py` (robots.txt first, 1.1 s per host). Scripts in
`work/` (probe.py link finder, page.py/tail.py/kw.py page-to-text, ge.py + ge_build.py for GE Aerospace).
All pins are city centres (`precision: "city"`) from known_pins.tsv or the city's English Wikipedia page.

## Records (review_aero.jsonl)
- Naval Group +1 (Nantes: Indret and Technocampus Ocean). Source: https://www.naval-group.com/en/implantations (high).
- MTU Aero Engines +7 (Cotia BR, Jasionka PL, Petaling Jaya MY, Châtellerault FR, Amsterdam NL, Hamburg DE,
  Starnberg DE). Source: MTU worldwide subsidiary pages on www.mtu.de, each with a contact address (high).
- Airbus +7 (Friedrichshafen, Kinston NC, Columbus MS, Merritt Island FL, Arlington VA, Wichita KS, Newport Wales).
  Source: airbus.com worldwide-presence country pages (high; no street addresses given).
- GE Aerospace +9 (Lynn MA, Lafayette IN, Auburn AL, Batesville MS, Huntsville AL, Grand Rapids MI, Greenville SC,
  West Jefferson NC, Dayton OH). Source: geaerospace.com "Investing in U.S. manufacturing" map data (high; site roles
  quoted in reason; no street addresses). GE now at 25 (cap).

## Decisions for a human
1. MTU: EME Aero (Jasionka), Airfoil Services (Petaling Jaya) and Ceramic Coating Center (Châtellerault) are 50/50
   joint ventures (with Lufthansa Technik, Lufthansa Technik and Safran) that MTU lists under "MTU worldwide". Kept;
   drop them if JV sites should not count as the firm's own.
2. Naval Group: Brest and Toulon (in-service support at naval bases) and La Londe-les-Maures (future underwater
   weapons/drones site) left out. We already hold Saint-Tropez, which the page describes as "underwater weapons,
   drones"; a human may want to drop it under the munitions rule. International countries are listed on the page
   without cities, so none were added.
3. Airbus: Manching left out (military aircraft centre at an air base). Merritt Island is a satellite factory on the
   Space Coast, not a launch site; pinned at the town centre. Newport (Wales) serves UK government and NATO with
   secure connectivity; it is an office/engineering site, kept.
4. GE Aerospace: Peebles (test site) and Innoveering in Bohemia NY (develops and tests hypersonic engines) left out.

## Blocked / dead ends
- www.thalesgroup.com: answers with an Incapsula bot-challenge page (212 bytes, NOINDEX). Treated as a block; not
  retried or worked around.
- Turkish Aerospace contact page lists only cities we already hold (see rejected.tsv).
- hal-india.co.in home page has no location links in its HTML (as in round 16); not followed further.
- www.st.com: robots.txt gave no answer (ROBOTS_DENY(0)); stayed away.
- www.nxp.com: home page returned 404 (745 bytes); the NXP Workday board (nxp.wd3) was not tried (deadline moved to 05:31).

## Not reached
- Tata Electronics, HAL (no location links), Safran, Pratt & Whitney/RTX, Spirit AeroSystems, MHI, Kawasaki, IHI,
  Hanwha Aerospace, KAI, and all semi targets (NXP, SMIC, TI, Microchip, Renesas, Samsung, Tokyo Electron, Applied,
  KLA). review_semi.jsonl not written (no semi records). Airbus is at 23 of 25; the US page also names Denver,
  Fort Collins, Houston, Huntsville and Plano offices if a later round wants them.
