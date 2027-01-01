# addr_us5, wave 30: notes

Started 08:06 UTC with an 08:22 deadline: short manual pass, firm pages read through tools/t.py (robots-aware),
geocoded with the US Census batch endpoint (Public_AR_Current). A coordinate was accepted only for an Exact match
with the same house number within 30 km of the current pin; otherwise the pin is kept with precision "city" and the
address recorded. Raw page text was deleted after parsing.

## Output (check.py: 0 issues on each)
- review_semi.jsonl: AMD, 4 set_coords (Austin, San Jose, Fort Collins at address; Boxborough at city).
- review_ai.jsonl: Google Research 6 (Atlanta, Cambridge, Pittsburgh, Seattle, Los Angeles, Mountain View, all
  address); Google DeepMind 1 (Cambridge, address).
- review_tech.jsonl: Tyler Technologies 1 (Salt Lake City, city); F5 3 (San Jose, Reston address; Spokane Valley city).
- review_aero.jsonl: Woodward 3 (Deerfield Beach, Niles address; Santa Clarita city).

## Sources
- amd.com/en/corporate/locations.html: static list of AMD sites with full street addresses. Good.
- about.google/intl/ALL_us/locations/?region=north-america: every Google office with an address. Good. Used it for
  Google Research and Google DeepMind only in cities where Google lists a single office (plus the Googleplex for
  Google Research Mountain View).
- f5.com/company/contact/regional-offices, tylertech.com/about-us/locations, woodward.com/en/about/locations: good.
- microsoft.com/en-us/research/lab/<lab>/ pages give lab addresses (NYC 300 Lafayette Street; Redmond 14820 NE 36th
  Street) but these are Microsoft Research labs, so not used for Microsoft (tech) or Microsoft AI.

## For a human to check
- Google Research / DeepMind pins use Google's general office addresses from about.google; the page does not say
  which office houses Research or DeepMind staff.
- Google Research Mountain View: chose the Googleplex (1600 Amphitheatre Pkwy); the page also lists Bay View.
- Google Research Los Angeles: Google's only LA-listed office is 340 Main St, Venice (21.8 km from the old
  downtown pin, within the 30 km rule).
- AMD Austin: the page lists five Austin sites; chose 7171 Southwest Parkway (the one with AMD's main 512-602-1000
  line). It is 11.7 km from the old pin.
- Kept at city precision: AMD Boxborough (Census matched 90 Central St in Foxborough, the wrong town), Tyler
  Technologies Salt Lake City (Census Non_Exact '460 50 N'), Woodward Santa Clarita (Non_Exact '25200 RYE CANYON RD'),
  F5 Spokane Valley (no Census match). Retrying Spokane Valley and Boxborough with the Public_AR_Census2020 and Public_AR_ACS2026 benchmarks gave the same results (no match; Foxborough).

## Blocked / dead ends
- Intel intel-in-<state> pages: HTTP 403. Marvell and Microchip location pages: 403. Cadence: robots.txt denies.
- Qualcomm and Viasat pages are rendered by JavaScript (no address text). Meta about page has no Menlo Park street line.
- Guessed location URLs 404 for Moog, Teledyne, Broadridge, Snowflake, Logitech, NICE, EchoStar, Curtiss-Wright,
  Trimble, PTC, Apple careers.
- Quant contact pages (DV Trading, Galaxy, ARB, Quadeye, FalconX, Graviton) had no street lines for target cities.

## Not reached
- Microsoft Atlanta/New York, Microsoft AI, Coupang, Oracle, Salesforce, Apple, Meta: still no usable per-site page.
- Firms after about #95 in targets.tsv order, and the remaining quant firms after the first 13.
