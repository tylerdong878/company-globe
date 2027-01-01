# semi_cov28 wave 44: remaining semiconductor leads (continuation of wv42/semi_cov27)

Started 12:30 UTC; stopped fetching at about 12:40 UTC on the coordinator's wrap-up order. All fetches went through work/r.py (wave 42's wrapper over tools/t.py, with a per-host refusal memory in refused.json checked before every request, now matched on the whole domain so www.x.com and x.com count as one site). Its BANNED list was extended with every never-contact host in BRIEF.md through wave 44. UA company-globe-research/0.1. Web searches used: 2 of 2 (Eyeo funding/site; MemryX funding total). No background processes. No downloads kept (dl/ holds only robots files).

## Method
- Strict name screen (work/screen.py) of the four Semiconductor Engineering "Startup Funding" roundups (Q4 2025 to Q3 2026, wave 42's prior-tools/wave42-work/se.jsonl): each paragraph's lead name was normalised and checked against every known_*.tsv name and alias, every prior-rejected file and the prior outputs. The unheld names with USD 25M+ rounds were all checked, and so were the USD 10-25M names that looked able to meet a bar. Company links were taken from the roundup pages' own hrefs (work/selinks.jsonl).

## Sources and reliability
- Firms' own sites (reliable for their own facts): eyeo-imaging.com (home timeline, about-us, contact, May 2026 release); xmems.com (about: "$100M+ raised to date", founded 2018, cofounders; contact: offices; Series D release); memryx.ai (company, careers, contact); movandi.com (about, contact, 2025 and 2020 releases); quintessent.com; morphotonics.com; optalysys.com; celerasemi.com; obsidiasemi.com; verticalcompute.com; gsme.com; swegan.se; qualinx.io; raaam-tech.com; alixlabs.com; syenta.com.
- tech.eu (11 May 2026): Eyeo's total of EUR 55M; matches Eyeo's own release.
- PR Newswire (Celera releases), ACCESS Newswire (Niobium), edge-ai-vision.com (MemryX Series B release): used for rounds and HQ.
- nist.gov (July 2026 letters of intent): OBSIDIA.
- US Census geocoder: street match for xMEMS (3255 Kifer Rd, Santa Clara). Other pins are city centres from known_pins.tsv (Eindhoven, Antwerp, Zhubei, Taipei).

## raw.jsonl (2 records; check_raw_semi: 0 issues)
- Eyeo (fabless, Eindhoven): founded 2024 (own timeline: "November 2024 eyeo was founded"); four people titled Co-Founder on its about page; total funding EUR 55M (own release and tech.eu), which is over USD 50M at any recent rate, so it meets criterion 3. funding_usd_bn left null because the total is stated in euros; the EUR figure is in funding_note. Offices: Eindhoven HQ (High Tech Campus 41) and an Antwerp (Berchem) sensor design centre, both at city precision (no allowed geocoder for NL; Belgium's allowed one covers Brussels only).
- xMEMS Labs (fabless, Santa Clara): own about page says "$100M+ Raised to date, includes Series D, announced October 30, 2025", which meets criterion 3. funding_usd_bn left null because the figure is a floor; it is quoted in funding_note. Founders: the three people its about page titles Cofounder (Joseph Jiang, Wei-Fu Hsu, Chiung Lo). Offices: Santa Clara HQ (address precision), Zhubei R&D/operations and Taipei sales and systems engineering (city precision). The distributors listed on its contact page were not added.

## Human calls
- Eyeo is not eyeo GmbH, the Cologne ad-blocking firm. Same-name trap: the website is eyeo-imaging.com. Category fabless, tags image_sensors/photonics: a judgement call. It may license NCOS rather than sell sensors, in which case eda_ip would fit.
- xMEMS: tags mems/audio/thermal_management are approximate. Category fabless (it designs piezoMEMS chips; its fab partners were not read).
- Movandi and Celera Semiconductor are HELD in rejected.tsv. Their own releases give rounds that together pass USD 50M (Movandi: $40M in 2025 and $27M in 2020; Celera: $20M Series A and $30M Series B), but no source read states a total, and BRIEF bars adding rounds.
- Vertical Compute: its own release headline says EUR 57M, but that total financing package includes non-dilutive VLAIO and Bpifrance funding. Its equity seed is EUR 37M and it has 25 people. Held in rejected.tsv.
- MemryX: its own careers page shows a "40+" team members counter. The ~$63M total appears only on datacenterdynamics.com, whose robots.txt denies us, so the total was not used.

## Refusals met
- teram.com: HTTP 202 with an empty body (refusal; nothing more sent).
- fierce-network.com: HTTP 403, reached by a redirect from a movandi.com repost URL. The helper keyed this refusal to movandi.com, but Movandi's own pages had answered 200 before. Only that one redirect URL was refused.
- Robots denied or gave no answer (stayed away): www.vertical-compute.com (no robots answer; the working domain is verticalcompute.com), www.obsidia.com (no robots answer; not OBSIDIA's site), www.businesswire.com (no robots answer), www.datacenterdynamics.com (robots deny), www.wsj.com (robots deny, reached by a movandi.com redirect).
- www.galatek.ai: HTTP 500 on its news page. aheadcomputing.com: 404 on the release URL.

## Not reached
- SiChip Micro: not in the four roundups, and its site was not found without a further web search.
- Unheld roundup names under USD 10M, and USD 10-25M names not opened: Astrus, Nexstrom, Great Sky, Gaianixx, Chiral, Femtum, Vervesemi, HYFIX, HrdWyr, Architect Labs, Itera, Invisix, Hummink, NcodiN. Most are seed or Series A with no stated total.
- A held-or-not check of a broad list of Japanese, Korean and Taiwanese equipment, materials and chip names (a script was written but not run at wrap-up). Chroma ATE, Japan Material, Kanto Denka, Duksan, Mitsui High-tec, Optorun, Ushio and Sino-American Silicon were already screened in earlier waves (prior-rejected), so no new rows.
- Optalysys's Companies House headcount; Claros's own site; Kanto Denka's segment split (pending since wave 35).
