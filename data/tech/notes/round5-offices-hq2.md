# Wave 11: offices for tech firms held at HQ only, Japan/Korea and the rest (tech_offices_hq2)

Checked 2026-12-17 (UTC), 00:35-01:00. Output: `review.jsonl` (`add_offices`; Sharp also `hq_city` + `remove_offices`),
`rejected.tsv`, this file. Scripts in `work/` (`pages*.py` robots-aware page fetches through tools/t.py, `build.py` copied
from prior-tools with this folder's path plus an `is_hq` flag and extra keys, `dec.py` choices and reasons). Page text in
`out/pages/`, Wikipedia city pins in `out/wikicoords.json` (seeded from the r10 cache). No web searches, no background
processes, no geocoders: every pin is `precision: "city"` (repo gazetteer or the city's English Wikipedia page), street
addresses kept in `address` where the source gives them.

## Added (5 records, 62 offices; checker: 0 issues)
- Sharp +12, HQ change: global.sharp 'Main Locations' page gives the Head Office at 2-1-25 Kyutaromachi, Chuo-ku, Osaka and
  12 other sites (Makuhari/Chiba, Shibaura+Toyosu/Tokyo, Kashiwa, Shonan/Oi, Hakusan, Taki, Kameyama, Tenri,
  Yamatokoriyama, Yao, Higashihiroshima). Sakai is not on the page, so `hq_city: Osaka`, `remove_offices: ["Sakai"]`.
- OBIC +7: obic.co.jp/company/office.html (Japanese): Osaka head office, branches Yokohama, Nagoya, Kyoto, Fukuoka,
  North Kanto (Saitama, Omiya-ku), Matsumoto sales office.
- Dassault Systèmes +17: 3ds.com office-locations page (three campuses) plus country pages; rule used: the two other
  campuses (Waltham, Shanghai) plus cities where a country page lists 2+ sites.
- Evolution AB +2: evolution.com/about/locations names hubs Studio Riga and Studio Tbilisi (Malta hub has no city).
- Ericsson +24 (cap 25): ericsson.com 'Ericsson worldwide' country pages ('Our offices' with addresses) for Sweden, US,
  Canada, China, Finland, Hungary, Ireland, Italy, Germany, Japan, Poland. India's page answered 403.

## Sources and reliability
All first-party, current, read 2026-12-17; robots.txt checked by t.get before each host. Wikipedia /wiki/ pages for pins
only (one 429 on 'Ōi, Kanagawa', retried after a pause).

## Borderline calls for a human
- Sharp HQ move Sakai -> Osaka rests on the firm's locations page alone (Head Office address in Chuo-ku, Osaka; no Sakai
  entry). Tokyo office address field names Shibaura and notes Toyosu (two Tokyo sites, one pin).
- Dassault: 188+ sites, so the selection rule (campuses + cities with 2+ listed sites) is ours; Johnston RI (SIMULIA),
  Vélizy's neighbours and many single-site cities are left out. Bangalore filed as Bengaluru.
- Ericsson: Lewisville is a 5G smart factory (hardware maker, so kept); Boise is the Cradlepoint (subsidiary) HQ listed on
  Ericsson's US page; Jorvas filed as Kirkkonummi (its municipality); Göteborg as Gothenburg. Kumla and Luleå (listed as
  offices on the Sweden page) left out partly for the cap and because they may be operations/data sites.
- Evolution: studios are its production sites; Riga is called a development and launch hub.
- OBIC addresses are short English renderings of the Japanese page's addresses.

## Blocked or empty this round
See rejected.tsv: LY (no cities), Casio, Sega Sammy, Nexon, Naver, Kakao (no office page / script-loaded), Capcom,
Hexagon, Delivery Hero, Revolut (403), Acer and CompuGroup Medical (robots bar us), Amadeus, Experian, Advantech
(script shells), ASUS, Edenred, Worldline, Sage (no office list found).

## Not reached
Chinese firms at the top of targets.tsv (JD.com, Huawei, Meituan, KE Holdings, Hikvision, OPPO, vivo, Transsion,
Kuaishou, Dahua, Unisplendour, Anker, Bilibili), Flipkart, Prosus, Shein, Infor, Paychex, Zebra, Worldline office list,
Eternal and the rest of the list below row 40. Leads: Sega Sammy company-profile PDF
(segasammy.co.jp/cms/wp-content/uploads/pdf/ja/2606_companyprofile_en.pdf, 16 MB; needs a byte-level fetch, t.get
returns decoded text); Ericsson's other country pages (India 403; UK, Spain, Turkey, Brazil, South Korea not read);
Dassault's other country pages (Italy read: Milan, Segrate, Rome; not added).
- Hikvision: its contact page (hikvision.com/en/about-us/contact-us/, read 2026-12-17) gives the Hangzhou HQ address and
  lists regional subsidiary offices with addresses (e.g. Canada: Mississauga and St-Laurent/Montreal). These are sales
  offices; not parsed for lack of time. Prosus /contact and Flipkart corporate /contact-us were 404.
