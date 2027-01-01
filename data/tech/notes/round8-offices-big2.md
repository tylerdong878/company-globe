# Wave 14: offices for large tech firms held with few (round 2), offices_big_tech2

Checked 2026-12-18, 10:27-10:37 UTC (deadline moved to 10:46). No web searches, no geocoders. Scripts in `scripts/`
(`pages.py` robots-aware page fetch via tools/t.py, `links.py` finds location links on a firm's site, `probe.py` Greenhouse
and Workday probes, `build.py` writes review records). Page text extracts deleted after parsing.

## Added (review_tech.jsonl, 5 records, 55 offices; checker: 0 issues)
- Bentley Systems +12 from its own Offices page (bentley.com/en/company/offices/): London, Munich, Paris, Hoofddorp, Madrid,
  Burlington ON, Mexico City, São Paulo, Beijing, Tokyo, New Delhi, Brisbane. Reliable (firm's page, street addresses).
- Infor +24 from its own worldwide offices page (infor.com/locations): Manila, Hyderabad, Bengaluru, St Paul, Dallas, Wichita,
  Nashua, New York, Tulsa, Singapore (APAC HQ), Farnborough, Stockholm (Kista), Munich (Aschheim), Lyon, Madrid, Barcelona,
  Shanghai, Shenzhen (Infor Nexus), Tokyo, Sydney, São Paulo, Mexico City, Kuala Lumpur, Wrocław.
- Cegid +14 from its own Contact page 'Our locations' (cegid.com/global/contact/).
- Fanatics +4 from its own Contact Us page 'HQ Locations': San Mateo, Tampa, Manchester, Tokyo.
- Zoom +Seattle (Workday zoom.wd5 'Zoom': 2 on-site postings; 44 postings in all).
- Pins: city centres reused from coordinates already in the repo's datasets (from English Wikipedia city pages), `precision: "city"`;
  street addresses in `address`. Cities missing from that gazetteer were dropped: Cegid's Boulogne-Billancourt, Rueil-Malmaison,
  Sant Cugat del Vallès and Braga offices; Infor's Barneveld.

## Borderline for a human
- Cegid 'Barcelona': the page's office is at Av. Alcalde Barnils 64, Sant Cugat del Vallès (Barcelona province); pinned at
  Barcelona city centre because Sant Cugat is not in the gazetteer. Cegid 'Madrid' is in Las Rozas, 'Lisboa' in Porto Salvo
  (page labels kept). Infor 'Munich' is in Aschheim, 'Stockholm' in Kista.
- None of these pages says which offices are engineering sites; Bentley and Cegid lists are mostly sales/country offices.
- Zoom's Workday board was not re-checked as linked from zoom.com this round (careers.zoom.us is the usual entry).
- SAP: www.sap.com robots.txt denies our agents, so SAP is left out (jobs.sap.com not tried after that).

## Not reached
Chinese firms (JD.com, ByteDance, Meituan, KE, Xiaomi, OPPO, vivo, Baidu, Transsion, Kuaishou, Dahua etc.): no time this round.
Also Mercado Libre, Booking, Palo Alto (done in wave 13), Grab, Revolut, Flink, Casio, Edenred, CompuGroup, Anker, Bilibili, Eternal,
Sega Sammy, Nexon, Naver, Kingsoft, East Money, Embracer, Swiggy, Coolblue, iFood, Rappi, Bolt.
Greenhouse probes (glovo, fanatics, flutter, nuvei, cegid, deliveryhero, zalando, experian, sage, checkpoint, revolut, swiggy,
rappi, coolblue, embracer, prosus, playtech, evolution, bentleysystems, nemetschek, datev, edenred, flink, tripcom) found no boards.

Late checks (10:35): Zebra global-locations page is script-loaded; acer-group.com robots.txt no answer; edenred.com, world.casio.com and worldline.com had no location links in HTML.
