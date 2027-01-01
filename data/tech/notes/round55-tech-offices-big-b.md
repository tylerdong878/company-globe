# wave 62 tech_offices_big_b notes

Run 19:17-19:26 UTC, 2026-12-31. All fetches through tools/t.py get()/workday()/greenhouse().

## Written (review.jsonl, 3 records, 30 offices; checker: 0 issues)
- Zoho (+10, now 25): zoho.com/contactus.html "Our offices around the world" list (reliable, own page, live).
  Added Renigunta, Noida, Pleasanton, McAllen, New Braunfels, Utrecht, Milton Keynes, Essen, Querétaro,
  Florianópolis. Street pins: McAllen and New Braunfels (US Census, Public_AR_Current), Milton Keynes (postcodes.io
  MK9 2EA). Pleasanton did not match in Census (all three benchmarks), so city pin. Left out for the cap: Jeddah,
  Manama, Doha, Cape Town, Nairobi, Lagos, Ebene, Subang Jaya, Bekasi, Cornwall ON, Chía.
- Edenred (+10, now 22): Workday board wd3.myworkdaysite.com/edenpeople/Edenred_Careers (linked from
  edenred.com), location facets, 284 postings. Added Bucharest, Porto Alegre, Campo Bom, Guarulhos, Istanbul,
  Warsaw, Tokyo, Buenos Aires, Cornellà de Llobregat, Boston. Facets do not say on-site vs remote per city.
  Borderline for a human: Campo Bom (16 postings) is unlabelled but may be a Brazilian subsidiary site.
  Held: Kleinostheim (20, labelled "UTA Germany") and London Paddington (7, labelled "PPS") are other-brand
  subsidiaries; Romania "Edenred Digital Center" (16) names no city (Bucharest added from its own District 5 facet).
- Wolt (+10, now 25): Greenhouse board "wolt" (board name "Wolt - English"; careers.wolt.com page did not show a
  greenhouse link in its HTML, the board name identifies the firm). Added Tirana, Birkirkara, Ramat Gan, Vilnius,
  Tallinn, Tbilisi, Ljubljana, Sofia, Timișoara, Baku (2+ single-city postings each). Left out: Larnaca, Paphos,
  Kragujevac (2 each, secondary cities).
- City centres from ../known_pins.tsv or the city's English Wikipedia page (Renigunta, Essen, Campo Bom,
  Guarulhos, Cornellà de Llobregat, Birkirkara, Baku; 3 s apart, no 429s).

## Refusals / blocks this run
- experianplc.com: bot-check page (t.py marked it refused).
- careers.paychex.com: robots.txt denies us.
- acer-group.com: robots.txt denies us.

## Held for a human
- Delivery Hero: careers.deliveryhero.com (parent's own group board) shows on-site/hybrid postings in Buenos Aires
  (12), Istanbul (6) and Montevideo (6), but they are PedidosYa and Yemeksepeti jobs (subsidiary brands). Our record
  already holds Dubai/Barcelona/Budapest; decide whether brand hubs on the parent's board count.
- Edenred Kleinostheim (UTA) and London (PPS), see above.

## Not reached
- OfBusiness: contact page gives only HQ and registered office (held); offices tab not in the HTML.
- Meta (metacareers.com barred; needs another own-site office list), ASUS, Hundsun (homepage is a JS shell),
  Topicus.com, OfBusiness, NetEase, Booking Holdings, Visma (jobs.visma.com barred), Paychex (try www.paychex.com
  office pages), Evolution AB (locations page gives countries/states only besides Riga, Malta, Tbilisi).
