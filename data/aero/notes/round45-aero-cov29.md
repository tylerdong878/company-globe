# aero_cov29 (wave 45) notes

Run 08:59-09:10 UTC (by `date -u`). The coordinator called wrap-up at about 09:10, so I stopped fetching. Every request went through
work/lib.py, a new wrapper around tools/t.py: robots.txt is checked through t.robots before each host, curl runs **without -L**, and each
redirect target is checked against the barred list, the domain-level refusal memory (work/refused.json, copied from wave 44) and its own
robots.txt before it is followed (wave 45 rule). Any 403/429/430, HTTP 202, status 0 or short bot-check page is recorded for the whole domain.
Web searches used: 2 of 2. Wikipedia: 4 en pages (UROVESA, TL-Ultralight, Wingtra, Ghost_Robotics = 404), each at least 3.3 s apart, no 429s.
Background jobs: none left running. All parallel fetches ran as `&` + `wait` in one shell call, and every one had finished before the call
returned. dl/ holds only the robots cache. work/o_*.txt hold short keyword extracts only. I deleted the one full-text page I saved (work/nmp.txt).

## Records
- raw.jsonl: 1. **Maris-Tech** (Rehovot, IL; Nasdaq MTEK). HQ is 2 Yitzhak Modai St., Rehovot (contact page and Organization JSON-LD).
  The US office is Maris North America Inc., 4714 Stockholm Court, Unit 102, Charlotte NC 28273. The US Census geocoder matched that
  address at street level (35.128346, -80.882183). The Rehovot pin is the city centre from ../known_pins.tsv. The listing comes from its
  2026-08-14 press release ("Maris-Tech Ltd. (Nasdaq: MTEK, MTEKW) ... a provider of advanced defense technology solutions"). The founder
  is Israel Bar ("CEO and Founder", our-team page). The product is MARS-RF HD (press-release title). Category propulsion_systems (avionics-
  type video and AI boards sold to drone and vehicle integrators). Founded year and headcount are not stated on its site, so both are null.
  check_raw_aero: 0 issues.
- review.jsonl: none.
- rejected.tsv: 20 rows. The reasons and sources are in that file.

## For a human to check
- Maris-Tech category: propulsion_systems (supplier electronics) vs defense_tech. The firm was founded about 2008 and is listed, not
  venture-backed, so I used the supplier class. Confidence medium (no founding year or headcount).
- **Covenant** (Washington, D.C.; Anthem cruise missile; founded 2024) clears criterion 3. thedefensepost.com (2026-12-07) and
  dallasinnovates.com (2026-12-08) report a $500M Series C led by a16z at a $4B valuation, bringing total funding to "more than $750
  million". I could not find its own website (covenant.tech is a parked lander, covenantdefense.com is a church-security firm, and
  covenant.inc and covenantsystems.com gave no robots answer). I rejected it under the own-website rule. A human with the URL can write it:
  missile maker, so an HQ city only. Do not pin its Grand Prairie, Leipzig or northern Israel factories. The funding total is a floor, so
  funding_usd_bn stays null with the round in funding_note.
- Ghost Robotics: rejected as a LIG Nex1-owned unit with no HQ address stated on its own site. It does run its own site, CEO and careers
  page, so a human may judge it "run as a separate firm". Its staff figure is only a floor ("over 60+ employees").
- Aurelius Systems (San Francisco, directed-energy counter-UAS) may clear criterion 3 (a $40M Series A in Aug 2026, about $52M total per
  an aggregator). Solid news stating the total was not read before wrap-up.
- UROVESA founder: urovesa.com calls José Sierra Fernández its "fundador", but en Wikipedia says a group of former IPV employees founded it.
  Not written either way (no headcount).

## Refusals and blocks met
- robots.txt gave no answer (status 0), so I stayed away: www.thirdeye-systems.com, www.ottoaviation.com, www.pallasaerospace.com,
  covenant.inc, www.covenantsystems.com.
- No 403, 429 or bot checks this run. work/refused.json gained nothing.
- Redirects followed after checks: sentientvision.com to shield.ai (Shield AI owns it), liteye.com to dzyne.com, ascentaerosystems.com to
  robinsonheli.com/unmanned.
- Same-name traps: duke-robotics.com (Duke University Robotics Club), zeromark.io (an X-bookmark app), covenantdefense.com.

## Screening
- Search 1 (defense rounds 2026) turned up Allen Control Systems, Fortem, Alta Ares and Scout AI, all already in known_aero.
- newmarketpitch.com's "Top Defense Tech Startups by Fundraising" (updated 2026-12-25; aggregator, used only for leads) left these names
  above $50M that are not in known_*.tsv or prior-rejected: Covenant (written to rejected), 1AU (1autechnologies.com is robots-barred since
  wave 38), HavocAI (in known as Havoc AI), NorthStar Earth & Space (in prior-rejected), Ursa Space Systems, Privateer and Blackshark.ai
  (software or analytics, likely out of scope), Roboteam (listed as acquired), Aurelius Systems.

## Not reached
- Aurelius Systems funding total from solid news. Dragoon, Skycutter, Sightec and Vertaxi (never checked; domains unknown).
- VMZ Sopot headcount: not retried. wave 17 output a VMZ Sopot record, but it is not in known_aero.tsv, so check whether it was held at merge.
- STM headcount: not tried. An earlier wave found stm.com.tr bars us in robots.txt.
- Wingtra founding year: still open. en Wikipedia /wiki/Wingtra covers the WingtraOne only (development began 2013 at ETH Zurich's ASL; first
  flight 2015). It gives no company founding year. A Swiss commercial-register (Zefix) lookup was planned but not run.
- The Norwegian legal-name screen (Eidsvoll Electronics, Vinghøg, Nordic Air Defence) and the Breaking Defense round sweep.
