# wv70 tech_offices_hq NOTES (run 15:33-15:58 UTC, 2027-01-01)

## Done (review.jsonl: 13 records, 132 offices, 1 set_coords; check.py: 0 issues)
- Trip.com Group +21: careers.trip.com "Featured Offices" text, held in the page's own data (not in the visible HTML).
- Kingdee +24 (now at the 25 cap): kingdee.com/contact branch list with street addresses; the cities left for the cap are in the reason.
- Topicus.com +16: topicus.nl/contact (Dutch sites) and totalspecificsolutions.com/contact (TSS country offices).
- OfBusiness +15: structured data on ofbusiness.com/about/contact.
- Booking Holdings +14: Priceline "Where We Work" and KAYAK careers openings (both linked from bookingholdings.com).
- NICE +12: nice.com global-locations.
- Flutter +11: fanduel.careers/locations and sisal.com contacts / digital hub.
- Constellation Software +6 and HQ address updated to 70 The Esplanade: csisoftware.com contact and operating-group contact pages.
- Nexon +4 (nexon.co.jp location.json, which its About page loads), Info Edge +3, Xiaomi +3, Tencent Music +2, PointClickCare +1.
- City pins: ../known_pins.tsv or English Wikipedia (3 s apart, no 429). Street pins: US Census, postcodes.io (postcode centroids), NRCan (interpolated), Hong Kong ALS.

## Borderline calls for a human
- Booking Holdings: these are Priceline and KAYAK offices. Booking.com and Agoda have their own records, so theirs were not added. Priceline's Los Angeles, Chicago, Orlando and Cancun are on its "Where We Work" list, but may be small market teams.
- Constellation and Topicus: offices belong to operating groups (Volaris, Jonas, Perseus, Vela; TSS, Sygnity). Acquired companies' own sites were left out. Brisbane (Jonas) and the small TSS country offices could be serviced suites; the pages don't say.
- Flutter: FanDuel and Sisal (now Flutter S.p.A.) offices.
- Info Edge: the Gulf offices come from an undated overview page with an old headcount (4,049), so they may be out of date.
- NICE: left out 5 sites the page shows as coworking, business centre or virtual, and 9 single suites that I judged to look serviced (not confirmed): Beijing, Shanghai, Sao Paulo, Neuilly, Paris, Zug, Johannesburg, Singapore, San Francisco.
- Kingdee Bangkok (single room, Interchange 21) left out for the same reason. Hefei, Qingdao etc. are branch companies, mostly sales and service.
- OfBusiness: Bengaluru (Urban Vault), Chennai (IndiQube), New Delhi (registered office in a shop) and Pathanamthitta (reads as a house) left out.
- Qihoo 360: NOT added. 360.cn/about/overseas.html lists R&D centres in Sunnyvale (111 W Evelyn Ave Suite 206) and Taipei, but the page is undated and looks old.
- Nexon's recruit page says 9,834 consolidated staff with no date for the figure, so employees was not changed. Nexon Korea and Nexon America are listed without a city.

## Refused, barred or no robots answer
- Refused this run (refused_hosts.txt): meta.com (403 on the about sitemap), shein.com (403), paddypower.com (403), sportsbet.com.au (403), tombola.co.uk (451), modaxo.com (202), jdhealth.com (near-empty).
- Marked refused by hand, because the page had almost no text (likely app shells): hundsun.com, 10jqka.com.cn, nexon.com.
- robots.txt denies us: www.ke.com, www.harriscomputer.com. No robots answer: www.thunis.com, www.opentable.com, www.bookingholdings-coe.com, integrity.mi.com, investor.kingdee.com. about.eastmoney.com gave no answer to the page request.
- Already barred, not contacted: LY Corporation, Dahua, Flink, Coolblue, Giant Network (ga-me.com redirects to the barred ztgame.com).

## Read, nothing to add
- Entain (only London and Douglas), M3 (subsidiaries without cities), ASUS ("110+ offices", no list), Naver (Green Factory and 1784 are both Seongnam; no permitted Korean geocoder for a second site), Lufax, Eternal, Creditas (Sao Paulo only), PagBank (only field-sales postings outside Sao Paulo), Kraken and Grafana Labs (remote), Wealthsimple (its hubs outside Toronto are coworking), Bilibili (no links in the home page), Flipkart (no company links; careers hosts barred).

## Not reached
- Century Huatong (no website held). Kingdee's remaining branches are over the cap. Other Flutter brands (PokerStars, MaxBet, Adjarabet, Betfair, Sky Betting) were not tried.

## Judgement calls on near-empty pages
- careers.trip.com returned HTTP 200 with a 291 KB page but only 22 characters of visible text; the office text sits in the page's data. I treated it as a normal script-built page, not a refusal, and sent the domain nothing more afterwards. All 21 Trip.com offices rest on it.
- www.meta.com's home page was similar (633 KB, 52 visible characters). I made one more request there (the sitemap named in its robots.txt), which answered 403, and then stopped.
