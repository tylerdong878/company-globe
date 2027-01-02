# Wave 74, industrial_cov_asia2: notes

225 firms and 1049 offices in raw.jsonl (check_raw_industrial.py: 0 issues); 2 firms held.

## Method
Japanese Wikipedia infoboxes gave each firm's website; the site's own company-profile page then gave
headcount, date and head office. GLEIF (ISSUED only) was used where a site did not call the address a head
office. All pages went through tools/t.py get(). No web searches used (0 of 3). Almost all firms qualify on
bar 2 (2,000+ dated staff). City pins come from known_pins.tsv or English Wikipedia (mypins.tsv); every pin
is city level. Descriptions are my wording.

## Category and scope calls to check
- Kanematsu and Fuji Electric are broad groups; Mitani is a trader in building materials, fuel and IT.
- Topcon (positioning and eye-care devices), NGK, Organo, Delta, Nippon Kayaku, Fujikura and Daiwa House
  could each sit in another dataset.
- Nikke, Kurabo, Shikibo and Japan Vilene are textiles or nonwovens, filed under chemicals_materials.
- Tenma (plastic housewares and parts) leans partly consumer.
- Moving firms (Art, Sakai), equipment rental (Aktio, Nishio, Kanamoto, Wakita), Seibu Railway and
  Daiwa Motor Transportation (taxis) are filed by nearest category.
- NTT Facilities (building design and upkeep), Nippon Air Conditioning Services (equipment maintenance),
  Nippon Comsys (telecom networks), KI-Star and Hinokiya (home builders, partly property) are borderline
  construction_building; JAL Engineering (aircraft maintenance) could be aerospace; NX Shoji is part trader.
- Hitachi Power Solutions says it merges with two sister firms on 1 April 2027 under a new name
  (Hitachi Urban Innovation): review then.

## Headcounts to check
- Dated but round-looking: MOL Logistics 3,300 (March 2025), NTT Facilities 7,300 (group), Nippon Carbide
  3,400, Mazak 8,800, Nankai 3,000, Citizen Machinery 2,400, UACJ "about 10,183".
- Include temporary or part-time staff: Nishimatsu (330 temporary), Trusco (1,557 part-timers), SBS (26,316,
  of whom 10,315 regular), Hirata (2,318, of whom 1,984 regular: borderline), Chugoku Marine (2,198 with
  advisers), Pan Ocean (with seafarers). LOGISTEED is group personnel.
- Enshu Railway 9,097 is the group with 3,477 contract and part-time staff (5,620 regular).
- Older dates: JAL Engineering, Maruwa, JFE Shoji, JX Advanced Metals and Maeda Road March 2025; Nishio April 2023.
- Date inferred from a fiscal-year page: JUKI, Taiyo Holdings.
- Non-consolidated: Haseko, Takasago, Tobu, Kumagai, Toshiba Plant Systems, Nippon Light Metal and some others.
- Metal One is in on bar 3 (revenue "about 2,037.2bn yen").

## Head offices
- Two head offices, one chosen: Teijin, Kaneka, Miura, Trusco, Kanadevia, FP Corp (Fukuyama), Kanematsu
  (Tokyo), Nittobo (Tokyo; registered office Fukushima), Sakata INX (Osaka), Chugoku Marine (Tokyo), Mitsuboshi
  (Kobe), Kawada Technologies (Tokyo; the other is Nanto, Toyama, no pin), Hitachi Power Solutions (Hitachi;
  Tokyo listed as an office).
- GLEIF-based: Sasol, Yamazen, Nikkon, SBS, Nohmi.
- Address left null (plant or depot site, or not clear): Krosaki Harima, Trancy, Aichi Steel, AZ-COM Maruwa,
  Nitto Kogyo, Sankyo Tateyama, Toyota Industries, Seino Transportation, Okamoto Machine Tool, Kyosan,
  JAL Engineering and JAL Ground Service (both based at Haneda Airport).

## Parents and listings
- Subsidiaries of known groups are included with `parent` set: Maeda Road and Maeda Corp, Fujita, Daiwa Lease,
  the Nippon Steel firms, JFE Plant, JFE Shoji and JFE Logistics, MOL Logistics, NX Shoji, Nippon Comsys,
  Japan Post Transport, Tokyu Bus, NTT Facilities, the JAL firms, Mitsubishi Electric Plant Engineering, Kobelco Eco-Solutions,
  Toyo Aluminium, Runtec, Hankyu Hanshin Express, TMEIC, Seino Transportation, Hitachi Power Solutions, Utoc.
- Ticker codes: when checked at 146 listed firms, 143 TSE codes were seen on the firm's site or its
  Japanese Wikipedia infobox; about a dozen firms were added after that check. Not seen: Mitsubishi Gas
  Chemical, Nankai, Eagle Industry.
- Listing status not stated for Fujitec, Makino, Topcon, Trancom, Toyota Industries, General Inc.

## Held (held.jsonl)
- Daido Steel: headcount undated. Nabtesco: no head-office wording, GLEIF record LAPSED.

## Slips
- Two domains were typed from memory (www.takeuchi-mfg.co.jp, www.narita-airport.jp), one request chain each.
  The results were discarded.
- Wikipedia titles were typed from firm names. Some http links were requested as https. Up to two redirects to
  a firm's own site were requested by hand, and a few root pages were tried after a 404. Redirects to a second
  domain of the same firm (Keihan, Arsocia, Galilei, Ichijo, MEBS, Ishida, Borusan, Kastamonu, Hayat) were
  requested once by hand.
- A few Wikipedia infoboxes had no firm site, so the crawler fetched a wrong link once each (YouTube, a
  Wikipedia file page, www.carrier.com). Nothing from those was used.
- Two Wikipedia fetchers briefly overlapped, and two scripts may have overlapped on one firm's site.

## Not reached
Hoa Phat head office, Northam headcount, own profile pages of Fanuc and Yokogawa, and the firms marked
"no headcount read" in rejected.tsv.
