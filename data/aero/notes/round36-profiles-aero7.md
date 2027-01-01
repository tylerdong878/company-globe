# profiles_aero7, wave 36: notes

Started 09:23 UTC on 2026-12-21; deadline 10:10. Every fetch went through tools/t.py (robots-aware, 1.1 s per host).
Wikipedia requests were spaced 3.2 s apart; no 429s came back. Background scripts were each launched once, with
their PIDs in work/*.pid (wk 3713, os1 3716, pd 3904, wk2 5645, os2 5648, wk3 6240, os3 6688, os4 7395, wk4 7871, wk5 8066); all had finished by 09:39.
I filtered targets.tsv against every prior-output-* file first (work/rem.py, work/rem.txt: 239 firms still missing a field).

## What ran (scripts in work/)
- `wk.py`, `wk2.py`, `wk3.py`: Wikipedia `/wiki/` pages in languages no earlier round had tried for these firms
  (ja, zh, ko, pl, fi, pt, es, de, da, cs, plus a few en titles), reading infobox founder/founded fields.
- `os1.py`-`os4.py`: firms' own about/history/heritage/leadership pages, grepping for founding sentences and founder labels.
- `pd.py`: product-name checks on own product pages (CBC, Howmet, Woodward, BWXT, Hubble, LeoLabs, AECC, Vannevar).
- `v1.py`: re-read of Instalaza, Avibras and PCC pages with Spanish/Portuguese patterns.
- `v2.py`: check of the pages my one web search found (Havoc About, Hubble Series B release, Northwood Press, Electra team page).
- Web searches: 1 of 3 used, limited to the start-ups' own domains. I used only pages I then fetched and read myself.

## Results
- `review.jsonl`: 18 records, checker 0 issues. Fields set: founders 13, products 3, founded 3.
  - founders: Interstellar Technologies, ACSL, Loar Group, Pilatus Aircraft, Orienspace, Nara Space Technology, CAE,
    GMV, i-Space, InSpace, Victek, Contec, Hubble Network (Alex Haro and Ben Wild, replacing "Alex Haro, and others").
  - products: Woodward, BWX Technologies, Aero Engine Corporation of China.
  - founded: Havoc AI 2024, Hubble Network 2021, Northwood Space 2022.
- `rejected.tsv`: 97 rows plus the header (some firms have several rows, one per field or source).

## Sources and reliability
- **Firms' own pages (high):** Loar management and IR executive-team pages, Pilatus Heritage, CAE History, GMV History,
  Woodward Products, BWXT Microreactors, AECC 主要产品 pages, Havoc About, Hubble Series B release.
- **Wikipedia infoboxes (medium-high):** ja (Interstellar 堀江貴文 labelled ファウンダー; ACSL 野波健蔵 labelled 創業者),
  zh (Orienspace 姚颂; i-Space 吴国宋, 章东义, 姚博文), ko (Nara Space 박재필; InSpace 최명진; Victek 박승운; Contec 이성희).
  Each founding year in those infoboxes matches ours.
- **Northwood Press page (medium):** the 2022 year is a quoted press article shown on Northwood's own page.

## Borderline calls for a human
- **Romanisations are mine:** Takafumi Horie, Kenzo Nonami, Yao Song, Wu Guosong, Zhang Dongyi, Yao Bowen, Park Jae-pil,
  Choi Myung-jin, Park Seung-woon, Lee Sung-hee, and the AECC product name Taihang (太行). The original script is in each reason.
- **Interstellar Technologies founder:** the ja infobox puts Horie under 関係する人物 (related people) with the label ファウンダー, not in a dedicated founder field.
- **Woodward products:** the five names are on its own Products page but are industrial products (gas metering valves, MicroNet XT, easYgen).
  Its aerospace pages give only categories. A human may prefer to leave products empty.
- **BWXT products:** "Project Pele" is a DoD microreactor programme that BWXT builds for; BANR is BWXT's own reactor design.
- **Loar Group:** only Dirkson R. Charles carries a "Founder" label. Loar's IR FAQ says Loar Holdings Inc. was incorporated in 2012,
  and the executive page says "since its inception in January 2012". Our founded is 2011, which I left unchanged.
- **Left out because the TASK allows only an infobox or lead:** Sierra Nevada Corporation (en Wikipedia History section: "founded in 1963 by John Chisholm"),
  Epic Aircraft (en Wikipedia Early years section: "founded by Rick Schrameck"), Stark (de Wikipedia Geschichte section: founded 2024 by a group "darunter Florian Seibel, Uwe Horstmann und Johannes Schaback").
- **Precision Castparts:** its own About page says Joseph B. Cox started the casting business in 1949 and that it became PCC in 1953, "owned by Cooley and two other individuals". The page calls no one PCC's founder, so nothing was written.
- **Founding-year mismatches seen (not changed):** Spacety zh infobox gives 2015-05-18 (ours is 2016). Evektor-Aerotechnik cs infobox gives 1991 (ours is 1970).
  Interstellar's ja infobox gives 2003 for the predecessor SNS株式会社 (ours is 2013, the rocket company).

## Blocked / dead ends
- **Robots ban:** ir.redcat.red, ir.sidusspace.com.
- **HTTP 403:** flir.com (where teledyneflir.com redirects) and synspective.com. Neither was retried.
- **Script-rendered shells:** Héroux-Devtek, Vannevar Labs.
- **Wikipedia 404:** en Electra.aero, Mercury_Systems, BlackSky_Technology, AgEagle_Aerial_Systems, Hubble_Network, Red_Cat_Holdings, Volatus_Aerospace,
  Unusual_Machines, Draganfly_Inc., Reliable_Robotics, Air_Industries_Group; es GMV_(empresa); de Schiebel_(Unternehmen), Constellr;
  zh 航天宏图, 航天宏图信息技术, 航天宏图信息技术股份有限公司, 垣信卫星, 上海垣信卫星科技有限公司, 峰飞航空, 峰飞航空科技, 国星宇航; tr Arca_Savunma; el Theon_International.
- **Wikipedia pages with no founder field:** Axelspace and Creotech (founders unnamed), Synspective, WB Group, Bittium, Avibras, Tekever, Instalaza, GomSpace,
  CAS Space, Chang Guang, APSI, Firstec, SNT Dynamics, Lumir, Colt CZ, Jamco, Diehl Defence, CAE (which comes from its own site instead) and Evektor.

## Not reached
- **Founded years:** Scout AI, Smack Technologies, Blue Water Autonomy, Electra.aero, Red Cat, Unusual Machines, Sidus Space, AutoFlight, Aalyria,
  constellr, Alta Ares, PDW, Gallatin AI, Allen Control Systems, Agon, Uforce, Singularity, Heaviside, Stark, Scanway, Beyond Gravity, Karman, BlackSky,
  Quickstep, Volatus, and the divisions (Subaru, ShinMaywa, Mitsubishi Electric Space, MHI, Diehl Defence, Barnes, Albany, Parker).
  Their own about/company pages give no year (Scout AI, Havoc and Electra name founders only).
- **Founders:** most remaining firms are state-owned, merged or divisions (for which founders don't apply). Start-ups still missing founders: Digantara, Turion, Vatn,
  Raphe mPhibr, Data Patterns, Paras, Machina Labs, Firestorm, Axelspace, Synspective, Tekever, Electro Optic Systems, Theon, Draganfly, EagleNXT, Griffon and UVision.
- **Products:** TransDigm, HEICO, Curtiss-Wright, Teledyne, Howmet (business units only), Melrose, Indra, Hanwha Systems and the aerostructure firms were not retried or still have no named products.
  SKY Perfect JSAT's satellite list was not tried.
