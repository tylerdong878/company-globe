# apac_cov, aerospace round 3: notes

19 records in raw.jsonl (South Korea 9, Japan 5, India 2, China 1, Pakistan 1, Australia 1); 33 rows in rejected.tsv.
Pages read 2026-12-07/08. No review.jsonl (no corrections to existing companies).

## Sources and reliability
- **ja/ko/zh Wikipedia infoboxes** (good for Japanese and Korean firms: founding date, HQ street address, listing
  code, dated headcount): NEC Space Technologies 461 (2025-03), Jamco 2,723 consolidated (2025-03-31), B-SAT 88
  incl. full-time directors (2026-07), KT SAT 159 (2015-12), InSpace about 88 (2025), Contec, Nara Space, Lumir,
  AP Satellite, Victek, Firstec (KRX/KOSDAQ codes and listing dates), Chang Guang (HQ, founding date).
- **en Wikipedia**: Munitions India, GIDS (">27,000" employees, undated, infobox), Korean Air section on KAL-ASD,
  ShinMaywa, Interstellar.
- **Firm sites**: munitionsindia.in (workforce "around 25,000", 12 units, corporate office address), istellartech.com
  /about ("メンバー数 計408名【社員・アルバイト・インターンなど299名、業務委託・派遣など109名】（2026年11月）"; we record 299,
  which includes part-timers and interns), parasdefence.com ("400+ Employees", JSON-LD address), quickstep.com.au
  ("over 150 employees"), jl1.cn, inspace.co.kr, contec.kr, naraspace.com, b-sat.co.jp, jamco.co.jp,
  group.nec/space-technologies, firsteccom.co.kr, victek.co.kr (only a title).
- **flywinglets.com (2020-05-29)** for KAL-ASD: HQ Seoul, R&D in Daejeon, Tech Center in Busan, 2,700 staff, founded 1976.
- **TechNode** WordPress search: nothing on GalaxySpace or MinoSpace; one ADASpace article.
- **GSI geocoder**: exact lot matches for Jamco (高松町一丁目100番地) and NEC Space Technologies (日新町一丁目10番);
  B-SAT matched only 若松町一丁目3番地 (not の5), so it is a Fuchu city pin. All other pins are city centres from English
  Wikipedia (Paras HQ uses the Nerul page, a Navi Mumbai node).
- 2 web searches used (Aridge HQ; KAL-ASD). Their results came from pages we may not open (aerospace.koreanair.com and
  key.aero disallow us in robots.txt; cnevpost.com too), so we used no facts from those pages.

## Blocked or avoided
- robots.txt disallows us: aerospace.koreanair.com, key.aero, cnevpost.com. robots.txt unreachable: gids.com.pk,
  kalyanistrategicsystems.com, eguangzhou.gov.cn. 403: adanidefence.com. astramwp.com returned only a redirect page.
- yinhehangtian.cn (GalaxySpace) renders no text without scripts.

## Borderline calls for a human
- **Korean Air Aerospace Division**: website https://aerospace.koreanair.com comes from a search result list and was
  not opened (robots.txt). The HQ is Seoul per Winglets (2020); other sources put the division in Busan (Tech Center
  at Gimhae, a joint civil/military airport; pinned only at the Busan city centre). Headcount 2,700 is from 2020; a
  search summary quoted a lower current figure from the division's own site, which we could not read.
  native_name left null (대한항공 항공우주사업본부 not confirmed on a page we read). Category propulsion_systems
  (aerostructures, MRO, UAVs); could be aircraft or defense_prime.
- **ShinMaywa Aircraft Division**: unit record (criterion 4) with `parent: "ShinMaywa Industries"`, HQ the aircraft
  division's Konan plant (Higashinada-ku, Kobe, ja Wikipedia), with Tokushima (Matsushige) and Harima (Ono) branch
  plants. ShinMaywa itself is listed (TSE Prime 7224) but trucks and machinery are large lines, so the group was not
  listed whole. Takarazuka branch plant left out (no city pin on its en Wikipedia page). No unit headcount.
- **Chang Guang**: notability rests on the firm's 2025 New Year letter (jl1.cn/about.aspx?id=10): "党员人数增至480余人，
  人数占比超53%" (480+ party members, over 53% of staff), so at least 480 staff; `employees` left null rather than
  derived. `funding_note` gives the registered capital (2.915bn yuan), which is not money raised. Product "Jilin-1"
  is the English form of 吉林一号.
- **GIDS**: the only source is en Wikipedia (infobox ">27,000", recorded as 27000; gids.com.pk not opened). Rawalpindi
  city pin only.
- **Munitions India**: HQ pinned at the Pune city centre with the corporate office address (Yerwada); its 12
  ordnance factories (registered office at Ammunition Factory Khadki) are deliberately not pinned.
- **Categories**: Paras, Jamco, Quickstep, KAL-ASD = propulsion_systems (subsystems, interiors, structures sold to
  others). Firstec and Victek = defense_prime although mid-sized (neither defense_tech nor a parts-only supplier
  fits cleanly). InSpace, Contec, AP Satellite (ground segment and terminals) = spacecraft.
- **Victek**: thin record. ko Wikipedia says only "방산 기업" with products "무기"; the site returned a title only.
  confidence low.
- **Firstec**: parent 후성 (ko Wikipedia 모기업) not written as `parent` because we have no sourced English name.
- **Founders** in hangul only (left out of `founders`): Contec 이성희, Nara Space 박재필, InSpace 최명진, Victek 박승운.
- **Interstellar founding year**: 2013 (en Wikipedia January 2013; own site 事業開始 2013年1月); ja Wikipedia gives
  設立 2003-05-19 (the earlier entity). Address 字芽武690番地4 from ja Wikipedia; en Wikipedia gives 149-7 Memu.
- **Jamco founded 1949**: ja Wikipedia's 設立 date for the legal entity (Imahashi Securities); taken private 2025-07.
- **InSpace address**: site JSON-LD "1 Expo-ro, Yuseong-gu" (used) vs ko Wikipedia 유성대로1312번길 20-62.
- **Quickstep**: the ASDAM scheme is shown on the homepage as proposed (2025-03); completion not confirmed, so `parent`
  is null.
- **KT SAT** headcount is from 2015.

## Not reached
- Confirming ADASpace's HKEX listing, XPeng AeroHT/Aridge's HQ and Data Patterns' listing (all likely to qualify).
- AsiaSat headcount (2018 HKEX annual report), Mitsubishi Electric's space unit, Solar Industries' defence arm, MTAR,
  Apollo Micro Systems, Azad Engineering, Kuang-Chi Technologies, JOUAV, XAG, Zhuhai Orbita, PIESAT/GEOVIS.
- Most of the 352 GCAT seeds were screened by name only; small startups (Azista, GalaxEye, Hex20, SpeQtral, Skykraft,
  Space Machines, Inovor, TelePIX, HEAD Aerospace, Centispace, Emposat and others) were not opened.
- Offices beyond HQ for the Korean firms and Jamco (Niigata base mentioned, no address).
