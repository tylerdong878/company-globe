# Semi careers, wave 53 (careers_semi30), 2026-12-28 UTC

Started 19:23 UTC, finished 19:45 (deadline 20:10). Every request went through tools/t.py's get()/post_json() (barred_hosts.txt,
refused_hosts.txt refusal memory, robots.txt per RFC 9309, no automatic redirects). No web searches. Scripts in work/.

## Progress log
- Fuso Chemical: the script-filled list from wave 52 is a button to HRMOS (https://hrmos.co/pages/fusokk), found in the
  served HTML of /recruit/mid_career_recruitment. 27 postings, all with work addresses. Line + 2 offices (Tokyo head
  office, Fukuchiyama Kyoto works), both GSI street-and-number matches.
- Toyo Tanso: new-graduate (Mynavi) entry only. Rejected.
- Hamamatsu Photonics: only a standing year-round programme for final-year students and graduates within 3 years
  (5 job areas). Rejected; see "For a human".
- RS Technologies: year-round Hello Work recruitment, 2 standing job types at Sanbongi. Rejected.
- Inficon: www.inficon.com/en/company/careers served a JS cookie-challenge page (410 bytes; sets a cookie and reloads).
  Treated as a bot check: inficon.com was added to refused_hosts.txt through t._refuse and not contacted again.
- MediaTek: careers.mediatek.com/en answers 307 back to itself (cookie loop). Not followed.
- NXP: www.nxp.com/company/about-nxp/careers:CAREERS answered 404 "Page not available ... error code" (as the homepage
  did in wave 25). Workday guess nxp.wd3 / site careers answered 422 again. No line.
- OmniVision: /careers gave no answer (status 0) this time. Not retried.
- Batch of firms no earlier wave had touched (from targets.tsv): lines for United Semiconductor Japan 25, Minebea Power
  Semiconductor Device 8, Seiko NPC 12, Jedat 5, CML Microsystems 2, NVE 2, Peraso 1, Chain Reaction 0. One office
  (Minebea PSD, Tokyo/Minato, city pin). Rejected: Phenitec and Ajinomoto Fine-Techno (agency boards only), Nippon
  Micrometal (one tab's roles not served), Kojundo (mid-career link not read), GCT/Trio-Tech/Kepler (email only),
  Ideal Power (list empty in served HTML), Vayyar (apply.workable.com), OSE (104 only).
- SK hynix: careers.skhynix.com and recruit.skhynix.com gave no robots.txt answer; homepage has no careers link in
  static HTML. No line.
- Enplas already has a 0 line dated 2026-12-27 in careers_current.jsonl (targets.tsv still lists it as "no count");
  nothing written.
- Second untouched batch: lines for Chipown 26 (own list, all dated 2026-09-07), Silicon Mitus 3 (1 new-graduate),
  Guanggang Gases 0 (served list shows 暂无数据). Rejected: Halo (spontaneous applications only), Thinkon (postings
  2021-2023), GST (no list), Pixelplus (one standing 상시 posting), Chipone and Sinyang (zhiye.com script shells), Actron
  (104), Leadtrend (email), MEMSensing (mokahr), EnSilica (vacancies link not in served HTML).
- Third batch: ABLIC 26 (HRMOS, linked from its 募集要項 page) with 3 offices (Matsudo, Tachikawa, Chiba/Makuhari; all
  GSI matches), MIRISE Technologies 7 (its own filtered list on DENSO's snar.jp board, linked from mirise-techs.com) with
  a Tokyo office (city pin), SICC 1. Rejected: Simmtech (posts on outside job sites), Wingtech (jobs host no robots
  answer), AXELL (standing open-position invitation), Belling (stale list, deadline 2025-12-31), Piotech (postings
  April 2025), Innoscience (script list), Brite (51job), GigaDevice (mokahr), Tri Chemical (outside job search),
  Mobilint (greetinghr barred), ALT (board rows not served), Fintek (104), China Resources Micro (app on port 9101),
  Primemas (standing post), and five Chinese sites with no robots.txt answer.
- Newly refused domains (recorded by t.py in refused_hosts.txt): inficon.com (cookie challenge), sksiltron.com
  (near-empty page), tdk.com (403 at micronas.tdk.com), amperecomputing.com (403 at careers.amperecomputing.com).
- Korean HR pages (Park Systems, Mecaro, GigaVis, Ram Technology, 3ALogics, DNF, ESTek, Haechitech, JI Tech, LK Chem,
  LOT Vacuum, Soulbrain, TEMC, YEST, Zinitix) were fetched once: none showed open or dated postings in the served
  HTML. Not written to rejected.tsv individually (no finding beyond "no list").

## careers.jsonl: 15 lines (all read 2026-12-28)
| firm | total | early | by city | board |
|---|---|---|---|---|
| Fuso Chemical | 27 | null | Tokyo 12, Fukuchiyama 7, Osaka 4, Kamisu 3, Sakai 1 | HRMOS hrmos.co/pages/fusokk |
| United Semiconductor Japan | 25 | null | Kuwana 21, Yokohama 3 (1 role no site) | recruit.usjpc.com キャリア採用 |
| ABLIC | 26 | null | Matsudo 11, Tokyo 5, Chiba 5, Tachikawa 4, Akita 2, Osaka 1 (2 dual-site) | HRMOS hrmos.co/pages/ablic |
| Chipown | 26 | null | Suzhou 20, Wuxi 13, Shanghai 11, Shenzhen 8, Xiamen 1, Qingdao 1 (multi-city counted at each) | own 社招岗位 list |
| Seiko NPC | 12 | null | none given | own キャリア採用 page |
| Minebea Power Semiconductor Device | 8 | null | Hitachi 5, Tokyo 4, Chuo 4, Minamisoma 3 (multi-site counted at each) | own キャリア採用 page |
| MIRISE Technologies | 7 | null | Tokyo 5, Nisshin 3 (1 dual) | DENSO snar.jp list filtered to MIRISE |
| Jedat | 5 | null | Tokyo 3, Osaka 2, Kumamoto 1 | own 中途採用 page |
| Silicon Mitus | 3 | 1 | Seongnam 3 | own 채용정보 list |
| CML Microsystems | 2 | null | Langford 2 | own careers page |
| NVE Corporation | 2 | null | Eden Prairie 2 | own careers page |
| Peraso | 1 | null | none (Toronto / Thornhill) | own careers page |
| SICC | 1 | null | Jining 1 | own 社会招聘 page |
| Chain Reaction | 0 | null | - | own page: "no open positions" |
| Guanggang Gases | 0 | null | - | own 招贤纳士 list: 暂无数据 |
Every jobs_total counts postings or job types, not stated headcounts.

## review.jsonl: 4 records, 7 offices (check.py: 0 issues)
- Fuso Chemical: Tokyo (東京本社, 日本橋小舟町6-6, 12 postings) and Fukuchiyama (京都事業所 第一工場, 長田野町一丁目5番地,
  7 postings); GSI street-and-number matches.
- Minebea Power Semiconductor Device: Tokyo (港区, 2 single-site postings); no street address, Tokyo city pin.
- ABLIC: Matsudo (9), Tachikawa (4), Chiba/Makuhari (3 single-site + 2 dual); GSI matches.
- MIRISE Technologies: Tokyo (東京支社, 新虎安田ビル, 港区新橋; 4 single-site postings); Tokyo city pin because the
  building is DENSO's Tokyo branch (parent-address rule).

## rejected.tsv: 57 rows (see the file for each reason and date)

## For a human
- Partial-board rule (parent holds most of group staff?): Fuso Chemical (overseas plants in Qingdao, Peoria and
  Bangkok), ABLIC (small overseas sales subsidiaries), MIRISE (single company; list sits on DENSO's board but is
  MIRISE's own filtered list) and USJC (single Japanese company, a UMC subsidiary). I found no staff split for Fuso.
- Multi-site counting: Minebea PSD's 8 roles name 1-3 sites each, so jobs_by_city sums to 16; Chipown's 26 sum to 54.
  This follows the earlier convention (counted at each site named) but inflates city counts.
- Guanggang Gases 0 rests on a served-page empty state (暂无数据) for a 1,100-staff firm; worth a second look.
- Seiko NPC includes one 【第二新卒】 (early-career changer) role; I left jobs_early null. MIRISE has one 若手向け role,
  also not counted as early.
- Hamamatsu Photonics: the only openings are a standing year-round programme for final-year students and graduates
  within 3 years (5 job areas, Iwata and other sites). Rejected; it could instead be written as jobs_total 5,
  jobs_early 5 if such programmes should count.
- RS Technologies: 2 standing 若干名 job types via Hello Work. Rejected as standing.
- Inficon's careers page served a JS cookie challenge; I treated it as a bot check and recorded inficon.com as
  refused (t.py's own check did not flag it: 410 bytes, over the 200-character threshold).
- NVE's 2 roles are undated; Peraso's one role is dated 2026-12-08.
- targets.tsv lists firms whose current line is jobs_total 0 as "no count" (Enplas, Atomera, MK Electron, Exicon,
  BrainChip); I re-read Atomera, MK Electron, Exicon and BrainChip before noticing and wrote nothing for them.

## Not reached
- SK hynix, NXP, MediaTek, OmniVision and Inficon: no firm-linked board was readable (no robots answer, 404, a 307
  loop, no answer, and a bot check respectively).
- Taiwanese no-line firms (Ardentec, Formosa SUMCO, Wafer Works, Richtek, Faraday, Episil, MOSPEC, PANJIT, Genesys,
  ASIX, Excelliance, uPI, Walton, WinWay, YoungTek, Davicom, TSCS, Gallant, LandMark): not checked; most Taiwanese
  boards seen this wave link only 104.com.tw.
- ABLIC's 2 Akita postings: no address in the list, so no Akita office proposed (posting detail pages not read).
- Chipone and Sinyang zhiye.com boards (script-rendered), Kojundo/Phenitec/AFT agency boards, EnSilica's vacancies
  link, Nippon Micrometal's 技能職 tab.
- Qualcomm and Micron skipped as told; MACOM, Sanan and Sony Semiconductor not touched; 104.com.tw, mokahr,
  apply.workable.com and greetinghr.com not contacted.
