# semi_cov29 wave 45: remaining semiconductor leads (continuation of wv44/semi_cov28)

Started about 08:59 UTC. Stopped fetching at about 09:10 UTC when the coordinator ordered a wrap-up. All fetches went through work/r.py, which is wave 44's wrapper with three changes. Its BANNED list now includes every never-contact host in BRIEF.md through wave 45. It keeps a whole-domain refusal memory in refused.json and checks it before every request. Redirects are no longer automatic: each hop is checked against the refusal memory, BANNED and robots.txt before it is sent. UA company-globe-research/0.1. Web searches used: 1 of 2 (SiChip Micro). No background processes. dl/ holds only robots files. work/pg.jsonl holds text extracts of the pages read.

## Method
- The Japanese, Korean and Taiwanese screen: wave 44's screen script was not in prior-tools, so I wrote work/screen.py. It took the Japan, Korea and Taiwan rows of wave 41's companiesmarketcap semiconductor-list extract (prior-tools/wave41-work/m1.jsonl) and a hand list of about 270 equipment, materials and chip names (work/handlist1.txt). Each name was normalised and checked against every known_*.tsv name and alias, every prior-rejected file and the prior outputs. Every company on the companiesmarketcap list is already held. The unheld names that fit the schema best were opened in order of likely size.
- Roundup names: the paragraphs and links come from Semiconductor Engineering's roundups (wave 42's se.jsonl and wave 44's selinks.jsonl). The firms' own release or home pages were read where the link was on their own domain.

## Sources and reliability
- Firms' own sites (reliable for their own facts): namics.co.jp (outline: founded Feb 1947, 846 employees Mar 2026; network page: sites; home: TSMC 2026 Excellent Performance Award); leadtrend.com.tw (about: founded 2002, TWSE 3588, HQ Zhubei; contact: offices); actron.com.tw (about: established 1998; stock-quote page: TPEx 8255; affiliate page); aft-website.com (summary: established Sept 1942, wholly owned by Ajinomoto Co., 487 employees as of 1 Apr 2026; access: HQ and Gunma plant); jmicron.com; mipox.co.jp; solartech.com.tw; gaianixx.com, invisix.com, ncodin.com, architectlabs.com, vervesemi.com, hummink.com, femtum.com.
- Geocoders: Japan GSI gave street-and-number matches for NAMICS's HQ (3993 Nigorikawa) and AFT's HQ (Suzuki-cho block 1). For AFT's Gunma plant it matched only the district (Morishita), so that site has city precision. The US Census geocoder matched NAMICS Technologies (226 Airport Pkwy, San Jose). For Diemat (19 Central Street, Byfield) it returned "19 Central Ct", which is not a street match, so that site has city precision. Other pins are city centres from known_pins.tsv or English Wikipedia (Byfield, Oberschleissheim, Showa in Gunma).

## raw.jsonl (4 records; check_raw_semi: 0 issues)
- NAMICS (materials, Niigata): private; 846 staff (own outline, March 2026), so criterion 2 is met. 12 sites from its network page: HQ and factory, US sales office and R&D centre, Germany, Singapore, Korea, Shanghai, Taichung, Hsinchu, Miaoli plant, Hong Kong and Yantai plant.
- Leadtrend Technology (fabless power-management ICs, Zhubei): TWSE 3588 per its own about page; HQ and three offices (Banqiao, Shenzhen, Wuxi).
- Actron Technology (power semiconductors, Taoyuan/Luzhu): TPEx 8255 per its own stock-quote page; HQ only.
- Ajinomoto Fine-Techno (materials, Kawasaki): wholly owned Ajinomoto subsidiary and the maker of ABF; 487 staff (1 Apr 2026), which meets criterion 2 (also criterion 4); HQ and Gunma plant.

## Human calls
- NAMICS: its own pages say only "electro-chemical materials" used in "substrates and semiconductors", and name Semiconductor as one of five growth areas. Its largest line by sales was not read. It may sell as much into chip-component pastes as into semiconductor packaging. Its 2026 TSMC supplier award supports inclusion. Tags and products were kept minimal. Confidence is medium.
- Actron Technology: category idm is a judgement call (automotive rectifier diodes, power modules and discretes; "chip design and fabrication capabilities"). Its listed group also includes stamping parts, ABS/EBS valves (Qingdao) and camera modules, and its largest consolidated segment was not read. Mosel Vitelic, an IC foundry, is one of its affiliates.
- Ajinomoto Fine-Techno: parent set to "Ajinomoto", which is not held in any dataset. Its two business areas are electronic materials and functional materials. ABF is described as its core product, but the split between the two areas was not read.
- Leadtrend: its own page says "TWSE stock code: 3588". The exchange was not cross-checked.

## Refusals met
- www.moselvitelic.com: no answer to the robots.txt request (status 0). Stayed away.
- No 403, 429, bot check or empty 202 was met. refused.json stays empty.
- www.namics.co.jp/en/product/ returned 404 (not a refusal). www.vervesemi.com/about returned 404.

## Not reached
- Second-pass screen list (work/handlist.txt: NuFlare, Gigaphoton, Canon Anelva, Nissin Ion Equipment, SMIT, Shinkawa, Kaijo, Apic Yamada, Kanto Chemical, Okamoto Machine Tool, Mirae, Hanwha Semitech, SK enpulse, SK Trichem, Oros, Gallant Precision, Grand Plastic Technology, C Sun, Xintec and others). It was written but not run at wrap-up.
- Unheld first-pass names not opened that may fit: Taiwan Specialty Chemicals (TPEx 4772, semiconductor specialty gases; domain not known), Shih Her Technologies (3551), Mico Ceramics, Semi Sysco, Kosem, STI, Tokyo Cathode Laboratory, Fujifilm Electronic Materials (a possible criterion-4 unit), Toray Engineering (segment split needed), SDI Corporation (leadframes). Names screened as out of scope without fetching (diversified groups, distributors, PCB, LED, display or contractor firms; no rows written): Canon, Nikon, Kyocera, Hoya, AGC, JEOL, Shimadzu, Asahi Kasei, Nitto Denko, DNP, Samsung Electro-Mechanics, LG Innotek, Topco Scientific, Wah Lee, Marketech, United Integrated Services, Innolux, Pegatron, Ennostar, Everlight, Lextar, Koh Young, Pemtron, Vieworks, Vatech, Ecopro, Hyosung, OCI.
- JMicron: needs a source for its stock listing or headcount.
