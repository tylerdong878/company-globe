# careers_tech10, wave 39 (13:02-13:15 UTC, 2026-12-22)

Method: careers sites publish sitemaps listing one URL per posting. work/sm.py read robots.txt (tools/t.py), then the
sitemap(s) robots names (or /sitemap.xml), following up to 3 child sitemaps with job/career names; refusal check before
every request (none met). w1-w6 counted distinct job IDs, early titles (regex on URL titles) and cities in URLs, then wrote
lines. For non-SuccessFactors sitemaps (Grab, Nutanix, ADP, Procore, Kaspi.kz, Dynatrace, Evolution) the two OLDEST
entries were opened: all still load with an apply button, so the lists are live. Wikipedia: 11 city pages, 3.2 s apart,
no 429. Web searches: 0. Raw pages (dl/pages) deleted.

## Written: careers.jsonl 14 lines, review.jsonl 4 records (51 offices), rejected.tsv 34 rows
- Seagate Technology 349 (early 165, 12 cities), SuccessFactors sitemap. review +8 (Nakhon Ratchasima, Bloomington,
  Samut Prakan, Derry, Shakopee, Longmont, Wuxi, Bayan Baru).
- Worldline 197 (179 + 18 Payone section; early 52; 34 cities). review +24 (to the 25 cap).
- Supermicro 636 (SuccessFactors; 23 cities). review +5 (Bade, Zhonghe, 's-Hertogenbosch, Senai, Seoul).
- Glovo 175 (early 18; 34 cities; careers.glovoapp.com/sitemap-job1.xml). review +14 (to the 15 cap).
- Grab 414, Nutanix 240, ADP 942, Procore 105, Kaspi.kz 41, Dynatrace 92, Wix 27, Evolution AB 276, Cegid 37 (8 cities),
  Rapyd 15 (its sitemap splits open positions from 109 expired ones).

## For a human
- Sitemap counts are not a stated total. SuccessFactors ones (Seagate, Worldline, Supermicro) are regenerated daily (all
  lastmod 2026-12-19). Others: lastmods span months; oldest entries were still live.
- Evolution AB 276 includes evergreen ads (oldest, 2021 'Entry Level Game Presenter', still open).
- ADP 942 = distinct English job pages (/en/jobs/); the sitemap repeats them in ~15 languages.
- Wix 27 seems low for ~5,000 staff; all entries lastmod 2026-12-21.
- Seagate early 165/349 (many Thai and US intern postings). 'Shugart' URLs = Seagate's Shugart site in Singapore (job page
  says 'Location : Shugart, Singapore'), merged into Singapore. 'DerryLondonderry' written as Derry.
- Supermicro: 'Chungho' in URLs written as Zhonghe (New Taipei) in the office; Starbase (2) and country-only tokens left
  out of jobs_by_city; Memphis (2), Chicago (2) etc. not added as offices.
- Worldline: Frankfurt (14) is Payone-only, not added; Puteaux (5, HQ commune) and Paris (4) left out to keep the cap.
- Glovo: Milano+Milan merged (22); Roma/Torino/Sevilla given as Rome/Turin/Seville in jobs_by_city.
- Cegid: 28290 postcode slugs say 'madrid' (28290 is Las Rozas); kept as Madrid in jobs_by_city.

## Not reached / dead ends
- Comarch (sitemap has title pages back to 2019, not live postings), MoMo jobs_by_city (no sitemap, ?page=2 ignored).
- Rapyd offices (Bogotá 5, Tel Aviv 7), Procore/Grab/Nutanix/ADP jobs_by_city (cities only on job pages; Procore URLs
  carry city-region-country slugs that could be parsed).
- jobs.booking.com and jobs.sage.com robots.txt gave no answer: not contacted. Main-site sitemaps of Deel, HiBob, Mambu,
  Tradeshift, Chargebee, Arista, Whatnot, WiseTech, REA, Acronis, Nexthink, Tipalti, Moon Active, Seismic, Flutterwave,
  Paycom list no postings. Chinese firms' own recruiting APIs (Kingdee, Sangfor, Hello, OPPO, Bilibili) not tried.
