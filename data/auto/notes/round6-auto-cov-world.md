# Wave 70, auto_cov_world

## Sources
Each firm's own site and annual or sustainability report, GLEIF (HQ address, issued records only), companiesmarketcap yearly
tables for the $5bn bar (Federal Signal, Thor Industries, Sailun), English Wikipedia for city coordinates only. No web searches used.

## Overlap with wave 69 (auto_cov_4)
That agent also wrote Sango, Kasai Kogyo, Maruyasu Industries and Huf. I took them out of raw.jsonl; my versions are in
overlap_wv69.jsonl. Mine have more offices for Kasai (5 vs 1), Maruyasu (5 vs 3) and Huf (12 vs 1).

## Borderline calls
- Logisnext (forklifts), Manitou, Wacker Neuson, CLAAS, Kobelco Construction Machinery, Krone: filed as truck_offhighway.
- Thor Industries (motorhomes, towables) filed as automaker; qualifies on a $5.60bn cap at end 2025.
- Federal Signal: $6.89bn cap at end 2025. Sailun: $7.68bn at end 2025. Neither record gives a headcount.
- Sailun: Dongying proving ground not pinned; Tay Ninh and Svay Rieng dropped (no coordinates).
- Autoneum (16,407) and Deutz (4,773) publish full-time equivalents, so employees is null; both still clear the 2,000 bar.
- NHK Spring (20,833) includes average temporary staff. Grammer (11,904), MANN+HUMMEL (20,371), Aston Martin (2,906),
  JLR (40,666 without agency staff; 42,850 with) and Krone (6,461, FY2024/25) are annual averages.
- ElringKlinger 8,605 is from its facts page; the regional figures in its annual report do not add up to exactly that.
- CIE Automotive: Bilbao HQ read from an address label next to the Amorebieta entry. Qualifies on 25,891 employees.
- Mabuchi Motor: automotive share not read on a page, so medium.
- MANN+HUMMEL: vehicle filters taken as the largest line; the exact share was not read.
- Moriroku also trades chemicals.
- Advics: the "Toyota" office is its Fujioka branch.
- Gestamp: HQ is the Madrid office its site labels "Gestamp Headquarters"; GLEIF gives the legal seat, Abadino. Russian site left out.
- CLAAS: two Russian sites (Krasnodar, Moscow) and the Kazakh site left out.
- Krone: HQ is the holding company's address in Spelle; the report does not use the word "headquarters", so medium.
- JLR: HQ Gaydon (report and GLEIF); registered office is Whitley, Coventry. Fen End test site left out.
- Military or defence lines, HQ only: Deutz, Exide (submarine batteries), Harbinger, Linamar.
- Harbinger: over $650M raised since 2021, latest round $240M in November 2026.
- Apollo Tyres: 15,027 is the company figure at 31 March 2026, not the group.
- Exide: 5,143 is permanent employees at 31 March 2026.
- Toyota Motor Kyushu is a Toyota subsidiary that builds cars, filed as automaker.

## Held
See the lines starting "held" in rejected.tsv: ARCHION, JK Tyre, Topy, Knaus Tabbert, Mikuni, Ford Otosan, Brembo, Brose, Webasto,
Electrify America.

## Refused this run
See refused_hosts.txt. archion.com in that list is not the firm's site (archion.co.jp answered normally).
HKEXnews is barred, so no Hong Kong filings were read.
robots.txt barred us or gave no answer: Pioneer, Dometic, Karsan, SEAT, Dacia, Northvolt, Putzmeister, Antolin, FCC, Marquardt,
Litens, Dorman, Standard Motor Products, LCI, Inteva, Hyundai Kefico, Takeuchi, Furukawa Automotive, TPR, Bando, Chuo Spring,
Hayashi Telempu, Joyson, Zhongding, FAW, FAW Jiefang, BAIC, Wanfeng, Triangle, Sunwoda EVB, Ceer, RoboSense, Yadea, First Tractor,
Chaowei, Tianneng, Amara Raja, Gabriel India, Sungwoo Hitech, DRB-Hicom, Iochpe-Maxion, Endurance, Bosch India.

## Not reached
Schmitz Cargobull, Kogel, Lemken, Horsch, Amazone, Gates, Trelleborg Tires, Escorts Kubota annual report, BKT annual report,
Hyundai Wia, SL Corp, Seoyon, Chinese suppliers listed only in Shanghai or Shenzhen, Latin American bus and parts makers.
