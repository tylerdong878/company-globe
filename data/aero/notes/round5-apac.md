# cov_apac, aerospace round 5: notes

10 records in raw.jsonl (South Korea 3, China 3, India 2, Japan 1, Malaysia 1), 10 lines in careers.jsonl,
36 rows in rejected.tsv. No review.jsonl. Pages read 2026-12-09. Web searches used: 0. Raw downloads (two Data
Patterns PDFs) were deleted after parsing. The saved page-text extracts in work/ were also deleted; only
work/coords.json is left.

## Records (biggest first)
Hanwha Ocean (8,645 staff, 2022-03-31), Poongsan (3,469), Ananth Technologies (1,000+), JOUAV (900+),
Data Patterns (700), SNT Dynamics (510, 2022-07), Mitsubishi Electric Space Systems (unit), DefTech (unit),
ADASpace (HKEX 06935), PIESAT (SSE 688066).

## Sources and reliability
- **en Wikipedia infoboxes**: Hanwha Ocean, Poongsan and SNT Dynamics (listing code, HQ address, headcount, former
  names, parent). The Poongsan headcount has a citation, but no date shows in the infobox. City-centre coordinates for
  every pin come from en Wikipedia city pages.
- **Firm sites**:
  - jouav.com: "900+ Employees", stock code 688070.SH, STAR listing in February 2021, HQ, manufacturing base and
    flight base.
  - datapatternsindia.com: the AboutDP.pdf profile says "Team of 700" (undated). The Q2 FY2026-27 results PDF gives the
    registered office, the CIN L72200TN1998PLC061236 (1998 incorporation) and Regulation 33 SEBI Listing Regulations
    wording. It also says the group "operates only in one business segment i.e. ... defence electronics".
  - adaspace.com: "股票代码：06935.HK", founded 2018-05, Chengdu HQ address. The HKEXnews prefix search also returns
    06935 ADASPACE.
  - piesat.cn: 证券代码 688066, "卫星运营与应用服务提供商", PIESAT-1 (2023-03) and PIESAT-2 (2024-11-09) launches, and a
    provisional administrator for its pre-restructuring (notice of 2026-11-10).
  - ananthtech.com: "1000+ employees, spread across 3 locations" and the office addresses.
  - deftech.com.my: wholly owned DRB-HICOM subsidiary incorporated 1996-10-17; HQ in Shah Alam, plant in Pekan.
  - mitsubishielectric.com/bu/space/: "Mitsubishi Electric Space Systems", "Space Division", DS2000, HTV/HTV-X.
- **GCAT orgs.tsv**: founding years for PIESAT (2008) and ADASpace (2018), and the Kamakura Works location used for the
  Mitsubishi Electric pin (city level).
- **TechNode WordPress search**: good for XAG (2026-10-02) and ADASpace (2026-11-10). It returned nothing for Aridge,
  JOUAV, PIESAT, MinoSpace, Emposat, GalaxySpace or Centispace.
- zh/ja Wikipedia were of little use this round: most Chinese firm titles 404. 小鹏汇天 shows XPeng's own infobox
  (19,884 staff is XPeng's figure, not used).

## Blocked or unreachable
- robots.txt disallows us: apollo-micro.com, thaicom.net, hisntd.com (SNT Dynamics, so its record uses Wikipedia only
  and has no careers URL), finance.naver.com.
- robots.txt unreachable: kuang-chi.com, aweil.in, xtek.net.
- 403: azadengg.com, myorbita.net. astramwp.com: 307 redirect page only.

## Borderline calls for a human
- **Hanwha Ocean and Poongsan**: both are listed, and en Wikipedia puts "Defense" first under Industry. Still,
  commercial shipbuilding (Hanwha Ocean) and copper/metal products (Poongsan) may be the larger lines. Under the rule
  used for BEML ("defence is one of several segments"), a reviewer may drop them. Hanwha Ocean's Houston and London
  offices come from the infobox's "Number of locations: 3: Okpo, Houston, London"; Okpo is in Geoje, the HQ city.
- **SNT Dynamics**: products are artillery, autocannons, powertrains, castings and machine tools. The defence share
  is not stated. Category defense_prime.
- **Data Patterns**: neither exchange (NSE/BSE) is named on a page we read. funding_note says "Listed in India"
  from the SEBI Listing Regulations wording. Category defense_prime (radars, EW, fire control, avionics, seekers);
  propulsion_systems would also fit. `founded` 1998 is from the CIN.
- **PIESAT**: under court-supervised pre-restructuring (*ST 航图) but still trading and operating. Category spacecraft
  (EO operator); much of its revenue may be remote-sensing software.
- **Mitsubishi Electric Space Systems**: a criterion-4 unit with parent Mitsubishi Electric. Pinned at the Kamakura
  city centre ("Kamakura Works" from GCAT; no street address read, so no GSI lookup). No unit headcount. Its careers
  URL is the group page.
- **DefTech**: a criterion-4 unit of DRB-HICOM (automotive group); armoured vehicles, plus commercial buses. The Pekan
  plant is pinned at the town centre.
- **Ananth Technologies**: the firm states 1000+ employees now; en Wikipedia gives 1200+ (March 2021). The firm's
  figure is used. Category spacecraft (satellite and launch-vehicle electronics, satellite AIT).
- **JOUAV**: native_name left null, because no page we read gives the Chinese legal name. The Mianyang pin is the
  Beichuan Yongchang Airport flight base (a civil airport).
- **GITAI** moved its HQ to Torrance, California (2023-10): pass it to cov_west.

## Not reached (budget)
- From leads.md: Astrobase, Azista, GalaxEye, Hex20, Kuang-Chi Technologies' own filings (SZSE 002625), GEOVIS site,
  HEAD Aerospace, SpeQtral, Transcelestial/Aliena (rejected in round 3), Viettel aerospace units, Skykraft, Space
  Machines Company, Inovor, Nova Systems (rejected in round 3), Optus Satellite (rejected in round 3), AsiaSat (not
  re-opened).
- XAG: its Hong Kong application proof on HKEXnews would give a headcount.
- GCAT seeds beyond name screening: China Spacesat / China Satcom / Zhongtian Rocket (CASC listed subsidiaries;
  needs a policy call), Expace (CASIC), United Aircraft, Taiwan Innovative Space, Perigee (30 staff), Kairo Space,
  Equatorial Launch Australia, Southern Launch (20 staff), Warpspace, ALE, Space BD and the Indian and Chinese
  cubesat startups.
- Other Indian listed defence firms not opened: DCX Systems, Avantel (site renders by script), Premier Explosives,
  PTC Industries, Taneja Aerospace.
- Offices beyond HQ for Hanwha Ocean (Seoul), Poongsan (plants), Data Patterns and PIESAT.
- Job-board counts: none of the firms links a Greenhouse, Lever or Ashby board. JOUAV uses zhiye.com and Hanwha
  Ocean uses recruit-hanwhaocean.com; neither was counted.
