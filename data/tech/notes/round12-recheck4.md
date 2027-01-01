# Wave 18: tech_recheck4 (continuation of wave 17 tech_recheck3)

## Result
- raw.jsonl: 1 record (Smartsheet). `python ../check_raw_tech.py raw.jsonl`: 0 issues.
- rejected.tsv: 1 line (Avalara, unsettled).
- No web searches used. Started 05:40 UTC; deadline moved to 05:48 UTC, so only two firms were reached.

## Sources and reliability
- en.wikipedia.org/wiki/Smartsheet: infobox (founded 2005; founders Maria Colacurcio, Brent Frei, Eric Brown; HQ Bellevue, Washington; owners Blackstone and Vista Equity Partners; NYSE SMAR 2018-2025) and body ("In September 2024, Vista Equity Partners and Blackstone announced their intent to buy Smartsheet for $8.4 billion in cash", citing Associated Press). Good.
- www.smartsheet.com/contact: office list with street addresses (robots allowed). Good.
- www.avalara.com/us/en/about/locations.html: "5,300+ employees globally", 19 offices with addresses. Good, but no HQ label.
- en.wikipedia.org/wiki/Avalara and /wiki/Avalara_Inc.: 404.

## Borderline calls for a human
- Smartsheet qualifies only through its take-private ($8.4bn cash deal, announced Sept 2024), counted as a "share sale since 2021", the same as Anaplan in wave 17. Its listed market cap was below $10bn. parent is null; the owners are in funding_note.
- Smartsheet completion date: Wikipedia says the deal completed in January 2025, but cites GeekWire (barred). So funding_note gives only the September 2024 agreement and says "taken private" (the infobox names Blackstone and Vista as owners). Please confirm the wording.
- Smartsheet employees left null: Wikipedia's 3,330 (2024) comes from the financials as of 31 Jan 2024, most likely the 10-K (SEC-only), so it was not used.
- Smartsheet's San Jose, Costa Rica office (Sabana Business Center, Sabana Norte) is on its contact page but was left out. There is no known_pins row for it, and I had no time to read the city's Wikipedia page. Add it with a pin from en.wikipedia.org/wiki/San_José,_Costa_Rica.
- All Smartsheet pins are city-centre pins from ../known_pins.tsv, with the street address kept. The US addresses could get street pins from the Census geocoder.
- Avalara: the firm's "5,300+" is a floor, but it is above 5,000, so the employee bar looks met. It still needs founded, founders and HQ from an allowed source (avalara.com about/press pages, or a Vista Equity release for the 2022 deal value).

## Blocked / not usable
- Nothing was robots-blocked this round. No raw pages were saved: t.py reads into memory.

## Not reached (still to do, from wave 17's list)
Sorare, Patreon, PayFit, ManoMano, Retool, Webflow, Island, StockX, Seismic, Illumio, JumpCloud, ActiveCampaign, Paxos, MoonPay,
ConsenSys, OpenSea, Alchemy, Automattic, Klook, Talabat, Adevinta, GoStudent, Hotmart, Nuvemshop, Picnic, TeamSystem,
Tongcheng Travel, Topicus, Wellhub, SonarSource, Ellucian, Drata, Axonius, Ankorstore, Raisin, Age of Learning, Freshworks.
Wave 17's unsettled rejections (SolarWinds, McAfee, Medallia, UKG, Talkdesk, Fireblocks, Cockroach Labs, Collibra, Chainguard) were not retried.
