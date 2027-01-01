# Semi careers, wave 25 (careers_semi11), 2026-12-20 UTC

Started 03:07 UTC (deadline 03:23). No web searches; every request through tools/t.py (robots.txt checked first).
Approach: work/d1.py (homepage -> careers link -> ATS links; reads Workday totals and facets via t.workday) over the
first 40 "no line" firms in targets.tsv (work/nl.tsv), run as two background processes (PIDs 879, 881).

## Output (2026-12-20)
- careers.jsonl: 13 new link-only lines (no counts) for firms that had no line: ChangXin Memory Technologies, China Resources
  Microelectronics, Macronix, Kinsus Interconnect Technology, Shanghai Belling, Goodix, BluGlass, MEMSCAP, Japan Electronic
  Materials, ALT, Huate Gas, Fuso Chemical, CG Semi. Each careers_url is a link on the firm's own homepage that loaded HTTP 200.
  Several link texts were Chinese/Japanese/Korean (not printed); the URL paths (recruit, talent, joinus, zhiye) were used to judge them.
- review.jsonl: empty (no board read, so no new offices). Checker: 0 issues.
- rejected.tsv: 46 firms (robots bans, robots no-answer, 403/500 homepages, unconfirmed links).
- Work files: work/dA-dD.jsonl (discovery per firm), work/v1.jsonl, work/j1.jsonl, work/u1.jsonl, work/jv.json.

## Dead ends (don't repeat)
- UKG UltiPro: recruiting.ultipro.com and recruiting2.ultipro.com robots.txt bar us (Siltronic, Ultra Clean Holdings).
- Skyworks: careers.skyworksinc.com/search/ (SuccessFactors jobs2web) is 200 but holds no paginationLabel or job rows statically.
- SiMa.ai: jobs.jobvite.com/simaai/jobs redirects back to sima.ai/careers/?jobviteiframe=jobs (iframe, no rows in static HTML).
- 104.com.tw: robots.txt bars us (PANJIT, YoungTek). ehrweb.104.com.tw is allowed (Episil links it) but Episil's homepage answered 500.
- MediaTek: careers.mediatek.com/en answers 307 with no body to our client. ams OSRAM, Pragmatic: 202 bot-check pages.
- Robots bans or no-answer robots: STMicroelectronics (st.com no answer), Vishay (jobs.vishay.com bans), Diodes, MACOM, Sony
  Semiconductor Solutions, Sanan, Wingtech, WIN Semiconductors, Hwatsing, Ulvac's recruit site (500), and the Korean/Taiwanese
  firms listed in rejected.tsv. 403 homepages: Lam Research, UMC, Toshiba E D&S, Hitachi High-Tech, Hua Hong, Konfoong, Nordic,
  Vanguard, Torex. NXP homepage answered 404 to our client.

## Next round
- Moka (app.mokahr.com) boards linked from homepages: AMEC (apply/amec/28371, campus 146254), Cambricon
  (campus-recruitment/cambricon/44201, m/apply/cambricon/1113), Iluvatar CoreX (social-recruitment/iluvatar/98705, campus 44785).
  The links answered 302 (SPA); a count needs Moka's job-list API after a robots check.
- Beisen zhiye boards: cxmt.zhiye.com (and smics.zhiye.com for SMIC) render by script; find the JSON list endpoint.
- Homepages that loaded but showed no careers link in static HTML (menus likely script-built; try /careers, /recruit paths):
  SK hynix, Ibiden, Shindengen Electric Manufacturing, Winbond, StarPower Semiconductor, OmniVision Group, Chipmore Technology, Socionext, Lion Electronics, RS Technologies, Ardentec, China Wafer Level CSP, SK Siltron, MOSPEC Semiconductor, ABLIC, ChipMOS Technologies, LB Semicon, nepes ark, SFA Semicon, Signetics, XinTec, JoulWatt Technology, Hygon Information Technology, Inficon, Toyo Tanso, MIRISE Technologies, ASR Microelectronics, Asahi Kasei Microdevices, Bosch Semiconductors.
- Not reached: no-line firms after row ~90 of the no-line list, and all "no count" firms except Siltronic, UCT, Skyworks, SiMa.ai.

## For a human
- Link-only lines whose link text was non-Latin: ChangXin (zhiye portal), China Resources Microelectronics (/talent/),
  Shanghai Belling (/recruitment.html), Japan Electronic Materials (/recruit/recruitmsg), ALT (/recruit/), Huate Gas
  (/TalentConcept/ - may be a talent-philosophy page rather than openings), Fuso Chemical (/recruit).
