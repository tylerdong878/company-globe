# addr_intl (wave 12): street addresses for UK/CA/FR/JP/ES/CH/HK offices

## What was done
- `tools/crawl.py` fetched each target firm's homepage through `t.get` (robots.txt checked in code), followed up to 4 links
  whose URL or text looked like contact / locations / offices / imprint / 拠点 / アクセス pages, and pulled address-like snippets
  near each target city (country postcode patterns). Firms that TASK.md says bar ClaudeBot were skipped without fetching.
  `crawl.jsonl` holds the snippets for the first 194 of 568 firm websites in targets order. The crawler (PID 1846, the only copy) was
  stopped by PID on the wrap-up order. The saved page text in dl/pages was deleted.
- `cur1.tsv` lists the curated addresses (dataset|name, city, cc, geocoder query, display address, source URL). The geocoder query
  column is ready for a follow-up run: UK postcodes, Japanese addresses written in Japanese for GSI, FR/ES/CH/CA street strings,
  and HK building names for ALS. `CITY` marks rows to leave at city level.
- `tools/geo.py` wraps the official geocoders (postcodes.io, NRCan, IGN Géoplateforme, CartoCiudad, geo.admin.ch, GSI, ALS).
  It was written but **never run**, because the wrap-up order came first.

## Output
- review_tech.jsonl: 20 firms, 41 offices. review_semi.jsonl: 16 firms, 23. review_aero.jsonl: 6 firms, 15. review_quantum.jsonl: 1 firm, 4.
  83 set_coords in all, and the checker reports 0 issues for every file.
- Every set_coords entry keeps the **current lat/lng with precision "city"** and records the street address from the firm's own page.
  None is geocoded. Next step: `python -I tools/geo.py <queries.tsv>` on cur1.tsv's query column, then upgrade the rows that give a
  street-and-number match within 30 km to precision "address".

## Borderline calls for a human
- ArianeGroup: Le Haillan, Saint-Médard-en-Jalles (M51 missile propulsion), Vernon (engine testing) and Vert-le-Petit are left city-only
  on purpose (sensitive or test sites). They should stay city-level even after geocoding.
- Interactive Brokers: the addresses are each subsidiary's "Registered Office", taken from the site footer.
- Screen Holdings "Nagaokakyo": the page gives the Rakusai site at 京都市伏見区羽束師古川町322 (Kyoto, Fushimi ward), reached from
  JR Nagaokakyo station. I assumed this is our Nagaokakyo office.
- Astera Labs "Toronto": the page lists it under Toronto but the address is 1380 Rodick Rd, Markham (not written to output).
- PTC Paris and Cambridge, and Checkout.com Tokyo, are coworking addresses (Wojo, WeWork) as the firm's page lists them.
- Semtech "Ottawa" is 411 Legget Drive, Kanata (part of Ottawa).
- Intuit has two London offices; the review uses the first one listed (Cardinal Place, 80 Victoria Street). The other is 1 New Oxford Street WC1A 1NU.

## Found but not written (leads)
- Kioxia Kitakami: 5-29 Kita Kogyo Danchi, Kitakami-shi, Iwate 024-8555 (from sandisk.com/company/office-locations).
- Rapidus Chitose: IIM-1 at 北海道千歳市美々758-62. The Chitose office is at 千代田町2丁目16 (rapidus.inc/about).
- Astera Labs Toronto/Markham (see above).
- crawl.jsonl has more snippets that were not curated, for firms 0-193 (for example Cloudflare's other cities and Nvidia).

## Not reached
- Firms 194-568 in targets.tsv (most AI firms, quant firms, smaller tech, and the rest of the aero and semi lists). No quant or AI rows were written.
- Big firms whose pages gave no addresses for the target cities: IBM, Samsung, Microsoft, Airbus, Oracle, Tencent, BAE, Safran, Thales and others.
  Airbus, RTX and onsemi pages give only HQ JSON-LD. DJI gives only "Tokyo, Japan".
