# Semi careers, wave 40 (careers_semi18), 2026-12-23 UTC

Started 07:56 UTC (deadline 08:30). No web searches. Requests through tools/t.py and tools/rfc.py (copied from wave 38:
RFC 9309 robots reading; ClaudeBot, anthropic-ai, Claude-Web and * must all be allowed). t.py now keeps a per-host
refusal memory (dl/refused.json): after a 403, 429, 430, an empty 202 or a bot-check page a host gets nothing more.

## SMIC (careers.jsonl)
- smics.zhiye.com is an older Beisen CMS site (no PortalId, which is why wave 37's zy5.py found none). Its job lists are
  server-rendered, 10 per page: /social 302 (31 pages), /campus 219 (22 pages), /overseas 22 (3 pages) = 543; every
  page read (work/smic.py, work/smic.jsonl). jobs_early = campus section (219). jobs_by_city from the work-location
  column: Shanghai 372, Shenzhen 76, Beijing 75, Tianjin 19 (a posting naming two cities counts in both; 3 labels left
  out: one province-only '广东省' and two cut-off labels). All four cities are already SMIC offices: no review record.
- Two social postings carry a '校招' (campus) education label but sit in the social list; counted as social.

## Black Sesame Technologies (careers.jsonl)
- bsthr.zhiye.com Beisen portal (PortalId on the page; wave 37's fetch had timed out): GetJobAdPageList Count 4, all
  social full-time. Cities Shanghai 3, Wuhan 3, Shenzhen 3 (multi-city postings): all already offices.

## Corintis (careers.jsonl, confirms wave 38's open question)
- Teamtailor sites serve an RSS feed at /jobs.rss (robots allows it). careers.corintis.com/jobs.rss has the same 15 items
  as the /jobs page: 14 roles, all Lausanne (13 tagged onsite), plus 'Spontaneous Application'. Line repeats 15 and
  adds jobs_by_city Lausanne 14 and jobs_early 0 (no intern or graduate titles). Lausanne office: check it exists.
- Qubit Pharmaceuticals (quantum): its Teamtailor RSS feed is an empty channel, matching the 0 already in the repo;
  no new line.

## Careers-link scan of untried no-line firms (work/scan.py, stopped at wrap-up)
- Homepage -> first careers-word link -> that page (HTTP 200) for 11 of 21 planned firms. Careers-URL lines (no count):
  Yamaichi Electronics, Chain Reaction, Chipown, Enplas, Eswin Material (Beisen zhiye portal eswin-si.zhiye.com: its
  count can come from the zhiye API next wave), Gallant Precision Machining, Guanggang Gases, Halo Microelectronics,
  LandMark Optoelectronics. Link texts were Chinese/Japanese for most (採用情報, 人力资源, 加入我们, 招贤纳士, 人力資源);
  'Chipown' and 'LandMark' link to human-resources pages, a human may confirm they list jobs.
- Rejected: Hamamatsu Photonics (no careers link found; the match was a news page), Lingsen (no answer, status 0).

## Refusals met
- None. dl/refused.json stayed empty (no 403, 429, 430, empty 202 or bot-check page). Naura's career.naura.com/4
  gave no answer (status 0, robots.txt 200); not retried.

## Outcome (08:05 UTC, wrapped up early on the coordinator's instruction)
- careers.jsonl: 12 lines: SMIC 543 (early 219), Black Sesame Technologies 4, Corintis 15 (adds by-city and early),
  9 careers-URL-only lines (above).
- review.jsonl: empty (every board city is already an office); checker run on it. careers_quantum.jsonl: none.
- Background process work/scan.py (PID 5456) stopped by PID at wrap-up.

## For a human
- SMIC count mixes social (302), campus (219) and overseas (22) sections; 2 social postings carry a campus label.
- Corintis 'Lausanne' vs our Saint-Sulpice HQ: same site assumed, no office added.
- Chipown and LandMark careers links are HR pages; check they are careers pages.

## Not reached
- Scan targets after LandMark/Lingsen: MEMSensing, Orient Semiconductor Electronics, Southchip, Takatori, Thinkon
  Semiconductor, Walton Advanced Engineering, Zbit Semi (and the three quantum no-line firms, already dead ends).
- Eswin Material's zhiye count; Naura (career.naura.com no answer); Changchuan (career.hzcctech.com) and other
  custom-domain Beisen portals; Teamtailor RSS (/jobs.rss) for Sparrow Quantum (no Teamtailor host on its page) and
  other Teamtailor boards; all no-count semi firms beyond these; quantum targets (no new quantum lines).
- Carried from wave 38: Sandisk's last 26 job pages, Infineon jobs_early, Edwards Vacuum, Tokyo Electron group
  board, Dayforce (UTAC, SkyWater), SiMa.ai Jobvite, Moka boards (encrypted API). Qualcomm and Micron skipped as told.
