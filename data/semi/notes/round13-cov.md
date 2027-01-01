# semi_cov4 wave 17: remaining semiconductor leads

Pages read 2026-12-19, 05:19-05:30 UTC. Web searches used: 0 of 4. All fetches went through tools/t.py (robots-aware, UA company-globe-research/0.1). No raw pages were saved: scripts parse in memory, and dl/ holds only URL lists and robots files. Cut short by the coordinator's new 05:31 deadline.

## Records (raw.jsonl, check_raw_semi.py: 0 issues)
- **Racyics** (eda_ip): from racyics.de home/about. Founded 2009 from a TU Dresden team; Duisburg and Frankfurt/Main sites opened 2021; "design team counting over 170 employees" is undated, so employees is null; the site calls CEO Holger Eisenreich a co-founder, so founders end with "and others". Address (Bergstraße 56, Dresden) from /imprint/. Coordinates are en Wikipedia city centres (no German official geocoder on the list). Borderline: its largest line is design services. Included as eda_ip because it licenses custom and foundation IP and offers turnkey chip supply, like Alchip/GUC (fabless) and Faraday (eda_ip), which we hold. A human may prefer to reject it as a design-services firm (Ignitarium was rejected in wave 13 on that ground).
- **CG Semi** (foundry_osat, criterion 4): cgsemi.com/about says it is an OSAT JV of CG Power (Murugappa Group, >90%), Renesas and Stars Microelectronics, with two plants in Sanand (G1 operational, G2 due 2027); the address is on the same page. Founded year and headcount are not stated. Sanand city centre from en Wikipedia's geohack link (22.98, 72.38).
- **Axiro Semiconductor** (fabless, criterion 4): cgsemi.com/parent-companies says CG Power bought Renesas's RF components business and set up Axiro, a fabless design company. Pages read: axiro.com/en/about-us (team, products), /en/contact-us (offices in India, USA, China and Turkey) and /en/careers (about nine Bengaluru postings; one each in San Diego, Istanbul and Pune). **Check:** the site lists India first but never says "headquarters"; HQ was set to Bengaluru on that basis. The China entity is named "Axiro Semiconductor (Shenzhen) Co" but its address is in Putuo District, Shanghai, so it is pinned at Shanghai. San Diego was geocoded with the US Census geocoder (10180 Telesis Ct match).
- **Grand Process Technology** (equipment, criterion 1): gptc.com.tw/en/about/about-us/ gives wet processing equipment, founded 1993, "listed on the TSE in 2011"; /en/contact/ gives the HQ (No. 89, Sec. 6, Zhonghua Rd., Xiangshan Dist., Hsinchu). Native name from the zh homepage title. Stock code, headcount and market cap not read. The site says TSE; a human may confirm whether it is TWSE or TPEx.

## Sources and reliability
- The firms' own sites were the main source and read cleanly (racyics.de, cgsemi.com, axiro.com, gptc.com.tw, openchip.com, cambridgemechatronics.com).
- ja Wikipedia read fine for Osaka Organic Chemical. en Wikipedia was used for city coordinates (wgCoordinates or the geohack params link).
- SiliconANGLE REST search (t.sa) returned nothing for every query (Openchip, Axiro, GPTC, generic funding queries). It may be failing silently; not investigated.
- Robots blocks or no answer: semron.ai and lacelithography.com bar us; pulsic.com, ooc.co.jp, ealc.com.tw and sahasra.co.in gave no answer. smartkem.com returns an empty HTTP 202.

## Borderline calls for a human
- Osaka Organic Chemical rejected: TSE Prime 4187, 467 staff (Nov 2025, ja Wikipedia). Its electronic materials segment (resist and display materials) may be its largest, but no segment split was read, and ooc.co.jp gave no robots answer.
- Chroma ATE rejected as a diversified test and measurement maker (TWSE 2360).
- Cambridge Mechatronics rejected: SMA actuator technology is its main line, though it sells a controller IC.

## Not reached
- companiesmarketcap's Japan/Korea/Taiwan pages were not read. Instead, a 90-name check of listed Asian equipment and materials makers against known_*.tsv found almost all held. Not held and not checked: Furuya Metal (no en Wikipedia page), Lintec, Adeka, Nissan Chemical, Sumitomo Bakelite, Hoya, Toppan, DNP, Kyocera and AGC (all diversified; chips are probably not the main business).
- iDEAL Semiconductor (idealsemi.com reads OK, but only the homepage was read; needs a headcount or funding total), Vertical Semiconductor (needs an equity total), Openchip (still needs a headcount or funding total).
