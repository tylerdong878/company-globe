# semi_cov21 wave 37: remaining semiconductor leads

Started 12:03 UTC (deadline 14:05). All fetches through tools/t.py (robots-aware, UA company-globe-research/0.1). Scripts in work/ (b.py batch fetcher, f.py, gp.py copied from wave 35).

Web searches used: 3 of 3 (Corintis funding; Lumai funding; NextSilicon funding and staff). Search results only pointed to pages, which were then read directly.

## raw.jsonl
- **OXMIQ Labs** (eda_ip; licensable GPU IP). Own pages www.oxmiq.ai/ ("$60M raised to date"), /about (founded by Raja Koduri; main offices Campbell CA and Hyderabad), /contact (910 E Hamilton Ave, Suite 300, Campbell, CA 95008), /team (Raja Koduri, Founder & CEO), /blog-oxmiq-raises-35m-series-a (dated 1 Jul 2026: USD 35m Series A "bringing the company's total capital raised to $60 million", co-led by Fundomo and Samsung Catalyst Fund). Read 2026-12-22 12:04-12:06 UTC. In on criterion 3. Campbell US Census street match; Hyderabad known_pins. Founded year not stated on pages read (null). Employees null.
- **Corintis** (category set to equipment: microfluidic chip cooling, cold plates and co-packaged cooling; **human check** on category and scope). Own pages corintis.com (offices: Rue des Jordils 38, 1025 Saint-Sulpice; Regus Munich Leuchtenbergring, Dingolfinger Strasse 15; 301 116th Avenue SE Suite 404, Bellevue WA), careers.corintis.com ("provider of breakthrough semiconductor cooling solutions"). Funding total USD 58m from dallasinnovates.com (published 2 Dec 2025: "The new investment brings Corintis' total funding to $58 million", USD 25m round led by Applied Digital). tech.eu 25 Sep 2025: USD 24m Series A, USD 33.4m total then, co-founders Remco van Erp, Sam Harrison and Prof Elison Matioli, "team of 55 employees today" (employees 55, dated Sep 2025). datacenterdynamics.com robots.txt bars us. Pins: HQ geo.admin.ch street match (Rue des Jordils 38, St-Sulpice VD); Bellevue US Census street match; Munich known_pins (coworking address kept in address).
- **NextSilicon** (fabless; Maverick-2 intelligent compute accelerator for HPC and AI). Own pages www.nextsilicon.com/about (founder & CEO Elad Raz; office list: Israel Giv'atayim, Jerusalem, Haifa, Be'er Sheva; USA Minnesota, Norfolk VA; Europe Belgrade, Nis, Berlin, Zurich; Bangalore; Melbourne) and /insights/news_article_2/ (press release dated 30 Oct 2024, datelined Tel Aviv and Minneapolis: "Established in 2018, NextSilicon has grown to over 300 employees globally. It is a Series-C startup with $303 million in funding to date"). Read 12:12 UTC. In on criterion 2 (over 300 staff, firm-stated); employees left null because "over 300" is not an exact figure. **Human check:** HQ set to Givatayim (first Israeli office listed; the press dateline says Tel Aviv); the Minnesota office pinned at Minneapolis from the dateline. Pins: Givatayim and Norfolk from en.wikipedia city pages; others known_pins. en.wikipedia has no NextSilicon page (404). insidehpc.com (robots no answer) and gazettabyte.com (robots bars us) not used.

## rejected.tsv
- Chroma ATE: out (ATS 55% vs Semiconductor/Photonics 40% of 1-3Q 2026 sales; 48% vs 44% in 2025; own IR presentations).
- Pfeiffer Vacuum: out (9M 2023 Analytics, Industry and R&D EUR 381.9m vs Semiconductor and Emerging Technologies 355.9m; newest report in its own IR feed).
- Mycronic: out (division sales not in page text; Pattern Generators mixes display and semiconductor mask writers; PCB assembly divisions).
- Kanto Denka Kogyo: still not established (no division sales in English pages; xj-storage.jp IR list robots-barred; Japanese PDFs undecodable).
- AP Systems: display-equipment led (OLED ELA/LLO/encapsulation).
- Ebara: brief lists it as a refusal. Kosem: robots.txt no answer.
- Lumai: no USD 50m total or 50+ headcount stated.
- Also rejected: Cornami (/about HTTP 403), Extropic, Vaire Computing, Chipletz (no funding total or headcount on own pages), Xscape Photonics (update: still no stated total).

## Outcome
Wrapped up at the coordinator's request at about 12:15 UTC. raw.jsonl: 3 records (OXMIQ Labs, Corintis, NextSilicon); checker check_raw_semi.py: 0 issues. rejected.tsv: 14 rows. Raw page extracts in work/*.txt deleted; dl/ holds only robots files; downloaded PDFs (Chroma, Pfeiffer) deleted right after pdftotext.

## Items for a human
- Corintis: chip-cooling maker (microfluidic cold plates, co-packaged cooling) put in category equipment; check it belongs in the semi dataset and the category. Employees 55 is from tech.eu (25 Sep 2025).
- NextSilicon: HQ Givatayim vs Tel Aviv (press dateline); Minnesota office pinned at Minneapolis; "over 300 employees" (Oct 2024) left out of employees as not exact.
- OXMIQ Labs: category eda_ip (licensable GPU IP); it also sells ETM-N32 systems.
- Kanto Denka Kogyo: segment split still unread (xj-storage.jp IR list robots-barred; Japanese PDFs undecodable). Chroma ATE was semiconductor-led in 2024 but not in 2025-26.
- Mojo Vision (micro-LED, optical I/O): its news page lists 'Mojo Vision Closes Series B Prime Funding Round with $75M' and a $43.5M Series A; not assessed (wrap-up). Decide whether micro-LED belongs (LED exclusion).

## Source reliability / blocks
- Firms' own sites (oxmiq.ai, corintis.com, nextsilicon.com, chromaate.com PDFs, Pfeiffer IR feed and s1.q4cdn.com PDFs, mycronic.com, kantodenka.co.jp, apsystems.co.kr, lumai.ai, extropic.ai, vaire.co, chipletz.com, xscapephotonics.com, mojo.vision): high. dallasinnovates.com and tech.eu: medium-high (dated news).
- robots.txt bars us: www.xj-storage.jp (Kanto Denka IR list), datacenterdynamics.com, gazettabyte.com. robots.txt no answer: kosem.co.kr, insidehpc.com, canon-anelva.co.jp (stayed away). HTTP 403: cornami.com/about.

## Not reached (leads for the next wave)
- Mojo Vision (USD 75m Series B Prime on its own news page; scope check for micro-LED).
- Expedera (NPU IP; HQ Santa Clara, engineering centres in UK, China, Japan, Taiwan, Singapore, India per its about page; needs a funding total or headcount).
- Quintauris (RISC-V company owned by Bosch, Infineon, Nordic, NXP, Qualcomm, STMicro; needs headcount).
- Hanyang Digitech (domain not found), Canon Anelva (robots.txt no answer), Muehlbauer, Nordson, Canon, Nikon, Trumpf, Thermo Fisher (diversified, likely out), Japan Material, Duksan Hi-Metal, YIK Corp.
- Finwave, Ubitium: home pages read, no funding total or headcount; not formally assessed.
- Seoul Semiconductor (LED chips; LED exclusion question), Arago, Akhetonics, Skorpios (unheld names from a sweep, not assessed).
