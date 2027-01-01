# Wave 19: tech_recheck5b (second half of wave 18's not-reached list)

## Result
- raw.jsonl: 3 records (Sonar [SonarSource], Wellhub [Gympass], Age of Learning). `python ../check_raw_tech.py raw.jsonl`: 0 issues.
- rejected.tsv: 11 lines, all "unsettled" (not reached or no readable source), not firm rejections.
- No web searches used. Started 07:48 UTC; deadline moved to 08:00 UTC.

## Sources and reliability
- en.wikipedia.org /wiki/ pages (SonarSource, Wellhub, Age_of_Learning, Bochum, Glendale,_California): good for founding facts and HQ.
  Valuations are Wikipedia body text citing Bloomberg (Age of Learning) and WSJ (Wellhub); Sonar's $4.7bn has no read citation.
- www.sonarsource.com/company/contact/ (robots allowed): two headquarters (Austin and Geneva) with street addresses, the
  "Also located in" list and "700+ Sonarsourcers". Good.
- wellhub.com/en-us/about-us/: robots allowed, but the page answered 403. Not retried and not worked around.

## Borderline calls for a human
- Sonar: the firm names TWO headquarters, Austin (206 E 9th St #1800) and Geneva (Chemin de Blandonnet 10, Vernier).
  The record follows Wikipedia (HQ Geneva) and marks Geneva is_hq. The Geneva address is in Vernier, but the pin is Geneva city centre.
  Record name "Sonar" (current brand, Wikipedia infobox), alias SonarSource. employees is null: Wikipedia says 800 (2026, citing
  the careers page) but the contact page says "700+". Offices left out: "Silicon Valley", "Australia", "UAE", "India" (no city named).
  The $4.7bn (April 2022) valuation should be checked against Sonar's own release.
- Wellhub: the category is enterprise_software (employers buy it as an HR benefit). It could be consumer_internet. The valuation month
  ("As of August 2023") is Wikipedia's wording; the WSJ article date was not read, so funding_note says only "2023". The office is the
  HQ only because the firm's site refused us (403). employees is null: the infobox's 1,800 has no year.
- Age of Learning: the Wikipedia article is the ABCmouse.com article (its infobox founded 2010 is ABCmouse's). Founded 2007 and founder
  Doug Dohring come from the body. Category consumer_internet (edtech app). ageoflearning.com was not fetched, so the website value
  was not checked. The office is the Glendale HQ only.
- Many English Wikipedia titles returned 404 (Hotmart, Nuvemshop, Tiendanube, TeamSystem, Tongcheng Travel, Topicus, Ellucian, Drata,
  Axonius, Ankorstore, Raisin). Some of these firms may have pages under other titles. Not followed up.

## Not reached
- The firms' own sites for Hotmart, Nuvemshop, Picnic, TeamSystem, Tongcheng Travel, Topicus, Ellucian, Drata, Axonius, Ankorstore, Raisin.
- Wave 17's unsettled rejections (SolarWinds, McAfee, Medallia, UKG, Talkdesk, Fireblocks, Cockroach Labs, Collibra, Chainguard): not retried.
- Street pins: none. The US addresses could get them from the Census geocoder, and Geneva/Vernier from geo.admin.ch.
