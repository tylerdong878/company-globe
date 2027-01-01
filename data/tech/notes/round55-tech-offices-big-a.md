# wave 62, tech_offices_big_a

## Written (review.jsonl, checker: 0 issues, 6 records, 23 offices)
- Atlassian +1 (Ankara) from atlassian.com/company/contact "Our offices around the world". Address is only a plus code, city pin.
- Intuit +4 (Culver City, Tucson, Washington DC, Dublin) from intuit.com/company/locations. US street pins from the Census geocoder; Dublin city pin.
- Prosus +4 (London, Bengaluru, Johannesburg, Cape Town) from the homepage's Careers > Locations list. City pins (no addresses on the page).
  Human check: Johannesburg and Cape Town may be shared with parent Naspers, but Prosus's own page lists them as its locations.
- Nubank +3 (Washington DC, Durham NC, Montevideo) from nu.com/en/careers "One global team" list. City pins.
- Nokia +8 (Murray Hill, Mountain View, Austin, Westford, Raleigh, Beijing, Chengdu, Hangzhou) from nokia.com/contact-us/worldwide-offices/ (North America, Greater China). Now 25 sites (cap).
  Human check: Murray Hill did not match in the Census geocoder; I used the New Providence city pin from known_pins (Murray Hill lies in New Providence). Rename the city to New Providence if preferred.
  Nokia's Europe, India, Asia-Pacific, Latin America and MEA office pages exist (same URL pattern) and list many more sites if the cap is ever raised.

- Dassault Systèmes +3 (Milan, Rome, Faro) from 3ds.com/about/company/office-locations/italy and /our-offices-portugal. City pins (Faro from its English Wikipedia page). Segrate (Segreen Business Park) left out as part of the Milan area. The office-locations index links only a few country pages (Italy, Portugal, Paris campus, Boston campus, Shanghai); other countries' pages were not found in time.

## Sources and reliability
- Firms' own office/locations pages: reliable, current (all fetched 2026-12-31).
- Greenhouse: HelloFresh (323 jobs) and Coupang (671) read; new cities were fulfilment/production/logistics sites (Coupang Taoyuan/Taichung, HelloFresh distribution centres), so nothing added. Nubank's Greenhouse board is empty.

## Refusals / problems
- myworkdayjobs.com: a wrong-guess Workday tenant for Western Digital (wdc / WD_Careers) answered HTTP 401, and t.py marked the whole myworkdayjobs.com domain refused. I did not contact it again. Lost as a result: Motorola Solutions (765 postings), Trimble (178) and Broadridge (276) location facets, which had come back 200 but my facet parser missed the nested locationMainGroup values. A human may want to clear this refused entry for later waves (it was not a real refusal of us), and future scripts should parse locationMainGroup -> values -> values.
- No other refusals.

## Not reached
- Constellation Software, Lufax, Flipkart, Unisplendour, M3, LG Electronics, Compal, Trip.com, OPPO, Meituan, Mercado Libre, StoneCo, Grab (page names countries only), Zalando, HelloFresh offices beyond board.
- Barred/refused firms not contacted: Huawei, Quanta, Wistron, Transsion, Hexagon, Revolut, Shein; Just Eat Takeaway.com held.
