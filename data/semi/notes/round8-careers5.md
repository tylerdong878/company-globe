# Semi careers, wave 12 (semi_careers5), 2026-12-17 UTC

No web searches. Every request went through `tools/t.py` (robots.txt for ClaudeBot, anthropic-ai, Claude-Web and `*` checked
first, Crawl-delay, 1.1 s per host). Stopped early at 11:17 UTC when the coordinator called wrap-up (usage cap).
Scripts: `tools/scan10.py` (new: homepage -> careers link -> ATS-link scan of all 168 `no line` targets that have a website;
one background run, PID in `work/pid_scan10.txt`, exited on its own with 'DONE'), `wdread.py` (Workday reader that sums facets),
`probe.py`, `x1.py`, `x2.py`, `build.py`. Extracts in `work/` (scan10.jsonl, wd.jsonl, dalsa.json, x1.json, x2.json, probe.jsonl).

Earlier rounds scanned only `no count` firms; this round started on the `no line` firms, which nobody had scanned.

## Counts found (careers.jsonl, 7 new lines, `checked: "2026-12-17"`; none of these firms had a line before)

- **Monolithic Power Systems 254** (14 early): Workday monolithicpower/wd12/MPS_Careers, linked from monolithicpower.com/en/about-mps/careers.
- **Mythic 26**: Lever `mythic-ai.com` linked from mythic.ai (jobs.lever.co itself is robots-barred, so careers_status is null; count from api.lever.co).
- **HyperLight 15** (1 intern): Workable `hyperlight`, linked from hyperlightcorp.com; feed names the account 'HyperLight'.
- **Teledyne DALSA 11**: its careers page links the parent's Teledyne FLIR Workday board searched for 'DALSA' (approximate, parent's board filtered by name, like Man AHL).
- **IQE 11**: Tribepad board careers.iqep.com linked from iqep.com/people/current-vacancies; 2 search pages read.
- **Sequans Communications 11** (2 interns): jobs listed on its own site; WordPress job feed agrees (11).
- **Obducat 2**: listed inline on obducat.com/company/career (both Radolfzell, Germany).

## review.jsonl (check.py: 0 issues; 3 records, 13 offices)

- Monolithic Power Systems + 11 cities with 7-61 postings each: Chengdu, San Jose, Hangzhou, Shanghai, Taipei, Kirkland, Hsinchu,
  Hong Kong, Shenzhen, Barcelona, Penang (we had only West Palm Beach).
- IQE + Greensboro (2). HyperLight + Singapore (4 on-site).
- Pins: no new geocoding was possible after wrap-up, so city-centre pins reuse city-precision coordinates already in our office
  datasets (earlier rounds took them from English Wikipedia). Workday labels give no street addresses.

## Borderline calls / left for a human

- **Not added for lack of a pin (no fetch allowed after wrap-up):** IQE Taunton, MA (4 postings), Obducat Radolfzell, Germany (2),
  MPS Ettenheim, Germany (5). Each needs a city centre from its English Wikipedia page.
- **MPS smaller cities not added** (SCHEMA caps big firms at 15 offices): Detroit 4, Durham NC 4, Schaffhausen 4, Lisbon 4, Porto 4,
  Bangalore 3, Beijing 3, Phoenix 2, Ottobrunn 2. Also, our HQ for MPS is West Palm Beach, but the board has 19 Kirkland postings; worth checking.
- **Sequans Reading (2 on-site)** not added: we list Wokingham, which borders Reading; may be the same office. Paris postings vs our Colombes HQ, same.
- **Teledyne DALSA:** Workday search total is 11 but the locations facet sums to 9 (2 postings carry no single location).
- **Mythic:** 'Israel' 1 posting has no city; 4 Palo Alto-labelled postings are workplaceType remote, counted as Remote.

## Blocked or not reached

- Robots bans or no robots answer (kept out): STMicroelectronics, NXP (careers.nxp.com no answer), Lam Research (careers.lamresearch.com),
  Vishay (jobs.vishay.com), Diodes, Sony Semiconductor Solutions, MACOM, Sanan, Wingtech, Hana Micron, Ulvac (recruit site 500), SilTerra,
  Unimicron, Impinj, Pixelworks, WIN Semiconductors, Siliconware, Korean greetinghr boards (DEEPX, S&S Tech, Sapien).
- Homepage 403/5xx to our client: UMC, Toshiba E&S, Hitachi High-Tech, Huatian, Hua Hong, Nordic Semiconductor, Melexis, Vanguard, CXMT (504), Amlogic (500).
- Bot challenges (not worked around): ams OSRAM careers (202), Ampere Computing (Cloudflare 403), Inficon (JS cookie check), MediaTek careers (307, empty).
- Script-rendered, no static board link: SK hynix, Socionext, Navitas, Winbond, Ibiden, OmniVision and most other Asian `no line` sites.
- Found but not read: MoKa boards (Cambricon, Iluvatar CoreX, Anlogic), zhiye (Bright Power Semiconductor), 104.com.tw company pages
  (403: YoungTek, PANJIT, uPI) and Episil's ehrweb.104 page. BluGlass links Indeed postings only (Indeed blocks us).
- Not reached: Canatu (no postings found on its page), poLight, SEALSQ (PDF postings), Cirrus Logic Workday retry, Skyworks jobs2web
  search page, and every `no count` firm (left to the next round).
